import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { Settings } from "../pages/Settings";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function SettingsRoute() {
  return <Settings />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
