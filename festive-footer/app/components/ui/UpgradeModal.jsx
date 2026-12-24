import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { X, Lock, Check, Crown, Info } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { getPlanById } from "../../data/plans";

export function UpgradeModal() {
  const navigate = useNavigate();
  const { upgradeModal, closeUpgradeModal, changePlan, currentPlan } = useTheme();

  useEffect(() => {
    if (!upgradeModal.open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeUpgradeModal();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [upgradeModal.open, closeUpgradeModal]);

  if (!upgradeModal.open) return null;

  const targetPlan = getPlanById(upgradeModal.requiredPlan);
  const title = upgradeModal.featureName
    ? `Unlock ${upgradeModal.featureName}`
    : `Upgrade to ${targetPlan.name}`;

  const handleSwitchDemoPlan = () => {
    changePlan(targetPlan.id);
    closeUpgradeModal();
  };

  const handleViewPricing = () => {
    closeUpgradeModal();
    navigate("/app/pricing");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ff-upgrade-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeUpgradeModal();
      }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E1E3E5] shadow-modal overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-6 pt-5 pb-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              {targetPlan.id === "pro" ? (
                <Crown className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5" />
              )}
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-semibold uppercase tracking-wide mb-1">
                {targetPlan.name} Plan Required
              </div>
              <h3 id="ff-upgrade-modal-title" className="text-base font-semibold text-[#1A1C1E]">
                {title}
              </h3>
              <p className="mt-1 text-sm text-[#616569] leading-relaxed">
                {upgradeModal.reason ||
                  `This feature is included in the ${targetPlan.name} plan (${targetPlan.priceLabel}${targetPlan.periodLabel}). You are currently on ${currentPlan.name}.`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeUpgradeModal}
            aria-label="Close upgrade modal"
            className="btn-ghost p-1.5 -mr-1.5 -mt-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Highlights */}
        <div className="px-6 py-2 space-y-3">
          <div className="rounded-xl border border-[#E1E3E5] bg-[#FAFAFB] p-3.5">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-sm font-semibold text-[#1A1C1E]">
                {targetPlan.name}
              </span>
              <span className="text-sm font-semibold text-indigo-700">
                {targetPlan.priceLabel}
                <span className="text-xs font-normal text-[#616569]">
                  {targetPlan.periodLabel}
                </span>
              </span>
            </div>
            <ul className="space-y-1.5">
              {targetPlan.featureList.slice(0, 5).map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#4A4E54]">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] text-amber-900">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
            <span>
              <strong>Demo Mode:</strong> Switching plans is instant and stored locally in your
              browser. No payment or billing charge occurs.
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2 px-6 py-4 mt-2 bg-[#F6F6F7] border-t border-[#E1E3E5]">
          <button type="button" onClick={handleViewPricing} className="btn-secondary text-xs">
            View Plans & Pricing
          </button>
          <button type="button" onClick={handleSwitchDemoPlan} className="btn-primary text-xs">
            Switch to {targetPlan.name} (Demo)
          </button>
        </div>
      </div>
    </div>
  );
}
