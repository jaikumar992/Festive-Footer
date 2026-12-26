import React from 'react';
import { DECORATION_TYPE_OPTIONS, BORDER_STYLE_OPTIONS } from '../../data/defaultFooter';
import { ColorPicker } from './ColorPicker';

export function DecorationControls({ theme, onChange }) {
  const { decoration = {}, colors = {} } = theme;
  const update = (patch) => onChange({ ...theme, decoration: { ...decoration, ...patch } });
  const updateColors = (patch) => onChange({ ...theme, colors: { ...colors, ...patch } });

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between gap-3 cursor-pointer p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5]">
        <div>
          <div className="text-xs font-semibold text-[#1A1C1E]">Show Decorations</div>
          <div className="text-[11px] text-[#616569]">Display festive SVGs, patterns & border</div>
        </div>
        <input
          type="checkbox"
          checked={decoration.enabled !== false}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
        />
      </label>

      <div className={decoration.enabled === false ? 'opacity-50 pointer-events-none space-y-4' : 'space-y-4'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="ff-deco-type" className="shopify-label">
              Primary Decoration
            </label>
            <select
              id="ff-deco-type"
              value={decoration.type || 'none'}
              onChange={(e) => update({ type: e.target.value })}
              className="shopify-select text-xs"
            >
              {DECORATION_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ff-deco-secondary" className="shopify-label">
              Secondary Decoration
            </label>
            <select
              id="ff-deco-secondary"
              value={decoration.secondaryType || 'none'}
              onChange={(e) => update({ secondaryType: e.target.value })}
              className="shopify-select text-xs"
            >
              {DECORATION_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ColorPicker
            id="ff-deco-color"
            label="Decoration Color"
            value={decoration.color || colors.accent || '#FDE68A'}
            onChange={(val) => update({ color: val })}
          />
          <ColorPicker
            id="ff-border-color"
            label="Border Accent Color"
            value={colors.borderAccent || colors.accent || '#FDE68A'}
            onChange={(val) => updateColors({ borderAccent: val })}
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label htmlFor="ff-deco-size" className="shopify-label">
              Size
            </label>
            <select
              id="ff-deco-size"
              value={decoration.size || 'md'}
              onChange={(e) => update({ size: e.target.value })}
              className="shopify-select text-xs"
            >
              <option value="sm">Small</option>
              <option value="md">Medium</option>
              <option value="lg">Large</option>
            </select>
          </div>

          <div>
            <label htmlFor="ff-deco-pos" className="shopify-label">
              Position
            </label>
            <select
              id="ff-deco-pos"
              value={decoration.position || 'corners'}
              onChange={(e) => update({ position: e.target.value })}
              className="shopify-select text-xs"
            >
              <option value="corners">Corners</option>
              <option value="top-bottom">Top & Bottom</option>
              <option value="sides">Sides</option>
              <option value="full">All Edges</option>
            </select>
          </div>

          <div>
            <label htmlFor="ff-deco-density" className="shopify-label">
              Density
            </label>
            <select
              id="ff-deco-density"
              value={decoration.density || 'medium'}
              onChange={(e) => update({ density: e.target.value })}
              className="shopify-select text-xs"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-deco-opacity" className="text-[#4A4E54] font-medium">
              Decoration Opacity
            </label>
            <span className="font-mono text-[#6D7175]">
              {Math.round((decoration.opacity ?? 0.85) * 100)}%
            </span>
          </div>
          <input
            id="ff-deco-opacity"
            type="range"
            min="0.1"
            max="1"
            step="0.05"
            value={decoration.opacity ?? 0.85}
            onChange={(e) => update({ opacity: parseFloat(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <label htmlFor="ff-border-style" className="shopify-label">
            Decorative Border Style
          </label>
          <select
            id="ff-border-style"
            value={decoration.borderStyle || 'solid'}
            onChange={(e) => update({ borderStyle: e.target.value })}
            className="shopify-select"
          >
            {BORDER_STYLE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
