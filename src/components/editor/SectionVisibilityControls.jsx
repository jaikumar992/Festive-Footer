import React from 'react';

const SECTIONS = [
  { key: 'greeting', label: 'Festive Greeting', desc: 'Headline title inside the brand column' },
  { key: 'description', label: 'Festive Description', desc: 'Short seasonal greeting message' },
  { key: 'decorations', label: 'Decorative Elements', desc: 'SVG motifs, patterns & top border' },
  { key: 'socialIcons', label: 'Social Media Icons', desc: 'Instagram, Facebook, X, YouTube & Pinterest' },
  { key: 'newsletter', label: 'Newsletter Section', desc: 'Mock email signup box & button' },
  { key: 'paymentIcons', label: 'Payment Method Icons', desc: 'Visa, Mastercard, Amex, PayPal, Shop & Apple Pay' },
];

export function SectionVisibilityControls({ theme, onChange }) {
  const visibility = theme.visibility || {};

  const toggle = (key) => {
    onChange({
      ...theme,
      visibility: {
        ...visibility,
        [key]: visibility[key] === false ? true : false,
      },
    });
  };

  return (
    <div className="space-y-2.5">
      {SECTIONS.map((sec) => {
        const checked = visibility[sec.key] !== false;
        return (
          <label
            key={sec.key}
            className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-[#E1E3E5] bg-[#FAFAFB] hover:bg-[#F1F2F4] transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#1A1C1E]">{sec.label}</div>
              <div className="text-[11px] text-[#616569] truncate">{sec.desc}</div>
            </div>
            <input
              type="checkbox"
              checked={checked}
              onChange={() => toggle(sec.key)}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer shrink-0"
            />
          </label>
        );
      })}
      <p className="text-[11px] text-[#6D7175] pt-1">
        Required policy links and business copyright information remain visible for store compliance.
      </p>
    </div>
  );
}
