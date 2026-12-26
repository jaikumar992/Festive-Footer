import { PrivacyPolicy } from "../pages/PrivacyPolicy";

export const meta = () => [
  { title: "Privacy Policy — Festive Footer" },
  {
    name: "description",
    content: "Privacy Policy for the Festive Footer Shopify embedded app.",
  },
];

export default function PublicPrivacyRoute() {
  return <PrivacyPolicy embedded={false} />;
}
