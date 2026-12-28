import { redirect, useActionData, useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate, IS_TEST_BILLING } from "../shopify.server";
import {
  buildBillingReturnUrl,
  cancelActiveSubscription,
  getVerifiedSubscription,
  requestPaidPlan,
} from "../billing.server";
import { PLAN_IDS } from "../data/plans";
import { Pricing } from "../pages/Pricing";

export const loader = async ({ request }) => {
  const { billing } = await authenticate.admin(request);
  const url = new URL(request.url);
  const subscription = await getVerifiedSubscription(billing);

  return {
    subscription,
    billingNotice: url.searchParams.get("billing") || null,
    isTestBilling: IS_TEST_BILLING,
  };
};

export const action = async ({ request }) => {
  const { billing } = await authenticate.admin(request);
  const formData = await request.formData();
  const intent = String(formData.get("intent") || "");
  const targetPlan = String(formData.get("planId") || "");

  try {
    if (intent === "cancel" || targetPlan === PLAN_IDS.FREE) {
      const current = await getVerifiedSubscription(billing);
      if (current.subscriptionId) {
        await cancelActiveSubscription(billing, current.subscriptionId);
      }
      return redirect("/app/pricing?billing=cancelled");
    }

    if (targetPlan === PLAN_IDS.BASIC || targetPlan === PLAN_IDS.PRO) {
      const returnUrl = buildBillingReturnUrl(request, "updated");
      // Shopify Billing API automatically redirects the merchant for payment approval.
      await requestPaidPlan(billing, targetPlan, returnUrl);
      return null;
    }

    return { error: "Invalid subscription plan selected." };
  } catch (err) {
    // IMPORTANT: re-throw Response redirects thrown by Shopify's billing.request()
    if (err instanceof Response) {
      throw err;
    }
    console.error("[FestiveFooter Billing Action Error]:", err);
    return {
      error:
        err?.message ||
        "Unable to update your Shopify subscription right now. Please try again.",
    };
  }
};

export default function PricingRoute() {
  const { subscription, billingNotice, isTestBilling } = useLoaderData();
  const actionData = useActionData();

  return (
    <Pricing
      subscription={subscription}
      billingNotice={billingNotice}
      isTestBilling={isTestBilling}
      actionError={actionData?.error || null}
    />
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
