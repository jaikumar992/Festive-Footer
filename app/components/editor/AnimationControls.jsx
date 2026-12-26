import React from 'react';
import { ANIMATION_TYPE_OPTIONS } from '../../data/defaultFooter';

export function AnimationControls({ theme, onChange }) {
  const { animation = {} } = theme;
  const update = (patch) => onChange({ ...theme, animation: { ...animation, ...patch } });

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between gap-3 cursor-pointer p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5]">
        <div>
          <div className="text-xs font-semibold text-[#1A1C1E]">Enable Footer Animation</div>
          <div className="text-[11px] text-[#616569]">Respects system reduced-motion preferences</div>
        </div>
        <input
          type="checkbox"
          checked={Boolean(animation.enabled)}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
        />
      </label>

      <div className={!animation.enabled ? 'opacity-50 pointer-events-none space-y-4' : 'space-y-4'}>
        <div>
          <label htmlFor="ff-anim-type" className="shopify-label">
            Animation Type
          </label>
          <select
            id="ff-anim-type"
            value={animation.type || 'none'}
            onChange={(e) => update({ type: e.target.value })}
            className="shopify-select"
          >
            {ANIMATION_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-anim-speed" className="text-[#4A4E54] font-medium">
              Animation Speed
            </label>
            <span className="font-mono text-[#6D7175]">{(animation.speed ?? 1).toFixed(1)}×</span>
          </div>
          <input
            id="ff-anim-speed"
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={animation.speed ?? 1}
            onChange={(e) => update({ speed: parseFloat(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-anim-intensity" className="text-[#4A4E54] font-medium">
              Animation Intensity
            </label>
            <span className="font-mono text-[#6D7175]">
              {Math.round((animation.intensity ?? 0.6) * 100)}%
            </span>
          </div>
          <input
            id="ff-anim-intensity"
            type="range"
            min="0.2"
            max="1"
            step="0.05"
            value={animation.intensity ?? 0.6}
            onChange={(e) => update({ intensity: parseFloat(e.target.value) })}
            className="ff-range"
          />
        </div>
      </div>

      <p className="text-[11px] text-[#6D7175] leading-relaxed bg-indigo-50/60 border border-indigo-100 rounded-lg p-2.5">
        Animations are clipped strictly inside the footer container using lightweight CSS keyframes so they never affect the rest of the storefront.
      </p>
    </div>
  );
}
