import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { CustomizeFooter } from "../pages/CustomizeFooter";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function CustomizeFooterRoute() {
  return <CustomizeFooter />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
