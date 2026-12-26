import React, { useState } from "react";
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown } from "lucide-react";
import { generateId, reorderArray, validateUrl } from "../../utils/helpers";

export function LegalControls({ content, onChange }) {
  const legal = content.legal || {};
  const links = Array.isArray(legal.links) ? legal.links : [];
  const [dragIdx, setDragIdx] = useState(null);
  const [urlErrors, setUrlErrors] = useState({});

  const update = (patch) => onChange({ ...content, legal: { ...legal, ...patch } });
  const updateLink = (id, patch) => {
    update({ links: links.map((l) => (l.id === id ? { ...l, ...patch } : l)) });
  };

  const addPolicy = () => {
    update({
      links: [
        ...links,
        {
          id: generateId("pol"),
          label: "Custom Policy",
          url: "/policies/privacy-policy",
          enabled: true,
          newTab: false,
        },
      ],
    });
  };

  const removePolicy = (id) => {
    update({ links: links.filter((l) => l.id !== id) });
  };

  const move = (from, to) => update({ links: reorderArray(links, from, to) });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2.5 items-end">
        <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer h-[38px]">
          <span className="text-xs font-semibold text-[#1A1C1E]">Auto Year</span>
          <input
            type="checkbox"
            checked={legal.autoYear !== false}
            onChange={(e) => update({ autoYear: e.target.checked })}
            className="w-4 h-4 accent-indigo-600 cursor-pointer"
          />
        </label>
        <div>
          <label htmlFor="ff-legal-year" className="shopify-label">Copyright Year</label>
          <input
            id="ff-legal-year"
            type="text"
            disabled={legal.autoYear !== false}
            value={
              legal.autoYear !== false
                ? String(new Date().getFullYear())
                : legal.copyrightYear || ""
            }
            onChange={(e) => update({ copyrightYear: e.target.value })}
            className="shopify-input text-xs disabled:opacity-60"
          />
        </div>
      </div>

      <div>
        <label htmlFor="ff-legal-brand" className="shopify-label">Copyright Brand Name</label>
        <input
          id="ff-legal-brand"
          type="text"
          value={legal.brandName || ""}
          onChange={(e) => update({ brandName: e.target.value })}
          placeholder="Aura Goods Co."
          className="shopify-input text-xs"
        />
      </div>

      <div>
        <label htmlFor="ff-legal-text" className="shopify-label">
          Complete Copyright Message
        </label>
        <input
          id="ff-legal-text"
          type="text"
          value={legal.copyrightText || ""}
          onChange={(e) => update({ copyrightText: e.target.value })}
          placeholder="© {year} {brandName}. All rights reserved."
          className="shopify-input text-xs"
        />
        <p className="text-[10px] text-[#6D7175] mt-1">
          Use <code className="px-1 bg-slate-100 rounded">{"{year}"}</code> and{" "}
          <code className="px-1 bg-slate-100 rounded">{"{brandName}"}</code> placeholders.
        </p>
      </div>

      {/* Policy Links */}
      <div className="pt-2 border-t border-[#F1F2F4] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#1A1C1E]">Policy Links · Drag to reorder</span>
          <button
            type="button"
            onClick={addPolicy}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        </div>

        <div className="space-y-2">
          {links.map((link, idx) => (
            <div
              key={link.id}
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
              <div className="flex items-center gap-1.5">
                <GripVertical className="w-3.5 h-3.5 text-[#8C9196] cursor-grab shrink-0" />
                <input
                  type="checkbox"
                  checked={link.enabled !== false}
                  onChange={(e) => updateLink(link.id, { enabled: e.target.checked })}
                  className="w-3.5 h-3.5 accent-indigo-600 cursor-pointer"
                />
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateLink(link.id, { label: e.target.value })}
                  className="shopify-input py-1 px-2 text-xs flex-1"
                />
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
                    disabled={idx === links.length - 1}
                    onClick={() => move(idx, idx + 1)}
                    className="btn-ghost p-0.5"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removePolicy(link.id)}
                    className="btn-ghost p-0.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <input
                type="text"
                value={link.url || ""}
                placeholder="/policies/privacy-policy"
                onChange={(e) => {
                  const check = validateUrl(e.target.value, { allowEmpty: true });
                  setUrlErrors((prev) => ({ ...prev, [link.id]: check.ok ? null : check.error }));
                  if (check.ok) updateLink(link.id, { url: check.value });
                }}
                className="shopify-input py-1 px-2 text-[11px] font-mono"
              />
              {urlErrors[link.id] && (
                <p className="text-[10px] text-rose-600">{urlErrors[link.id]}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
