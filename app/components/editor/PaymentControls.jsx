import React, { useState } from "react";
import { GripVertical, ChevronUp, ChevronDown } from "lucide-react";
import { reorderArray } from "../../utils/helpers";

export function PaymentControls({ content, onChange }) {
  const payments = content.payments || {};
  const items = Array.isArray(payments.items) ? payments.items : [];
  const [dragIdx, setDragIdx] = useState(null);

  const update = (patch) => onChange({ ...content, payments: { ...payments, ...patch } });
  const toggleItem = (id) => {
    update({
      items: items.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
    });
  };
  const move = (from, to) => update({ items: reorderArray(items, from, to) });

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
        <div>
          <div className="text-xs font-semibold text-[#1A1C1E]">Show Payment Icons</div>
          <div className="text-[11px] text-[#616569]">Visual preview badges only</div>
        </div>
        <input
          type="checkbox"
          checked={payments.enabled !== false}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />
      </label>

      <div className={payments.enabled === false ? "opacity-50 pointer-events-none space-y-3" : "space-y-3"}>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label htmlFor="ff-pay-size" className="text-[#4A4E54] font-medium">Size</label>
              <span className="font-mono text-[#6D7175]">{payments.size || 24}</span>
            </div>
            <input
              id="ff-pay-size"
              type="range"
              min="18"
              max="36"
              value={payments.size || 24}
              onChange={(e) => update({ size: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label htmlFor="ff-pay-gap" className="text-[#4A4E54] font-medium">Gap</label>
              <span className="font-mono text-[#6D7175]">{payments.spacing ?? 6}</span>
            </div>
            <input
              id="ff-pay-gap"
              type="range"
              min="2"
              max="16"
              value={payments.spacing ?? 6}
              onChange={(e) => update({ spacing: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
          <div>
            <label htmlFor="ff-pay-align" className="shopify-label mb-1">Align</label>
            <select
              id="ff-pay-align"
              value={payments.align || "right"}
              onChange={(e) => update({ align: e.target.value })}
              className="shopify-select text-[11px] py-1 px-2"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#1A1C1E]">Methods · Drag to reorder</div>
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
              className={`flex items-center justify-between px-2.5 py-2 rounded-lg border bg-[#FAFAFB] ${
                dragIdx === idx ? "border-indigo-400 bg-indigo-50/40" : "border-[#E1E3E5]"
              }`}
            >
              <div className="flex items-center gap-2">
                <GripVertical className="w-3.5 h-3.5 text-[#8C9196] cursor-grab" />
                <input
                  type="checkbox"
                  checked={Boolean(item.enabled)}
                  onChange={() => toggleItem(item.id)}
                  className="w-3.5 h-3.5 accent-indigo-600 cursor-pointer"
                />
                <span className="text-xs font-medium text-[#1A1C1E]">{item.label}</span>
              </div>
              <div className="flex items-center">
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
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-[#6D7175] bg-slate-50 border border-slate-200 rounded-lg p-2">
          Displaying a badge is for visual preview only and does not enable that payment method in Shopify Checkout.
        </p>
      </div>
    </div>
  );
}
