import React, { useEffect, useState } from "react";
import { useFetcher, useNavigate } from "react-router";
import { X, Lock, Check, Crown, Info, Loader2, ExternalLink, AlertCircle } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { getPlanById } from "../../data/plans";

export function UpgradeModal() {
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const { upgradeModal, closeUpgradeModal, currentPlan, pushToast } = useTheme();
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!upgradeModal.open) {
      setErrorMsg("");
      return;
    }
    const handleKey = (e) => {
      if (e.key === "Escape") closeUpgradeModal();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [upgradeModal.open, closeUpgradeModal]);

  useEffect(() => {
    if (!fetcher.data) return;
    if (fetcher.data.ok && fetcher.data.confirmationUrl) {
      const url = fetcher.data.confirmationUrl;
      closeUpgradeModal();
      try {
        window.open(url, "_top");
      } catch {
        window.location.href = url;
      }
      return;
    }
    if (fetcher.data.ok === false) {
      const msg = fetcher.data.error || "Unable to open Shopify plan approval page.";
      setErrorMsg(msg);
      pushToast(msg, "error", 5500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher.data]);

  if (!upgradeModal.open) return null;

  const targetPlan = getPlanById(upgradeModal.requiredPlan);
  const isSubmitting = fetcher.state !== "idle";
  const title = upgradeModal.featureName
    ? `Unlock ${upgradeModal.featureName}`
    : `Upgrade to ${targetPlan.name}`;

  const handleUpgrade = () => {
    setErrorMsg("");
    const formData = new FormData();
    formData.set("intent", "subscribe");
    formData.set("planId", targetPlan.id);
    fetcher.submit(formData, { method: "post", action: "/app/pricing" });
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
        if (e.target === e.currentTarget && !isSubmitting) closeUpgradeModal();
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
            disabled={isSubmitting}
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
                  {targetPlan.periodLabel} USD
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

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] text-rose-800">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-lg bg-indigo-50 border border-indigo-200 px-3 py-2 text-[11px] text-indigo-900">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-indigo-600" />
            <span>
              <strong>Shopify Billing:</strong> You&apos;ll be redirected to Shopify&apos;s official
              approval page to confirm your subscription.
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2 px-6 py-4 mt-2 bg-[#F6F6F7] border-t border-[#E1E3E5]">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleViewPricing}
            className="btn-secondary text-xs"
          >
            View Plans & Pricing
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleUpgrade}
            className="btn-primary text-xs"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Opening Approval Page…
              </>
            ) : (
              <>
                <span>Upgrade to {targetPlan.name}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
