import React from "react";
import { ColorPicker } from "./ColorPicker";

export function LayoutControls({ theme, onChange }) {
  const { layout = {}, colors = {} } = theme;
  const update = (patch) => onChange({ ...theme, layout: { ...layout, ...patch } });
  const updateColors = (patch) => onChange({ ...theme, colors: { ...colors, ...patch } });

  return (
    <div className="space-y-4">
      <div>
        <span className="shopify-label">Column Layout (1 – 5 Columns)</span>
        <div className="grid grid-cols-5 gap-1.5">
          {[1, 2, 3, 4, 5].map((cols) => {
            const active = (layout.columns || 4) === cols;
            return (
              <button
                key={cols}
                type="button"
                onClick={() => update({ columns: cols })}
                className={`py-2 rounded-lg text-xs font-semibold border transition-all ${
                  active
                    ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                    : "bg-white border-[#C9CCCF] text-[#4A4E54] hover:bg-[#F6F6F7]"
                }`}
              >
                {cols} Col
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="ff-custom-widths" className="shopify-label">
          Custom Column Widths (CSS Grid, optional)
        </label>
        <input
          id="ff-custom-widths"
          type="text"
          value={layout.columnWidths || ""}
          onChange={(e) => update({ columnWidths: e.target.value })}
          placeholder="e.g. 1.5fr 1fr 1fr 1.2fr"
          className="shopify-input text-xs font-mono"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
          <span className="text-xs font-medium text-[#1A1C1E]">Full Width</span>
          <input
            type="checkbox"
            checked={layout.fullWidth !== false}
            onChange={(e) => update({ fullWidth: e.target.checked })}
            className="w-4 h-4 accent-indigo-600 cursor-pointer"
          />
        </label>
        <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
          <span className="text-xs font-medium text-[#1A1C1E]">Mobile Collapse</span>
          <input
            type="checkbox"
            checked={Boolean(layout.collapsibleMobile)}
            onChange={(e) => update({ collapsibleMobile: e.target.checked })}
            className="w-4 h-4 accent-indigo-600 cursor-pointer"
          />
        </label>
      </div>

      {layout.fullWidth === false && (
        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-max-width" className="text-[#4A4E54] font-medium">
              Max Content Width
            </label>
            <span className="font-mono text-[#6D7175]">{layout.maxWidth || 1280}px</span>
          </div>
          <input
            id="ff-max-width"
            type="range"
            min="860"
            max="1600"
            step="20"
            value={layout.maxWidth || 1280}
            onChange={(e) => update({ maxWidth: Number(e.target.value) })}
            className="ff-range"
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-min-height" className="text-[#4A4E54] font-medium">Min Height</label>
            <span className="font-mono text-[#6D7175]">{layout.minHeight || 300}px</span>
          </div>
          <input
            id="ff-min-height"
            type="range"
            min="220"
            max="560"
            step="10"
            value={layout.minHeight || 300}
            onChange={(e) => update({ minHeight: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-col-gap" className="text-[#4A4E54] font-medium">Column Gap</label>
            <span className="font-mono text-[#6D7175]">{layout.columnGap || 32}px</span>
          </div>
          <input
            id="ff-col-gap"
            type="range"
            min="12"
            max="64"
            step="2"
            value={layout.columnGap || 32}
            onChange={(e) => update({ columnGap: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-row-gap" className="text-[#4A4E54] font-medium">Row Gap</label>
            <span className="font-mono text-[#6D7175]">{layout.rowGap || 24}px</span>
          </div>
          <input
            id="ff-row-gap"
            type="range"
            min="8"
            max="56"
            step="2"
            value={layout.rowGap || 24}
            onChange={(e) => update({ rowGap: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-pad-top" className="text-[#4A4E54] font-medium">Top Padding</label>
            <span className="font-mono text-[#6D7175]">{layout.paddingTop || 56}px</span>
          </div>
          <input
            id="ff-pad-top"
            type="range"
            min="20"
            max="96"
            step="2"
            value={layout.paddingTop || 56}
            onChange={(e) => update({ paddingTop: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-pad-bottom" className="text-[#4A4E54] font-medium">Bottom Padding</label>
            <span className="font-mono text-[#6D7175]">{layout.paddingBottom || 34}px</span>
          </div>
          <input
            id="ff-pad-bottom"
            type="range"
            min="16"
            max="84"
            step="2"
            value={layout.paddingBottom || 34}
            onChange={(e) => update({ paddingBottom: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-pad-x" className="text-[#4A4E54] font-medium">Side Padding</label>
            <span className="font-mono text-[#6D7175]">{layout.paddingX || 38}px</span>
          </div>
          <input
            id="ff-pad-x"
            type="range"
            min="16"
            max="80"
            step="2"
            value={layout.paddingX || 38}
            onChange={(e) => update({ paddingX: Number(e.target.value) })}
            className="ff-range"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="ff-divider-style" className="shopify-label">Divider Style</label>
          <select
            id="ff-divider-style"
            value={layout.dividerStyle || "solid"}
            onChange={(e) => update({ dividerStyle: e.target.value })}
            className="shopify-select text-xs"
          >
            <option value="solid">Solid</option>
            <option value="dashed">Dashed</option>
            <option value="dotted">Dotted</option>
            <option value="none">None</option>
          </select>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <label htmlFor="ff-border-radius" className="text-[#4A4E54] font-medium">Corner Radius</label>
            <span className="font-mono text-[#6D7175]">{layout.borderRadius || 0}px</span>
          </div>
          <input
            id="ff-border-radius"
            type="range"
            min="0"
            max="32"
            step="2"
            value={layout.borderRadius || 0}
            onChange={(e) => update({ borderRadius: Number(e.target.value) })}
            className="ff-range"
          />
        </div>
      </div>

      <div className="pt-3 border-t border-[#F1F2F4] space-y-3">
        <div className="text-xs font-semibold text-[#1A1C1E]">Link, Divider & Accent Colors</div>
        <div className="grid grid-cols-2 gap-3">
          <ColorPicker
            id="ff-link-color"
            label="Link Color"
            value={colors.link || "#E5E7EB"}
            onChange={(val) => updateColors({ link: val })}
          />
          <ColorPicker
            id="ff-link-hover"
            label="Link Hover Color"
            value={colors.linkHover || "#FDE68A"}
            onChange={(val) => updateColors({ linkHover: val })}
          />
          <ColorPicker
            id="ff-divider-color"
            label="Divider Color"
            value={colors.divider?.startsWith("#") ? colors.divider : "#6B7280"}
            onChange={(val) => updateColors({ divider: val })}
          />
          <ColorPicker
            id="ff-accent-color"
            label="Accent Color"
            value={colors.accent || "#FDE68A"}
            onChange={(val) => updateColors({ accent: val })}
          />
        </div>
      </div>
    </div>
  );
}
