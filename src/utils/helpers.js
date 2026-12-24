/**
 * Pure utility helpers for Festive Footer.
 */

export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (typeof structuredClone === 'function') {
    try {
      return structuredClone(obj);
    } catch {
      // Fallback below
    }
  }
  return JSON.parse(JSON.stringify(obj));
}

export function generateId(prefix = 'design') {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

export function isValidHex(value) {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(String(value || '').trim());
}

export function normalizeHex(value, fallback = '#111827') {
  const clean = String(value || '').trim();
  if (isValidHex(clean)) return clean;
  if (/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(clean)) return `#${clean}`;
  return fallback;
}

export function buildBackgroundStyle(background = {}) {
  const {
    type = 'solid',
    color = '#111827',
    gradientDirection = '135deg',
    gradientStart = '#111827',
    gradientEnd = '#1F2937',
  } = background;

  if (type === 'gradient') {
    return {
      backgroundColor: gradientStart,
      backgroundImage: `linear-gradient(${gradientDirection}, ${gradientStart}, ${gradientEnd})`,
    };
  }
  return {
    backgroundColor: color,
    backgroundImage: 'none',
  };
}

export function formatRelativeDate(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recently';
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function readAndValidateImage(file, maxSizeMB = 1.5) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected.'));
      return;
    }
    const validTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      reject(new Error('Unsupported format. Please upload a PNG, JPG, WebP, GIF, or SVG image.'));
      return;
    }
    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      reject(new Error(`Image exceeds ${maxSizeMB} MB. Please choose a smaller file so it fits in browser storage.`));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result);
    };
    reader.onerror = () => {
      reject(new Error('Unable to read the selected image file.'));
    };
    reader.readAsDataURL(file);
  });
}

export function mergeWithBaseline(baseline, partial) {
  if (!partial || typeof partial !== 'object') return deepClone(baseline);
  const base = deepClone(baseline);
  const mergeObj = (target, src) => {
    Object.keys(src).forEach((key) => {
      const sv = src[key];
      const tv = target[key];
      if (sv !== null && typeof sv === 'object' && !Array.isArray(sv) && tv !== null && typeof tv === 'object' && !Array.isArray(tv)) {
        target[key] = mergeObj({ ...tv }, sv);
      } else if (sv !== undefined) {
        target[key] = sv;
      }
    });
    return target;
  };
  return mergeObj(base, partial);
}
