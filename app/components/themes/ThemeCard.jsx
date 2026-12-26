import React from 'react';
import { Eye, SlidersHorizontal, Check, Sparkles, Lock } from 'lucide-react';
import { FooterRenderer } from '../footer/FooterRenderer';

export function ThemeCard({
  theme,
  content,
  isActive,
  isLocked = false,
  requiredPlan = 'free',
  storeContent,
  onPreview,
  onSelect,
  onCustomize,
}) {
  const planBadgeLabel = requiredPlan === 'pro' ? 'Pro' : requiredPlan === 'basic' ? 'Basic' : null;

  return (
    <article
      className={`shopify-card overflow-hidden flex flex-col transition-all duration-200 hover:shadow-card-hover ${
        isActive ? 'ring-2 ring-indigo-500 border-indigo-400' : 'hover:border-[#C9CCCF]'
      }`}
    >
      {/* Rendered Live Footer Thumbnail */}
      <div className="relative bg-slate-100 border-b border-[#E1E3E5] overflow-hidden group">
        <div className="pointer-events-none select-none">
          <FooterRenderer
            theme={theme}
            content={content}
            storeContent={storeContent}
            animationsEnabledGlobal={false}
            compact
          />
        </div>

        {/* Active badge */}
        {isActive && (
          <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-semibold shadow-sm">
            <Check className="w-3 h-3" />
            Active Theme
          </div>
        )}

        {/* Lock badge for restricted templates */}
        {isLocked && planBadgeLabel && (
          <div
            className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-white text-[11px] font-semibold shadow-sm ${
              requiredPlan === 'pro' ? 'bg-slate-900/90' : 'bg-indigo-600/95'
            }`}
          >
            <Lock className="w-3 h-3" />
            {planBadgeLabel}
          </div>
        )}

        {/* Quick hover preview button */}
        <button
          type="button"
          onClick={() => onPreview(theme)}
          className="absolute inset-0 flex items-center justify-center bg-slate-900/0 group-hover:bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-all focus:opacity-100 focus:bg-slate-900/35"
          aria-label={`Preview ${theme.festivalName} template`}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#1A1C1E] text-xs font-semibold shadow-md">
            <Eye className="w-3.5 h-3.5 text-indigo-600" />
            Quick Preview
          </span>
        </button>
      </div>

      {/* Metadata & Actions */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-[#1A1C1E] truncate">
                {theme.festivalName}
              </h3>
              <p className="text-xs text-[#616569] truncate mt-0.5">
                {theme.templateName}
              </p>
            </div>
            <div className="flex -space-x-1 shrink-0 pt-0.5" title="Color palette">
              {(theme.swatchColors || []).map((hex, i) => (
                <span
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F1F2F4] text-[#4A4E54] text-[11px] font-medium">
              {theme.category}
            </span>
            {theme.animation?.enabled && theme.animation?.type !== 'none' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-medium">
                <Sparkles className="w-2.5 h-2.5" />
                Animated
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-[#F1F2F4]">
          <button
            type="button"
            onClick={() => onPreview(theme)}
            className="btn-secondary px-2 py-1.5 text-xs"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            onClick={() => onSelect(theme)}
            className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isActive
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : isLocked
                  ? 'bg-[#F1F2F4] hover:bg-indigo-50 text-[#4A4E54] hover:text-indigo-700 border border-[#D2D5D8]'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
            }`}
          >
            {isLocked ? <Lock className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
            <span>{isActive ? 'Active' : isLocked ? 'Unlock' : 'Select'}</span>
          </button>
          <button
            type="button"
            onClick={() => onCustomize(theme)}
            className="btn-secondary px-2 py-1.5 text-xs"
          >
            {isLocked ? <Lock className="w-3.5 h-3.5 text-[#6D7175]" /> : <SlidersHorizontal className="w-3.5 h-3.5" />}
            <span>Edit</span>
          </button>
        </div>
      </div>
    </article>
  );
}
