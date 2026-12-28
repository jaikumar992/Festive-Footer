import { authenticate } from "../shopify.server";
import db from "../db.server";

/**
 * Mandatory Shopify compliance webhooks:
 * - customers/data_request
 * - customers/redact
 * - shop/redact
 *
 * `authenticate.webhook(request)` verifies the X-Shopify-Hmac-Sha256
 * signature automatically using SHOPIFY_API_SECRET and responds with
 * 401 Unauthorized when the HMAC signature is missing or invalid.
 */
export const action = async ({ request }) => {
  const { topic, shop } = await authenticate.webhook(request);

  console.log(`Received compliance webhook ${topic} for ${shop}`);

  switch (topic) {
    case "CUSTOMERS_DATA_REQUEST":
      // Festive Footer does not store any customer personal data.
      break;

    case "CUSTOMERS_REDACT":
      // Festive Footer does not store any customer personal data.
      break;

    case "SHOP_REDACT":
      // Delete any remaining session records for the redacted shop.
      if (shop) {
        await db.session.deleteMany({ where: { shop } });
      }
      break;

    default:
      break;
  }

  return new Response(null, { status: 200 });
};
