/**
 * Shopify Storefront Publishing Service.
 *
 * Inside the embedded Shopify app, `publishFooterTheme` and `resetStorefrontFooter`
 * call `/app/publish`, which writes the active theme JSON to the app installation
 * metafield (`app.metafields.festive_footer.active_theme`) so the Theme App Extension
 * renders it live on the merchant's storefront.
 *
 * Falls back cleanly to LocalStorage if ever invoked outside Shopify Admin.
 */

import { STORAGE_KEYS, writeStorage } from "./storage";
import { deepClone } from "./helpers";

export async function publishFooterTheme(themeConfig, { storeName = "Aura Goods Co." } = {}) {
  const payload = {
    ...deepClone(themeConfig),
    appliedAt: new Date().toISOString(),
    appliedTarget: "shopify-storefront",
    appliedStoreName: storeName,
  };

  try {
    const res = await fetch("/app/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ intent: "publish", theme: payload }),
    });

    const data = await res.json();

    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error || "Unable to publish theme to your Shopify storefront.",
      };
    }

    const appliedTheme = {
      ...payload,
      ...(data.publishedTheme || {}),
      background: {
        ...(payload.background || {}),
        ...(data.publishedTheme?.background || {}),
      },
      appliedAt: data.publishedTheme?.appliedAt || payload.appliedAt,
    };

    writeStorage(STORAGE_KEYS.ACTIVE_THEME, appliedTheme);

    return {
      ok: true,
      appliedTheme,
      themeEditorUrl: data.themeEditorUrl || null,
      message: data.message || `Applied "${payload.templateName}" to your Shopify storefront.`,
    };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || "Network error while publishing to Shopify.",
    };
  }
}

export async function resetStorefrontFooter(originalTheme, { storeName = "Aura Goods Co." } = {}) {
  try {
    const res = await fetch("/app/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ intent: "reset" }),
    });

    const data = await res.json();
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error || "Unable to reset storefront footer.",
      };
    }

    const payload = {
      ...deepClone(originalTheme),
      appliedAt: new Date().toISOString(),
      appliedTarget: "shopify-storefront",
      appliedStoreName: storeName,
    };

    writeStorage(STORAGE_KEYS.ACTIVE_THEME, payload);

    return {
      ok: true,
      appliedTheme: payload,
      themeEditorUrl: data.themeEditorUrl || null,
      message: data.message || "Restored the original storefront footer.",
    };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || "Network error while resetting storefront footer.",
    };
  }
}
