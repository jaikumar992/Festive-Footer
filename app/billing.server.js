import { BASIC_PLAN, PRO_PLAN, IS_TEST_BILLING } from "./shopify.server";
import { PLAN_IDS } from "./data/plans";

export const BILLING_PLAN_MAP = {
  [PLAN_IDS.BASIC]: BASIC_PLAN,
  [PLAN_IDS.PRO]: PRO_PLAN,
};

const NAME_TO_PLAN_ID = {
  [BASIC_PLAN]: PLAN_IDS.BASIC,
  [PRO_PLAN]: PLAN_IDS.PRO,
};

/**
 * Verifies the shop's active subscription directly with Shopify Billing API.
 * Features for Basic/Pro are only unlocked when Shopify reports an active payment.
 */
export async function getVerifiedSubscription(billing) {
  try {
    const { hasActivePayment, appSubscriptions } = await billing.check({
      plans: [BASIC_PLAN, PRO_PLAN],
      isTest: IS_TEST_BILLING,
    });

    if (hasActivePayment && Array.isArray(appSubscriptions) && appSubscriptions.length > 0) {
      // If multiple exist during plan transition, prefer the highest-tier active one
      const activeSub =
        appSubscriptions.find((s) => s.name === PRO_PLAN && s.status === "ACTIVE") ||
        appSubscriptions.find((s) => s.name === BASIC_PLAN && s.status === "ACTIVE") ||
        appSubscriptions.find((s) => s.name === PRO_PLAN) ||
        appSubscriptions.find((s) => s.name === BASIC_PLAN) ||
        appSubscriptions[0];

      const resolvedPlanId = NAME_TO_PLAN_ID[activeSub?.name] || PLAN_IDS.FREE;

      if (resolvedPlanId !== PLAN_IDS.FREE) {
        return {
          planId: resolvedPlanId,
          subscriptionId: activeSub?.id || null,
          subscriptionName: activeSub?.name || null,
          status: activeSub?.status || "ACTIVE",
          currentPeriodEnd: activeSub?.currentPeriodEnd || null,
          test: Boolean(activeSub?.test ?? IS_TEST_BILLING),
        };
      }
    }
  } catch (err) {
    console.error("[FestiveFooter Billing] Failed to verify subscription:", err);
  }

  return {
    planId: PLAN_IDS.FREE,
    subscriptionId: null,
    subscriptionName: null,
    status: "NONE",
    currentPeriodEnd: null,
    test: IS_TEST_BILLING,
  };
}

/**
 * Builds the Shopify return URL pointing back to the Plans & Pricing page.
 */
export function buildBillingReturnUrl(request, statusParam = "updated") {
  const url = new URL(request.url);
  const baseUrl = (process.env.SHOPIFY_APP_URL || url.origin).replace(/\/+$/, "");
  return `${baseUrl}/app/pricing?billing=${encodeURIComponent(statusParam)}`;
}

export async function requestPaidPlan(billing, planId, returnUrl) {
  const shopifyPlanName = BILLING_PLAN_MAP[planId];
  if (!shopifyPlanName) {
    throw new Error(`Invalid paid plan: ${planId}`);
  }
  return billing.request({
    plan: shopifyPlanName,
    isTest: IS_TEST_BILLING,
    returnUrl,
  });
}

export async function cancelActiveSubscription(billing, subscriptionId) {
  if (!subscriptionId) {
    return null;
  }
  return billing.cancel({
    subscriptionId,
    isTest: IS_TEST_BILLING,
    prorate: true,
  });
}
