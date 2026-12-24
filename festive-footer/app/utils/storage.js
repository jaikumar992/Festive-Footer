/**
 * Frontend storage abstraction backed by LocalStorage.
 * SSR-safe for React Router v7 server rendering inside Shopify Admin.
 */

export const STORAGE_KEYS = {
  ACTIVE_THEME: "ff_active_theme_v1",
  DRAFT_THEME: "ff_draft_theme_v1",
  FOOTER_CONTENT: "ff_footer_content_v1", // Legacy shared key (migrated once)
  TEMPLATE_CUSTOMIZATIONS: "ff_template_customizations_v2",
  GLOBAL_APPLY_UNDO: "ff_global_apply_undo_v2",
  SAVED_DESIGNS: "ff_saved_designs_v1",
  RECENT_THEMES: "ff_recent_themes_v1",
  SETTINGS: "ff_app_settings_v1",
  PLAN: "ff_demo_plan_v1",
};

function isStorageAvailable() {
  if (typeof window === "undefined") return false;
  try {
    const testKey = "__ff_storage_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function readStorage(key, fallback) {
  if (!isStorageAvailable()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  if (!isStorageAvailable()) {
    return { ok: false, error: "Browser LocalStorage is unavailable in this environment." };
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err?.name === "QuotaExceededError" ||
      err?.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      err?.code === 22 ||
      err?.code === 1014;
    return {
      ok: false,
      error: isQuota
        ? "Browser storage limit reached. Try using smaller images or removing unused saved designs."
        : "Could not save changes to browser storage.",
    };
  }
}

export function removeStorage(key) {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors
  }
}

export function clearAllFestiveFooterData() {
  Object.values(STORAGE_KEYS).forEach((key) => removeStorage(key));
}
