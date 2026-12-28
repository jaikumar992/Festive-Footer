import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import {
  getActiveSubscription,
  createPlanSubscription,
  cancelActiveSubscriptions,
  buildBillingReturnUrl,
} from "../billing.server";
import { PLAN_IDS } from "../data/plans";
import { Pricing } from "../pages/Pricing";

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const url = new URL(request.url);
  const billingReturn = url.searchParams.get("billing") === "return";
  const requestedPlan = url.searchParams.get("plan") || null;

  const { planId, subscription } = await getActiveSubscription(admin);

  return {
    currentPlanId: planId,
    activeSubscription: subscription,
    billingReturn,
    requestedPlan,
  };
};

export const action = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const formData = await request.formData();
  const intent = String(formData.get("intent") || "");
  const planId = String(formData.get("planId") || "");

  if (intent === "cancel" || planId === PLAN_IDS.FREE) {
    const result = await cancelActiveSubscriptions(admin);
    if (!result.ok) {
      return { ok: false, error: result.error, planId: PLAN_IDS.FREE };
    }
    return { ok: true, cancelled: true, planId: PLAN_IDS.FREE };
  }

  if (planId === PLAN_IDS.BASIC || planId === PLAN_IDS.PRO) {
    const returnUrl = buildBillingReturnUrl(session?.shop, planId);
    const result = await createPlanSubscription(admin, planId, returnUrl);
    if (!result.ok) {
      return { ok: false, error: result.error, planId };
    }
    return {
      ok: true,
      confirmationUrl: result.confirmationUrl,
      planId,
    };
  }

  return { ok: false, error: "Invalid plan action." };
};

export default function PricingRoute() {
  return <Pricing />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
