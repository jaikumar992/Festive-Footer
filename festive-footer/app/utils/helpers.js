/**
 * Pure utility helpers for Festive Footer Visual Builder.
 */

export function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (typeof structuredClone === "function") {
    try {
      return structuredClone(obj);
    } catch {
      // Fallback below
    }
  }
  return JSON.parse(JSON.stringify(obj));
}

export function generateId(prefix = "item") {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

export function isValidHex(value) {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(String(value || "").trim());
}

export function normalizeHex(value, fallback = "#111827") {
  const clean = String(value || "").trim();
  if (isValidHex(clean)) return clean;
  if (/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(clean)) return `#${clean}`;
  return fallback;
}

/**
 * Validates URLs and rejects unsafe schemes (javascript:, data:, vbscript:, etc.).
 * Allows relative Shopify paths (/collections/all), hashes (#section),
 * mailto:, tel:, http:// and https://.
 */
export function validateUrl(raw, { allowEmpty = true, allowMailTel = false } = {}) {
  const value = String(raw || "").trim();
  if (!value) {
    return allowEmpty ? { ok: true, value: "" } : { ok: false, error: "URL is required." };
  }

  const lower = value.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("vbscript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("file:")
  ) {
    return {
      ok: false,
      error: "Unsafe URL scheme rejected. Use https://, /path, or #anchor.",
    };
  }

  if (value.startsWith("/") || value.startsWith("#") || value.startsWith("?")) {
    return { ok: true, value };
  }

  if (allowMailTel && (lower.startsWith("mailto:") || lower.startsWith("tel:"))) {
    return { ok: true, value };
  }

  if (lower.startsWith("https://") || lower.startsWith("http://")) {
    try {
      // eslint-disable-next-line no-new
      new URL(value);
      return { ok: true, value };
    } catch {
      return { ok: false, error: "Please enter a valid URL (e.g. https://example.com)." };
    }
  }

  return {
    ok: false,
    error: "Start with https://, http://, /, or # (relative Shopify path).",
  };
}

export function sanitizeHref(raw, fallback = "#") {
  const res = validateUrl(raw, { allowEmpty: false, allowMailTel: true });
  return res.ok ? res.value : fallback;
}

export function reorderArray(list, fromIndex, toIndex) {
  if (
    !Array.isArray(list) ||
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= list.length ||
    toIndex >= list.length
  ) {
    return list;
  }
  const copy = [...list];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

export function buildBackgroundStyle(background = {}) {
  const {
    type = "solid",
    color = "#111827",
    gradientDirection = "135deg",
    gradientStart = "#111827",
    gradientEnd = "#1F2937",
  } = background;

  if (type === "gradient") {
    return {
      backgroundColor: gradientStart,
      backgroundImage: `linear-gradient(${gradientDirection}, ${gradientStart}, ${gradientEnd})`,
    };
  }
  return {
    backgroundColor: color,
    backgroundImage: "none",
  };
}

export function formatRelativeDate(isoString) {
  if (!isoString) return "Just now";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Recently";
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function readAndValidateImage(file, maxSizeMB = 1.5) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No file selected."));
      return;
    }
    const validTypes = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
    if (!validTypes.includes(file.type)) {
      reject(new Error("Unsupported format. Please upload a PNG, JPG, WebP, or SVG image."));
      return;
    }
    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      reject(
        new Error(
          `Image exceeds ${maxSizeMB} MB. Please choose a smaller file so it fits comfortably in browser storage.`,
        ),
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Unable to read the selected image file."));
    reader.readAsDataURL(file);
  });
}

export function downloadJsonFile(data, filename = "festive-footer-config.json") {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function mergeWithBaseline(baseline, partial) {
  if (!partial || typeof partial !== "object") return deepClone(baseline);
  const base = deepClone(baseline);
  const mergeObj = (target, src) => {
    Object.keys(src).forEach((key) => {
      const sv = src[key];
      const tv = target[key];
      if (
        sv !== null &&
        typeof sv === "object" &&
        !Array.isArray(sv) &&
        tv !== null &&
        typeof tv === "object" &&
        !Array.isArray(tv)
      ) {
        target[key] = mergeObj({ ...tv }, sv);
      } else if (sv !== undefined) {
        target[key] = sv;
      }
    });
    return target;
  };
  return mergeObj(base, partial);
}
