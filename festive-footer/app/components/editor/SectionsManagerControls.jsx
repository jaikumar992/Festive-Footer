import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Copy,
  GripVertical,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { SECTION_TYPE_OPTIONS } from "../../data/defaultFooter";
import { generateId, reorderArray, validateUrl } from "../../utils/helpers";

export function SectionsManagerControls({ content, onChange }) {
  const sections = Array.isArray(content.sections) ? content.sections : [];
  const [newType, setNewType] = useState("custom_text");
  const [dragIdx, setDragIdx] = useState(null);
  const [imgError, setImgError] = useState({});

  const setSections = (next) => onChange({ ...content, sections: next });

  const addSection = () => {
    const id = generateId("sec");
    const labelMap = Object.fromEntries(SECTION_TYPE_OPTIONS.map((o) => [o.value, o.label]));
    const base = {
      id,
      type: newType,
      title: labelMap[newType] || "Custom Section",
      enabled: true,
      align: "inherit",
    };

    if (newType === "links" || newType === "support") {
      base.links = [
        { id: generateId("lnk"), label: "Sample Link", url: "/collections/all", newTab: false, enabled: true },
      ];
    } else if (newType === "custom_text") {
      base.body = "Special festive delivery available across all orders.";
    } else if (newType === "custom_image") {
      base.imageUrl = "";
      base.linkUrl = "/";
      base.alt = "Store graphic";
      base.width = 160;
      base.borderRadius = 8;
    } else if (newType === "brand") {
      base.showContact = true;
      base.showSocial = true;
    }

    setSections([...sections, base]);
  };

  const updateSection = (id, patch) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const duplicateSection = (sec) => {
    const clone = {
      ...sec,
      id: generateId("sec"),
      title: `${sec.title} (Copy)`,
      links: Array.isArray(sec.links)
        ? sec.links.map((l) => ({ ...l, id: generateId("lnk") }))
        : undefined,
    };
    setSections([...sections, clone]);
  };

  const deleteSection = (id) => {
    if (sections.length <= 1) return;
    setSections(sections.filter((s) => s.id !== id));
  };

  const move = (from, to) => setSections(reorderArray(sections, from, to));

  return (
    <div className="space-y-4">
      {/* Add New Section */}
      <div className="p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] space-y-2">
        <label htmlFor="ff-add-section-type" className="shopify-label mb-0">
          Add Footer Section
        </label>
        <div className="flex gap-2">
          <select
            id="ff-add-section-type"
            value={newType}
            onChange={(e) => setNewType(e.target.value)}
            className="shopify-select text-xs flex-1"
          >
            {SECTION_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addSection}
            className="btn-primary px-3 py-1.5 text-xs shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>

      {/* Ordered Sections List */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-[#1A1C1E]">
          Sections ({sections.length}) · Drag to reorder
        </div>

        {sections.map((sec, idx) => (
          <div
            key={sec.id}
            draggable
            onDragStart={() => setDragIdx(idx)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIdx !== null && dragIdx !== idx) move(dragIdx, idx);
              setDragIdx(null);
            }}
            onDragEnd={() => setDragIdx(null)}
            className={`p-2.5 rounded-lg border bg-[#FAFAFB] space-y-2 transition-colors ${
              dragIdx === idx ? "border-indigo-400 bg-indigo-50/40 opacity-75" : "border-[#E1E3E5]"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <GripVertical className="w-4 h-4 text-[#8C9196] cursor-grab shrink-0" />
              <input
                type="text"
                value={sec.title || ""}
                onChange={(e) => updateSection(sec.id, { title: e.target.value })}
                aria-label="Section title"
                className="shopify-input py-1 px-2 text-xs font-medium flex-1"
              />
              <button
                type="button"
                onClick={() => updateSection(sec.id, { enabled: sec.enabled === false })}
                title={sec.enabled === false ? "Show section" : "Hide section"}
                aria-label="Toggle section visibility"
                className="btn-ghost p-1"
              >
                {sec.enabled === false ? (
                  <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-indigo-600" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-semibold uppercase tracking-wide">
                {sec.type.replace("_", " ")}
              </span>

              <select
                value={sec.align || "inherit"}
                onChange={(e) => updateSection(sec.id, { align: e.target.value })}
                aria-label="Section alignment"
                className="text-[11px] border border-[#C9CCCF] rounded px-1.5 py-0.5 bg-white"
              >
                <option value="inherit">Align: Auto</option>
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => move(idx, idx - 1)}
                  title="Move up"
                  className="btn-ghost p-1"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === sections.length - 1}
                  onClick={() => move(idx, idx + 1)}
                  title="Move down"
                  className="btn-ghost p-1"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => duplicateSection(sec)}
                  title="Duplicate section"
                  className="btn-ghost p-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={sections.length <= 1}
                  onClick={() => deleteSection(sec.id)}
                  title="Delete section"
                  className="btn-ghost p-1 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {sec.type === "brand" && (
              <div className="flex items-center gap-3 pt-1 text-[11px] text-[#4A4E54]">
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sec.showContact !== false}
                    onChange={(e) => updateSection(sec.id, { showContact: e.target.checked })}
                    className="w-3.5 h-3.5 accent-indigo-600"
                  />
                  Include Contact
                </label>
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sec.showSocial !== false}
                    onChange={(e) => updateSection(sec.id, { showSocial: e.target.checked })}
                    className="w-3.5 h-3.5 accent-indigo-600"
                  />
                  Include Social
                </label>
              </div>
            )}

            {sec.type === "custom_text" && (
              <textarea
                rows={2}
                value={sec.body || ""}
                placeholder="Enter custom text..."
                onChange={(e) => updateSection(sec.id, { body: e.target.value })}
                className="shopify-input text-xs resize-none"
              />
            )}

            {sec.type === "custom_image" && (
              <div className="space-y-1.5 pt-1">
                <input
                  type="text"
                  value={sec.imageUrl || ""}
                  placeholder="https://example.com/banner.png"
                  onChange={(e) => {
                    const check = validateUrl(e.target.value, { allowEmpty: true });
                    setImgError((prev) => ({ ...prev, [sec.id]: check.ok ? null : check.error }));
                    if (check.ok) updateSection(sec.id, { imageUrl: check.value });
                  }}
                  className="shopify-input text-[11px]"
                />
                {imgError[sec.id] && (
                  <p className="text-[10px] text-rose-600">{imgError[sec.id]}</p>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={sec.linkUrl || ""}
                    placeholder="Link URL (optional)"
                    onChange={(e) => updateSection(sec.id, { linkUrl: e.target.value })}
                    className="shopify-input text-[11px]"
                  />
                  <input
                    type="number"
                    min="40"
                    max="320"
                    value={sec.width || 160}
                    onChange={(e) => updateSection(sec.id, { width: Number(e.target.value) })}
                    placeholder="Width px"
                    className="shopify-input text-[11px]"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
