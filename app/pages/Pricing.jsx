import React, { useEffect, useState } from "react";
import { useFetcher, useLoaderData, useRevalidator } from "react-router";
import {
  Check,
  Minus,
  Info,
  Sparkles,
  Crown,
  Bookmark,
  Layers,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import {
  PLANS,
  PLAN_IDS,
  PLAN_ORDER,
  COMPARISON_ROWS,
  formatSavedDesignLimit,
  isPlanHigher,
  isPlanLower,
} from "../data/plans";

function ComparisonCell({ value }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600">
        <Check className="w-3.5 h-3.5" />
      </span>
    ) : (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F1F2F4] text-[#9CA3AF]">
        <Minus className="w-3.5 h-3.5" />
      </span>
    );
  }
  return <span className="text-xs font-medium text-[#1A1C1E]">{value}</span>;
}

export function Pricing() {
  const loaderData = useLoaderData() || {};
  const fetcher = useFetcher();
  const revalidator = useRevalidator();
  const {
    currentPlanId: contextPlanId,
    activeSubscription: contextSub,
    changePlan,
    savedDesigns,
    themes,
    pushToast,
  } = useTheme();

  const [pendingPlanId, setPendingPlanId] = useState(null);
  const [billingError, setBillingError] = useState("");

  const activePlanId = loaderData.currentPlanId || contextPlanId || PLAN_IDS.FREE;
  const activeSubscription = loaderData.activeSubscription ?? contextSub;
  const activePlan = PLANS[activePlanId] || PLANS[PLAN_IDS.FREE];
  const isSubmitting = fetcher.state !== "idle";

  // Keep ThemeContext in sync with the live server plan
  useEffect(() => {
    if (loaderData.currentPlanId && loaderData.currentPlanId !== contextPlanId) {
      changePlan(loaderData.currentPlanId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaderData.currentPlanId]);

  // Redirect top window to Shopify's official Billing Approval Page
  useEffect(() => {
    if (!fetcher.data) return;

    if (fetcher.data.ok && fetcher.data.confirmationUrl) {
      setBillingError("");
      const url = fetcher.data.confirmationUrl;
      try {
        window.open(url, "_top");
      } catch {
        window.location.href = url;
      }
      return;
    }

    if (fetcher.data.ok && fetcher.data.cancelled) {
      setBillingError("");
      setPendingPlanId(null);
      changePlan(PLAN_IDS.FREE);
      revalidator.revalidate();
      return;
    }

    if (fetcher.data.ok === false) {
      setPendingPlanId(null);
      const msg =
        fetcher.data.error || "Unable to start Shopify Billing. Please try again.";
      setBillingError(msg);
      pushToast(msg, "error", 5500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher.data]);

  const handlePlanSelect = (targetPlanId) => {
    setBillingError("");
    setPendingPlanId(targetPlanId);

    const formData = new FormData();
    formData.set("planId", targetPlanId);
    formData.set(
      "intent",
      targetPlanId === PLAN_IDS.FREE ? "cancel" : "subscribe",
    );
    fetcher.submit(formData, { method: "post", action: "/app/pricing" });
  };

  const savedLimitLabel = formatSavedDesignLimit(activePlan.savedDesignLimit);
  const exceedsSavedLimit =
    Number.isFinite(activePlan.savedDesignLimit) &&
    savedDesigns.length > activePlan.savedDesignLimit;

  const billingReturnBanner =
    loaderData.billingReturn && loaderData.requestedPlan
      ? activePlanId === loaderData.requestedPlan
        ? {
            type: "success",
            text: `Your ${activePlan.name} plan (${activePlan.priceLabel}${activePlan.periodLabel}) is now active via Shopify Billing!`,
          }
        : {
            type: "info",
            text: `Subscription approval was not completed. Your current active plan remains ${activePlan.name}.`,
          }
      : null;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold mb-2">
            <Sparkles className="w-3 h-3" />
            Plans & Pricing
          </div>
          <h1 className="text-2xl font-semibold text-[#1A1C1E] tracking-tight">
            Choose the right plan for your store
          </h1>
          <p className="mt-1 text-sm text-[#616569]">
            Unlock more festive templates, animations, saved designs, and advanced customization.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold self-start md:self-auto">
          <Check className="w-3.5 h-3.5" />
          Current Plan: {activePlan.name} ({activePlan.priceLabel}
          {activePlan.periodLabel})
        </span>
      </div>

      {/* Billing Return Confirmation Banner */}
      {billingReturnBanner && (
        <div
          className={`rounded-xl border px-4 py-3 flex items-start gap-2.5 text-xs ${
            billingReturnBanner.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-indigo-200 bg-indigo-50 text-indigo-900"
          }`}
        >
          <Check className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="font-medium leading-relaxed">{billingReturnBanner.text}</p>
        </div>
      )}

      {/* Error Banner */}
      {billingError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 flex items-start gap-2.5 text-xs text-rose-900">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <p className="font-medium leading-relaxed">{billingError}</p>
        </div>
      )}

      {/* Shopify Billing Info Banner */}
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 flex items-start gap-2.5 text-xs text-indigo-950">
        <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-semibold">
            Secure Shopify Billing (USD · Recurring every 30 days)
            {activeSubscription?.test ? " · Test Charge" : ""}
          </p>
          <p className="text-indigo-900/85 leading-relaxed">
            Selecting a paid plan opens Shopify&apos;s official charge approval page. Charges are
            managed directly through your Shopify invoice. Downgrading never deletes your existing
            saved designs.
          </p>
        </div>
      </div>

      {/* Current Usage Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="shopify-card p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-[#616569]">Active Shopify Plan</div>
            <div className="mt-1 text-lg font-semibold text-[#1A1C1E]">
              {activePlan.name}
            </div>
            <div className="text-xs text-[#6D7175]">
              {activePlan.priceLabel}
              {activePlan.periodLabel}
              {activeSubscription?.status === "ACTIVE" ? " · Active" : ""}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5" />
          </div>
        </div>

        <div className="shopify-card p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-[#616569]">Template Access</div>
            <div className="mt-1 text-lg font-semibold text-[#1A1C1E]">
              {Math.min(activePlan.templateLimit, themes.length)} / {themes.length}
            </div>
            <div className="text-xs text-[#6D7175]">Festive footer templates unlocked</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="shopify-card p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-[#616569]">Saved Designs</div>
            <div className="mt-1 text-lg font-semibold text-[#1A1C1E]">
              {savedDesigns.length} / {savedLimitLabel}
            </div>
            <div className="text-xs text-[#6D7175]">
              {exceedsSavedLimit
                ? "Existing designs preserved (upgrade to add more)"
                : "Stored locally in browser"}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Bookmark className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Three Responsive Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {PLAN_ORDER.map((planId) => {
          const plan = PLANS[planId];
          const isCurrent = activePlanId === planId;
          const isUpgrade = isPlanHigher(planId, activePlanId);
          const isDowngrade = isPlanLower(planId, activePlanId);
          const isThisPending = isSubmitting && pendingPlanId === planId;

          return (
            <section
              key={plan.id}
              className={`shopify-card p-6 flex flex-col relative transition-all ${
                plan.popular
                  ? "ring-2 ring-indigo-500 border-indigo-400 shadow-card-hover"
                  : isCurrent
                    ? "border-emerald-300 ring-1 ring-emerald-200"
                    : "hover:border-[#C9CCCF]"
              }`}
            >
              {/* Top badges */}
              <div className="flex items-center justify-between gap-2 min-h-[24px] mb-3">
                {plan.popular ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-semibold shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                ) : (
                  <span />
                )}

                {isCurrent && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                    <Check className="w-3 h-3" />
                    Current Plan
                  </span>
                )}
              </div>

              <h2 className="text-lg font-semibold text-[#1A1C1E]">{plan.name}</h2>
              <p className="mt-1 text-xs text-[#616569] min-h-[32px]">{plan.tagline}</p>

              <div className="mt-4 pb-5 border-b border-[#E1E3E5] flex items-baseline gap-1">
                <span className="text-3xl font-bold text-[#1A1C1E] tracking-tight">
                  {plan.priceLabel}
                </span>
                <span className="text-sm text-[#616569]">{plan.periodLabel}</span>
                {plan.priceMonthly > 0 && (
                  <span className="ml-1 text-[11px] font-medium text-[#6D7175]">USD</span>
                )}
              </div>

              {/* Action Button */}
              <div className="mt-5">
                {isCurrent ? (
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#F1F2F4] text-[#616569] border border-[#E1E3E5] cursor-default"
                  >
                    <Check className="w-4 h-4 text-emerald-600" />
                    Current Plan
                  </button>
                ) : isUpgrade ? (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handlePlanSelect(plan.id)}
                    className="w-full btn-primary py-2.5 text-xs"
                  >
                    {isThisPending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Opening Approval Page…
                      </>
                    ) : (
                      <>
                        <span>Upgrade to {plan.name}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                ) : isDowngrade ? (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handlePlanSelect(plan.id)}
                    className="w-full btn-secondary py-2.5 text-xs"
                  >
                    {isThisPending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        {plan.id === PLAN_IDS.FREE
                          ? "Cancelling Plan…"
                          : "Opening Approval Page…"}
                      </>
                    ) : (
                      <span>Downgrade to {plan.name}</span>
                    )}
                  </button>
                ) : null}
              </div>

              {/* Feature List */}
              <ul className="mt-5 space-y-2.5 flex-1">
                {plan.featureList.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-xs text-[#4A4E54]">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* Feature Comparison Table */}
      <section className="shopify-card overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#E1E3E5] bg-white">
          <h2 className="text-base font-semibold text-[#1A1C1E]">Feature Comparison</h2>
          <p className="text-xs text-[#616569] mt-0.5">
            Compare everything included across Free, Basic, and Pro plans.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFAFB] border-b border-[#E1E3E5]">
                <th className="px-5 sm:px-6 py-3 text-xs font-semibold text-[#4A4E54]">
                  Feature
                </th>
                {PLAN_ORDER.map((planId) => {
                  const plan = PLANS[planId];
                  const isCurrent = activePlanId === planId;
                  return (
                    <th
                      key={planId}
                      className={`px-4 py-3 text-center text-xs font-semibold ${
                        plan.popular ? "bg-indigo-50/70 text-indigo-800" : "text-[#1A1C1E]"
                      }`}
                    >
                      <div className="inline-flex flex-col items-center gap-0.5">
                        <span>{plan.name}</span>
                        <span className="text-[11px] font-normal text-[#616569]">
                          {plan.priceLabel}
                          {plan.periodLabel}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-semibold text-emerald-700">
                            Active
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E3E5]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label} className="hover:bg-[#FAFAFB] transition-colors">
                  <td className="px-5 sm:px-6 py-3 text-xs font-medium text-[#1A1C1E]">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ComparisonCell value={row.free} />
                  </td>
                  <td className="px-4 py-3 text-center bg-indigo-50/30">
                    <ComparisonCell value={row.basic} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <ComparisonCell value={row.pro} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
