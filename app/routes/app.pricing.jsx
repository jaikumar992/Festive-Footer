import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { Pricing } from "../pages/Pricing";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function PricingRoute() {
  return <Pricing />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
