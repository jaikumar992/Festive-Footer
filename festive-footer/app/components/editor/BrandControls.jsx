import React, { useRef, useState } from "react";
import { Upload, Trash2, AlertCircle } from "lucide-react";
import { FONT_OPTIONS } from "../../data/defaultFooter";
import { readAndValidateImage, validateUrl } from "../../utils/helpers";
import { ColorPicker } from "./ColorPicker";

export function BrandControls({ content, onChange }) {
  const brand = content.brand || {};
  const fileRef = useRef(null);
  const [uploadError, setUploadError] = useState(null);
  const [urlError, setUrlError] = useState(null);
  const [linkError, setLinkError] = useState(null);

  const update = (patch) => onChange({ ...content, brand: { ...brand, ...patch } });

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await readAndValidateImage(file, 1.5);
      update({ logoUrl: dataUrl, showLogo: true });
    } catch (err) {
      setUploadError(err.message);
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
          <span className="text-xs font-semibold text-[#1A1C1E]">Show Logo</span>
          <input
            type="checkbox"
            checked={brand.showLogo !== false}
            onChange={(e) => update({ showLogo: e.target.checked })}
            className="w-4 h-4 accent-indigo-600 cursor-pointer"
          />
        </label>
        <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
          <span className="text-xs font-semibold text-[#1A1C1E]">Show Name</span>
          <input
            type="checkbox"
            checked={brand.showName !== false}
            onChange={(e) => update({ showName: e.target.checked })}
            className="w-4 h-4 accent-indigo-600 cursor-pointer"
          />
        </label>
      </div>

      {/* Logo Upload / Replace / Remove */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="shopify-label mb-0">Custom Brand Logo</span>
          {brand.logoUrl && (
            <button
              type="button"
              onClick={() => update({ logoUrl: "" })}
              className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove
            </button>
          )}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={handleUpload}
          className="hidden"
          aria-label="Upload custom brand logo"
        />

        <div className="flex items-center gap-3 p-2.5 rounded-lg border border-[#E1E3E5] bg-[#FAFAFB]">
          <div className="w-12 h-12 rounded-lg bg-slate-200 border border-[#E1E3E5] overflow-hidden flex items-center justify-center shrink-0">
            {brand.logoUrl ? (
              <img
                src={brand.logoUrl}
                alt="Logo preview"
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-[10px] text-slate-500">None</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn-secondary w-full py-1.5 text-xs"
            >
              <Upload className="w-3.5 h-3.5" />
              {brand.logoUrl ? "Replace Logo" : "Upload Logo"}
            </button>
            <div className="text-[10px] text-[#6D7175] mt-1">
              PNG, JPG, WebP, or SVG · Max 1.5 MB
            </div>
          </div>
        </div>

        {uploadError && (
          <div className="flex items-start gap-2 p-2 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-700">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>{uploadError}</span>
          </div>
        )}

        <div>
          <label htmlFor="ff-logo-url" className="shopify-label">
            Or Logo Image URL
          </label>
          <input
            id="ff-logo-url"
            type="text"
            value={brand.logoUrl?.startsWith("data:") ? "" : brand.logoUrl || ""}
            placeholder={
              brand.logoUrl?.startsWith("data:")
                ? "Using uploaded image (paste URL to replace)"
                : "https://example.com/logo.png or /assets/..."
            }
            onChange={(e) => {
              const raw = e.target.value;
              const check = validateUrl(raw, { allowEmpty: true });
              setUrlError(check.ok ? null : check.error);
              if (check.ok) update({ logoUrl: check.value });
            }}
            className="shopify-input text-xs"
          />
          {urlError && <p className="text-[11px] text-rose-600 mt-1">{urlError}</p>}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label htmlFor="ff-logo-w" className="text-[#4A4E54] font-medium">Width</label>
              <span className="font-mono text-[#6D7175]">{brand.logoWidth || 34}px</span>
            </div>
            <input
              id="ff-logo-w"
              type="range"
              min="20"
              max="140"
              value={brand.logoWidth || 34}
              onChange={(e) => update({ logoWidth: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label htmlFor="ff-logo-h" className="text-[#4A4E54] font-medium">Height</label>
              <span className="font-mono text-[#6D7175]">{brand.logoHeight || 34}px</span>
            </div>
            <input
              id="ff-logo-h"
              type="range"
              min="20"
              max="100"
              value={brand.logoHeight || 34}
              onChange={(e) => update({ logoHeight: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label htmlFor="ff-logo-r" className="text-[#4A4E54] font-medium">Radius</label>
              <span className="font-mono text-[#6D7175]">{brand.logoRadius ?? 8}px</span>
            </div>
            <input
              id="ff-logo-r"
              type="range"
              min="0"
              max="40"
              value={brand.logoRadius ?? 8}
              onChange={(e) => update({ logoRadius: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="ff-logo-align" className="shopify-label">Logo Alignment</label>
            <select
              id="ff-logo-align"
              value={brand.logoAlign || "left"}
              onChange={(e) => update({ logoAlign: e.target.value })}
              className="shopify-select text-xs"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
          <div>
            <label htmlFor="ff-logo-link" className="shopify-label">Logo Redirect URL</label>
            <input
              id="ff-logo-link"
              type="text"
              value={brand.logoLink || "/"}
              onChange={(e) => {
                const check = validateUrl(e.target.value, { allowEmpty: true });
                setLinkError(check.ok ? null : check.error);
                if (check.ok) update({ logoLink: check.value });
              }}
              placeholder="/"
              className="shopify-input text-xs"
            />
          </div>
        </div>
        {linkError && <p className="text-[11px] text-rose-600">{linkError}</p>}
      </div>

      {/* Brand Name Controls */}
      <div className="pt-3 border-t border-[#F1F2F4] space-y-3">
        <div>
          <label htmlFor="ff-brand-name" className="shopify-label">Custom Brand Name</label>
          <input
            id="ff-brand-name"
            type="text"
            value={brand.name || ""}
            onChange={(e) => update({ name: e.target.value })}
            placeholder="Your Store Name"
            className="shopify-input"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="ff-brand-font" className="shopify-label">Brand Font</label>
            <select
              id="ff-brand-font"
              value={brand.fontFamily || ""}
              onChange={(e) => update({ fontFamily: e.target.value })}
              className="shopify-select text-xs"
            >
              <option value="">Match Theme Font</option>
              {FONT_OPTIONS.map((f) => (
                <option key={f.label} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ff-brand-weight" className="shopify-label">Weight</label>
            <select
              id="ff-brand-weight"
              value={brand.fontWeight || 600}
              onChange={(e) => update({ fontWeight: Number(e.target.value) })}
              className="shopify-select text-xs"
            >
              <option value={400}>Regular</option>
              <option value={500}>Medium</option>
              <option value={600}>SemiBold</option>
              <option value={700}>Bold</option>
            </select>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-brand-size" className="text-[#4A4E54] font-medium">
              Brand Name Size
            </label>
            <span className="font-mono text-[#6D7175]">{brand.fontSize || 16}px</span>
          </div>
          <input
            id="ff-brand-size"
            type="range"
            min="12"
            max="32"
            value={brand.fontSize || 16}
            onChange={(e) => update({ fontSize: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <ColorPicker
          id="ff-brand-color"
          label="Brand Name Color (optional override)"
          value={brand.color || "#FFFFFF"}
          onChange={(val) => update({ color: val })}
        />

        <div>
          <label htmlFor="ff-brand-desc" className="shopify-label">Fallback Brand Description</label>
          <textarea
            id="ff-brand-desc"
            rows={2}
            value={brand.description || ""}
            onChange={(e) => update({ description: e.target.value })}
            className="shopify-input text-xs resize-none"
          />
        </div>
      </div>
    </div>
  );
}
