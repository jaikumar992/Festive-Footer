import React, { useState } from "react";
import { Form, useNavigation, useSubmit } from "react-router";
import {
  Check,
  Minus,
  ShieldCheck,
  Sparkles,
  Crown,
  Bookmark,
  Layers,
  AlertCircle,
  Loader2,
  FlaskConical,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { ConfirmationModal } from "../components/ui/ConfirmationModal";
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

export function Pricing({
  subscription: propSubscription = null,
  billingNotice = null,
  isTestBilling = false,
  actionError = null,
}) {
  const {
    subscription: ctxSubscription,
    currentPlanId: ctxPlanId,
    currentPlan,
    savedDesigns,
    themes,
  } = useTheme();
  const navigation = useNavigation();
  const submit = useSubmit();
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const activeSubscription = propSubscription || ctxSubscription;
  const currentPlanId = activeSubscription?.planId || ctxPlanId;
  const isSubmitting = navigation.state === "submitting" || navigation.state === "loading";
  const submittingPlanId = navigation.formData?.get("planId") || null;

  const savedLimitLabel = formatSavedDesignLimit(currentPlan.savedDesignLimit);
  const exceedsSavedLimit =
    Number.isFinite(currentPlan.savedDesignLimit) &&
    savedDesigns.length > currentPlan.savedDesignLimit;

  const formattedPeriodEnd = activeSubscription?.currentPeriodEnd
    ? new Date(activeSubscription.currentPeriodEnd).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  const handleConfirmCancel = () => {
    setCancelModalOpen(false);
    const fd = new FormData();
    fd.set("intent", "cancel");
    fd.set("planId", PLAN_IDS.FREE);
    submit(fd, { method: "post" });
  };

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
            Billed securely in USD through your Shopify account every 30 days. Upgrade, downgrade,
            or cancel anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          {isTestBilling && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
              <FlaskConical className="w-3.5 h-3.5" />
              Test Billing Mode
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
            <Check className="w-3.5 h-3.5" />
            Current Plan: {currentPlan.name} ({currentPlan.priceLabel}
            {currentPlan.periodLabel})
          </span>
        </div>
      </div>

      {/* Action Error Banner */}
      {actionError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 flex items-start gap-2.5 text-xs text-rose-900">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Billing Update Failed</p>
            <p className="text-rose-800 mt-0.5">{actionError}</p>
          </div>
        </div>
      )}

      {/* Return Notice Banners */}
      {billingNotice === "updated" && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 flex items-start gap-2.5 text-xs text-emerald-900">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Subscription Verified</p>
            <p className="text-emerald-800 mt-0.5">
              Your current plan status has been verified directly with Shopify Billing. You are now
              on the <strong>{currentPlan.name}</strong> plan.
            </p>
          </div>
        </div>
      )}

      {billingNotice === "cancelled" && (
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-start gap-2.5 text-xs text-slate-800">
          <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Subscription Cancelled</p>
            <p className="text-slate-600 mt-0.5">
              Your paid subscription has been cancelled and your store is now on the Free plan. All
              existing saved designs have been preserved.
            </p>
          </div>
        </div>
      )}

      {/* Current Usage Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="shopify-card p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-[#616569]">Active Plan</div>
            <div className="mt-1 text-lg font-semibold text-[#1A1C1E]">
              {currentPlan.name}
            </div>
            <div className="text-xs text-[#6D7175]">
              {currentPlan.priceLabel}
              {currentPlan.periodLabel} USD
              {formattedPeriodEnd ? ` · Renews ${formattedPeriodEnd}` : ""}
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
              {Math.min(currentPlan.templateLimit, themes.length)} / {themes.length}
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
                : "Preserved when changing plans"}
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
          const isCurrent = currentPlanId === planId;
          const isUpgrade = isPlanHigher(planId, currentPlanId);
          const isDowngrade = isPlanLower(planId, currentPlanId);
          const isThisSubmitting = isSubmitting && submittingPlanId === planId;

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
                <span className="ml-1 text-[11px] font-medium text-[#8C9196]">USD</span>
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
                ) : plan.id === PLAN_IDS.FREE && isDowngrade ? (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setCancelModalOpen(true)}
                    className="w-full btn-secondary py-2.5 text-xs"
                  >
                    {isThisSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Cancelling…
                      </>
                    ) : (
                      "Cancel & Switch to Free"
                    )}
                  </button>
                ) : isUpgrade ? (
                  <Form method="post">
                    <input type="hidden" name="intent" value="upgrade" />
                    <input type="hidden" name="planId" value={plan.id} />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary py-2.5 text-xs"
                    >
                      {isThisSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Redirecting to Shopify…
                        </>
                      ) : (
                        `Upgrade to ${plan.name}`
                      )}
                    </button>
                  </Form>
                ) : isDowngrade ? (
                  <Form method="post">
                    <input type="hidden" name="intent" value="downgrade" />
                    <input type="hidden" name="planId" value={plan.id} />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-secondary py-2.5 text-xs"
                    >
                      {isThisSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Redirecting to Shopify…
                        </>
                      ) : (
                        `Downgrade to ${plan.name}`
                      )}
                    </button>
                  </Form>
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

      {/* Billing Security Note */}
      <div className="rounded-xl border border-[#E1E3E5] bg-white px-4 py-3 flex items-start gap-2.5 text-xs text-[#4A4E54]">
        <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          All subscriptions are processed securely through <strong>Shopify Billing</strong> and
          appear on your regular Shopify invoice. Features unlock automatically once Shopify
          confirms payment approval. Existing saved designs are never deleted when downgrading.
        </p>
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
                  const isCurrent = currentPlanId === planId;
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

      {/* Cancel Subscription Confirmation Modal */}
      <ConfirmationModal
        open={cancelModalOpen}
        title="Cancel Paid Subscription?"
        description={`This will cancel your ${currentPlan.name} plan (${currentPlan.priceLabel}${currentPlan.periodLabel} USD) via Shopify Billing and switch your store back to the Free plan. Your existing saved designs will be preserved.`}
        confirmLabel="Cancel Subscription"
        cancelLabel="Keep Plan"
        variant="warning"
        loading={isSubmitting}
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelModalOpen(false)}
      />
    </div>
  );
}
