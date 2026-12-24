import React from 'react';
import { ThemeCard } from './ThemeCard';
import { SearchX } from 'lucide-react';

export function ThemeGallery({
  themes,
  activeThemeId,
  getTemplateConfig,
  canAccessTemplate,
  getRequiredPlanForTemplate,
  storeContent,
  onPreview,
  onSelect,
  onCustomize,
  onClearFilters,
}) {
  if (!themes.length) {
    return (
      <div className="shopify-card p-12 text-center">
        <div className="w-12 h-12 mx-auto rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
          <SearchX className="w-6 h-6" />
        </div>
        <h3 className="text-base font-semibold text-[#1A1C1E]">No matching templates found</h3>
        <p className="mt-1 text-sm text-[#616569]">
          Try searching another festival name or switching back to All Themes.
        </p>
        {onClearFilters && (
          <button type="button" onClick={onClearFilters} className="btn-secondary mt-4">
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {themes.map((theme) => {
        const cfg = getTemplateConfig ? getTemplateConfig(theme.id) : null;
        const isLocked = canAccessTemplate ? !canAccessTemplate(theme.id) : false;
        const requiredPlan = getRequiredPlanForTemplate ? getRequiredPlanForTemplate(theme.id) : 'free';
        return (
          <ThemeCard
            key={theme.id}
            theme={cfg ? cfg.theme : theme}
            content={cfg ? cfg.content : undefined}
            isActive={theme.id === activeThemeId}
            isLocked={isLocked}
            requiredPlan={requiredPlan}
            storeContent={storeContent}
            onPreview={onPreview}
            onSelect={onSelect}
            onCustomize={onCustomize}
          />
        );
      })}
    </div>
  );
}
