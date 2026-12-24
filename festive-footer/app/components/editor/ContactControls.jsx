import React, { useState } from "react";
import { validateUrl } from "../../utils/helpers";
import { ColorPicker } from "./ColorPicker";

const CONTACT_FIELDS = [
  { key: "email", label: "Email Address (mailto:)", placeholder: "hello@yourstore.com" },
  { key: "phone", label: "Phone Number (tel:)", placeholder: "+1 (555) 234-8910" },
  { key: "whatsapp", label: "WhatsApp Number", placeholder: "+15552348910" },
  { key: "address", label: "Business Address", placeholder: "742 Market St, San Francisco, CA" },
  { key: "mapsUrl", label: "Google Maps URL", placeholder: "https://maps.google.com/?q=...", isUrl: true },
  { key: "hours", label: "Working Hours", placeholder: "Mon–Sat, 9:00 AM – 6:00 PM" },
];

export function ContactControls({ content, onChange }) {
  const contact = content.contact || {};
  const [mapsError, setMapsError] = useState(null);

  const update = (patch) => onChange({ ...content, contact: { ...contact, ...patch } });
  const updateField = (key, patch) => {
    update({ [key]: { ...(contact[key] || {}), ...patch } });
  };

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#F6F6F7] border border-[#E1E3E5] cursor-pointer">
        <div>
          <div className="text-xs font-semibold text-[#1A1C1E]">Show Contact Information</div>
          <div className="text-[11px] text-[#616569]">Email, phone, WhatsApp, address & hours</div>
        </div>
        <input
          type="checkbox"
          checked={contact.enabled !== false}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />
      </label>

      <div className={contact.enabled === false ? "opacity-50 pointer-events-none space-y-3" : "space-y-3"}>
        {CONTACT_FIELDS.map((field) => {
          const item = contact[field.key] || { enabled: false, value: "" };
          return (
            <div key={field.key} className="p-2.5 rounded-lg border border-[#E1E3E5] bg-[#FAFAFB] space-y-2">
              <label className="flex items-center justify-between gap-2 cursor-pointer">
                <span className="text-xs font-semibold text-[#1A1C1E]">{field.label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(item.enabled)}
                  onChange={(e) => updateField(field.key, { enabled: e.target.checked })}
                  className="w-4 h-4 accent-indigo-600 cursor-pointer"
                />
              </label>
              <input
                type="text"
                value={item.value || ""}
                placeholder={field.placeholder}
                onChange={(e) => {
                  const val = e.target.value;
                  if (field.isUrl) {
                    const check = validateUrl(val, { allowEmpty: true });
                    setMapsError(check.ok ? null : check.error);
                    if (check.ok) updateField(field.key, { value: check.value });
                  } else {
                    updateField(field.key, { value: val });
                  }
                }}
                className="shopify-input text-xs"
              />
              {field.isUrl && mapsError && (
                <p className="text-[11px] text-rose-600">{mapsError}</p>
              )}
            </div>
          );
        })}

        <div className="pt-2 border-t border-[#F1F2F4] grid grid-cols-2 gap-3">
          <ColorPicker
            id="ff-contact-icon-color"
            label="Icon Color"
            value={contact.iconColor || "#FDE68A"}
            onChange={(val) => update({ iconColor: val })}
          />
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="ff-contact-icon-size" className="text-[#4A4E54] font-medium">
                Icon Size
              </label>
              <span className="font-mono text-[#6D7175]">{contact.iconSize || 14}px</span>
            </div>
            <input
              id="ff-contact-icon-size"
              type="range"
              min="11"
              max="22"
              value={contact.iconSize || 14}
              onChange={(e) => update({ iconSize: Number(e.target.value) })}
              className="ff-range"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
