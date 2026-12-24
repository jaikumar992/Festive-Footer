import { authenticate } from "../shopify.server";

const METAFIELD_NAMESPACE = "festive_footer";
const METAFIELD_KEY = "active_theme";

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

function sanitizeThemeForStorefront(theme, enabled = true) {
  if (!enabled || !theme) {
    return {
      enabled: false,
      id: "original-store-footer",
      templateName: "Original Store Footer",
      appliedAt: new Date().toISOString(),
    };
  }

  // Keep uploaded data-URL images within Shopify's 2 MB JSON metafield limit
  const rawImage = theme.background?.image || "";
  const safeImage =
    rawImage.startsWith("data:") && rawImage.length > 800000 ? "" : rawImage;

  const customContent = theme.customContent ? { ...theme.customContent } : null;
  if (customContent?.brand?.logoUrl?.startsWith("data:") && customContent.brand.logoUrl.length > 400000) {
    customContent.brand = { ...customContent.brand, logoUrl: "" };
  }

  return {
    enabled: true,
    id: theme.id,
    festivalName: theme.festivalName || "",
    templateName: theme.templateName || "",
    category: theme.category || "",
    background: {
      ...(theme.background || {}),
      image: safeImage,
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

    const storefrontPayload = sanitizeThemeForStorefront(
      isReset ? null : body?.theme,
      !isReset,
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
