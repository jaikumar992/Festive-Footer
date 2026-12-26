import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { PrivacyPolicy } from "../pages/PrivacyPolicy";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function EmbeddedPrivacyRoute() {
  return <PrivacyPolicy embedded />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
