import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { FESTIVAL_THEMES, getThemeById } from "../data/festivalThemes";
import {
  ORIGINAL_FOOTER_THEME,
  DEFAULT_APP_SETTINGS,
  DEFAULT_FOOTER_CONTENT,
} from "../data/defaultFooter";
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
  removeStorage,
  clearAllFestiveFooterData,
} from "../utils/storage";
import { publishFooterTheme, resetStorefrontFooter } from "../utils/publishService";
import { deepClone, generateId, mergeWithBaseline } from "../utils/helpers";
import { useHistory } from "../hooks/useHistory";
import {
  PLAN_IDS,
  PLANS,
  getPlanById,
  getRequiredPlanForTemplate as getTemplateRequiredPlan,
  canAccessTemplate as checkCanAccessTemplate,
  hasPlanFeature,
  canSaveNewDesign,
} from "../data/plans";

const ThemeContext = createContext(null);

export const GLOBAL_APPLY_GROUPS = [
  { key: "brand", label: "Brand logo and name", isFestive: false },
  { key: "contact", label: "Contact information", isFestive: false },
  { key: "navigation", label: "Navigation links and URLs", isFestive: false },
  { key: "social", label: "Social media links", isFestive: false },
  { key: "newsletter", label: "Newsletter content", isFestive: false },
  { key: "legal", label: "Copyright and policies", isFestive: false },
  { key: "payments", label: "Payment icons", isFestive: false },
  { key: "typography", label: "Typography", isFestive: true },
  { key: "background", label: "Background and colors", isFestive: true },
  { key: "headings", label: "Festive headings and descriptions", isFestive: true },
  { key: "decorations", label: "Decorations and animations", isFestive: true },
  { key: "layout", label: "Layout and spacing", isFestive: true },
];

function getBaseTemplateTheme(templateId) {
  const found = getThemeById(templateId);
  if (found) return mergeWithBaseline(ORIGINAL_FOOTER_THEME, deepClone(found));
  if (templateId === ORIGINAL_FOOTER_THEME.id) return deepClone(ORIGINAL_FOOTER_THEME);
  const diwali = getThemeById("diwali-royal") || FESTIVAL_THEMES[0];
  return mergeWithBaseline(ORIGINAL_FOOTER_THEME, deepClone(diwali));
}

function buildBaseTemplateContent(storeName) {
  const base = deepClone(DEFAULT_FOOTER_CONTENT);
  if (storeName) {
    base.brand.name = storeName;
    base.legal.brandName = storeName;
  }
  return base;
}

/**
 * Pure helper that resolves a single template's independent configuration
 * without mutating any default or sibling template object.
 */
function resolveTemplatePair(templateId, customizationsMap, storeName) {
  const baseTheme = getBaseTemplateTheme(templateId);
  const baseContent = buildBaseTemplateContent(storeName);
  const override = customizationsMap && customizationsMap[templateId];

  if (!override || typeof override !== "object") {
    return {
      theme: baseTheme,
      content: baseContent,
      isCustomized: false,
      updatedAt: null,
    };
  }

  const theme = override.theme
    ? mergeWithBaseline(baseTheme, deepClone(override.theme))
    : baseTheme;
  const content = override.content
    ? mergeWithBaseline(baseContent, deepClone(override.content))
    : baseContent;

  return {
    theme,
    content,
    isCustomized: true,
    updatedAt: override.updatedAt || null,
  };
}

/**
 * Copies only the explicitly selected setting groups from source pair
 * onto a target pair, returning brand-new deep-cloned objects.
 */
function applySelectedGroups(sourceTheme, sourceContent, targetTheme, targetContent, selectedKeys) {
  const nextTheme = deepClone(targetTheme);
  const nextContent = deepClone(targetContent);

  selectedKeys.forEach((key) => {
    switch (key) {
      case "brand":
        nextContent.brand = deepClone(sourceContent.brand);
        break;
      case "contact":
        nextContent.contact = deepClone(sourceContent.contact);
        break;
      case "navigation":
        nextContent.sections = deepClone(sourceContent.sections);
        break;
      case "social":
        nextContent.social = deepClone(sourceContent.social);
        break;
      case "newsletter":
        nextContent.newsletter = deepClone(sourceContent.newsletter);
        break;
      case "legal":
        nextContent.legal = deepClone(sourceContent.legal);
        break;
      case "payments":
        nextContent.payments = deepClone(sourceContent.payments);
        break;
      case "typography":
        nextTheme.typography = deepClone(sourceTheme.typography);
        break;
      case "background":
        nextTheme.background = deepClone(sourceTheme.background);
        nextTheme.colors = deepClone(sourceTheme.colors);
        break;
      case "headings":
        nextTheme.text = deepClone(sourceTheme.text);
        break;
      case "decorations":
        nextTheme.decoration = deepClone(sourceTheme.decoration);
        nextTheme.animation = deepClone(sourceTheme.animation);
        break;
      case "layout":
        nextTheme.layout = deepClone(sourceTheme.layout);
        break;
      default:
        break;
    }
  });

  return { theme: nextTheme, content: nextContent };
}

export function ThemeProvider({
  children,
  connectedShop = "",
  themeEditorUrl = "",
  initialPublishedTheme = null,
  initialPlanId = PLAN_IDS.FREE,
  activeSubscription = null,
}) {
  const defaultStoreName = useMemo(() => {
    if (!connectedShop) return DEFAULT_APP_SETTINGS.demoStoreName;
    const pretty = connectedShop.replace(/\.myshopify\.com$/i, "").replace(/[-_]+/g, " ");
    return pretty
      .split(" ")
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }, [connectedShop]);

  const initialSettings = useMemo(
    () => ({
      ...DEFAULT_APP_SETTINGS,
      demoStoreName: defaultStoreName,
    }),
    [defaultStoreName],
  );

  const initialActiveId =
    initialPublishedTheme && initialPublishedTheme.id
      ? initialPublishedTheme.id
      : getThemeById("diwali-royal")?.id || FESTIVAL_THEMES[0].id;

  const initialActiveTheme = useMemo(() => {
    if (initialPublishedTheme && initialPublishedTheme.id) {
      return mergeWithBaseline(
        getBaseTemplateTheme(initialPublishedTheme.id),
        deepClone(initialPublishedTheme),
      );
    }
    return getBaseTemplateTheme(initialActiveId);
  }, [initialPublishedTheme, initialActiveId]);

  const initialActiveContent = useMemo(() => {
    const base = buildBaseTemplateContent(defaultStoreName);
    if (initialPublishedTheme?.customContent) {
      return mergeWithBaseline(base, deepClone(initialPublishedTheme.customContent));
    }
    return base;
  }, [defaultStoreName, initialPublishedTheme]);

  // Core independent state
  const [hydrated, setHydrated] = useState(false);
  const [settings, setSettings] = useState(initialSettings);
  const [customizationsById, setCustomizationsById] = useState({});
  const [globalApplyUndoSnapshot, setGlobalApplyUndoSnapshot] = useState(null);
  const [activeThemeId, setActiveThemeId] = useState(initialActiveId);
  const [activeTheme, setActiveTheme] = useState(initialActiveTheme);
  const [activeContent, setActiveContent] = useState(initialActiveContent);
  const [savedDesigns, setSavedDesigns] = useState([]);
  const [recentThemeIds, setRecentThemeIds] = useState([
    "diwali-royal",
    "christmas-wonder",
    "new-year-gala",
  ]);
  const [selectedTemplateId, setSelectedTemplateId] = useState(initialActiveId);
  const [activeDesignId, setActiveDesignId] = useState(null);

  const editorHistory = useHistory(
    { theme: initialActiveTheme, content: initialActiveContent },
    50,
  );
  const [baselineJson, setBaselineJson] = useState(() =>
    JSON.stringify({ theme: initialActiveTheme, content: initialActiveContent }),
  );

  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [toasts, setToasts] = useState([]);
  const [applyModal, setApplyModal] = useState({
    open: false,
    theme: null,
    content: null,
    loading: false,
  });
  const [previewModal, setPreviewModal] = useState({
    open: false,
    theme: null,
    content: null,
  });
  const [applyAllModalOpen, setApplyAllModalOpen] = useState(false);
  const resolvedInitialPlan = PLANS[initialPlanId] ? initialPlanId : PLAN_IDS.FREE;
  const [currentPlanId, setCurrentPlanId] = useState(resolvedInitialPlan);
  const [upgradeModal, setUpgradeModal] = useState({
    open: false,
    requiredPlan: PLAN_IDS.BASIC,
    featureName: "",
    reason: "",
  });

  // Keep plan synced with Shopify's active subscription from the server loader
  useEffect(() => {
    const nextPlan = PLANS[initialPlanId] ? initialPlanId : PLAN_IDS.FREE;
    setCurrentPlanId(nextPlan);
  }, [initialPlanId]);

  const skipFirstDraftPersist = useRef(true);

  // Hydrate & safely migrate legacy shared LocalStorage ONCE on client
  useEffect(() => {
    const storedSettings = readStorage(STORAGE_KEYS.SETTINGS, null);
    const mergedSettings = mergeWithBaseline(initialSettings, storedSettings);
    setSettings(mergedSettings);
    setPreviewDevice(mergedSettings.defaultPreviewDevice || "desktop");

    // 1. Load active storefront theme
    const storedActive = readStorage(STORAGE_KEYS.ACTIVE_THEME, null);
    const resolvedActiveId =
      initialPublishedTheme?.id ||
      (storedActive && storedActive.id ? storedActive.id : initialActiveId);
    setActiveThemeId(resolvedActiveId);

    // 2. Load per-template customizations map (v2)
    let map = readStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, null);
    if (!map || typeof map !== "object" || Array.isArray(map)) {
      map = {};
      // Safe migration from legacy shared key — apply ONLY to the single active template ID
      const legacySharedContent = readStorage(STORAGE_KEYS.FOOTER_CONTENT, null);
      const legacyDraftTheme = readStorage(STORAGE_KEYS.DRAFT_THEME, null);
      if (legacySharedContent && typeof legacySharedContent === "object") {
        const migrateTargetId = legacyDraftTheme?.id || resolvedActiveId;
        map[migrateTargetId] = {
          theme:
            legacyDraftTheme && legacyDraftTheme.id === migrateTargetId
              ? deepClone(legacyDraftTheme)
              : getBaseTemplateTheme(migrateTargetId),
          content: deepClone(legacySharedContent),
          updatedAt: new Date().toISOString(),
          migratedFromLegacy: true,
        };
        writeStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, map);
        // Clean up legacy key so future reloads don't overwrite independent templates
        removeStorage(STORAGE_KEYS.FOOTER_CONTENT);
      }
    }
    setCustomizationsById(map);

    // 3. Load undo snapshot for last Apply to All operation
    const undoSnap = readStorage(STORAGE_KEYS.GLOBAL_APPLY_UNDO, null);
    if (undoSnap && typeof undoSnap === "object") {
      setGlobalApplyUndoSnapshot(undoSnap);
    }

    // 4. Resolve active storefront theme & content from its OWN entry
    const activePair = resolveTemplatePair(resolvedActiveId, map, mergedSettings.demoStoreName);
    if (initialPublishedTheme?.id === resolvedActiveId) {
      activePair.theme = mergeWithBaseline(activePair.theme, deepClone(initialPublishedTheme));
      if (initialPublishedTheme.customContent) {
        activePair.content = mergeWithBaseline(
          activePair.content,
          deepClone(initialPublishedTheme.customContent),
        );
      }
    }
    setActiveTheme(activePair.theme);
    setActiveContent(activePair.content);

    // 5. Restore editor draft for its own template ID
    setSelectedTemplateId(resolvedActiveId);
    editorHistory.reset({ theme: activePair.theme, content: activePair.content });
    setBaselineJson(JSON.stringify({ theme: activePair.theme, content: activePair.content }));

    const storedDesigns = readStorage(STORAGE_KEYS.SAVED_DESIGNS, []);
    if (Array.isArray(storedDesigns)) {
      const validDesigns = storedDesigns.filter(
        (d) => d && typeof d === "object" && d.designId && d.theme && typeof d.theme === "object",
      );
      setSavedDesigns(validDesigns);
      if (validDesigns.length !== storedDesigns.length) {
        writeStorage(STORAGE_KEYS.SAVED_DESIGNS, validDesigns);
      }
    }

    const storedRecent = readStorage(STORAGE_KEYS.RECENT_THEMES, null);
    if (Array.isArray(storedRecent) && storedRecent.length > 0) setRecentThemeIds(storedRecent);

    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const draftTheme = editorHistory.state.theme;
  const draftContent = editorHistory.state.content;

  const isDirty = useMemo(() => {
    try {
      return JSON.stringify(editorHistory.state) !== baselineJson;
    } catch {
      return false;
    }
  }, [editorHistory.state, baselineJson]);

  // Persist changes ONLY to the currently selected template's unique ID
  useEffect(() => {
    if (!hydrated) return;
    if (skipFirstDraftPersist.current) {
      skipFirstDraftPersist.current = false;
      return;
    }
    const targetId = draftTheme?.id || selectedTemplateId;
    if (!targetId) return;

    setCustomizationsById((prev) => {
      const nextMap = {
        ...prev,
        [targetId]: {
          theme: deepClone(draftTheme),
          content: deepClone(draftContent),
          updatedAt: new Date().toISOString(),
        },
      };
      writeStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, nextMap);
      return nextMap;
    });
  }, [draftTheme, draftContent, hydrated, selectedTemplateId]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message, type = "success", duration = 3800) => {
      const id = generateId("toast");
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      if (duration > 0) setTimeout(() => dismissToast(id), duration);
    },
    [dismissToast],
  );

  const openUpgradeModal = useCallback(
    ({ requiredPlan = PLAN_IDS.BASIC, featureName = "", reason = "" } = {}) => {
      setUpgradeModal({
        open: true,
        requiredPlan: PLANS[requiredPlan] ? requiredPlan : PLAN_IDS.BASIC,
        featureName,
        reason,
      });
    },
    [],
  );

  const closeUpgradeModal = useCallback(() => {
    setUpgradeModal((prev) => ({ ...prev, open: false }));
  }, []);

  const changePlan = useCallback(
    (nextPlanId) => {
      if (!PLANS[nextPlanId]) return;
      const nextPlan = getPlanById(nextPlanId);
      const prevPlan = getPlanById(currentPlanId);
      if (nextPlanId === currentPlanId) return;

      setCurrentPlanId(nextPlanId);
      writeStorage(STORAGE_KEYS.PLAN, nextPlanId);

      const isDowngrade =
        (nextPlan.priceMonthly || 0) < (prevPlan.priceMonthly || 0);
      const preservedMsg =
        isDowngrade &&
        Number.isFinite(nextPlan.savedDesignLimit) &&
        savedDesigns.length > nextPlan.savedDesignLimit
          ? ` Your ${savedDesigns.length} existing saved designs were preserved.`
          : "";

      pushToast(
        `Your plan is now ${nextPlan.name} (${nextPlan.priceLabel}${nextPlan.periodLabel}).${preservedMsg}`,
        "success",
        4500,
      );
    },
    [currentPlanId, savedDesigns.length, pushToast],
  );

  const currentPlan = useMemo(() => getPlanById(currentPlanId), [currentPlanId]);

  const canAccessTemplate = useCallback(
    (templateId) => checkCanAccessTemplate(currentPlanId, templateId),
    [currentPlanId],
  );

  const getRequiredPlanForTemplate = useCallback(
    (templateId) => getTemplateRequiredPlan(templateId),
    [],
  );

  const hasFeature = useCallback(
    (featureKey) => hasPlanFeature(currentPlanId, featureKey),
    [currentPlanId],
  );

  const savedDesignsLimit = currentPlan.savedDesignLimit;
  const isAtSavedDesignLimit = !canSaveNewDesign(currentPlanId, savedDesigns.length);

  const trackRecentTheme = useCallback((themeId) => {
    if (!themeId || themeId === ORIGINAL_FOOTER_THEME.id) return;
    setRecentThemeIds((prev) => {
      const next = [themeId, ...prev.filter((id) => id !== themeId)].slice(0, 6);
      writeStorage(STORAGE_KEYS.RECENT_THEMES, next);
      return next;
    });
  }, []);

  /**
   * Retrieve an isolated, deep-cloned configuration for any template ID.
   */
  const getTemplateConfig = useCallback(
    (templateId) => resolveTemplatePair(templateId, customizationsById, settings.demoStoreName),
    [customizationsById, settings.demoStoreName],
  );

  /**
   * Update ONLY the currently selected template's theme styling.
   */
  const updateDraft = useCallback(
    (updater, options) => {
      editorHistory.set((prev) => {
        const nextTheme = typeof updater === "function" ? updater(deepClone(prev.theme)) : deepClone(updater);
        return { theme: nextTheme, content: prev.content };
      }, options);
    },
    [editorHistory],
  );

  /**
   * Update ONLY the currently selected template's footer content.
   */
  const updateDraftContent = useCallback(
    (updater, options) => {
      editorHistory.set((prev) => {
        const nextContent =
          typeof updater === "function" ? updater(deepClone(prev.content)) : deepClone(updater);
        return { theme: prev.theme, content: nextContent };
      }, options);
    },
    [editorHistory],
  );

  /**
   * Switch to another festival template, loading THAT template's own independent
   * saved configuration (or its clean original default if unedited).
   */
  const loadThemeIntoEditor = useCallback(
    (theme, { designId = null, silent = false, customContent = null, customTheme = null } = {}) => {
      const targetId = theme?.id || ORIGINAL_FOOTER_THEME.id;
      const resolved = resolveTemplatePair(targetId, customizationsById, settings.demoStoreName);

      const nextTheme = customTheme
        ? mergeWithBaseline(getBaseTemplateTheme(targetId), deepClone(customTheme))
        : resolved.theme;

      const nextContent = customContent
        ? mergeWithBaseline(buildBaseTemplateContent(settings.demoStoreName), deepClone(customContent))
        : resolved.content;

      const snapshot = { theme: nextTheme, content: nextContent };
      setSelectedTemplateId(targetId);
      setActiveDesignId(designId);
      skipFirstDraftPersist.current = true;
      editorHistory.reset(snapshot);
      setBaselineJson(JSON.stringify(snapshot));
      trackRecentTheme(targetId);

      if (!silent) {
        pushToast(
          resolved.isCustomized
            ? `Loaded your customized "${nextTheme.festivalName}" template.`
            : `Loaded "${nextTheme.festivalName}" template (independent scope).`,
          "info",
          2600,
        );
      }
    },
    [customizationsById, settings.demoStoreName, editorHistory, trackRecentTheme, pushToast],
  );

  /**
   * Explicitly save ONLY the currently selected template to LocalStorage.
   */
  const saveCurrentTemplate = useCallback(() => {
    const targetId = draftTheme?.id || selectedTemplateId;
    if (!targetId) return { ok: false };

    const nextMap = {
      ...customizationsById,
      [targetId]: {
        theme: deepClone(draftTheme),
        content: deepClone(draftContent),
        updatedAt: new Date().toISOString(),
      },
    };
    const res = writeStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, nextMap);
    if (!res.ok) {
      pushToast(res.error, "error", 5500);
      return res;
    }

    setCustomizationsById(nextMap);
    setBaselineJson(JSON.stringify({ theme: draftTheme, content: draftContent }));
    if (targetId === activeThemeId) {
      setActiveTheme(deepClone(draftTheme));
      setActiveContent(deepClone(draftContent));
    }
    pushToast(`Saved "${draftTheme.festivalName}" template independently.`, "success");
    return { ok: true };
  }, [
    draftTheme,
    draftContent,
    selectedTemplateId,
    customizationsById,
    activeThemeId,
    pushToast,
  ]);

  /**
   * Reset ONLY the currently selected template back to its original default.
   * All other 19 templates remain completely untouched.
   */
  const resetDraftToOriginalTemplate = useCallback(
    ({ includeContent = true } = {}) => {
      const targetId = draftTheme?.id || selectedTemplateId;
      const freshTheme = getBaseTemplateTheme(targetId);
      const freshContent = includeContent
        ? buildBaseTemplateContent(settings.demoStoreName)
        : deepClone(draftContent);

      const nextMap = { ...customizationsById };
      if (includeContent) {
        delete nextMap[targetId];
      } else {
        nextMap[targetId] = {
          theme: deepClone(freshTheme),
          content: deepClone(freshContent),
          updatedAt: new Date().toISOString(),
        };
      }
      writeStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, nextMap);
      setCustomizationsById(nextMap);

      skipFirstDraftPersist.current = true;
      editorHistory.set({ theme: freshTheme, content: freshContent }, { record: true });
      setBaselineJson(JSON.stringify({ theme: freshTheme, content: freshContent }));

      pushToast(
        includeContent
          ? `Reset "${freshTheme.festivalName}" to its original defaults. Other templates are unchanged.`
          : `Reset "${freshTheme.festivalName}" styling to defaults.`,
        "info",
      );
    },
    [draftTheme?.id, selectedTemplateId, draftContent, customizationsById, settings.demoStoreName, editorHistory, pushToast],
  );

  /**
   * Reset one individual editor panel inside the CURRENT template only.
   */
  const resetContentSection = useCallback(
    (sectionKey) => {
      const targetId = draftTheme?.id || selectedTemplateId;
      const freshContent = buildBaseTemplateContent(settings.demoStoreName);
      const freshTheme = getBaseTemplateTheme(targetId);

      if (["brand", "contact", "sections", "social", "newsletter", "legal", "payments"].includes(sectionKey)) {
        updateDraftContent((prev) => ({ ...prev, [sectionKey]: deepClone(freshContent[sectionKey]) }));
        pushToast(`Reset ${sectionKey} for "${draftTheme.festivalName}" only.`, "info");
      } else if (sectionKey === "background") {
        updateDraft((prev) => ({ ...prev, background: deepClone(freshTheme.background) }));
        pushToast(`Reset background for "${draftTheme.festivalName}" only.`, "info");
      } else if (sectionKey === "text") {
        updateDraft((prev) => ({
          ...prev,
          text: deepClone(freshTheme.text),
          typography: deepClone(freshTheme.typography),
          colors: { ...prev.colors, heading: freshTheme.colors.heading, body: freshTheme.colors.body },
        }));
        pushToast(`Reset text & typography for "${draftTheme.festivalName}" only.`, "info");
      } else if (sectionKey === "decorations") {
        updateDraft((prev) => ({ ...prev, decoration: deepClone(freshTheme.decoration) }));
        pushToast(`Reset decorations for "${draftTheme.festivalName}" only.`, "info");
      } else if (sectionKey === "animation") {
        updateDraft((prev) => ({ ...prev, animation: deepClone(freshTheme.animation) }));
        pushToast(`Reset animations for "${draftTheme.festivalName}" only.`, "info");
      } else if (sectionKey === "layout") {
        updateDraft((prev) => ({
          ...prev,
          layout: deepClone(freshTheme.layout),
          colors: {
            ...prev.colors,
            link: freshTheme.colors.link,
            linkHover: freshTheme.colors.linkHover,
            socialIcon: freshTheme.colors.socialIcon,
            buttonBg: freshTheme.colors.buttonBg,
            buttonText: freshTheme.colors.buttonText,
            divider: freshTheme.colors.divider,
          },
        }));
        pushToast(`Reset layout for "${draftTheme.festivalName}" only.`, "info");
      }
    },
    [draftTheme?.id, draftTheme?.festivalName, selectedTemplateId, settings.demoStoreName, updateDraftContent, updateDraft, pushToast],
  );

  /**
   * Explicitly copy ONLY the selected customization groups from the current template
   * onto ALL 20 festival templates, storing a full undo snapshot first.
   * Does NOT change which template is currently active.
   */
  const applySettingsToAllTemplates = useCallback(
    (selectedKeys) => {
      if (!hasPlanFeature(currentPlanId, "applyToAll")) {
        openUpgradeModal({
          requiredPlan: PLAN_IDS.PRO,
          featureName: "Apply branding to all templates",
          reason:
            "Copying your brand and styling settings across all 22 templates is available on the Pro plan.",
        });
        return { ok: false, restricted: true };
      }

      if (!Array.isArray(selectedKeys) || selectedKeys.length === 0) {
        pushToast("Please select at least one setting group to apply.", "error");
        return { ok: false };
      }

      // Snapshot previous state so the merchant can undo the global update in one click
      const previousSnapshot = deepClone(customizationsById);
      setGlobalApplyUndoSnapshot(previousSnapshot);
      writeStorage(STORAGE_KEYS.GLOBAL_APPLY_UNDO, previousSnapshot);

      const nextMap = deepClone(customizationsById);
      const now = new Date().toISOString();

      FESTIVAL_THEMES.forEach((tpl) => {
        const existingPair = resolveTemplatePair(tpl.id, nextMap, settings.demoStoreName);
        const updatedPair = applySelectedGroups(
          draftTheme,
          draftContent,
          existingPair.theme,
          existingPair.content,
          selectedKeys,
        );
        nextMap[tpl.id] = {
          theme: updatedPair.theme,
          content: updatedPair.content,
          updatedAt: now,
        };
      });

      const writeRes = writeStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, nextMap);
      if (!writeRes.ok) {
        pushToast(writeRes.error, "error", 5500);
        return writeRes;
      }

      setCustomizationsById(nextMap);
      setApplyAllModalOpen(false);
      pushToast(
        `Copied ${selectedKeys.length} setting group${selectedKeys.length === 1 ? "" : "s"} to all ${FESTIVAL_THEMES.length} templates. You can undo this anytime.`,
        "success",
        5000,
      );
      return { ok: true };
    },
    [currentPlanId, openUpgradeModal, customizationsById, draftTheme, draftContent, settings.demoStoreName, pushToast],
  );

  /**
   * Restore all 20 template configurations to right before the last Apply to All action.
   */
  const undoLastGlobalApply = useCallback(() => {
    if (!globalApplyUndoSnapshot) return;
    const restoredMap = deepClone(globalApplyUndoSnapshot);
    writeStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, restoredMap);
    setCustomizationsById(restoredMap);
    setGlobalApplyUndoSnapshot(null);
    removeStorage(STORAGE_KEYS.GLOBAL_APPLY_UNDO);

    // Refresh editor to match restored config for currently open template
    const refreshed = resolveTemplatePair(
      draftTheme?.id || selectedTemplateId,
      restoredMap,
      settings.demoStoreName,
    );
    skipFirstDraftPersist.current = true;
    editorHistory.reset({ theme: refreshed.theme, content: refreshed.content });
    setBaselineJson(JSON.stringify({ theme: refreshed.theme, content: refreshed.content }));

    pushToast("Restored previous configurations for all templates.", "info");
  }, [globalApplyUndoSnapshot, draftTheme?.id, selectedTemplateId, settings.demoStoreName, editorHistory, pushToast]);

  const cancelDraftChanges = useCallback(() => {
    try {
      const baseline = JSON.parse(baselineJson);
      skipFirstDraftPersist.current = true;
      editorHistory.reset(baseline);
      pushToast("Reverted unsaved changes for this template.", "info");
    } catch {
      const fallback = getTemplateConfig(selectedTemplateId);
      editorHistory.reset({ theme: fallback.theme, content: fallback.content });
    }
  }, [baselineJson, editorHistory, selectedTemplateId, getTemplateConfig, pushToast]);

  const openApplyModal = useCallback(
    (themeToApply, contentToApply) => {
      const id = themeToApply?.id || draftTheme?.id || activeThemeId;
      const resolved = resolveTemplatePair(id, customizationsById, settings.demoStoreName);
      setApplyModal({
        open: true,
        theme: deepClone(themeToApply || resolved.theme),
        content: deepClone(contentToApply || resolved.content),
        loading: false,
      });
    },
    [draftTheme?.id, activeThemeId, customizationsById, settings.demoStoreName],
  );

  const closeApplyModal = useCallback(() => {
    setApplyModal({ open: false, theme: null, content: null, loading: false });
  }, []);

  const confirmApplyTheme = useCallback(async () => {
    if (!applyModal.theme) return;
    setApplyModal((prev) => ({ ...prev, loading: true }));

    const targetId = applyModal.theme.id;
    const mergedToPublish = {
      ...deepClone(applyModal.theme),
      customContent: deepClone(applyModal.content),
    };

    const result = await publishFooterTheme(mergedToPublish, {
      storeName: applyModal.content?.brand?.name || settings.demoStoreName,
    });

    if (!result.ok) {
      setApplyModal((prev) => ({ ...prev, loading: false }));
      pushToast(result.error || "Unable to apply theme.", "error", 5000);
      return;
    }

    setActiveThemeId(targetId);
    setActiveTheme(deepClone(result.appliedTheme));
    setActiveContent(deepClone(applyModal.content));
    trackRecentTheme(targetId);

    setCustomizationsById((prev) => {
      const nextMap = {
        ...prev,
        [targetId]: {
          theme: deepClone(result.appliedTheme || applyModal.theme),
          content: deepClone(applyModal.content),
          updatedAt: new Date().toISOString(),
        },
      };
      writeStorage(STORAGE_KEYS.TEMPLATE_CUSTOMIZATIONS, nextMap);
      return nextMap;
    });

    if (targetId === draftTheme?.id) {
      setBaselineJson(
        JSON.stringify({
          theme: result.appliedTheme || applyModal.theme,
          content: applyModal.content,
        }),
      );
    }

    setApplyModal({ open: false, theme: null, content: null, loading: false });
    pushToast(
      result.message || `Applied "${result.appliedTheme.templateName}" to your storefront!`,
      "success",
      4800,
    );
  }, [applyModal, draftTheme?.id, settings.demoStoreName, trackRecentTheme, pushToast]);

  const resetToOriginalFooter = useCallback(async () => {
    const result = await resetStorefrontFooter(ORIGINAL_FOOTER_THEME, {
      storeName: settings.demoStoreName,
    });
    if (!result.ok) {
      pushToast(result.error || "Unable to reset footer.", "error");
      return;
    }
    setActiveThemeId(ORIGINAL_FOOTER_THEME.id);
    setActiveTheme(deepClone(ORIGINAL_FOOTER_THEME));
    setActiveContent(buildBaseTemplateContent(settings.demoStoreName));
    pushToast(result.message || "Restored the original storefront footer.", "success");
  }, [settings.demoStoreName, pushToast]);

  const saveDesign = useCallback(
    (
      customName,
      themeConfig = draftTheme,
      existingId = null,
      contentConfig = draftContent,
    ) => {
      const trimmed = String(customName || "").trim();
      const name = trimmed || `${themeConfig.festivalName} Custom Footer`;
      const now = new Date().toISOString();

      let updatedList;
      let savedEntry;

      const isUpdatingExisting = Boolean(
        existingId && savedDesigns.some((d) => d.designId === existingId),
      );

      if (!isUpdatingExisting && !canSaveNewDesign(currentPlanId, savedDesigns.length)) {
        const plan = getPlanById(currentPlanId);
        const nextRequired = currentPlanId === PLAN_IDS.FREE ? PLAN_IDS.BASIC : PLAN_IDS.PRO;
        openUpgradeModal({
          requiredPlan: nextRequired,
          featureName: "More Saved Designs",
          reason: `Your ${plan.name} plan allows up to ${plan.savedDesignLimit} saved ${
            plan.savedDesignLimit === 1 ? "design" : "designs"
          }. You currently have ${savedDesigns.length}. Upgrade to save more designs (existing designs are never deleted when downgrading).`,
        });
        return { ok: false, restricted: true };
      }

      if (isUpdatingExisting) {
        savedEntry = {
          designId: existingId,
          name,
          updatedAt: now,
          createdAt: savedDesigns.find((d) => d.designId === existingId)?.createdAt || now,
          theme: deepClone(themeConfig),
          content: deepClone(contentConfig),
        };
        updatedList = savedDesigns.map((d) => (d.designId === existingId ? savedEntry : d));
      } else {
        savedEntry = {
          designId: generateId("design"),
          name,
          createdAt: now,
          updatedAt: now,
          theme: deepClone(themeConfig),
          content: deepClone(contentConfig),
        };
        updatedList = [savedEntry, ...savedDesigns];
      }

      const writeRes = writeStorage(STORAGE_KEYS.SAVED_DESIGNS, updatedList);
      if (!writeRes.ok) {
        pushToast(writeRes.error, "error", 5500);
        return { ok: false, error: writeRes.error };
      }

      setSavedDesigns(updatedList);
      setActiveDesignId(savedEntry.designId);
      setBaselineJson(JSON.stringify({ theme: deepClone(themeConfig), content: deepClone(contentConfig) }));
      trackRecentTheme(themeConfig.id);
      pushToast(`Saved "${name}" to My Designs.`, "success");
      return { ok: true, design: savedEntry };
    },
    [currentPlanId, openUpgradeModal, draftTheme, draftContent, savedDesigns, trackRecentTheme, pushToast],
  );

  const duplicateDesign = useCallback(
    (designOrTheme) => {
      const isSavedEntry = Boolean(designOrTheme?.designId && designOrTheme?.theme);
      const sourceTheme = isSavedEntry ? designOrTheme.theme : designOrTheme || draftTheme;
      const sourceContent = isSavedEntry
        ? designOrTheme.content || draftContent
        : draftContent;
      const sourceName = isSavedEntry ? designOrTheme.name : sourceTheme.templateName;
      return saveDesign(`${sourceName} (Copy)`, sourceTheme, null, sourceContent);
    },
    [draftTheme, draftContent, saveDesign],
  );

  const deleteDesign = useCallback(
    (designId) => {
      const currentList = readStorage(STORAGE_KEYS.SAVED_DESIGNS, savedDesigns);
      const safeList = Array.isArray(currentList) ? currentList : savedDesigns;
      const target = safeList.find((d) => d.designId === designId);
      const next = safeList.filter((d) => d.designId !== designId);
      const writeRes = writeStorage(STORAGE_KEYS.SAVED_DESIGNS, next);
      if (!writeRes.ok) {
        pushToast(writeRes.error, "error");
        return;
      }
      setSavedDesigns(next);
      if (activeDesignId === designId) setActiveDesignId(null);
      if (target) pushToast(`Deleted "${target.name}".`, "info");
    },
    [savedDesigns, activeDesignId, pushToast],
  );

  const exportConfiguration = useCallback(() => {
    return {
      schemaVersion: "3.0",
      exportedAt: new Date().toISOString(),
      templateId: draftTheme.id,
      theme: deepClone(draftTheme),
      content: deepClone(draftContent),
    };
  }, [draftTheme, draftContent]);

  const importConfiguration = useCallback(
    (rawJsonString) => {
      let parsed;
      try {
        parsed = typeof rawJsonString === "string" ? JSON.parse(rawJsonString) : rawJsonString;
      } catch {
        pushToast("Invalid JSON file. Please select a valid Festive Footer export.", "error", 5000);
        return { ok: false, error: "Invalid JSON syntax." };
      }
      if (!parsed || typeof parsed !== "object") {
        pushToast("Imported file must be a JSON object.", "error", 4500);
        return { ok: false, error: "Invalid configuration object." };
      }
      const incomingTheme = parsed.theme && typeof parsed.theme === "object" ? parsed.theme : parsed;
      if (!incomingTheme.background || !incomingTheme.colors) {
        pushToast("Configuration is missing required theme fields (background/colors).", "error", 5000);
        return { ok: false, error: "Missing theme fields." };
      }
      const targetId = incomingTheme.id || draftTheme.id;
      const nextTheme = mergeWithBaseline(getBaseTemplateTheme(targetId), deepClone(incomingTheme));
      const nextContent =
        parsed.content && typeof parsed.content === "object"
          ? mergeWithBaseline(buildBaseTemplateContent(settings.demoStoreName), deepClone(parsed.content))
          : deepClone(draftContent);

      editorHistory.set({ theme: nextTheme, content: nextContent }, { record: true });
      pushToast(`Imported configuration into "${nextTheme.festivalName}" template.`, "success");
      return { ok: true };
    },
    [draftTheme.id, settings.demoStoreName, draftContent, editorHistory, pushToast],
  );

  const updateSettings = useCallback(
    (partial) => {
      setSettings((prev) => {
        const next = { ...prev, ...partial };
        const res = writeStorage(STORAGE_KEYS.SETTINGS, next);
        if (!res.ok) pushToast(res.error, "error");
        return next;
      });
    },
    [pushToast],
  );

  const resetSettings = useCallback(() => {
    setSettings(initialSettings);
    writeStorage(STORAGE_KEYS.SETTINGS, initialSettings);
    setPreviewDevice(initialSettings.defaultPreviewDevice);
    pushToast("Application settings reset to defaults.", "info");
  }, [initialSettings, pushToast]);

  const clearDemoData = useCallback(() => {
    clearAllFestiveFooterData();
    const diwaliId = getThemeById("diwali-royal")?.id || FESTIVAL_THEMES[0].id;
    const freshTheme = getBaseTemplateTheme(diwaliId);
    const freshContent = buildBaseTemplateContent(defaultStoreName);
    setSettings(initialSettings);
    setCustomizationsById({});
    setGlobalApplyUndoSnapshot(null);
    setActiveThemeId(diwaliId);
    setActiveTheme(freshTheme);
    setActiveContent(freshContent);
    setSelectedTemplateId(diwaliId);
    setSavedDesigns([]);
    setRecentThemeIds(["diwali-royal", "christmas-wonder", "new-year-gala"]);
    setActiveDesignId(null);
    skipFirstDraftPersist.current = true;
    editorHistory.reset({ theme: freshTheme, content: freshContent });
    setBaselineJson(JSON.stringify({ theme: freshTheme, content: freshContent }));
    setPreviewDevice("desktop");
    setCurrentPlanId(PLAN_IDS.FREE);
    pushToast("All saved demo data cleared from browser storage.", "success");
  }, [initialSettings, defaultStoreName, editorHistory, pushToast]);

  const openPreviewModal = useCallback(
    (themeToPreview, contentToPreview) => {
      const id = themeToPreview?.id || draftTheme?.id || activeThemeId;
      const resolved = resolveTemplatePair(id, customizationsById, settings.demoStoreName);
      setPreviewModal({
        open: true,
        theme: deepClone(themeToPreview || resolved.theme),
        content: deepClone(contentToPreview || resolved.content),
      });
    },
    [draftTheme?.id, activeThemeId, customizationsById, settings.demoStoreName],
  );

  const closePreviewModal = useCallback(() => {
    setPreviewModal({ open: false, theme: null, content: null });
  }, []);

  const recentThemes = useMemo(
    () => recentThemeIds.map((id) => getThemeById(id)).filter(Boolean),
    [recentThemeIds],
  );

  // Per-template resolved list (20 independent entries)
  const resolvedTemplates = useMemo(
    () => FESTIVAL_THEMES.map((t) => resolveTemplatePair(t.id, customizationsById, settings.demoStoreName)),
    [customizationsById, settings.demoStoreName],
  );

  const storeContent = useMemo(
    () => ({
      storeName: activeContent.brand?.name || settings.demoStoreName,
      storeLogoUrl: activeContent.brand?.logoUrl || "/assets/icons/store-logo.svg",
      footerContent: activeContent,
    }),
    [activeContent, settings.demoStoreName],
  );

  const value = {
    connectedShop,
    themeEditorUrl,
    themes: FESTIVAL_THEMES,
    resolvedTemplates,
    customizationsById,
    getTemplateConfig,
    originalTheme: ORIGINAL_FOOTER_THEME,
    activeThemeId,
    activeTheme,
    activeContent,
    selectedTemplateId,
    draftTheme,
    draftContent,
    updateDraft,
    updateDraftContent,
    undo: editorHistory.undo,
    redo: editorHistory.redo,
    canUndo: editorHistory.canUndo,
    canRedo: editorHistory.canRedo,
    isDirty,
    activeDesignId,
    loadThemeIntoEditor,
    saveCurrentTemplate,
    resetDraftToOriginalTemplate,
    resetContentSection,
    cancelDraftChanges,
    applyAllModalOpen,
    openApplyAllModal: () => setApplyAllModalOpen(true),
    closeApplyAllModal: () => setApplyAllModalOpen(false),
    applySettingsToAllTemplates,
    canUndoGlobalApply: Boolean(globalApplyUndoSnapshot),
    undoLastGlobalApply,
    savedDesigns,
    saveDesign,
    duplicateDesign,
    deleteDesign,
    exportConfiguration,
    importConfiguration,
    recentThemes,
    settings,
    updateSettings,
    resetSettings,
    clearDemoData,
    storeContent,
    previewDevice,
    setPreviewDevice,
    applyModal,
    openApplyModal,
    closeApplyModal,
    confirmApplyTheme,
    resetToOriginalFooter,
    previewModal,
    openPreviewModal,
    closePreviewModal,
    currentPlanId,
    currentPlan,
    activeSubscription,
    changePlan,
    canAccessTemplate,
    getRequiredPlanForTemplate,
    hasFeature,
    savedDesignsLimit,
    isAtSavedDesignLimit,
    upgradeModal,
    openUpgradeModal,
    closeUpgradeModal,
    toasts,
    pushToast,
    dismissToast,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
