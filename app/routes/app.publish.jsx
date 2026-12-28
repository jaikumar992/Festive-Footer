import { authenticate } from "../shopify.server";

const METAFIELD_NAMESPACE = "festive_footer";
const METAFIELD_KEY = "active_theme";

// Shopify's JSON metafield limit is 2 MB (2,000,000 bytes).
// We leave comfortable headroom for the rest of the theme payload.
const MAX_INLINE_IMAGE_LENGTH = 1600000;

async function getAppInstallationId(admin) {
  const res = await admin.graphql(
    `#graphql
      query GetAppInstallationId {
        currentAppInstallation {
          id
        }
      }`,
  );
  const json = await res.json();
  return json?.data?.currentAppInstallation?.id || null;
}

function parseDataUrl(dataUrl) {
  const match = /^data:([^;,]+)(;base64)?,(.*)$/s.exec(String(dataUrl || ""));
  if (!match) return null;
  const mimeType = match[1];
  const isBase64 = Boolean(match[2]);
  const rawData = match[3];
  const buffer = isBase64
    ? Buffer.from(rawData, "base64")
    : Buffer.from(decodeURIComponent(rawData), "utf8");

  const extMap = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/webp": "webp",
    "image/svg+xml": "svg",
  };
  const ext = extMap[mimeType] || "png";
  return {
    mimeType,
    buffer,
    filename: `festive-footer-bg-${Date.now()}.${ext}`,
  };
}

/**
 * Uploads a data-URL image to Shopify Files via stagedUploadsCreate + fileCreate
 * so the storefront loads a fast, permanent Shopify CDN URL instead of a huge
 * inline base64 string. Returns the CDN URL on success or null on fallback.
 */
async function uploadDataUrlToShopifyFiles(admin, dataUrl) {
  const parsed = parseDataUrl(dataUrl);
  if (!parsed) return null;

  try {
    // 1. Reserve a staged upload target
    const stageRes = await admin.graphql(
      `#graphql
        mutation StagedUploadCreate($input: [StagedUploadInput!]!) {
          stagedUploadsCreate(input: $input) {
            stagedTargets {
              url
              resourceUrl
              parameters {
                name
                value
              }
            }
            userErrors {
              field
              message
            }
          }
        }`,
      {
        variables: {
          input: [
            {
              filename: parsed.filename,
              mimeType: parsed.mimeType,
              fileSize: String(parsed.buffer.length),
              resource: "IMAGE",
              httpMethod: "POST",
            },
          ],
        },
      },
    );

    const stageJson = await stageRes.json();
    const target = stageJson?.data?.stagedUploadsCreate?.stagedTargets?.[0];
    if (!target?.url || !target?.resourceUrl) {
      return null;
    }

    // 2. Upload file bytes to Shopify's staged target
    const form = new FormData();
    for (const param of target.parameters || []) {
      form.append(param.name, param.value);
    }
    const blob = new Blob([parsed.buffer], { type: parsed.mimeType });
    form.append("file", blob, parsed.filename);

    const uploadRes = await fetch(target.url, {
      method: "POST",
      body: form,
    });
    if (!uploadRes.ok) {
      return null;
    }

    // 3. Create permanent MediaImage in Shopify Files
    const fileRes = await admin.graphql(
      `#graphql
        mutation FileCreate($files: [FileCreateInput!]!) {
          fileCreate(files: $files) {
            files {
              id
              fileStatus
              ... on MediaImage {
                image {
                  url
                }
                preview {
                  image {
                    url
                  }
                }
              }
            }
            userErrors {
              field
              message
            }
          }
        }`,
      {
        variables: {
          files: [
            {
              alt: "Festive Footer Background",
              contentType: "IMAGE",
              originalSource: target.resourceUrl,
            },
          ],
        },
      },
    );

    const fileJson = await fileRes.json();
    const created = fileJson?.data?.fileCreate?.files?.[0];
    if (!created?.id) return null;

    const immediateUrl =
      created?.image?.url || created?.preview?.image?.url || null;
    if (immediateUrl) return immediateUrl;

    // 4. Briefly poll until Shopify finishes processing the image URL
    for (let attempt = 0; attempt < 5; attempt++) {
      await new Promise((r) => setTimeout(r, 800));
      const pollRes = await admin.graphql(
        `#graphql
          query GetCreatedFile($id: ID!) {
            node(id: $id) {
              ... on MediaImage {
                fileStatus
                image {
                  url
                }
                preview {
                  image {
                    url
                  }
                }
              }
            }
          }`,
        { variables: { id: created.id } },
      );
      const pollJson = await pollRes.json();
      const node = pollJson?.data?.node;
      const resolvedUrl = node?.image?.url || node?.preview?.image?.url || null;
      if (resolvedUrl) return resolvedUrl;
      if (node?.fileStatus === "FAILED") break;
    }

    return null;
  } catch {
    return null;
  }
}

function normalizeOpacity(value, fallback = 0.25) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(1, num));
}

function sanitizeThemeForStorefront(theme, enabled = true, resolvedBgImage = null) {
  if (!enabled || !theme) {
    return {
      enabled: false,
      id: "original-store-footer",
      templateName: "Original Store Footer",
      appliedAt: new Date().toISOString(),
    };
  }

  const bg = theme.background || {};
  const candidateImage =
    resolvedBgImage !== null ? resolvedBgImage : String(bg.image || "");

  const customContent = theme.customContent ? { ...theme.customContent } : null;
  if (
    customContent?.brand?.logoUrl?.startsWith("data:") &&
    customContent.brand.logoUrl.length > 400000
  ) {
    customContent.brand = { ...customContent.brand, logoUrl: "" };
  }

  return {
    enabled: true,
    id: theme.id,
    festivalName: theme.festivalName || "",
    templateName: theme.templateName || "",
    category: theme.category || "",
    background: {
      ...bg,
      image: candidateImage,
      imageOpacity: normalizeOpacity(bg.imageOpacity, 0.25),
      imagePosition: bg.imagePosition || "center",
      imageSize: bg.imageSize || "cover",
    },
    colors: theme.colors || {},
    text: theme.text || {},
    typography: theme.typography || {},
    decoration: theme.decoration || {},
    animation: theme.animation || {},
    layout: theme.layout || {},
    visibility: theme.visibility || {},
    customContent,
    appliedAt: new Date().toISOString(),
  };
}

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);

  if (request.method !== "POST") {
    return Response.json({ ok: false, error: "Method not allowed" }, { status: 405 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const intent = body?.intent || "publish";
  const isReset = intent === "reset";

  try {
    const ownerId = await getAppInstallationId(admin);
    if (!ownerId) {
      return Response.json(
        { ok: false, error: "Could not locate Shopify app installation ID." },
        { status: 500 },
      );
    }

    let resolvedBgImage = null;
    if (!isReset && body?.theme?.background?.image) {
      const rawImage = String(body.theme.background.image).trim();
      if (rawImage.startsWith("data:")) {
        // Prefer permanent Shopify CDN URL via Files API
        const cdnUrl = await uploadDataUrlToShopifyFiles(admin, rawImage);
        if (cdnUrl) {
          resolvedBgImage = cdnUrl;
        } else if (rawImage.length <= MAX_INLINE_IMAGE_LENGTH) {
          // Keep inline data URL when within Shopify's 2 MB metafield limit
          resolvedBgImage = rawImage;
        } else {
          return Response.json(
            {
              ok: false,
              error:
                "Background image is too large for inline storefront storage. Please use an image under 1.1 MB or a direct HTTPS image URL.",
            },
            { status: 400 },
          );
        }
      } else {
        resolvedBgImage = rawImage;
      }
    }

    const storefrontPayload = sanitizeThemeForStorefront(
      isReset ? null : body?.theme,
      !isReset,
      resolvedBgImage,
    );

    const response = await admin.graphql(
      `#graphql
        mutation SetFestiveFooterMetafield($metafields: [MetafieldsSetInput!]!) {
          metafieldsSet(metafields: $metafields) {
            metafields {
              id
              namespace
              key
              updatedAt
            }
            userErrors {
              field
              message
              code
            }
          }
        }`,
      {
        variables: {
          metafields: [
            {
              ownerId,
              namespace: METAFIELD_NAMESPACE,
              key: METAFIELD_KEY,
              type: "json",
              value: JSON.stringify(storefrontPayload),
            },
          ],
        },
      },
    );

    const result = await response.json();
    const userErrors = result?.data?.metafieldsSet?.userErrors || [];

    if (userErrors.length > 0) {
      return Response.json(
        {
          ok: false,
          error: userErrors.map((e) => e.message).join(" · "),
        },
        { status: 400 },
      );
    }

    const shopHandle = (session?.shop || "").replace(/\.myshopify\.com$/i, "");
    const themeEditorUrl = shopHandle
      ? `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps`
      : null;

    return Response.json({
      ok: true,
      shop: session?.shop || "",
      themeEditorUrl,
      publishedTheme: storefrontPayload,
      message: isReset
        ? `Restored the original footer on ${session?.shop || "your store"}.`
        : `Published "${storefrontPayload.templateName}" to ${session?.shop || "your store"}!`,
    });
  } catch (err) {
    return Response.json(
      {
        ok: false,
        error: err?.message || "Failed to publish footer theme to Shopify.",
      },
      { status: 500 },
    );
  }
};
