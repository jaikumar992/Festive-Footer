import React, { useState, useEffect } from 'react';
import { isValidHex, normalizeHex } from '../../utils/helpers';

export function ColorPicker({ label, value = '#111827', onChange, id }) {
  const safeValue = normalizeHex(value, '#111827');
  const [textVal, setTextVal] = useState(value || safeValue);

  useEffect(() => {
    setTextVal(value || safeValue);
  }, [value, safeValue]);

  const inputId = id || `color-${label.toLowerCase().replace(/\s+/g, '-')}`;

  const handleTextChange = (e) => {
    const raw = e.target.value;
    setTextVal(raw);
    if (isValidHex(raw)) {
      onChange(raw);
    }
  };

  const handleBlur = () => {
    if (!isValidHex(textVal)) {
      setTextVal(safeValue);
    }
  };

  return (
    <div>
      <label htmlFor={inputId} className="shopify-label">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <div className="relative w-9 h-9 rounded-lg border border-[#C9CCCF] overflow-hidden shrink-0 shadow-sm">
          <input
            type="color"
            value={safeValue.length === 7 ? safeValue : '#111827'}
            onChange={(e) => {
              setTextVal(e.target.value);
              onChange(e.target.value);
            }}
            aria-label={`${label} color swatch`}
            className="absolute -inset-2 w-14 h-14 cursor-pointer border-0"
          />
        </div>
        <input
          id={inputId}
          type="text"
          value={textVal}
          onChange={handleTextChange}
          onBlur={handleBlur}
          placeholder="#111827"
          className="shopify-input font-mono text-xs uppercase"
        />
      </div>
    </div>
  );
}
