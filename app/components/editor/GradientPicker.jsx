import React from 'react';
import { ColorPicker } from './ColorPicker';

const DIRECTIONS = [
  { label: 'Diagonal (↘)', value: '135deg' },
  { label: 'Diagonal (↗)', value: '45deg' },
  { label: 'Top to Bottom (↓)', value: '180deg' },
  { label: 'Left to Right (→)', value: '90deg' },
  { label: 'Bottom to Top (↑)', value: '0deg' },
  { label: 'Soft Diagonal', value: '120deg' },
];

export function GradientPicker({ background, onChange }) {
  const update = (patch) => onChange({ ...background, ...patch });

  return (
    <div className="space-y-3">
      <div>
        <label htmlFor="ff-gradient-dir" className="shopify-label">
          Gradient Direction
        </label>
        <select
          id="ff-gradient-dir"
          value={background.gradientDirection || '135deg'}
          onChange={(e) => update({ gradientDirection: e.target.value })}
          className="shopify-select"
        >
          {DIRECTIONS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ColorPicker
          id="ff-grad-start"
          label="Primary Color"
          value={background.gradientStart || '#2E1065'}
          onChange={(val) => update({ gradientStart: val })}
        />
        <ColorPicker
          id="ff-grad-end"
          label="Secondary Color"
          value={background.gradientEnd || '#7C2D12'}
          onChange={(val) => update({ gradientEnd: val })}
        />
      </div>

      <div
        className="h-8 rounded-lg border border-[#E1E3E5] shadow-inner"
        style={{
          backgroundImage: `linear-gradient(${background.gradientDirection || '135deg'}, ${
            background.gradientStart || '#2E1065'
          }, ${background.gradientEnd || '#7C2D12'})`,
        }}
        aria-label="Gradient preview swatch"
      />
    </div>
  );
}
