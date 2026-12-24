import React from 'react';
import { ColorPicker } from './ColorPicker';

export function LayoutControls({ theme, onChange }) {
  const { layout = {}, colors = {} } = theme;
  const update = (patch) => onChange({ ...theme, layout: { ...layout, ...patch } });
  const updateColors = (patch) => onChange({ ...theme, colors: { ...colors, ...patch } });

  return (
    <div className="space-y-4">
      <div>
        <span className="shopify-label">Column Layout</span>
        <div className="grid grid-cols-3 gap-2">
          {[2, 3, 4].map((cols) => {
            const active = (layout.columns || 4) === cols;
            return (
              <button
                key={cols}
                type="button"
                onClick={() => update({ columns: cols })}
                className={`py-2 px-2 rounded-lg text-xs font-medium border transition-all ${
                  active
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                    : 'bg-white border-[#C9CCCF] text-[#4A4E54] hover:bg-[#F6F6F7]'
                }`}
              >
                {cols} Columns
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-min-height" className="text-[#4A4E54] font-medium">
              Min Height
            </label>
            <span className="font-mono text-[#6D7175]">{layout.minHeight || 300}px</span>
          </div>
          <input
            id="ff-min-height"
            type="range"
            min="220"
            max="520"
            step="10"
            value={layout.minHeight || 300}
            onChange={(e) => update({ minHeight: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-col-gap" className="text-[#4A4E54] font-medium">
              Column Gap
            </label>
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
            <label htmlFor="ff-pad-top" className="text-[#4A4E54] font-medium">
              Top Padding
            </label>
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
            <label htmlFor="ff-pad-bottom" className="text-[#4A4E54] font-medium">
              Bottom Padding
            </label>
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
            <label htmlFor="ff-pad-x" className="text-[#4A4E54] font-medium">
              Side Padding
            </label>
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

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-border-radius" className="text-[#4A4E54] font-medium">
              Border Radius
            </label>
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

      <div>
        <label htmlFor="ff-divider-style" className="shopify-label">
          Divider Style
        </label>
        <select
          id="ff-divider-style"
          value={layout.dividerStyle || 'solid'}
          onChange={(e) => update({ dividerStyle: e.target.value })}
          className="shopify-select"
        >
          <option value="solid">Solid</option>
          <option value="dashed">Dashed</option>
          <option value="dotted">Dotted</option>
          <option value="none">None</option>
        </select>
      </div>

      <div className="pt-3 border-t border-[#F1F2F4] space-y-3">
        <div className="text-xs font-semibold text-[#1A1C1E]">Links, Buttons & Icons</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ColorPicker
            id="ff-link-color"
            label="Link Color"
            value={colors.link || '#E5E7EB'}
            onChange={(val) => updateColors({ link: val })}
          />
          <ColorPicker
            id="ff-link-hover"
            label="Link Hover Color"
            value={colors.linkHover || '#FDE68A'}
            onChange={(val) => updateColors({ linkHover: val })}
          />
          <ColorPicker
            id="ff-social-color"
            label="Social Icon Color"
            value={colors.socialIcon || '#FDE68A'}
            onChange={(val) => updateColors({ socialIcon: val })}
          />
          <ColorPicker
            id="ff-divider-color"
            label="Divider Color"
            value={colors.divider?.startsWith('#') ? colors.divider : '#6B7280'}
            onChange={(val) => updateColors({ divider: val })}
          />
          <ColorPicker
            id="ff-btn-bg"
            label="Button Background"
            value={colors.buttonBg || '#4F46E5'}
            onChange={(val) => updateColors({ buttonBg: val })}
          />
          <ColorPicker
            id="ff-btn-text"
            label="Button Text Color"
            value={colors.buttonText || '#FFFFFF'}
            onChange={(val) => updateColors({ buttonText: val })}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="ff-social-size" className="text-[#4A4E54] font-medium">
                Icon Size
              </label>
              <span className="font-mono text-[#6D7175]">{layout.socialIconSize || 18}px</span>
            </div>
            <input
              id="ff-social-size"
              type="range"
              min="14"
              max="26"
              value={layout.socialIconSize || 18}
              onChange={(e) => update({ socialIconSize: Number(e.target.value) })}
              className="ff-range"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="ff-btn-radius" className="text-[#4A4E54] font-medium">
                Button Radius
              </label>
              <span className="font-mono text-[#6D7175]">{layout.buttonRadius ?? 8}px</span>
            </div>
            <input
              id="ff-btn-radius"
              type="range"
              min="0"
              max="24"
              value={layout.buttonRadius ?? 8}
              onChange={(e) => update({ buttonRadius: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
