import { useLoaderData, useRouteError } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { authenticate } from "../shopify.server";
import { getActiveSubscription } from "../billing.server";
import { ThemeProvider } from "../context/ThemeContext";
import { AppLayout } from "../components/layout/AppLayout";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shop = session?.shop || "";
  const shopHandle = shop.replace(/\.myshopify\.com$/i, "");
  const themeEditorUrl = shopHandle
    ? `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps`
    : "";

  let publishedTheme = null;
  let activePlan = { planId: "free", subscription: null };
  try {
    const [themeRes, billingState] = await Promise.all([
      admin.graphql(
        `#graphql
          query GetActiveFestiveFooter {
            currentAppInstallation {
              metafield(namespace: "festive_footer", key: "active_theme") {
                value
              }
            }
          }`,
      ),
      getActiveSubscription(admin),
    ]);
    activePlan = billingState;
    const json = await themeRes.json();
    const raw = json?.data?.currentAppInstallation?.metafield?.value;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.enabled !== false && parsed.id) {
        publishedTheme = parsed;
      }
    }
  } catch {
    // Gracefully continue if metafield isn't initialized yet
  }

  // eslint-disable-next-line no-undef
  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    shop,
    themeEditorUrl,
    publishedTheme,
    initialPlanId: activePlan.planId,
    activeSubscription: activePlan.subscription,
  };
};

export default function App() {
  const {
    apiKey,
    shop,
    themeEditorUrl,
    publishedTheme,
    initialPlanId,
    activeSubscription,
  } = useLoaderData();

  return (
    <AppProvider apiKey={apiKey}>
      <s-app-nav>
        <s-link href="/app">Dashboard</s-link>
        <s-link href="/app/themes">Theme Library</s-link>
        <s-link href="/app/customize">Customize Footer</s-link>
        <s-link href="/app/designs">My Designs</s-link>
        <s-link href="/app/pricing">Plans & Pricing</s-link>
        <s-link href="/app/settings">Settings</s-link>
      </s-app-nav>
      <ThemeProvider
        connectedShop={shop}
        themeEditorUrl={themeEditorUrl}
        initialPublishedTheme={publishedTheme}
        initialPlanId={initialPlanId}
        activeSubscription={activeSubscription}
      >
        <AppLayout />
      </ThemeProvider>
    </AppProvider>
  );
}

// Shopify needs React Router to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
