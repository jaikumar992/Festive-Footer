import React from 'react';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { FONT_OPTIONS } from '../../data/defaultFooter';
import { ColorPicker } from './ColorPicker';

export function TypographyControls({ theme, onChange }) {
  const { text = {}, colors = {}, typography = {} } = theme;

  const updateText = (patch) => onChange({ ...theme, text: { ...text, ...patch } });
  const updateColors = (patch) => onChange({ ...theme, colors: { ...colors, ...patch } });
  const updateType = (patch) => onChange({ ...theme, typography: { ...typography, ...patch } });

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="ff-heading-text" className="shopify-label">
          Festive Heading
        </label>
        <input
          id="ff-heading-text"
          type="text"
          value={text.heading || ''}
          onChange={(e) => updateText({ heading: e.target.value })}
          placeholder="Shubh Deepavali — Festival of Lights"
          className="shopify-input"
        />
      </div>

      <div>
        <label htmlFor="ff-desc-text" className="shopify-label">
          Festive Description
        </label>
        <textarea
          id="ff-desc-text"
          rows={3}
          value={text.description || ''}
          onChange={(e) => updateText({ description: e.target.value })}
          placeholder="Warm festive wishes for your shoppers..."
          className="shopify-input resize-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ColorPicker
          id="ff-heading-color"
          label="Heading Color"
          value={colors.heading || '#FFFFFF'}
          onChange={(val) => updateColors({ heading: val })}
        />
        <ColorPicker
          id="ff-body-color"
          label="Body Text Color"
          value={colors.body || '#E5E7EB'}
          onChange={(val) => updateColors({ body: val })}
        />
      </div>

      <div>
        <label htmlFor="ff-font-family" className="shopify-label">
          Font Family
        </label>
        <select
          id="ff-font-family"
          value={typography.fontFamily || FONT_OPTIONS[0].value}
          onChange={(e) => updateType({ fontFamily: e.target.value })}
          className="shopify-select"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.label} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-head-size" className="text-[#4A4E54] font-medium">
              Heading Size
            </label>
            <span className="font-mono text-[#6D7175]">{typography.headingSize || 24}px</span>
          </div>
          <input
            id="ff-head-size"
            type="range"
            min="16"
            max="38"
            value={typography.headingSize || 24}
            onChange={(e) => updateType({ headingSize: Number(e.target.value) })}
            className="ff-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="ff-body-size" className="text-[#4A4E54] font-medium">
              Body Size
            </label>
            <span className="font-mono text-[#6D7175]">{typography.bodySize || 13}px</span>
          </div>
          <input
            id="ff-body-size"
            type="range"
            min="11"
            max="18"
            value={typography.bodySize || 13}
            onChange={(e) => updateType({ bodySize: Number(e.target.value) })}
            className="ff-range"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="ff-font-weight" className="shopify-label">
            Heading Weight
          </label>
          <select
            id="ff-font-weight"
            value={typography.headingWeight || 700}
            onChange={(e) => updateType({ headingWeight: Number(e.target.value) })}
            className="shopify-select text-xs"
          >
            <option value={400}>Regular (400)</option>
            <option value={500}>Medium (500)</option>
            <option value={600}>SemiBold (600)</option>
            <option value={700}>Bold (700)</option>
          </select>
        </div>

        <div>
          <span className="shopify-label">Text Alignment</span>
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#F1F2F4] rounded-lg">
            {[
              { id: 'left', icon: AlignLeft, label: 'Align left' },
              { id: 'center', icon: AlignCenter, label: 'Align center' },
              { id: 'right', icon: AlignRight, label: 'Align right' },
            ].map((item) => {
              const Icon = item.icon;
              const active = (typography.align || 'left') === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateType({ align: item.id })}
                  aria-label={item.label}
                  className={`flex items-center justify-center py-1.5 rounded-md transition-colors ${
                    active ? 'bg-white text-indigo-700 shadow-sm' : 'text-[#616569] hover:text-[#1A1C1E]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs mb-1">
          <label htmlFor="ff-letter-spacing" className="text-[#4A4E54] font-medium">
            Letter Spacing
          </label>
          <span className="font-mono text-[#6D7175]">{typography.letterSpacing ?? 0}px</span>
        </div>
        <input
          id="ff-letter-spacing"
          type="range"
          min="-0.5"
          max="2.5"
          step="0.1"
          value={typography.letterSpacing ?? 0}
          onChange={(e) => updateType({ letterSpacing: parseFloat(e.target.value) })}
          className="ff-range"
        />
      </div>
    </div>
  );
}
