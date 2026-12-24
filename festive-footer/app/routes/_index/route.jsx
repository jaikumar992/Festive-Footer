import { redirect, Form, useActionData, useLoaderData } from "react-router";
import { login } from "../../shopify.server";
import { loginErrorMessage } from "./error.server";
import styles from "./styles.module.css";

export const loader = async ({ request }) => {
  const url = new URL(request.url);
  const isEmbeddedRequest =
    url.searchParams.has("shop") ||
    url.searchParams.has("host") ||
    url.searchParams.get("embedded") === "1" ||
    url.searchParams.has("id_token") ||
    url.searchParams.has("hmac") ||
    Boolean(request.headers.get("authorization")) ||
    request.headers.get("sec-fetch-dest") === "iframe";

  if (isEmbeddedRequest) {
    const query = url.searchParams.toString();
    throw redirect(query ? `/app?${query}` : "/app");
  }

  return { showForm: Boolean(login) };
};

export const action = async ({ request }) => {
  const errors = loginErrorMessage(await login(request));

  return { errors };
};

export default function App() {
  const { showForm } = useLoaderData();
  const actionData = useActionData();
  const errors = actionData?.errors;

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Festive Footer</h1>
        <p className={styles.text}>
          Make Your Store Festive — browse 20 seasonal footer templates, customize in real time, and manage designs right inside Shopify Admin.
        </p>
        {showForm && (
          <Form className={styles.form} method="post">
            <label className={styles.label}>
              <span>Shop domain</span>
              <input className={styles.input} type="text" name="shop" />
              <span>{errors?.shop ?? "e.g: festive-footer.myshopify.com"}</span>
            </label>
            <button className={styles.button} type="submit">
              Open in Shopify Admin
            </button>
          </Form>
        )}
        <ul className={styles.list}>
          <li>
            <strong>20 Festive Templates</strong>. Diwali, Christmas, Holi, Eid, Black Friday, and more — all unlocked.
          </li>
          <li>
            <strong>Real-Time Editor</strong>. Customize colors, gradients, SVG decorations, animations, typography, and layout.
          </li>
          <li>
            <strong>Responsive Preview</strong>. Test desktop, tablet, mobile, and full storefront layouts side by side.
          </li>
        </ul>
      </div>
    </div>
  );
}
