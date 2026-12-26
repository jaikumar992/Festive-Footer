import React, { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  Copy,
  GripVertical,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import { generateId, reorderArray, validateUrl } from "../../utils/helpers";

export function NavigationControls({ content, onChange, focusSectionId = null }) {
  const sections = Array.isArray(content.sections) ? content.sections : [];
  const linkSections = sections.filter((s) => s.type === "links" || s.type === "support");

  const [activeSecId, setActiveSecId] = useState(
    focusSectionId && linkSections.some((s) => s.id === focusSectionId)
      ? focusSectionId
      : linkSections[0]?.id || "",
  );
  const [dragIdx, setDragIdx] = useState(null);
  const [urlErrors, setUrlErrors] = useState({});

  useEffect(() => {
    if (focusSectionId && linkSections.some((s) => s.id === focusSectionId)) {
      setActiveSecId(focusSectionId);
    } else if (!linkSections.some((s) => s.id === activeSecId) && linkSections[0]) {
      setActiveSecId(linkSections[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusSectionId, linkSections.length]);

  const activeSection = linkSections.find((s) => s.id === activeSecId) || linkSections[0];

  const updateSection = (secId, updater) => {
    onChange({
      ...content,
      sections: sections.map((s) => (s.id === secId ? updater(s) : s)),
    });
  };

  if (!activeSection) {
    return (
      <div className="p-4 text-center rounded-lg border border-dashed border-[#C9CCCF] text-xs text-[#616569]">
        No navigation link sections yet. Add a <strong>Navigation Links</strong> or{" "}
        <strong>Customer Support</strong> section in <strong>Footer Sections</strong>.
      </div>
    );
  }

  const links = activeSection.links || [];

  const addLink = () => {
    const nextLink = {
      id: generateId("lnk"),
      label: "New Link",
      url: "/collections/all",
      newTab: false,
      enabled: true,
    };
    updateSection(activeSection.id, (s) => ({ ...s, links: [...(s.links || []), nextLink] }));
  };

  const updateLink = (linkId, patch) => {
    updateSection(activeSection.id, (s) => ({
      ...s,
      links: (s.links || []).map((l) => (l.id === linkId ? { ...l, ...patch } : l)),
    }));
  };

  const duplicateLink = (link) => {
    const copy = { ...link, id: generateId("lnk"), label: `${link.label} (Copy)` };
    updateSection(activeSection.id, (s) => ({ ...s, links: [...(s.links || []), copy] }));
  };

  const deleteLink = (linkId) => {
    updateSection(activeSection.id, (s) => ({
      ...s,
      links: (s.links || []).filter((l) => l.id !== linkId),
    }));
  };

  const moveLink = (from, to) => {
    updateSection(activeSection.id, (s) => ({
      ...s,
      links: reorderArray(s.links || [], from, to),
    }));
  };

  return (
    <div className="space-y-4">
      {/* Section selector tabs */}
      <div>
        <label htmlFor="ff-nav-section-select" className="shopify-label">
          Editing Menu Section
        </label>
        <select
          id="ff-nav-section-select"
          value={activeSection.id}
          onChange={(e) => setActiveSecId(e.target.value)}
          className="shopify-select text-xs font-medium"
        >
          {linkSections.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title} ({(s.links || []).length} links)
            </option>
          ))}
        </select>
      </div>

      {/* Section Title */}
      <div>
        <label htmlFor="ff-nav-sec-title" className="shopify-label">
          Section Heading
        </label>
        <input
          id="ff-nav-sec-title"
          type="text"
          value={activeSection.title || ""}
          onChange={(e) =>
            updateSection(activeSection.id, (s) => ({ ...s, title: e.target.value }))
          }
          className="shopify-input text-xs"
        />
      </div>

      {activeSection.type === "support" && (
        <div>
          <label htmlFor="ff-nav-support-note" className="shopify-label">
            Customer Care Note (optional)
          </label>
          <input
            id="ff-nav-support-note"
            type="text"
            value={activeSection.supportText || ""}
            placeholder="We reply within 24 hours."
            onChange={(e) =>
              updateSection(activeSection.id, (s) => ({ ...s, supportText: e.target.value }))
            }
            className="shopify-input text-xs"
          />
        </div>
      )}

      {/* Drag-and-drop Links List */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#1A1C1E]">
            Links ({links.length}) · Drag to reorder
          </span>
          <button
            type="button"
            onClick={addLink}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Link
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
                if (dragIdx !== null && dragIdx !== idx) moveLink(dragIdx, idx);
                setDragIdx(null);
              }}
              onDragEnd={() => setDragIdx(null)}
              className={`p-2.5 rounded-lg border bg-[#FAFAFB] space-y-2 transition-colors ${
                dragIdx === idx ? "border-indigo-400 bg-indigo-50/40 opacity-75" : "border-[#E1E3E5]"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <GripVertical
                  className="w-4 h-4 text-[#8C9196] cursor-grab shrink-0"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateLink(link.id, { label: e.target.value })}
                  aria-label="Link label"
                  placeholder="Link Label"
                  className="shopify-input py-1 px-2 text-xs flex-1"
                />
                <button
                  type="button"
                  onClick={() => updateLink(link.id, { enabled: link.enabled === false })}
                  title={link.enabled === false ? "Show link" : "Hide link"}
                  aria-label="Toggle link visibility"
                  className="btn-ghost p-1"
                >
                  {link.enabled === false ? (
                    <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <Eye className="w-3.5 h-3.5 text-indigo-600" />
                  )}
                </button>
              </div>

              <div>
                <input
                  type="text"
                  value={link.url || ""}
                  onChange={(e) => {
                    const raw = e.target.value;
                    const check = validateUrl(raw, { allowEmpty: true, allowMailTel: true });
                    setUrlErrors((prev) => ({ ...prev, [link.id]: check.ok ? null : check.error }));
                    if (check.ok) updateLink(link.id, { url: check.value });
                  }}
                  aria-label="Destination URL"
                  placeholder="/collections/all or https://..."
                  className="shopify-input py-1 px-2 text-[11px] font-mono"
                />
                {urlErrors[link.id] && (
                  <p className="text-[10px] text-rose-600 mt-0.5">{urlErrors[link.id]}</p>
                )}
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-1.5 text-[11px] text-[#4A4E54] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(link.newTab)}
                    onChange={(e) => updateLink(link.id, { newTab: e.target.checked })}
                    className="w-3.5 h-3.5 accent-indigo-600"
                  />
                  <ExternalLink className="w-3 h-3" />
                  New tab
                </label>

                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveLink(idx, idx - 1)}
                    title="Move up"
                    aria-label="Move link up"
                    className="btn-ghost p-1"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === links.length - 1}
                    onClick={() => moveLink(idx, idx + 1)}
                    title="Move down"
                    aria-label="Move link down"
                    className="btn-ghost p-1"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateLink(link)}
                    title="Duplicate link"
                    aria-label="Duplicate link"
                    className="btn-ghost p-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteLink(link.id)}
                    title="Delete link"
                    aria-label="Delete link"
                    className="btn-ghost p-1 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
