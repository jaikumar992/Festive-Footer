import React, { useEffect, useState } from 'react';
import { X, Monitor, Tablet, Smartphone, Layout, Sparkles, Lock } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getPlanById } from '../../data/plans';
import { LivePreview } from '../editor/LivePreview';

export function PreviewModal() {
  const {
    previewModal,
    closePreviewModal,
    openApplyModal,
    storeContent,
    settings,
    canAccessTemplate,
    getRequiredPlanForTemplate,
    openUpgradeModal,
    hasFeature,
  } = useTheme();
  const [device, setDevice] = useState('storefront');

  useEffect(() => {
    if (!previewModal.open) return;
    setDevice('storefront');
    const onKey = (e) => {
      if (e.key === 'Escape') closePreviewModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewModal.open, closePreviewModal]);

  if (!previewModal.open || !previewModal.theme) return null;

  const { theme } = previewModal;
  const isLocked = !canAccessTemplate(theme.id);
  const reqPlanId = getRequiredPlanForTemplate(theme.id);
  const reqPlan = getPlanById(reqPlanId);

  const deviceOptions = [
    { id: 'storefront', label: 'Full Storefront', icon: Layout },
    { id: 'desktop', label: 'Desktop', icon: Monitor },
    { id: 'tablet', label: 'Tablet', icon: Tablet },
    { id: 'mobile', label: 'Mobile', icon: Smartphone },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-900/65 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${theme.templateName}`}
    >
      <div className="flex flex-col flex-1 w-full max-w-[1440px] mx-auto bg-white rounded-2xl border border-[#E1E3E5] shadow-modal overflow-hidden">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#E1E3E5] bg-white">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <h2 className="text-sm sm:text-base font-semibold text-[#1A1C1E] truncate">
                {theme.festivalName} — {theme.templateName}
              </h2>
              {isLocked && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-semibold shrink-0">
                  <Lock className="w-2.5 h-2.5" />
                  {reqPlan.name} Required
                </span>
              )}
            </div>
            <p className="text-xs text-[#616569]">
              Demo storefront preview ({storeContent.storeName})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center p-1 bg-[#F1F2F4] rounded-lg">
              {deviceOptions.map((opt) => {
                const Icon = opt.icon;
                const active = device === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDevice(opt.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                      active
                        ? 'bg-white text-indigo-700 shadow-sm'
                        : 'text-[#616569] hover:text-[#1A1C1E]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                closePreviewModal();
                if (isLocked) {
                  openUpgradeModal({
                    requiredPlan: reqPlanId,
                    featureName: `${theme.festivalName} Template`,
                    reason: `Applying the "${theme.festivalName}" template requires the ${reqPlan.name} plan (${reqPlan.priceLabel}${reqPlan.periodLabel}).`,
                  });
                } else {
                  openApplyModal(theme, previewModal.content);
                }
              }}
              className="btn-primary text-xs px-3 py-1.5"
            >
              {isLocked && <Lock className="w-3.5 h-3.5" />}
              {isLocked ? `Upgrade to ${reqPlan.name}` : 'Apply Theme'}
            </button>

            <button
              type="button"
              onClick={closePreviewModal}
              aria-label="Close preview"
              className="btn-ghost p-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Preview Canvas */}
        <div className="flex-1 overflow-auto bg-[#F1F2F4] p-4 sm:p-6">
          <LivePreview
            theme={theme}
            content={previewModal.content}
            device={device}
            storeContent={storeContent}
            animationsEnabledGlobal={settings.animationsEnabledGlobal}
            showBranding={!hasFeature('removeBranding')}
            autoFit
          />
        </div>
      </div>
    </div>
  );
}
