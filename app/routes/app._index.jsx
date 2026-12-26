import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { Dashboard } from "../pages/Dashboard";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function DashboardRoute() {
  return <Dashboard />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
