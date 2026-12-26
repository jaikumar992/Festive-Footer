/**
 * Default merchant footer content & baseline configuration.
 *
 * Content (brand logo, name, contact details, navigation links, sections,
 * social links, newsletter copy, legal/copyright, payment badges) is
 * strictly decoupled from visual festival theme settings so switching
 * festivals preserves all merchant edits automatically.
 */

export const FONT_OPTIONS = [
  { label: "Inter", value: "'Inter', ui-sans-serif, system-ui, sans-serif" },
  { label: "Poppins", value: "'Poppins', ui-sans-serif, system-ui, sans-serif" },
  { label: "Playfair Display", value: "'Playfair Display', Georgia, serif" },
  { label: "Georgia", value: "Georgia, 'Times New Roman', serif" },
  { label: "Arial", value: "Arial, Helvetica, sans-serif" },
];

export const DECORATION_TYPE_OPTIONS = [
  { value: "none", label: "None" },
  { value: "snowflakes", label: "Snowflakes" },
  { value: "trees", label: "Christmas Trees" },
  { value: "gifts", label: "Gift Boxes" },
  { value: "diyas", label: "Diyas" },
  { value: "rangoli", label: "Rangoli" },
  { value: "hearts", label: "Hearts" },
  { value: "roses", label: "Roses" },
  { value: "stars", label: "Stars" },
  { value: "pumpkins", label: "Pumpkins" },
  { value: "bats", label: "Bats" },
  { value: "lanterns", label: "Lanterns" },
  { value: "flowers", label: "Flowers" },
  { value: "lotus", label: "Lotus" },
  { value: "confetti", label: "Confetti" },
  { value: "fireworks", label: "Fireworks" },
  { value: "crescent", label: "Crescent & Stars" },
  { value: "geometric", label: "Geometric Pattern" },
  { value: "leaves", label: "Autumn Leaves" },
  { value: "eggs", label: "Easter Eggs" },
  { value: "shamrocks", label: "Shamrocks" },
  { value: "rakhi", label: "Rakhi & Flowers" },
  { value: "tricolor", label: "Tricolor Ribbons" },
  { value: "garba", label: "Festive Toran & Mandalas" },
  { value: "clouds", label: "Cloud Patterns" },
  { value: "sale", label: "Bold Sale Badges" },
  { value: "splashes", label: "Color Splashes" },
  { value: "menorah", label: "Menorah" },
];

export const ANIMATION_TYPE_OPTIONS = [
  { value: "none", label: "None" },
  { value: "snow", label: "Falling Snowflakes" },
  { value: "hearts", label: "Floating Hearts" },
  { value: "diyas", label: "Glowing Diyas" },
  { value: "stars", label: "Sparkling Stars" },
  { value: "confetti", label: "Falling Confetti" },
  { value: "lanterns", label: "Floating Lanterns" },
  { value: "leaves", label: "Moving Autumn Leaves" },
  { value: "fireworks", label: "Sparkling Fireworks" },
];

export const BORDER_STYLE_OPTIONS = [
  { value: "none", label: "None" },
  { value: "solid", label: "Solid Accent Line" },
  { value: "dashed", label: "Dashed Trim" },
  { value: "double", label: "Double Classic" },
  { value: "dotted", label: "Dotted Festive" },
  { value: "scallop", label: "Festive Scallop" },
  { value: "tricolor", label: "Tricolor Band" },
  { value: "diagonal", label: "Diagonal Stripe" },
  { value: "zigzag", label: "Festive Zigzag" },
  { value: "garland", label: "Light Garland" },
  { value: "ornate", label: "Ornate Gold Line" },
];

export const SECTION_TYPE_OPTIONS = [
  { value: "brand", label: "Brand Information" },
  { value: "links", label: "Navigation Links" },
  { value: "support", label: "Customer Support" },
  { value: "contact", label: "Contact Information" },
  { value: "newsletter", label: "Newsletter" },
  { value: "social", label: "Social Media" },
  { value: "custom_text", label: "Custom Text" },
  { value: "custom_image", label: "Custom Image" },
  { value: "payments", label: "Payment Methods" },
];

export const SOCIAL_PLATFORM_OPTIONS = [
  { value: "instagram", label: "Instagram" },
  { value: "facebook", label: "Facebook" },
  { value: "twitter", label: "X / Twitter" },
  { value: "youtube", label: "YouTube" },
  { value: "pinterest", label: "Pinterest" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "tiktok", label: "TikTok" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "telegram", label: "Telegram" },
  { value: "website", label: "Custom Website" },
];

export const PAYMENT_METHOD_OPTIONS = [
  { value: "visa", label: "Visa" },
  { value: "mastercard", label: "Mastercard" },
  { value: "amex", label: "American Express" },
  { value: "paypal", label: "PayPal" },
  { value: "shoppay", label: "Shop Pay" },
  { value: "applepay", label: "Apple Pay" },
  { value: "googlepay", label: "Google Pay" },
  { value: "upi", label: "UPI" },
  { value: "rupay", label: "RuPay" },
];

/**
 * Complete, editable merchant footer content model.
 * Saved independently from festival theme styling.
 */
export const DEFAULT_FOOTER_CONTENT = {
  brand: {
    showLogo: true,
    logoUrl: "/assets/icons/store-logo.svg",
    logoWidth: 34,
    logoHeight: 34,
    logoRadius: 8,
    logoAlign: "left",
    logoLink: "/",
    showName: true,
    name: "Aura Goods Co.",
    fontFamily: "",
    fontSize: 16,
    fontWeight: 600,
    color: "",
    description: "Thoughtful everyday essentials crafted for modern living.",
  },
  contact: {
    enabled: true,
    iconColor: "",
    iconSize: 14,
    email: { enabled: true, value: "hello@auragoods.example" },
    phone: { enabled: true, value: "+1 (555) 234-8910" },
    whatsapp: { enabled: false, value: "+15552348910" },
    address: { enabled: true, value: "742 Market Street, Suite 400, San Francisco, CA" },
    mapsUrl: { enabled: false, value: "https://maps.google.com/?q=San+Francisco+CA" },
    hours: { enabled: false, value: "Mon–Sat, 9:00 AM – 6:00 PM" },
  },
  sections: [
    {
      id: "sec-brand",
      type: "brand",
      title: "Brand",
      enabled: true,
      align: "inherit",
      showContact: true,
      showSocial: true,
    },
    {
      id: "sec-shop",
      type: "links",
      title: "Shop",
      enabled: true,
      align: "inherit",
      links: [
        { id: "lnk-new", label: "New Arrivals", url: "/collections/all", newTab: false, enabled: true },
        { id: "lnk-best", label: "Best Sellers", url: "/collections/best-sellers", newTab: false, enabled: true },
        { id: "lnk-gifts", label: "Gift Collections", url: "/collections/gifts", newTab: false, enabled: true },
        { id: "lnk-bundles", label: "Seasonal Bundles", url: "/collections/bundles", newTab: false, enabled: true },
        { id: "lnk-story", label: "Our Story", url: "/pages/about", newTab: false, enabled: true },
      ],
    },
    {
      id: "sec-care",
      type: "support",
      title: "Customer Care",
      enabled: true,
      align: "inherit",
      supportText: "",
      links: [
        { id: "lnk-contact", label: "Contact Us", url: "/pages/contact", newTab: false, enabled: true },
        { id: "lnk-shipping", label: "Shipping & Delivery", url: "/policies/shipping-policy", newTab: false, enabled: true },
        { id: "lnk-returns", label: "Returns & Exchanges", url: "/policies/refund-policy", newTab: false, enabled: true },
        { id: "lnk-track", label: "Track Your Order", url: "/pages/track-order", newTab: false, enabled: true },
        { id: "lnk-faqs", label: "FAQs", url: "/pages/faqs", newTab: false, enabled: true },
      ],
    },
    {
      id: "sec-newsletter",
      type: "newsletter",
      title: "Join Our Newsletter",
      enabled: true,
      align: "inherit",
    },
  ],
  social: {
    enabled: true,
    iconSize: 18,
    iconColor: "",
    iconBg: "transparent",
    iconRadius: 999,
    gap: 10,
    align: "inherit",
    items: [
      { id: "soc-ig", platform: "instagram", label: "Instagram", url: "https://instagram.com", enabled: true, newTab: true },
      { id: "soc-fb", platform: "facebook", label: "Facebook", url: "https://facebook.com", enabled: true, newTab: true },
      { id: "soc-tw", platform: "twitter", label: "X / Twitter", url: "https://x.com", enabled: true, newTab: true },
      { id: "soc-yt", platform: "youtube", label: "YouTube", url: "https://youtube.com", enabled: true, newTab: true },
      { id: "soc-pt", platform: "pinterest", label: "Pinterest", url: "https://pinterest.com", enabled: true, newTab: true },
      { id: "soc-li", platform: "linkedin", label: "LinkedIn", url: "https://linkedin.com", enabled: false, newTab: true },
      { id: "soc-tt", platform: "tiktok", label: "TikTok", url: "https://tiktok.com", enabled: false, newTab: true },
      { id: "soc-wa", platform: "whatsapp", label: "WhatsApp", url: "https://wa.me/15552348910", enabled: false, newTab: true },
      { id: "soc-tg", platform: "telegram", label: "Telegram", url: "https://t.me", enabled: false, newTab: true },
      { id: "soc-web", platform: "website", label: "Website", url: "https://example.com", enabled: false, newTab: true },
    ],
  },
  newsletter: {
    enabled: true,
    heading: "Join Our Newsletter",
    description: "Get early access to seasonal collections, festive drops, and member-only offers.",
    placeholder: "Enter your email address",
    buttonText: "Subscribe",
    buttonBg: "",
    buttonTextColor: "",
    inputBg: "#FFFFFF",
    inputBorderColor: "rgba(0,0,0,0.12)",
    inputRadius: 8,
    buttonRadius: 8,
    align: "inherit",
    destinationUrl: "",
  },
  legal: {
    autoYear: true,
    copyrightYear: String(new Date().getFullYear()),
    brandName: "Aura Goods Co.",
    copyrightText: "© {year} {brandName}. All rights reserved.",
    links: [
      { id: "pol-privacy", label: "Privacy Policy", url: "/policies/privacy-policy", enabled: true, newTab: false },
      { id: "pol-terms", label: "Terms of Service", url: "/policies/terms-of-service", enabled: true, newTab: false },
      { id: "pol-refund", label: "Refund Policy", url: "/policies/refund-policy", enabled: true, newTab: false },
      { id: "pol-shipping", label: "Shipping Policy", url: "/policies/shipping-policy", enabled: false, newTab: false },
    ],
  },
  payments: {
    enabled: true,
    size: 24,
    spacing: 6,
    align: "right",
    items: [
      { id: "pay-visa", method: "visa", label: "Visa", enabled: true },
      { id: "pay-mc", method: "mastercard", label: "Mastercard", enabled: true },
      { id: "pay-amex", method: "amex", label: "American Express", enabled: true },
      { id: "pay-pp", method: "paypal", label: "PayPal", enabled: true },
      { id: "pay-sp", method: "shoppay", label: "Shop Pay", enabled: true },
      { id: "pay-ap", method: "applepay", label: "Apple Pay", enabled: true },
      { id: "pay-gp", method: "googlepay", label: "Google Pay", enabled: false },
      { id: "pay-upi", method: "upi", label: "UPI", enabled: false },
      { id: "pay-rupay", method: "rupay", label: "RuPay", enabled: false },
    ],
  },
};

/**
 * Legacy compatibility export for existing components that read storeContent.
 */
export const DEFAULT_STORE_CONTENT = {
  storeName: DEFAULT_FOOTER_CONTENT.brand.name,
  storeLogoUrl: DEFAULT_FOOTER_CONTENT.brand.logoUrl,
  storeTagline: DEFAULT_FOOTER_CONTENT.brand.description,
  contactEmail: DEFAULT_FOOTER_CONTENT.contact.email.value,
  contactPhone: DEFAULT_FOOTER_CONTENT.contact.phone.value,
  storeAddress: DEFAULT_FOOTER_CONTENT.contact.address.value,
  quickLinksTitle: "Shop",
  quickLinks: DEFAULT_FOOTER_CONTENT.sections[1].links.map((l) => ({
    label: l.label,
    href: l.url,
  })),
  supportLinksTitle: "Customer Care",
  supportLinks: DEFAULT_FOOTER_CONTENT.sections[2].links.map((l) => ({
    label: l.label,
    href: l.url,
  })),
  policyLinks: DEFAULT_FOOTER_CONTENT.legal.links
    .filter((l) => l.enabled)
    .map((l) => ({ label: l.label, href: l.url })),
  newsletterTitle: DEFAULT_FOOTER_CONTENT.newsletter.heading,
  newsletterSubtitle: DEFAULT_FOOTER_CONTENT.newsletter.description,
  newsletterPlaceholder: DEFAULT_FOOTER_CONTENT.newsletter.placeholder,
  newsletterButtonText: DEFAULT_FOOTER_CONTENT.newsletter.buttonText,
  socialLinks: DEFAULT_FOOTER_CONTENT.social.items
    .filter((s) => s.enabled)
    .map((s) => ({ platform: s.platform, label: s.label, href: s.url })),
  paymentMethods: DEFAULT_FOOTER_CONTENT.payments.items
    .filter((p) => p.enabled)
    .map((p) => p.method),
  copyrightTemplate: DEFAULT_FOOTER_CONTENT.legal.copyrightText,
};

export const ORIGINAL_FOOTER_THEME = {
  id: "original-store-footer",
  festivalName: "Original",
  templateName: "Classic Minimal Store Footer",
  category: "Special Occasions",
  isOriginal: true,
  previewAccent: "#475569",
  swatchColors: ["#1E293B", "#334155", "#E2E8F0"],
  background: {
    type: "solid",
    color: "#111827",
    gradientDirection: "135deg",
    gradientStart: "#111827",
    gradientEnd: "#1F2937",
    image: "",
    imageOpacity: 0.25,
    imagePosition: "center",
    imageSize: "cover",
  },
  colors: {
    heading: "#F9FAFB",
    body: "#D1D5DB",
    accent: "#6366F1",
    link: "#E5E7EB",
    linkHover: "#A5B4FC",
    socialIcon: "#D1D5DB",
    buttonBg: "#4F46E5",
    buttonText: "#FFFFFF",
    divider: "#374151",
    borderAccent: "#374151",
  },
  text: {
    heading: "Aura Goods Co.",
    description:
      "Thoughtful everyday essentials crafted for modern living. Free shipping on orders over $75.",
  },
  typography: {
    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
    headingSize: 22,
    bodySize: 13,
    headingWeight: 600,
    align: "left",
    letterSpacing: 0,
  },
  decoration: {
    enabled: false,
    type: "none",
    secondaryType: "none",
    size: "md",
    color: "#6366F1",
    secondaryColor: "#A5B4FC",
    opacity: 0.65,
    position: "corners",
    density: "low",
    borderStyle: "solid",
    patternVariant: "none",
  },
  animation: {
    enabled: false,
    type: "none",
    speed: 1,
    intensity: 0.5,
  },
  layout: {
    columns: 4,
    columnWidths: "",
    fullWidth: true,
    maxWidth: 1440,
    minHeight: 280,
    paddingTop: 52,
    paddingBottom: 32,
    paddingX: 36,
    columnGap: 32,
    rowGap: 24,
    contentAlign: "left",
    dividerStyle: "solid",
    borderRadius: 0,
    socialIconSize: 18,
    buttonRadius: 8,
    collapsibleMobile: false,
  },
  visibility: {
    greeting: true,
    description: true,
    decorations: false,
    socialIcons: true,
    newsletter: true,
    paymentIcons: true,
  },
};

export const DEFAULT_APP_SETTINGS = {
  demoStoreName: "Aura Goods Co.",
  defaultPreviewDevice: "desktop",
  animationsEnabledGlobal: true,
  reducedMotionRespect: true,
};
