import React, { useState } from "react";
import { validateUrl } from "../../utils/helpers";
import { ColorPicker } from "./ColorPicker";

export function NewsletterControls({ content, onChange }) {
  const nl = content.newsletter || {};
  const [urlError, setUrlError] = useState(null);

  const update = (patch) => onChange({ ...content, newsletter: { ...nl, ...patch } });

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
        <div>
          <div className="text-xs font-semibold text-[#1A1C1E]">Show Newsletter Section</div>
          <div className="text-[11px] text-[#616569]">Frontend demo only — no emails transmitted</div>
        </div>
        <input
          type="checkbox"
          checked={nl.enabled !== false}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />
      </label>

      <div className={nl.enabled === false ? "opacity-50 pointer-events-none space-y-3" : "space-y-3"}>
        <div>
          <label htmlFor="ff-nl-heading" className="shopify-label">Newsletter Heading</label>
          <input
            id="ff-nl-heading"
            type="text"
            value={nl.heading || ""}
            onChange={(e) => update({ heading: e.target.value })}
            className="shopify-input text-xs"
          />
        </div>

        <div>
          <label htmlFor="ff-nl-desc" className="shopify-label">Newsletter Description</label>
          <textarea
            id="ff-nl-desc"
            rows={2}
            value={nl.description || ""}
            onChange={(e) => update({ description: e.target.value })}
            className="shopify-input text-xs resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="ff-nl-placeholder" className="shopify-label">Input Placeholder</label>
            <input
              id="ff-nl-placeholder"
              type="text"
              value={nl.placeholder || ""}
              onChange={(e) => update({ placeholder: e.target.value })}
              className="shopify-input text-xs"
            />
          </div>
          <div>
            <label htmlFor="ff-nl-btn-text" className="shopify-label">Button Text</label>
            <input
              id="ff-nl-btn-text"
              type="text"
              value={nl.buttonText || ""}
              onChange={(e) => update({ buttonText: e.target.value })}
              className="shopify-input text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <ColorPicker
            id="ff-nl-btn-bg"
            label="Button Background"
            value={nl.buttonBg || "#F59E0B"}
            onChange={(val) => update({ buttonBg: val })}
          />
          <ColorPicker
            id="ff-nl-btn-fg"
            label="Button Text Color"
            value={nl.buttonTextColor || "#111827"}
            onChange={(val) => update({ buttonTextColor: val })}
          />
          <ColorPicker
            id="ff-nl-input-bg"
            label="Input Background"
            value={nl.inputBg || "#FFFFFF"}
            onChange={(val) => update({ inputBg: val })}
          />
          <ColorPicker
            id="ff-nl-input-border"
            label="Input Border Color"
            value={nl.inputBorderColor?.startsWith("#") ? nl.inputBorderColor : "#CBD5E1"}
            onChange={(val) => update({ inputBorderColor: val })}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label htmlFor="ff-nl-in-rad" className="text-[#4A4E54] font-medium">Input Radius</label>
              <span className="font-mono text-[#6D7175]">{nl.inputRadius ?? 8}px</span>
            </div>
            <input
              id="ff-nl-in-rad"
              type="range"
              min="0"
              max="32"
              value={nl.inputRadius ?? 8}
              onChange={(e) => update({ inputRadius: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label htmlFor="ff-nl-btn-rad" className="text-[#4A4E54] font-medium">Button Radius</label>
              <span className="font-mono text-[#6D7175]">{nl.buttonRadius ?? 8}px</span>
            </div>
            <input
              id="ff-nl-btn-rad"
              type="range"
              min="0"
              max="32"
              value={nl.buttonRadius ?? 8}
              onChange={(e) => update({ buttonRadius: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
        </div>

        <div>
          <label htmlFor="ff-nl-align" className="shopify-label">Section Alignment</label>
          <select
            id="ff-nl-align"
            value={nl.align || "inherit"}
            onChange={(e) => update({ align: e.target.value })}
            className="shopify-select text-xs"
          >
            <option value="inherit">Match Footer Alignment</option>
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>

        <div>
          <label htmlFor="ff-nl-dest" className="shopify-label">
            Optional Newsletter URL
          </label>
          <input
            id="ff-nl-dest"
            type="text"
            value={nl.destinationUrl || ""}
            placeholder="/pages/newsletter or https://..."
            onChange={(e) => {
              const check = validateUrl(e.target.value, { allowEmpty: true });
              setUrlError(check.ok ? null : check.error);
              if (check.ok) update({ destinationUrl: check.value });
            }}
            className="shopify-input text-xs font-mono"
          />
          {urlError && <p className="text-[11px] text-rose-600 mt-1">{urlError}</p>}
        </div>
      </div>
    </div>
  );
}
