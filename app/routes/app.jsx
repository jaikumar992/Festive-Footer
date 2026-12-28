import { useLoaderData, useRouteError } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { authenticate } from "../shopify.server";
import { getVerifiedSubscription } from "../billing.server";
import { ThemeProvider } from "../context/ThemeContext";
import { AppLayout } from "../components/layout/AppLayout";

export const loader = async ({ request }) => {
  const { admin, session, billing } = await authenticate.admin(request);
  const shop = session?.shop || "";
  const shopHandle = shop.replace(/\.myshopify\.com$/i, "");
  const themeEditorUrl = shopHandle
    ? `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps`
    : "";

  const [subscription, publishedTheme] = await Promise.all([
    getVerifiedSubscription(billing),
    (async () => {
      try {
        const res = await admin.graphql(
          `#graphql
            query GetActiveFestiveFooter {
              currentAppInstallation {
                metafield(namespace: "festive_footer", key: "active_theme") {
                  value
                }
              }
            }`,
        );
        const json = await res.json();
        const raw = json?.data?.currentAppInstallation?.metafield?.value;
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.enabled !== false && parsed.id) {
            return parsed;
          }
        }
      } catch {
        // Gracefully continue if metafield isn't initialized yet
      }
      return null;
    })(),
  ]);

  // eslint-disable-next-line no-undef
  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    shop,
    themeEditorUrl,
    publishedTheme,
    subscription,
  };
};

export default function App() {
  const { apiKey, shop, themeEditorUrl, publishedTheme, subscription } = useLoaderData();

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
        initialSubscription={subscription}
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
