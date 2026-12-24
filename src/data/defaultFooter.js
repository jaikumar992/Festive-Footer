/**
 * Default mock storefront content & baseline footer configuration.
 *
 * Content (links, policies, contact info, newsletter copy, payments)
 * is intentionally separated from visual theme settings so switching
 * festival themes preserves all merchant data.
 */

export const DEFAULT_STORE_CONTENT = {
  storeName: 'Aura Goods Co.',
  storeLogoUrl: '/assets/icons/store-logo.svg',
  storeTagline: 'Thoughtful everyday essentials crafted for modern living.',
  contactEmail: 'hello@auragoods.example',
  contactPhone: '+1 (555) 234-8910',
  storeAddress: '742 Market Street, Suite 400, San Francisco, CA',
  quickLinksTitle: 'Shop',
  quickLinks: [
    { label: 'New Arrivals', href: '#new-arrivals' },
    { label: 'Best Sellers', href: '#best-sellers' },
    { label: 'Gift Collections', href: '#gift-collections' },
    { label: 'Seasonal Bundles', href: '#seasonal-bundles' },
    { label: 'Our Story', href: '#our-story' },
  ],
  supportLinksTitle: 'Customer Care',
  supportLinks: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Shipping & Delivery', href: '#shipping' },
    { label: 'Returns & Exchanges', href: '#returns' },
    { label: 'Track Your Order', href: '#track-order' },
    { label: 'FAQs', href: '#faqs' },
  ],
  policyLinks: [
    { label: 'Privacy Policy', href: '#privacy-policy' },
    { label: 'Terms of Service', href: '#terms' },
    { label: 'Refund Policy', href: '#refund-policy' },
  ],
  newsletterTitle: 'Join Our Newsletter',
  newsletterSubtitle: 'Get early access to seasonal collections, festive drops, and member-only offers.',
  newsletterPlaceholder: 'Enter your email address',
  newsletterButtonText: 'Subscribe',
  socialLinks: [
    { platform: 'instagram', label: 'Instagram', href: '#instagram' },
    { platform: 'facebook', label: 'Facebook', href: '#facebook' },
    { platform: 'twitter', label: 'X (Twitter)', href: '#twitter' },
    { platform: 'youtube', label: 'YouTube', href: '#youtube' },
    { platform: 'pinterest', label: 'Pinterest', href: '#pinterest' },
  ],
  paymentMethods: ['visa', 'mastercard', 'amex', 'paypal', 'shoppay', 'applepay'],
  copyrightTemplate: '© {year} {storeName}. All rights reserved. Powered by Shopify (Demo).',
};

export const FONT_OPTIONS = [
  { label: 'Inter', value: "'Inter', ui-sans-serif, system-ui, sans-serif" },
  { label: 'Poppins', value: "'Poppins', ui-sans-serif, system-ui, sans-serif" },
  { label: 'Playfair Display', value: "'Playfair Display', Georgia, serif" },
  { label: 'Georgia', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Arial', value: 'Arial, Helvetica, sans-serif' },
];

export const DECORATION_TYPE_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'snowflakes', label: 'Snowflakes' },
  { value: 'trees', label: 'Christmas Trees' },
  { value: 'gifts', label: 'Gift Boxes' },
  { value: 'diyas', label: 'Diyas' },
  { value: 'rangoli', label: 'Rangoli' },
  { value: 'hearts', label: 'Hearts' },
  { value: 'roses', label: 'Roses' },
  { value: 'stars', label: 'Stars' },
  { value: 'pumpkins', label: 'Pumpkins' },
  { value: 'bats', label: 'Bats' },
  { value: 'lanterns', label: 'Lanterns' },
  { value: 'flowers', label: 'Flowers' },
  { value: 'lotus', label: 'Lotus' },
  { value: 'confetti', label: 'Confetti' },
  { value: 'fireworks', label: 'Fireworks' },
  { value: 'crescent', label: 'Crescent & Stars' },
  { value: 'geometric', label: 'Geometric Pattern' },
  { value: 'leaves', label: 'Autumn Leaves' },
  { value: 'eggs', label: 'Easter Eggs' },
  { value: 'shamrocks', label: 'Shamrocks' },
  { value: 'rakhi', label: 'Rakhi & Flowers' },
  { value: 'tricolor', label: 'Tricolor Ribbons' },
  { value: 'garba', label: 'Festive Toran & Mandalas' },
  { value: 'clouds', label: 'Cloud Patterns' },
  { value: 'sale', label: 'Bold Sale Badges' },
  { value: 'splashes', label: 'Color Splashes' },
];

export const ANIMATION_TYPE_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'snow', label: 'Falling Snowflakes' },
  { value: 'hearts', label: 'Floating Hearts' },
  { value: 'diyas', label: 'Glowing Diyas' },
  { value: 'stars', label: 'Sparkling Stars' },
  { value: 'confetti', label: 'Falling Confetti' },
  { value: 'lanterns', label: 'Floating Lanterns' },
  { value: 'leaves', label: 'Moving Autumn Leaves' },
  { value: 'fireworks', label: 'Sparkling Fireworks' },
];

export const BORDER_STYLE_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'solid', label: 'Solid Accent Line' },
  { value: 'dashed', label: 'Dashed Trim' },
  { value: 'double', label: 'Double Classic' },
  { value: 'dotted', label: 'Dotted Festive' },
  { value: 'scallop', label: 'Festive Scallop' },
  { value: 'tricolor', label: 'Tricolor Band' },
  { value: 'diagonal', label: 'Diagonal Stripe' },
  { value: 'zigzag', label: 'Festive Zigzag' },
  { value: 'garland', label: 'Light Garland' },
  { value: 'ornate', label: 'Ornate Gold Line' },
];

/**
 * Original baseline non-festive storefront footer configuration.
 * Used when the merchant selects "Reset to Original Footer".
 */
export const ORIGINAL_FOOTER_THEME = {
  id: 'original-store-footer',
  festivalName: 'Original',
  templateName: 'Classic Minimal Store Footer',
  category: 'Special Occasions',
  isOriginal: true,
  previewAccent: '#475569',
  swatchColors: ['#1E293B', '#334155', '#E2E8F0'],
  background: {
    type: 'solid',
    color: '#111827',
    gradientDirection: '135deg',
    gradientStart: '#111827',
    gradientEnd: '#1F2937',
    image: '',
    imageOpacity: 0.25,
    imagePosition: 'center',
    imageSize: 'cover',
  },
  colors: {
    heading: '#F9FAFB',
    body: '#D1D5DB',
    accent: '#6366F1',
    link: '#E5E7EB',
    linkHover: '#A5B4FC',
    socialIcon: '#D1D5DB',
    buttonBg: '#4F46E5',
    buttonText: '#FFFFFF',
    divider: '#374151',
    borderAccent: '#374151',
  },
  text: {
    heading: 'Aura Goods Co.',
    description: 'Thoughtful everyday essentials crafted for modern living. Free shipping on orders over $75.',
  },
  typography: {
    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
    headingSize: 22,
    bodySize: 13,
    headingWeight: 600,
    align: 'left',
    letterSpacing: 0,
  },
  decoration: {
    enabled: false,
    type: 'none',
    secondaryType: 'none',
    size: 'md',
    color: '#6366F1',
    secondaryColor: '#A5B4FC',
    opacity: 0.65,
    position: 'corners',
    density: 'low',
    borderStyle: 'solid',
    patternVariant: 'none',
  },
  animation: {
    enabled: false,
    type: 'none',
    speed: 1,
    intensity: 0.5,
  },
  layout: {
    columns: 4,
    minHeight: 280,
    paddingTop: 52,
    paddingBottom: 32,
    paddingX: 36,
    columnGap: 32,
    contentAlign: 'left',
    dividerStyle: 'solid',
    borderRadius: 0,
    socialIconSize: 18,
    buttonRadius: 8,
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
  demoStoreName: 'Aura Goods Co.',
  defaultPreviewDevice: 'desktop',
  animationsEnabledGlobal: true,
  reducedMotionRespect: true,
};
