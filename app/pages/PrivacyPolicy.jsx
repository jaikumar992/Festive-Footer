import React from "react";
import { ShieldCheck, Lock, Database, Trash2, Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

const LAST_UPDATED = "December 26, 2026";

const SECTIONS = [
  {
    title: "1. Overview",
    icon: ShieldCheck,
    content: (
      <p>
        Festive Footer (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the App&rdquo;) provides
        customizable festival and seasonal footer themes for Shopify merchants. This Privacy Policy
        explains how information is collected, used, and protected when you install or use Festive
        Footer on your Shopify store.
      </p>
    ),
  },
  {
    title: "2. Information We Access & Store",
    icon: Database,
    content: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>Shopify Store Session Data:</strong> When you install Festive Footer, we store
          your store domain (<code>.myshopify.com</code>), granted access scopes, and OAuth session
          tokens securely in our database to authenticate requests inside Shopify Admin.
        </li>
        <li>
          <strong>Theme &amp; Footer Configuration:</strong> Your active published footer theme
          configuration is saved as an app installation metafield inside your Shopify store so the
          storefront app embed can display it accurately.
        </li>
        <li>
          <strong>Browser Local Storage:</strong> Draft template customizations, saved designs,
          editor preferences are stored locally in your browser&rsquo;s LocalStorage for a fast
          editing experience. Subscription plans are billed and verified directly through Shopify
          Billing.
        </li>
        <li>
          <strong>No Shopper Personal Data:</strong> Festive Footer does not collect, store, or
          track your customers&rsquo; names, addresses, order history, or payment card details.
          Newsletter forms rendered inside the footer submit directly through your store&rsquo;s
          native Shopify contact endpoint.
        </li>
      </ul>
    ),
  },
  {
    title: "3. How We Use Information",
    icon: Lock,
    content: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>To authenticate and operate the Festive Footer embedded app inside Shopify Admin.</li>
        <li>To publish, update, and display your selected festive footer on your storefront.</li>
        <li>To maintain app stability, security, and support for your store.</li>
        <li>We do <strong>not</strong> sell, rent, or share merchant data with advertisers or data brokers.</li>
      </ul>
    ),
  },
  {
    title: "4. Data Retention & Deletion",
    icon: Trash2,
    content: (
      <div className="space-y-2">
        <p>
          We retain your store session data only while Festive Footer is installed on your Shopify
          store. When you uninstall the App, Shopify sends an <code>app/uninstalled</code> webhook
          and we automatically remove your stored session records.
        </p>
        <p>
          You can clear draft designs and preferences stored in your browser at any time from the{" "}
          <strong>Settings</strong> page inside the App. To request manual deletion of any data
          associated with your store, please contact us using the details below.
        </p>
      </div>
    ),
  },
  {
    title: "5. Security",
    icon: ShieldCheck,
    content: (
      <p>
        All communication between Shopify, your browser, our servers, and our database is encrypted
        using HTTPS/TLS. We request only the minimum Shopify API scopes required to render and
        manage your storefront footer configuration.
      </p>
    ),
  },
  {
    title: "6. Contact Us",
    icon: Mail,
    content: (
      <p>
        If you have questions about this Privacy Policy or wish to submit a data access or deletion
        request, please contact us at{" "}
        <a
          href="mailto:support@festive-footer.vercel.app"
          className="text-indigo-600 hover:underline font-medium"
        >
          support@festive-footer.vercel.app
        </a>{" "}
        and include your <code>.myshopify.com</code> store domain.
      </p>
    ),
  },
];

export function PrivacyPolicy({ embedded = false }) {
  if (embedded) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <div className="shopify-card p-6 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-[#1A1C1E] tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs text-[#616569]">
                Festive Footer · Last updated {LAST_UPDATED}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <section key={section.title} className="shopify-card p-5 sm:p-6 bg-white space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-indigo-600 shrink-0" />
                  <h2 className="text-sm sm:text-base font-semibold text-[#1A1C1E]">
                    {section.title}
                  </h2>
                </div>
                <div className="text-sm text-[#4A4E54] leading-relaxed">{section.content}</div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full text-slate-900"
      style={{
        background:
          "linear-gradient(160deg, #0f0720 0%, #1c0b3a 42%, #2a1154 76%, #130829 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src="/assets/icons/festive-footer-logo.svg"
              alt="Festive Footer logo"
              className="w-10 h-10 rounded-xl shadow-md border border-white/20"
            />
            <div>
              <div className="text-base font-bold text-white leading-tight">Festive Footer</div>
              <div className="text-xs text-purple-200/80 leading-tight">Make Your Store Festive.</div>
            </div>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-purple-100 bg-white/10 hover:bg-white/15 border border-purple-200/25 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </header>

        {/* Main Card */}
        <main className="bg-white rounded-2xl border border-purple-200/30 shadow-2xl overflow-hidden">
          <div className="px-6 sm:px-8 py-6 border-b border-slate-200 bg-gradient-to-r from-indigo-50/80 to-purple-50/80">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Privacy Policy
                </h1>
                <p className="text-xs text-slate-600 mt-0.5">
                  Festive Footer Shopify App · Last updated {LAST_UPDATED}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 divide-y divide-slate-100">
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <section key={section.title} className="py-5 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-indigo-600 shrink-0" />
                    <h2 className="text-base font-semibold text-slate-900">{section.title}</h2>
                  </div>
                  <div className="text-sm text-slate-600 leading-relaxed">{section.content}</div>
                </section>
              );
            })}
          </div>
        </main>

        <footer className="text-center text-xs text-purple-200/70">
          © {new Date().getFullYear()} Festive Footer. Built for Shopify.
        </footer>
      </div>
    </div>
  );
}
