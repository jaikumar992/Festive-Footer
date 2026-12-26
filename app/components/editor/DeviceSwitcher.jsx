import React from 'react';
import { Monitor, Tablet, Smartphone, Layout } from 'lucide-react';

const DEVICES = [
  { id: 'desktop', label: 'Desktop', meta: '1440px', icon: Monitor },
  { id: 'tablet', label: 'Tablet', meta: '768px', icon: Tablet },
  { id: 'mobile', label: 'Mobile', meta: '375px', icon: Smartphone },
  { id: 'storefront', label: 'Storefront', meta: 'Full', icon: Layout },
];

export function DeviceSwitcher({ value, onChange }) {
  return (
    <div className="inline-flex items-center p-1 bg-[#F1F2F4] rounded-lg border border-[#E1E3E5]">
      {DEVICES.map((d) => {
        const Icon = d.icon;
        const active = value === d.id;
        return (
          <button
            key={d.id}
            type="button"
            onClick={() => onChange(d.id)}
            title={`${d.label} (${d.meta})`}
            aria-label={`Switch preview to ${d.label}`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
              active
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-[#616569] hover:text-[#1A1C1E]'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{d.label}</span>
          </button>
        );
      })}
    </div>
  );
}
