import React, { useRef, useState } from "react";
import { Upload, Trash2, AlertCircle } from "lucide-react";
import { readAndValidateImage, validateUrl } from "../../utils/helpers";

export function ImageUploader({ background, onChange }) {
  const inputRef = useRef(null);
  const [error, setError] = useState(null);
  const [urlError, setUrlError] = useState(null);

  const update = (patch) => onChange({ ...background, ...patch });

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const dataUrl = await readAndValidateImage(file, 1.5);
      update({ image: dataUrl });
    } catch (err) {
      setError(err.message || "Could not load image.");
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-3 pt-2 border-t border-[#F1F2F4]">
      <div className="flex items-center justify-between">
        <span className="shopify-label mb-0">Background Image (Optional)</span>
        {background.image && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              update({ image: "" });
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove Image
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload footer background image"
      />

      {!background.image ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full py-3.5 px-3 border border-dashed border-[#C9CCCF] hover:border-indigo-400 hover:bg-indigo-50/40 rounded-lg transition-colors flex flex-col items-center gap-1 text-center"
        >
          <Upload className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-medium text-[#202223]">Upload background image</span>
          <span className="text-[11px] text-[#6D7175]">PNG, JPG, WebP, or SVG · Max 1.5 MB</span>
        </button>
      ) : (
        <div className="space-y-3">
          <div className="relative h-20 rounded-lg overflow-hidden border border-[#E1E3E5] bg-slate-100">
            <img
              src={background.image}
              alt="Uploaded background preview"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="absolute bottom-1.5 right-1.5 px-2 py-1 text-[11px] font-medium bg-white/90 hover:bg-white rounded shadow-sm text-[#1A1C1E]"
            >
              Replace
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <label htmlFor="ff-bg-img-opacity" className="text-[#4A4E54] font-medium">
                Image Opacity
              </label>
              <span className="font-mono text-[#6D7175]">
                {Math.round((background.imageOpacity ?? 0.25) * 100)}%
              </span>
            </div>
            <input
              id="ff-bg-img-opacity"
              type="range"
              min="0.05"
              max="1"
              step="0.05"
              value={background.imageOpacity ?? 0.25}
              onChange={(e) => update({ imageOpacity: parseFloat(e.target.value) })}
              className="ff-range"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="ff-bg-img-pos" className="shopify-label">Position</label>
              <select
                id="ff-bg-img-pos"
                value={background.imagePosition || "center"}
                onChange={(e) => update({ imagePosition: e.target.value })}
                className="shopify-select text-xs"
              >
                <option value="center">Center</option>
                <option value="top">Top</option>
                <option value="bottom">Bottom</option>
                <option value="left">Left</option>
                <option value="right">Right</option>
              </select>
            </div>
            <div>
              <label htmlFor="ff-bg-img-size" className="shopify-label">Size</label>
              <select
                id="ff-bg-img-size"
                value={background.imageSize || "cover"}
                onChange={(e) => update({ imageSize: e.target.value })}
                className="shopify-select text-xs"
              >
                <option value="cover">Cover</option>
                <option value="contain">Contain</option>
                <option value="auto">Auto</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="ff-bg-img-url" className="shopify-label">
          Or Background Image URL
        </label>
        <input
          id="ff-bg-img-url"
          type="text"
          value={background.image?.startsWith("data:") ? "" : background.image || ""}
          placeholder="https://example.com/festive-bg.webp"
          onChange={(e) => {
            const check = validateUrl(e.target.value, { allowEmpty: true });
            setUrlError(check.ok ? null : check.error);
            if (check.ok) update({ image: check.value });
          }}
          className="shopify-input text-xs"
        />
        {urlError && <p className="text-[11px] text-rose-600 mt-1">{urlError}</p>}
      </div>

      {error && (
        <div className="flex items-start gap-2 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
