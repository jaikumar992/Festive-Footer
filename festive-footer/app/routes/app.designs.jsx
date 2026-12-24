import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { MyDesigns } from "../pages/MyDesigns";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function MyDesignsRoute() {
  return <MyDesigns />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
