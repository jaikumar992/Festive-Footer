/**
 * Centralized pricing & subscription plan configuration.
 * Paid plans are billed in USD via the Shopify Billing API (every 30 days).
 */

export const PLAN_IDS = {
  FREE: "free",
  BASIC: "basic",
  PRO: "pro",
};

export const PLAN_ORDER = [PLAN_IDS.FREE, PLAN_IDS.BASIC, PLAN_IDS.PRO];

/**
 * Free plan: exactly 3 templates (Christmas, Diwali, New Year).
 */
export const FREE_TEMPLATE_IDS = [
  "christmas-wonder",
  "diwali-royal",
  "new-year-gala",
];

/**
 * Basic plan: the 3 Free templates + 9 additional templates = 12 total.
 */
export const BASIC_ADDITIONAL_TEMPLATE_IDS = [
  "valentines-velvet",
  "halloween-midnight",
  "holi-splash",
  "eid-al-fitr-emerald",
  "navratri-utsav",
  "thanksgiving-harvest",
  "easter-pastel-meadow",
  "mothers-day-garden",
  "fathers-day-tailored",
];

export const BASIC_TEMPLATE_IDS = [
  ...FREE_TEMPLATE_IDS,
  ...BASIC_ADDITIONAL_TEMPLATE_IDS,
];

/**
 * Animations available on Basic plan (Pro unlocks all animations).
 */
export const BASIC_ANIMATION_TYPES = ["none", "snow", "diyas", "confetti"];

export const PLANS = {
  [PLAN_IDS.FREE]: {
    id: PLAN_IDS.FREE,
    name: "Free",
    priceMonthly: 0,
    priceLabel: "$0",
    periodLabel: "/month",
    tagline: "Essential festive footers for getting started.",
    popular: false,
    templateLimit: 3,
    savedDesignLimit: 1,
    features: {
      fullColors: false,
      festiveAnimations: false,
      allAnimations: false,
      removeBranding: false,
      advancedLayout: false,
      advancedTypography: false,
      applyToAll: false,
    },
    featureList: [
      "Access to 3 templates (Christmas, Diwali, New Year)",
      "Logo, brand name, text & link customization",
      "Basic color customization",
      "1 saved design",
      "Responsive live preview",
      "FestiveFooter branding enabled",
    ],
  },
  [PLAN_IDS.BASIC]: {
    id: PLAN_IDS.BASIC,
    shopifyPlanName: "Festive Footer Basic",
    name: "Basic",
    priceMonthly: 59,
    currency: "USD",
    priceLabel: "$59",
    periodLabel: "/month",
    tagline: "More festivals, full colors, animations & no branding.",
    popular: true,
    templateLimit: 12,
    savedDesignLimit: 5,
    features: {
      fullColors: true,
      festiveAnimations: true,
      allAnimations: false,
      removeBranding: true,
      advancedLayout: false,
      advancedTypography: false,
      applyToAll: false,
    },
    featureList: [
      "Access to 12 templates",
      "All Free features",
      "Full color customization (gradients & background images)",
      "5 saved designs",
      "Festive animations",
      "Remove FestiveFooter branding",
    ],
  },
  [PLAN_IDS.PRO]: {
    id: PLAN_IDS.PRO,
    shopifyPlanName: "Festive Footer Pro",
    name: "Pro",
    priceMonthly: 109,
    currency: "USD",
    priceLabel: "$109",
    periodLabel: "/month",
    tagline: "Unlimited designs, all 22 templates & advanced controls.",
    popular: false,
    templateLimit: 22,
    savedDesignLimit: Infinity,
    features: {
      fullColors: true,
      festiveAnimations: true,
      allAnimations: true,
      removeBranding: true,
      advancedLayout: true,
      advancedTypography: true,
      applyToAll: true,
    },
    featureList: [
      "Access to all 22 templates",
      "All Basic features",
      "Unlimited saved designs",
      "Advanced layout & typography customization",
      "Apply branding to all templates",
      "All available animations",
    ],
  },
};

export const COMPARISON_ROWS = [
  { label: "Monthly price (USD)", free: "$0", basic: "$59", pro: "$109" },
  { label: "Festive templates", free: "3", basic: "12", pro: "All 22" },
  { label: "Saved designs", free: "1", basic: "5", pro: "Unlimited" },
  { label: "Logo, brand, text & links", free: true, basic: true, pro: true },
  { label: "Responsive live preview", free: true, basic: true, pro: true },
  { label: "Basic color customization", free: true, basic: true, pro: true },
  { label: "Full colors (gradients & images)", free: false, basic: true, pro: true },
  { label: "Festive animations", free: false, basic: true, pro: true },
  { label: "All available animations", free: false, basic: false, pro: true },
  { label: "Remove FestiveFooter branding", free: false, basic: true, pro: true },
  { label: "Advanced layout & typography", free: false, basic: false, pro: true },
  { label: "Apply branding to all templates", free: false, basic: false, pro: true },
];

export const FEATURE_REQUIRED_PLAN = {
  fullColors: PLAN_IDS.BASIC,
  festiveAnimations: PLAN_IDS.BASIC,
  allAnimations: PLAN_IDS.PRO,
  removeBranding: PLAN_IDS.BASIC,
  advancedLayout: PLAN_IDS.PRO,
  advancedTypography: PLAN_IDS.PRO,
  applyToAll: PLAN_IDS.PRO,
};

export function getPlanById(planId) {
  return PLANS[planId] || PLANS[PLAN_IDS.FREE];
}

export function getPlanRank(planId) {
  const idx = PLAN_ORDER.indexOf(planId);
  return idx === -1 ? 0 : idx;
}

export function isPlanHigher(targetPlanId, currentPlanId) {
  return getPlanRank(targetPlanId) > getPlanRank(currentPlanId);
}

export function isPlanLower(targetPlanId, currentPlanId) {
  return getPlanRank(targetPlanId) < getPlanRank(currentPlanId);
}

export function getRequiredPlanForTemplate(templateId) {
  if (!templateId || templateId === "original-store-footer") {
    return PLAN_IDS.FREE;
  }
  if (FREE_TEMPLATE_IDS.includes(templateId)) {
    return PLAN_IDS.FREE;
  }
  if (BASIC_TEMPLATE_IDS.includes(templateId)) {
    return PLAN_IDS.BASIC;
  }
  return PLAN_IDS.PRO;
}

export function canAccessTemplate(planId, templateId) {
  const required = getRequiredPlanForTemplate(templateId);
  return getPlanRank(planId) >= getPlanRank(required);
}

export function hasPlanFeature(planId, featureKey) {
  const plan = getPlanById(planId);
  return Boolean(plan.features?.[featureKey]);
}

export function getUpgradePlanForFeature(featureKey) {
  return FEATURE_REQUIRED_PLAN[featureKey] || PLAN_IDS.PRO;
}

export function formatSavedDesignLimit(limit) {
  return Number.isFinite(limit) ? String(limit) : "Unlimited";
}

export function canSaveNewDesign(planId, currentCount) {
  const plan = getPlanById(planId);
  if (!Number.isFinite(plan.savedDesignLimit)) return true;
  return currentCount < plan.savedDesignLimit;
}
