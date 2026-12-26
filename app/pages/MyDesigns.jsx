import React, { useState } from 'react';
import { useNavigate } from "react-router";
import {
  Bookmark,
  Eye,
  SlidersHorizontal,
  Copy,
  Trash2,
  Check,
  Palette,
  Clock,
  Lock,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { getPlanById, formatSavedDesignLimit } from '../data/plans';
import { FooterRenderer } from '../components/footer/FooterRenderer';
import { ConfirmationModal } from '../components/ui/ConfirmationModal';
import { formatRelativeDate } from '../utils/helpers';

export function MyDesigns() {
  const navigate = useNavigate();
  const {
    savedDesigns,
    activeTheme,
    storeContent,
    currentPlan,
    canAccessTemplate,
    getRequiredPlanForTemplate,
    openUpgradeModal,
    openPreviewModal,
    openApplyModal,
    loadThemeIntoEditor,
    duplicateDesign,
    deleteDesign,
  } = useTheme();

  const [pendingDelete, setPendingDelete] = useState(null);

  const handleEdit = (design) => {
    if (!canAccessTemplate(design.theme?.id)) {
      const reqPlanId = getRequiredPlanForTemplate(design.theme?.id);
      const reqPlan = getPlanById(reqPlanId);
      openUpgradeModal({
        requiredPlan: reqPlanId,
        featureName: `${design.theme?.festivalName || 'Premium'} Template`,
        reason: `Your saved design "${design.name}" is preserved. Upgrade to ${reqPlan.name} (${reqPlan.priceLabel}${reqPlan.periodLabel}) to edit or apply it again.`,
      });
      return;
    }
    loadThemeIntoEditor(design.theme, {
      designId: design.designId,
      customTheme: design.theme,
      customContent: design.content || null,
      silent: true,
    });
    navigate('/app/customize');
  };

  const handleApply = (design) => {
    if (!canAccessTemplate(design.theme?.id)) {
      const reqPlanId = getRequiredPlanForTemplate(design.theme?.id);
      const reqPlan = getPlanById(reqPlanId);
      openUpgradeModal({
        requiredPlan: reqPlanId,
        featureName: `${design.theme?.festivalName || 'Premium'} Template`,
        reason: `Your saved design "${design.name}" is preserved. Upgrade to ${reqPlan.name} (${reqPlan.priceLabel}${reqPlan.periodLabel}) to apply it.`,
      });
      return;
    }
    openApplyModal(design.theme, design.content);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-semibold text-[#1A1C1E] tracking-tight">My Designs</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold">
              {savedDesigns.length} / {formatSavedDesignLimit(currentPlan.savedDesignLimit)} · {currentPlan.name}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#616569]">
            Manage your customized festive footer designs saved locally in your browser.
          </p>
        </div>
        <button type="button" onClick={() => navigate('/app/themes')} className="btn-primary">
          <Palette className="w-4 h-4" />
          Browse Templates
        </button>
      </div>

      {!savedDesigns.length ? (
        <div className="shopify-card p-12 text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
            <Bookmark className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-[#1A1C1E]">No saved designs yet</h2>
          <p className="mt-1 text-sm text-[#616569] max-w-md mx-auto">
            Open any festive template in the Customize Footer editor, tweak its colors, decorations, or layout, and click Save Design to keep it here.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button type="button" onClick={() => navigate('/app/themes')} className="btn-secondary">
              Browse Themes
            </button>
            <button type="button" onClick={() => navigate('/app/customize')} className="btn-primary">
              <SlidersHorizontal className="w-4 h-4" />
              Open Editor
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {savedDesigns.map((design) => {
            const isApplied =
              activeTheme.id === design.theme?.id &&
              activeTheme.text?.heading === design.theme?.text?.heading &&
              activeTheme.background?.color === design.theme?.background?.color &&
              activeTheme.background?.gradientStart === design.theme?.background?.gradientStart &&
              (!design.content?.brand?.name ||
                activeTheme.customContent?.brand?.name === design.content.brand.name ||
                storeContent.storeName === design.content.brand.name);

            return (
              <article
                key={design.designId}
                className="shopify-card overflow-hidden flex flex-col hover:shadow-card-hover transition-shadow"
              >
                <div className="relative border-b border-[#E1E3E5] group">
                  <div className="pointer-events-none select-none">
                    <FooterRenderer
                      theme={design.theme}
                      content={design.content}
                      storeContent={storeContent}
                      animationsEnabledGlobal={false}
                      compact
                    />
                  </div>
                  {isApplied && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-semibold shadow-sm">
                      <Check className="w-3 h-3" />
                      Active
                    </span>
                  )}
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[#1A1C1E] truncate">
                      {design.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-[#616569]">
                      <span className="px-2 py-0.5 rounded bg-[#F1F2F4] font-medium">
                        {design.theme.festivalName}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatRelativeDate(design.updatedAt || design.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#F1F2F4] flex flex-col gap-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleApply(design)}
                        className="btn-primary px-2.5 py-1.5 text-xs"
                      >
                        {!canAccessTemplate(design.theme?.id) ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          <Check className="w-3.5 h-3.5" />
                        )}
                        {!canAccessTemplate(design.theme?.id) ? 'Unlock' : 'Apply Theme'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(design)}
                        className="btn-secondary px-2.5 py-1.5 text-xs"
                      >
                        {!canAccessTemplate(design.theme?.id) ? (
                          <Lock className="w-3.5 h-3.5 text-[#6D7175]" />
                        ) : (
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                        )}
                        Edit
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openPreviewModal(design.theme, design.content)}
                        className="btn-ghost px-2 py-1.5 text-xs justify-center border border-[#E1E3E5]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateDesign(design)}
                        className="btn-ghost px-2 py-1.5 text-xs justify-center border border-[#E1E3E5]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(design)}
                        className="btn-ghost px-2 py-1.5 text-xs justify-center text-rose-600 hover:bg-rose-50 hover:text-rose-700 border border-[#E1E3E5]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmationModal
        open={Boolean(pendingDelete)}
        title="Delete Saved Design?"
        description={
          pendingDelete
            ? `Permanently remove "${pendingDelete.name}" from My Designs? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Design"
        cancelLabel="Keep Design"
        variant="danger"
        onConfirm={() => {
          if (pendingDelete) deleteDesign(pendingDelete.designId);
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
