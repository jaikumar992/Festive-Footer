import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import { FESTIVAL_THEMES, getThemeById } from '../data/festivalThemes';
import { ORIGINAL_FOOTER_THEME, DEFAULT_APP_SETTINGS, DEFAULT_STORE_CONTENT } from '../data/defaultFooter';
import { STORAGE_KEYS, readStorage, writeStorage, clearAllFestiveFooterData } from '../utils/storage';
import { publishFooterTheme } from '../utils/publishService';
import { deepClone, generateId, mergeWithBaseline } from '../utils/helpers';
import { useHistory } from '../hooks/useHistory';

const ThemeContext = createContext(null);

function loadInitialActiveTheme() {
  const stored = readStorage(STORAGE_KEYS.ACTIVE_THEME, null);
  if (stored && typeof stored === 'object' && stored.id && stored.background) {
    return mergeWithBaseline(ORIGINAL_FOOTER_THEME, stored);
  }
  // Start fresh with the Diwali theme showcased so the demo looks festive immediately
  const diwali = getThemeById('diwali-royal') || FESTIVAL_THEMES[0];
  return {
    ...deepClone(diwali),
    appliedAt: new Date().toISOString(),
    appliedTarget: 'demo-storefront',
  };
}

function loadInitialDraft(fallbackTheme) {
  const stored = readStorage(STORAGE_KEYS.DRAFT_THEME, null);
  if (stored && typeof stored === 'object' && stored.id && stored.background) {
    return mergeWithBaseline(ORIGINAL_FOOTER_THEME, stored);
  }
  return deepClone(fallbackTheme);
}

function loadInitialSettings() {
  const stored = readStorage(STORAGE_KEYS.SETTINGS, null);
  return mergeWithBaseline(DEFAULT_APP_SETTINGS, stored);
}

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(loadInitialSettings);
  const [activeTheme, setActiveTheme] = useState(loadInitialActiveTheme);
  const [savedDesigns, setSavedDesigns] = useState(() => {
    const list = readStorage(STORAGE_KEYS.SAVED_DESIGNS, []);
    return Array.isArray(list) ? list : [];
  });
  const [recentThemeIds, setRecentThemeIds] = useState(() => {
    const list = readStorage(STORAGE_KEYS.RECENT_THEMES, ['diwali-royal', 'christmas-wonder', 'new-year-gala']);
    return Array.isArray(list) ? list : ['diwali-royal'];
  });

  const initialDraft = useMemo(() => loadInitialDraft(activeTheme), []);
  const draftHistory = useHistory(initialDraft, 45);
  const [draftBaselineJson, setDraftBaselineJson] = useState(() => JSON.stringify(initialDraft));
  const [activeDesignId, setActiveDesignId] = useState(null);

  const [previewDevice, setPreviewDevice] = useState(settings.defaultPreviewDevice || 'desktop');
  const [toasts, setToasts] = useState([]);
  const [applyModal, setApplyModal] = useState({ open: false, theme: null, loading: false });
  const [previewModal, setPreviewModal] = useState({ open: false, theme: null });

  const isDirty = useMemo(() => {
    try {
      return JSON.stringify(draftHistory.state) !== draftBaselineJson;
    } catch {
      return false;
    }
  }, [draftHistory.state, draftBaselineJson]);

  // Persist draft edits safely
  useEffect(() => {
    writeStorage(STORAGE_KEYS.DRAFT_THEME, draftHistory.state);
  }, [draftHistory.state]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message, type = 'success', duration = 3800) => {
      const id = generateId('toast');
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      if (duration > 0) {
        setTimeout(() => dismissToast(id), duration);
      }
    },
    [dismissToast]
  );

  const trackRecentTheme = useCallback((themeId) => {
    if (!themeId || themeId === ORIGINAL_FOOTER_THEME.id) return;
    setRecentThemeIds((prev) => {
      const next = [themeId, ...prev.filter((id) => id !== themeId)].slice(0, 6);
      writeStorage(STORAGE_KEYS.RECENT_THEMES, next);
      return next;
    });
  }, []);

  const updateDraft = useCallback(
    (updater, options) => {
      draftHistory.set(updater, options);
    },
    [draftHistory]
  );

  const loadThemeIntoEditor = useCallback(
    (theme, { designId = null, silent = false } = {}) => {
      const merged = mergeWithBaseline(ORIGINAL_FOOTER_THEME, theme);
      draftHistory.reset(merged);
      setDraftBaselineJson(JSON.stringify(merged));
      setActiveDesignId(designId);
      trackRecentTheme(merged.id);
      if (!silent) {
        pushToast(`Loaded "${merged.templateName}" into the editor.`, 'info', 2500);
      }
    },
    [draftHistory, trackRecentTheme, pushToast]
  );

  const resetDraftToOriginalTemplate = useCallback(() => {
    const baseTemplate = getThemeById(draftHistory.state.id) || ORIGINAL_FOOTER_THEME;
    const merged = mergeWithBaseline(ORIGINAL_FOOTER_THEME, baseTemplate);
    draftHistory.set(merged, { record: true });
    pushToast(`Reset editor to original "${merged.templateName}" defaults.`, 'info');
  }, [draftHistory, pushToast]);

  const cancelDraftChanges = useCallback(() => {
    try {
      const baseline = JSON.parse(draftBaselineJson);
      draftHistory.reset(baseline);
      pushToast('Reverted unsaved changes.', 'info');
    } catch {
      draftHistory.reset(activeTheme);
    }
  }, [draftBaselineJson, draftHistory, activeTheme, pushToast]);

  const openApplyModal = useCallback(
    (themeToApply) => {
      const target = themeToApply || draftHistory.state || activeTheme;
      setApplyModal({ open: true, theme: deepClone(target), loading: false });
    },
    [draftHistory.state, activeTheme]
  );

  const closeApplyModal = useCallback(() => {
    setApplyModal({ open: false, theme: null, loading: false });
  }, []);

  const confirmApplyTheme = useCallback(async () => {
    if (!applyModal.theme) return;
    setApplyModal((prev) => ({ ...prev, loading: true }));

    const result = await publishFooterTheme(applyModal.theme, {
      storeName: settings.demoStoreName,
    });

    if (!result.ok) {
      setApplyModal((prev) => ({ ...prev, loading: false }));
      pushToast(result.error || 'Unable to apply theme.', 'error', 5000);
      return;
    }

    setActiveTheme(result.appliedTheme);
    trackRecentTheme(result.appliedTheme.id);

    // Sync baseline if the applied theme matches current draft
    if (result.appliedTheme.id === draftHistory.state.id) {
      setDraftBaselineJson(JSON.stringify(draftHistory.state));
    }

    setApplyModal({ open: false, theme: null, loading: false });
    pushToast(
      `Applied "${result.appliedTheme.templateName}" to the demo storefront (${settings.demoStoreName}).`,
      'success',
      4200
    );
  }, [applyModal.theme, settings.demoStoreName, trackRecentTheme, draftHistory.state, pushToast]);

  const resetToOriginalFooter = useCallback(async () => {
    const result = await publishFooterTheme(ORIGINAL_FOOTER_THEME, {
      storeName: settings.demoStoreName,
    });
    if (!result.ok) {
      pushToast(result.error || 'Unable to reset footer.', 'error');
      return;
    }
    setActiveTheme(result.appliedTheme);
    loadThemeIntoEditor(ORIGINAL_FOOTER_THEME, { silent: true });
    pushToast('Restored the original demo storefront footer.', 'success');
  }, [settings.demoStoreName, loadThemeIntoEditor, pushToast]);

  const saveDesign = useCallback(
    (customName, themeConfig = draftHistory.state, existingId = null) => {
      const trimmed = String(customName || '').trim();
      const name = trimmed || `${themeConfig.festivalName} Custom Footer`;
      const now = new Date().toISOString();

      let updatedList;
      let savedEntry;

      if (existingId && savedDesigns.some((d) => d.designId === existingId)) {
        savedEntry = {
          designId: existingId,
          name,
          updatedAt: now,
          createdAt: savedDesigns.find((d) => d.designId === existingId)?.createdAt || now,
          theme: deepClone(themeConfig),
        };
        updatedList = savedDesigns.map((d) => (d.designId === existingId ? savedEntry : d));
      } else {
        savedEntry = {
          designId: generateId('design'),
          name,
          createdAt: now,
          updatedAt: now,
          theme: deepClone(themeConfig),
        };
        updatedList = [savedEntry, ...savedDesigns];
      }

      const writeRes = writeStorage(STORAGE_KEYS.SAVED_DESIGNS, updatedList);
      if (!writeRes.ok) {
        pushToast(writeRes.error, 'error', 5500);
        return { ok: false, error: writeRes.error };
      }

      setSavedDesigns(updatedList);
      setActiveDesignId(savedEntry.designId);
      setDraftBaselineJson(JSON.stringify(themeConfig));
      trackRecentTheme(themeConfig.id);
      pushToast(`Saved "${name}" to My Designs.`, 'success');
      return { ok: true, design: savedEntry };
    },
    [draftHistory.state, savedDesigns, trackRecentTheme, pushToast]
  );

  const duplicateDesign = useCallback(
    (designOrTheme) => {
      const isSavedEntry = Boolean(designOrTheme?.designId && designOrTheme?.theme);
      const sourceTheme = isSavedEntry ? designOrTheme.theme : designOrTheme || draftHistory.state;
      const sourceName = isSavedEntry ? designOrTheme.name : sourceTheme.templateName;
      return saveDesign(`${sourceName} (Copy)`, sourceTheme, null);
    },
    [draftHistory.state, saveDesign]
  );

  const deleteDesign = useCallback(
    (designId) => {
      const target = savedDesigns.find((d) => d.designId === designId);
      const next = savedDesigns.filter((d) => d.designId !== designId);
      const writeRes = writeStorage(STORAGE_KEYS.SAVED_DESIGNS, next);
      if (!writeRes.ok) {
        pushToast(writeRes.error, 'error');
        return;
      }
      setSavedDesigns(next);
      if (activeDesignId === designId) setActiveDesignId(null);
      if (target) {
        pushToast(`Deleted "${target.name}".`, 'info');
      }
    },
    [savedDesigns, activeDesignId, pushToast]
  );

  const updateSettings = useCallback(
    (partial) => {
      setSettings((prev) => {
        const next = { ...prev, ...partial };
        const res = writeStorage(STORAGE_KEYS.SETTINGS, next);
        if (!res.ok) {
          pushToast(res.error, 'error');
        }
        return next;
      });
    },
    [pushToast]
  );

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_APP_SETTINGS);
    writeStorage(STORAGE_KEYS.SETTINGS, DEFAULT_APP_SETTINGS);
    setPreviewDevice(DEFAULT_APP_SETTINGS.defaultPreviewDevice);
    pushToast('Application settings reset to defaults.', 'info');
  }, [pushToast]);

  const clearDemoData = useCallback(() => {
    clearAllFestiveFooterData();
    const diwali = getThemeById('diwali-royal') || FESTIVAL_THEMES[0];
    setSettings(DEFAULT_APP_SETTINGS);
    setActiveTheme({ ...deepClone(diwali), appliedAt: new Date().toISOString() });
    setSavedDesigns([]);
    setRecentThemeIds(['diwali-royal', 'christmas-wonder', 'new-year-gala']);
    setActiveDesignId(null);
    draftHistory.reset(diwali);
    setDraftBaselineJson(JSON.stringify(diwali));
    setPreviewDevice('desktop');
    pushToast('All saved demo data cleared from browser storage.', 'success');
  }, [draftHistory, pushToast]);

  const openPreviewModal = useCallback(
    (themeToPreview) => {
      setPreviewModal({ open: true, theme: deepClone(themeToPreview || draftHistory.state || activeTheme) });
    },
    [draftHistory.state, activeTheme]
  );

  const closePreviewModal = useCallback(() => {
    setPreviewModal({ open: false, theme: null });
  }, []);

  const recentThemes = useMemo(() => {
    return recentThemeIds
      .map((id) => getThemeById(id))
      .filter(Boolean);
  }, [recentThemeIds]);

  const storeContent = useMemo(
    () => ({
      ...DEFAULT_STORE_CONTENT,
      storeName: settings.demoStoreName || DEFAULT_STORE_CONTENT.storeName,
    }),
    [settings.demoStoreName]
  );

  const value = {
    themes: FESTIVAL_THEMES,
    originalTheme: ORIGINAL_FOOTER_THEME,
    activeTheme,
    draftTheme: draftHistory.state,
    updateDraft,
    undo: draftHistory.undo,
    redo: draftHistory.redo,
    canUndo: draftHistory.canUndo,
    canRedo: draftHistory.canRedo,
    isDirty,
    activeDesignId,
    loadThemeIntoEditor,
    resetDraftToOriginalTemplate,
    cancelDraftChanges,
    savedDesigns,
    saveDesign,
    duplicateDesign,
    deleteDesign,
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
    toasts,
    pushToast,
    dismissToast,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
