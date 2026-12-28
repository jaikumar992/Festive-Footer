import { PLAN_IDS, PLANS } from "./data/plans";

/**
 * Shopify Billing API plan definitions (recurring every 30 days in USD).
 * Amounts stay in sync with app/data/plans.js.
 */
export const BILLING_PLANS = {
  [PLAN_IDS.BASIC]: {
    planId: PLAN_IDS.BASIC,
    name: `Festive Footer ${PLANS[PLAN_IDS.BASIC].name}`,
    amount: PLANS[PLAN_IDS.BASIC].priceMonthly,
    currencyCode: "USD",
    interval: "EVERY_30_DAYS",
  },
  [PLAN_IDS.PRO]: {
    planId: PLAN_IDS.PRO,
    name: `Festive Footer ${PLANS[PLAN_IDS.PRO].name}`,
    amount: PLANS[PLAN_IDS.PRO].priceMonthly,
    currencyCode: "USD",
    interval: "EVERY_30_DAYS",
  },
};

function mapSubscriptionToPlanId(subscription) {
  if (!subscription) return PLAN_IDS.FREE;
  const name = String(subscription.name || "").toLowerCase();
  if (name.includes("pro")) return PLAN_IDS.PRO;
  if (name.includes("basic")) return PLAN_IDS.BASIC;

  // Fallback by recurring price amount
  const recurring = subscription.lineItems?.[0]?.plan?.pricingDetails;
  const amount = Number(recurring?.price?.amount);
  if (amount >= PLANS[PLAN_IDS.PRO].priceMonthly) return PLAN_IDS.PRO;
  if (amount >= PLANS[PLAN_IDS.BASIC].priceMonthly) return PLAN_IDS.BASIC;

  return PLAN_IDS.FREE;
}

/**
 * Determine whether to create a test charge.
 * - Explicit env override SHOPIFY_BILLING_TEST="true" / "false" wins.
 * - Otherwise auto-detects partner development stores so charges never fail
 *   in development while live merchants get real charges automatically.
 */
export async function resolveIsTestCharge(admin) {
  if (process.env.SHOPIFY_BILLING_TEST === "true") return true;
  if (process.env.SHOPIFY_BILLING_TEST === "false") return false;

  try {
    const res = await admin.graphql(
      `#graphql
        query CheckPartnerDevStore {
          shop {
            plan {
              partnerDevelopment
            }
          }
        }`,
    );
    const json = await res.json();
    return Boolean(json?.data?.shop?.plan?.partnerDevelopment);
  } catch {
    return process.env.NODE_ENV !== "production";
  }
}

/**
 * Fetch the shop's current active Shopify AppSubscription (if any).
 */
export async function getActiveSubscription(admin) {
  try {
    const res = await admin.graphql(
      `#graphql
        query GetActiveFestiveFooterSubscriptions {
          currentAppInstallation {
            activeSubscriptions {
              id
              name
              status
              test
              currentPeriodEnd
              lineItems {
                id
                plan {
                  pricingDetails {
                    __typename
                    ... on AppRecurringPricing {
                      interval
                      price {
                        amount
                        currencyCode
                      }
                    }
                  }
                }
              }
            }
          }
        }`,
    );

    const json = await res.json();
    const list = json?.data?.currentAppInstallation?.activeSubscriptions || [];
    const active = list.find((s) => s.status === "ACTIVE") || list[0] || null;

    if (!active) {
      return { planId: PLAN_IDS.FREE, subscription: null };
    }

    const planId = mapSubscriptionToPlanId(active);
    return {
      planId,
      subscription: {
        id: active.id,
        name: active.name,
        status: active.status,
        test: Boolean(active.test),
        currentPeriodEnd: active.currentPeriodEnd || null,
      },
    };
  } catch (err) {
    console.error("Failed to fetch Shopify active subscriptions:", err);
    return { planId: PLAN_IDS.FREE, subscription: null };
  }
}

/**
 * Create a recurring Shopify AppSubscription and return the confirmationUrl
 * where the merchant approves the charge in Shopify Admin.
 */
export async function createPlanSubscription(admin, planId, returnUrl) {
  const plan = BILLING_PLANS[planId];
  if (!plan) {
    return {
      ok: false,
      error: `Invalid paid plan selected: "${planId}".`,
    };
  }

  const test = await resolveIsTestCharge(admin);

  const res = await admin.graphql(
    `#graphql
      mutation FestiveFooterAppSubscriptionCreate(
        $name: String!
        $returnUrl: URL!
        $lineItems: [AppSubscriptionLineItemInput!]!
        $test: Boolean
        $replacementBehavior: AppSubscriptionReplacementBehavior
      ) {
        appSubscriptionCreate(
          name: $name
          returnUrl: $returnUrl
          lineItems: $lineItems
          test: $test
          replacementBehavior: $replacementBehavior
        ) {
          confirmationUrl
          appSubscription {
            id
            name
            status
            test
          }
          userErrors {
            field
            message
          }
        }
      }`,
    {
      variables: {
        name: plan.name,
        returnUrl,
        test,
        replacementBehavior: "APPLY_IMMEDIATELY",
        lineItems: [
          {
            plan: {
              appRecurringPricingDetails: {
                price: {
                  amount: plan.amount,
                  currencyCode: plan.currencyCode,
                },
                interval: plan.interval,
              },
            },
          },
        ],
      },
    },
  );

  const json = await res.json();
  const payload = json?.data?.appSubscriptionCreate;
  const userErrors = payload?.userErrors || [];

  if (userErrors.length > 0) {
    return {
      ok: false,
      error: userErrors.map((e) => e.message).join(" "),
    };
  }

  if (!payload?.confirmationUrl) {
    return {
      ok: false,
      error: "Shopify did not return a plan approval URL. Please try again.",
    };
  }

  return {
    ok: true,
    confirmationUrl: payload.confirmationUrl,
    subscription: payload.appSubscription,
  };
}

/**
 * Cancel all active recurring subscriptions for the current shop (downgrade to Free).
 */
export async function cancelActiveSubscriptions(admin) {
  try {
    const res = await admin.graphql(
      `#graphql
        query GetSubscriptionsToCancel {
          currentAppInstallation {
            activeSubscriptions {
              id
              status
            }
          }
        }`,
    );
    const json = await res.json();
    const list = json?.data?.currentAppInstallation?.activeSubscriptions || [];

    for (const sub of list) {
      if (!sub?.id) continue;
      const cancelRes = await admin.graphql(
        `#graphql
          mutation FestiveFooterAppSubscriptionCancel($id: ID!) {
            appSubscriptionCancel(id: $id) {
              appSubscription {
                id
                status
              }
              userErrors {
                field
                message
              }
            }
          }`,
        { variables: { id: sub.id } },
      );
      const cancelJson = await cancelRes.json();
      const errs = cancelJson?.data?.appSubscriptionCancel?.userErrors || [];
      if (errs.length > 0) {
        return {
          ok: false,
          error: errs.map((e) => e.message).join(" "),
        };
      }
    }

    return { ok: true };
  } catch (err) {
    console.error("Failed to cancel Shopify subscription:", err);
    return {
      ok: false,
      error: "Could not cancel the current subscription. Please try again.",
    };
  }
}

/**
 * Build the return URL inside Shopify Admin so the merchant lands back
 * inside the embedded app immediately after approving/declining the charge.
 */
export function buildBillingReturnUrl(shop, planId) {
  const shopHandle = String(shop || "").replace(/\.myshopify\.com$/i, "");
  const apiKey = process.env.SHOPIFY_API_KEY || "";

  if (shopHandle && apiKey) {
    return `https://admin.shopify.com/store/${shopHandle}/apps/${apiKey}/app/pricing?billing=return&plan=${encodeURIComponent(planId)}`;
  }

  const appUrl = (process.env.SHOPIFY_APP_URL || "").replace(/\/$/, "");
  return `${appUrl}/app/pricing?billing=return&plan=${encodeURIComponent(planId)}`;
}
