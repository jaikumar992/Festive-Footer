import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { ThemeLibrary } from "../pages/ThemeLibrary";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function ThemeLibraryRoute() {
  return <ThemeLibrary />;
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
