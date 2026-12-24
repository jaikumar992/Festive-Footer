import React, { useState } from "react";
import { GripVertical, ChevronUp, ChevronDown, Trash2, Plus } from "lucide-react";
import { SOCIAL_PLATFORM_OPTIONS } from "../../data/defaultFooter";
import { generateId, reorderArray, validateUrl } from "../../utils/helpers";
import { ColorPicker } from "./ColorPicker";

export function SocialControls({ content, onChange }) {
  const social = content.social || {};
  const items = Array.isArray(social.items) ? social.items : [];
  const [dragIdx, setDragIdx] = useState(null);
  const [urlErrors, setUrlErrors] = useState({});
  const [newPlatform, setNewPlatform] = useState("instagram");

  const update = (patch) => onChange({ ...content, social: { ...social, ...patch } });
  const updateItem = (id, patch) => {
    update({ items: items.map((item) => (item.id === id ? { ...item, ...patch } : item)) });
  };

  const addPlatform = () => {
    const meta = SOCIAL_PLATFORM_OPTIONS.find((p) => p.value === newPlatform);
    update({
      items: [
        ...items,
        {
          id: generateId("soc"),
          platform: newPlatform,
          label: meta?.label || "Social",
          url: "https://example.com",
          enabled: true,
          newTab: true,
        },
      ],
    });
  };

  const removeItem = (id) => {
    update({ items: items.filter((item) => item.id !== id) });
  };

  const move = (from, to) => update({ items: reorderArray(items, from, to) });

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
        <div>
          <div className="text-xs font-semibold text-[#1A1C1E]">Show Social Media Icons</div>
          <div className="text-[11px] text-[#616569]">Only enabled platforms appear in footer</div>
        </div>
        <input
          type="checkbox"
          checked={social.enabled !== false}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <ColorPicker
          id="ff-soc-color"
          label="Icon Color"
          value={social.iconColor || "#FDE68A"}
          onChange={(val) => update({ iconColor: val })}
        />
        <ColorPicker
          id="ff-soc-bg"
          label="Icon Background"
          value={social.iconBg && social.iconBg !== "transparent" ? social.iconBg : "#1F2937"}
          onChange={(val) => update({ iconBg: val })}
        />
      </div>

      <div className="flex items-center justify-between text-[11px]">
        <span className="text-[#616569]">Background style:</span>
        <button
          type="button"
          onClick={() => update({ iconBg: "transparent" })}
          className="text-indigo-700 hover:underline font-medium"
        >
          Make background transparent
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <label htmlFor="ff-soc-size" className="text-[#4A4E54] font-medium">Size</label>
            <span className="font-mono text-[#6D7175]">{social.iconSize || 18}</span>
          </div>
          <input
            id="ff-soc-size"
            type="range"
            min="12"
            max="28"
            value={social.iconSize || 18}
            onChange={(e) => update({ iconSize: Number(e.target.value) })}
            className="ff-range"
          />
        </div>
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <label htmlFor="ff-soc-rad" className="text-[#4A4E54] font-medium">Radius</label>
            <span className="font-mono text-[#6D7175]">{social.iconRadius ?? 999}</span>
          </div>
          <input
            id="ff-soc-rad"
            type="range"
            min="0"
            max="24"
            value={Math.min(24, social.iconRadius ?? 24)}
            onChange={(e) => update({ iconRadius: Number(e.target.value) })}
            className="ff-range"
          />
        </div>
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <label htmlFor="ff-soc-gap" className="text-[#4A4E54] font-medium">Gap</label>
            <span className="font-mono text-[#6D7175]">{social.gap ?? 10}</span>
          </div>
          <input
            id="ff-soc-gap"
            type="range"
            min="4"
            max="24"
            value={social.gap ?? 10}
            onChange={(e) => update({ gap: Number(e.target.value) })}
            className="ff-range"
          />
        </div>
      </div>

      {/* Add Platform */}
      <div className="flex gap-2 pt-2 border-t border-[#F1F2F4]">
        <select
          value={newPlatform}
          onChange={(e) => setNewPlatform(e.target.value)}
          aria-label="Add social platform"
          className="shopify-select text-xs flex-1"
        >
          {SOCIAL_PLATFORM_OPTIONS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        <button type="button" onClick={addPlatform} className="btn-secondary px-2.5 py-1.5 text-xs">
          <Plus className="w-3.5 h-3.5" /> Add
        </button>
      </div>

      {/* Reorderable Platform List */}
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => setDragIdx(idx)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIdx !== null && dragIdx !== idx) move(dragIdx, idx);
              setDragIdx(null);
            }}
            onDragEnd={() => setDragIdx(null)}
            className={`p-2 rounded-lg border bg-[#FAFAFB] space-y-1.5 ${
              dragIdx === idx ? "border-indigo-400 bg-indigo-50/40" : "border-[#E1E3E5]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <GripVertical className="w-3.5 h-3.5 text-[#8C9196] cursor-grab shrink-0" />
                <input
                  type="checkbox"
                  checked={Boolean(item.enabled)}
                  onChange={(e) => updateItem(item.id, { enabled: e.target.checked })}
                  className="w-3.5 h-3.5 accent-indigo-600 cursor-pointer"
                />
                <span className="text-xs font-semibold text-[#1A1C1E] truncate">
                  {item.label || item.platform}
                </span>
              </div>
              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => move(idx, idx - 1)}
                  className="btn-ghost p-0.5"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  onClick={() => move(idx, idx + 1)}
                  className="btn-ghost p-0.5"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="btn-ghost p-0.5 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <input
              type="text"
              value={item.url || ""}
              placeholder={`https://${item.platform}.com/yourstore`}
              onChange={(e) => {
                const check = validateUrl(e.target.value, { allowEmpty: true });
                setUrlErrors((prev) => ({ ...prev, [item.id]: check.ok ? null : check.error }));
                if (check.ok) updateItem(item.id, { url: check.value });
              }}
              className="shopify-input py-1 px-2 text-[11px] font-mono"
            />
            {urlErrors[item.id] && (
              <p className="text-[10px] text-rose-600">{urlErrors[item.id]}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
