import { redirect, Form, useActionData, useLoaderData } from "react-router";
import { login } from "../../shopify.server";
import { loginErrorMessage } from "./error.server";
import { FESTIVAL_THEMES } from "../../data/festivalThemes";
import { PLANS, PLAN_ORDER } from "../../data/plans";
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

const FESTIVE_CHIPS = [
  { name: "Diwali", accent: "#f59e0b", bg: "linear-gradient(135deg, #451a03, #78350f)" },
  { name: "Christmas", accent: "#f87171", bg: "linear-gradient(135deg, #064e3b, #7f1d1d)" },
  { name: "New Year", accent: "#fde68a", bg: "linear-gradient(135deg, #0f172a, #312e81)" },
  { name: "Holi", accent: "#f472b6", bg: "linear-gradient(135deg, #831843, #4c1d95)" },
  { name: "Eid", accent: "#34d399", bg: "linear-gradient(135deg, #064e3b, #0f766e)" },
  { name: "Black Friday", accent: "#c4b5fd", bg: "linear-gradient(135deg, #09090b, #2e1065)" },
];

export default function App() {
  const { showForm } = useLoaderData();
  const actionData = useActionData();
  const errors = actionData?.errors;

  const templateCount = FESTIVAL_THEMES.length;
  const pricingSummary = PLAN_ORDER.map(
    (id) => `${PLANS[id].name} ${PLANS[id].priceLabel}`,
  ).join(" · ");

  const features = [
    {
      title: `${templateCount} Festive Templates`,
      description:
        "Diwali, Christmas, New Year, Holi, Eid, Halloween, Black Friday, and more — crafted with bespoke SVG motifs and seasonal palettes.",
      badge: "Live Library",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l2.4 5.2L20 8l-4.2 4 1.1 5.6L12 15l-4.9 2.6L8.2 12 4 8l5.6-.8L12 2z" />
        </svg>
      ),
    },
    {
      title: "Real-Time Editor",
      description:
        "Customize brand logo, colors, gradients, festive decorations, animations, typography, links, and layout with instant visual feedback.",
      badge: "Click to Edit",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
    },
    {
      title: "Responsive Preview",
      description:
        "Preview desktop, tablet, mobile, and full storefront layouts with zoom controls before publishing directly to your Shopify theme.",
      badge: "Multi-Device",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      ),
    },
    {
      title: "Flexible Plans & Pricing",
      description:
        "Start free with 3 templates, upgrade to Basic for 12 templates and animations, or unlock all templates and unlimited saved designs on Pro.",
      badge: pricingSummary,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 18h20L20 7l-5 4-3-6-3 6-5-4-2 11z" />
          <path d="M4 21h16" />
        </svg>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      {/* Ambient gradient orbs */}
      <div className={styles.orbOne} aria-hidden="true" />
      <div className={styles.orbTwo} aria-hidden="true" />
      <div className={styles.orbThree} aria-hidden="true" />

      {/* Subtle festive floating SVG illustrations */}
      <div className={styles.decorLayer} aria-hidden="true">
        {/* Twinkling stars */}
        <svg className={`${styles.decorItem} ${styles.starOne}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1l2.8 7.2L22 11l-7.2 2.8L12 21l-2.8-7.2L2 11l7.2-2.8L12 1z" />
        </svg>
        <svg className={`${styles.decorItem} ${styles.starTwo}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1L12 2z" />
        </svg>
        <svg className={`${styles.decorItem} ${styles.starThree}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
        </svg>

        {/* Crescent moon illustration */}
        <svg className={`${styles.decorItem} ${styles.moon}`} viewBox="0 0 64 64" fill="none">
          <path
            d="M42.5 47.5A21 21 0 0121.8 14.2a19 19 0 1026.9 26.9c-2 2.3-4.1 4.4-6.2 6.4z"
            fill="currentColor"
          />
        </svg>

        {/* Snowflake illustration */}
        <svg className={`${styles.decorItem} ${styles.snowflake}`} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M32 6v52M6 32h52M13.6 13.6l36.8 36.8M50.4 13.6L13.6 50.4" />
          <path d="M26 12l6 6 6-6M26 52l6-6 6 6M12 26l6 6-6 6M52 26l-6 6 6 6" />
        </svg>

        {/* Minimal glowing diya illustration */}
        <svg className={`${styles.decorItem} ${styles.diya}`} viewBox="0 0 64 64" fill="none">
          <path
            d="M32 10c4 7 9 11 9 17a9 9 0 11-18 0c0-6 5-10 9-17z"
            fill="#fbbf24"
            fillOpacity="0.65"
          />
          <path
            d="M12 36h40c-2 11-10 17-20 17s-18-6-20-17z"
            fill="currentColor"
            fillOpacity="0.45"
          />
          <path d="M18 36c3 4 8 6 14 6s11-2 14-6" stroke="#fde68a" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Subtle geometric gift box illustration */}
        <svg className={`${styles.decorItem} ${styles.gift}`} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="12" y="26" width="40" height="28" rx="4" />
          <rect x="9" y="18" width="46" height="8" rx="2" />
          <path d="M32 18v36M32 18c-3-8-12-8-12-2s8 2 12 2zm0 0c3-8 12-8 12-2s-8 2-12 2z" />
        </svg>
      </div>

      {/* Main Content Wrapper */}
      <div className={styles.container}>
        {/* Top Brand Bar */}
        <header className={styles.header}>
          <div className={styles.brandMark}>
            <img
              src="/assets/icons/festive-footer-logo.svg"
              alt="Festive Footer logo"
              className={styles.logo}
            />
            <div>
              <div className={styles.brandName}>Festive Footer</div>
              <div className={styles.brandTagline}>Make Your Store Festive.</div>
            </div>
          </div>

          <span className={styles.headerBadge}>
            <span className={styles.pulseDot} />
            Shopify Embedded App
          </span>
        </header>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              <svg viewBox="0 0 24 24" fill="currentColor" className={styles.eyebrowIcon} aria-hidden="true">
                <path d="M12 1l2.4 6.6L21 10l-6.6 2.4L12 19l-2.4-6.6L3 10l6.6-2.4L12 1z" />
              </svg>
              <span>{templateCount} Seasonal Templates Ready to Publish</span>
            </div>

            <h1 className={styles.heading}>
              Transform your storefront footer for{" "}
              <span className={styles.gradientText}>every celebration</span>
            </h1>

            <p className={styles.subtitle}>
              Browse handcrafted festival templates, customize every detail in a
              real-time visual editor, preview across devices, and publish
              straight inside Shopify Admin.
            </p>

            {/* Miniature Festive Theme Preview Strip */}
            <div className={styles.themeStrip} aria-label="Featured festival themes">
              {FESTIVE_CHIPS.map((chip) => (
                <div
                  key={chip.name}
                  className={styles.themeChip}
                  style={{ background: chip.bg }}
                >
                  <span
                    className={styles.chipDot}
                    style={{ backgroundColor: chip.accent }}
                  />
                  <span>{chip.name}</span>
                </div>
              ))}
            </div>

            {/* Key Metrics */}
            <div className={styles.statsRow}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>{templateCount}</span>
                <span className={styles.statLabel}>Templates</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <span className={styles.statValue}>Live</span>
                <span className={styles.statLabel}>Visual Editor</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <span className={styles.statValue}>$0</span>
                <span className={styles.statLabel}>Free to Start</span>
              </div>
            </div>
          </div>

          {/* Right Column: Modern Shop Domain Login Card */}
          <div className={styles.loginCardWrap}>
            <div className={styles.loginCard}>
              <div className={styles.loginHeader}>
                <div className={styles.loginLogoWrap}>
                  <img
                    src="/assets/icons/festive-footer-logo.svg"
                    alt=""
                    className={styles.loginLogo}
                    aria-hidden="true"
                  />
                </div>
                <h2 className={styles.loginTitle}>Open in Shopify Admin</h2>
                <p className={styles.loginSubtitle}>
                  Enter your Shopify store domain to launch Festive Footer inside
                  your admin dashboard.
                </p>
              </div>

              {showForm && (
                <Form className={styles.form} method="post">
                  <label className={styles.label} htmlFor="ff-shop-input">
                    <span className={styles.labelText}>Shop domain</span>
                    <div
                      className={`${styles.inputWrap} ${
                        errors?.shop ? styles.inputWrapError : ""
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.inputIcon}
                        aria-hidden="true"
                      >
                        <path d="M3 9l1.5-5h15L21 9" />
                        <path d="M4 9v10a1 1 0 001 1h14a1 1 0 001-1V9" />
                        <path d="M9 20v-6h6v6" />
                      </svg>
                      <input
                        id="ff-shop-input"
                        className={styles.input}
                        type="text"
                        name="shop"
                        placeholder="festive-footer.myshopify.com"
                        autoComplete="url"
                      />
                    </div>
                    <span
                      className={
                        errors?.shop ? styles.errorHint : styles.helperHint
                      }
                    >
                      {errors?.shop ?? "e.g. your-store.myshopify.com"}
                    </span>
                  </label>

                  <button className={styles.button} type="submit">
                    <span>Open in Shopify Admin</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.buttonIcon}
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </Form>
              )}

              <div className={styles.loginFooter}>
                <div className={styles.trustItem}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>Start on Free plan</span>
                </div>
                <div className={styles.trustItem}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>No theme code edits</span>
                </div>
                <div className={styles.trustItem}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>Secure Shopify OAuth</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className={styles.featuresSection} aria-label="App features">
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className={styles.featureCard}
                style={{ animationDelay: `${0.12 + index * 0.08}s` }}
              >
                <div className={styles.featureTop}>
                  <div className={styles.featureIcon}>{feature.icon}</div>
                  <span className={styles.featureBadge}>{feature.badge}</span>
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Pricing Highlights Strip */}
        <section className={styles.pricingStrip} aria-label="Plans overview">
          {PLAN_ORDER.map((planId) => {
            const plan = PLANS[planId];
            return (
              <div
                key={plan.id}
                className={`${styles.planPill} ${
                  plan.popular ? styles.planPillPopular : ""
                }`}
              >
                <div className={styles.planPillTop}>
                  <span className={styles.planName}>{plan.name}</span>
                  {plan.popular && (
                    <span className={styles.popularTag}>Most Popular</span>
                  )}
                </div>
                <div className={styles.planPriceRow}>
                  <span className={styles.planPrice}>{plan.priceLabel}</span>
                  <span className={styles.planPeriod}>{plan.periodLabel}</span>
                </div>
                <span className={styles.planMeta}>
                  {plan.templateLimit} templates ·{" "}
                  {Number.isFinite(plan.savedDesignLimit)
                    ? `${plan.savedDesignLimit} saved ${
                        plan.savedDesignLimit === 1 ? "design" : "designs"
                      }`
                    : "Unlimited designs"}
                </span>
              </div>
            );
          })}
        </section>

        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} Festive Footer. Built for Shopify.</span>
        </footer>
      </div>
    </div>
  );
}
