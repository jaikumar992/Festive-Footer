import React, { useState } from 'react';
import { useNavigate } from "react-router";
import {
  Palette,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Eye,
  Clock,
  ArrowRight,
  Bookmark,
  CheckCircle2,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { FooterRenderer } from '../components/footer/FooterRenderer';
import { ConfirmationModal } from '../components/ui/ConfirmationModal';
import { formatRelativeDate } from '../utils/helpers';

export function Dashboard() {
  const navigate = useNavigate();
  const {
    themes,
    activeTheme,
    activeContent,
    getTemplateConfig,
    recentThemes,
    savedDesigns,
    settings,
    storeContent,
    themeEditorUrl,
    currentPlan,
    hasFeature,
    openPreviewModal,
    openApplyModal,
    loadThemeIntoEditor,
    resetToOriginalFooter,
  } = useTheme();

  const [resetOpen, setResetOpen] = useState(false);

  const handleCustomizeActive = () => {
    loadThemeIntoEditor(activeTheme, { silent: true });
    navigate('/app/customize');
  };

  const handleSelectRecent = (theme) => {
    loadThemeIntoEditor(theme, { silent: true });
    navigate('/app/customize');
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1C1E] tracking-tight">
            Welcome to Festive Footer
          </h1>
          <p className="mt-1 text-sm text-[#616569]">
            Keep <span className="font-medium text-[#202223]">{settings.demoStoreName}</span> ready for every festival, holiday, and seasonal shopping event.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {themeEditorUrl && (
            <a
              href={themeEditorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Enable in Theme Editor
            </a>
          )}
          <button
            type="button"
            onClick={() => navigate('/app/themes')}
            className="btn-secondary"
          >
            <Palette className="w-4 h-4 text-indigo-600" />
            Browse Themes
          </button>
          <button
            type="button"
            onClick={handleCustomizeActive}
            className="btn-primary"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Customize Footer
          </button>
        </div>
      </div>

      {/* Focused Footer Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="shopify-card p-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-medium text-[#616569]">Active Footer Theme</div>
            <div className="mt-1.5 text-lg font-semibold text-[#1A1C1E] truncate">
              {activeTheme.festivalName}
            </div>
            <div className="mt-0.5 text-xs text-[#6D7175] truncate">
              {activeTheme.templateName}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="shopify-card p-5 flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-[#616569]">Available Templates</div>
            <div className="mt-1.5 text-lg font-semibold text-[#1A1C1E]">
              {themes.length} Festive Themes
            </div>
            <div className="mt-0.5 text-xs text-indigo-700 font-medium">
              {Math.min(currentPlan.templateLimit, themes.length)} unlocked on {currentPlan.name}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="shopify-card p-5 flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-[#616569]">Saved Custom Designs</div>
            <div className="mt-1.5 text-lg font-semibold text-[#1A1C1E]">
              {savedDesigns.length} {savedDesigns.length === 1 ? 'Design' : 'Designs'}
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/designs')}
              className="mt-0.5 text-xs text-indigo-700 hover:underline font-medium inline-flex items-center gap-1"
            >
              View My Designs <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Bookmark className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Large Active Footer Preview Card */}
      <section className="shopify-card overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#E1E3E5] flex flex-wrap items-center justify-between gap-3 bg-white">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Active on Demo Storefront
              </span>
              {activeTheme.appliedAt && (
                <span className="text-[11px] text-[#6D7175]">
                  Updated {formatRelativeDate(activeTheme.appliedAt)}
                </span>
              )}
            </div>
            <h2 className="mt-1.5 text-base font-semibold text-[#1A1C1E]">
              {activeTheme.festivalName} — {activeTheme.templateName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openPreviewModal(activeTheme, activeContent)}
              className="btn-secondary text-xs px-3 py-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              Full Preview
            </button>
            <button
              type="button"
              onClick={handleCustomizeActive}
              className="btn-primary text-xs px-3 py-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Customize
            </button>
            <button
              type="button"
              onClick={() => setResetOpen(true)}
              className="btn-secondary text-xs px-3 py-1.5 text-[#616569] hover:text-rose-700 hover:border-rose-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Original Footer
            </button>
          </div>
        </div>

        {/* Live Rendered Footer */}
        <div className="p-4 sm:p-6 bg-[#F1F2F4]">
          <div className="rounded-xl overflow-hidden shadow-card-hover border border-[#D2D5D8] bg-white">
            <div className="px-4 py-2 bg-[#FAFAFB] border-b border-[#E1E3E5] flex items-center justify-between text-[11px] text-[#6D7175]">
              <span>Storefront Footer Preview</span>
              <span className="font-mono">{settings.demoStoreName}</span>
            </div>
            <FooterRenderer
              theme={activeTheme}
              content={activeContent}
              storeContent={storeContent}
              animationsEnabledGlobal={settings.animationsEnabledGlobal}
              showBranding={!hasFeature('removeBranding')}
            />
          </div>
        </div>
      </section>

      {/* Recently Used Themes */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#6D7175]" />
            <h2 className="text-base font-semibold text-[#1A1C1E]">Recently Used Themes</h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/app/themes')}
            className="text-xs font-medium text-indigo-700 hover:text-indigo-800 inline-flex items-center gap-1"
          >
            Browse all {themes.length} themes
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentThemes.slice(0, 3).map((theme) => {
            const isActive = theme.id === activeTheme.id;
            const cfg = getTemplateConfig(theme.id);
            return (
              <div
                key={theme.id}
                className="shopify-card overflow-hidden flex flex-col hover:shadow-card-hover transition-shadow"
              >
                <div className="relative border-b border-[#E1E3E5] pointer-events-none select-none">
                  <FooterRenderer
                    theme={cfg.theme}
                    content={cfg.content}
                    storeContent={storeContent}
                    animationsEnabledGlobal={false}
                    compact
                  />
                  {isActive && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-semibold">
                      Active
                    </span>
                  )}
                </div>
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#1A1C1E] truncate">
                      {theme.festivalName}
                    </div>
                    <div className="text-xs text-[#616569] truncate">
                      {theme.templateName}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openApplyModal(cfg.theme, cfg.content)}
                      className="btn-secondary px-2.5 py-1.5 text-xs"
                    >
                      Apply
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectRecent(cfg.theme)}
                      className="btn-primary px-2.5 py-1.5 text-xs"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset to Original Footer Confirmation */}
      <ConfirmationModal
        open={resetOpen}
        title="Reset to Original Footer?"
        description="This will remove the active festival styling from your demo storefront and restore the classic minimal store footer."
        confirmLabel="Restore Original Footer"
        cancelLabel="Keep Current Theme"
        variant="warning"
        onConfirm={async () => {
          setResetOpen(false);
          await resetToOriginalFooter();
        }}
        onCancel={() => setResetOpen(false)}
      />
    </div>
  );
}
