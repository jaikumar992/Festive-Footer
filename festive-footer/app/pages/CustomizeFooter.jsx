import React, { useState } from "react";
import {
  ChevronDown,
  Store,
  Type,
  Phone,
  Link2,
  Layers,
  Share2,
  Mail,
  ShieldCheck,
  CreditCard,
  Paintbrush,
  Sparkles,
  Play,
  LayoutGrid,
  RotateCcw,
  Lock,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { getPlanById, PLAN_IDS } from "../data/plans";
import { EditorToolbar } from "../components/editor/EditorToolbar";
import { LivePreview } from "../components/editor/LivePreview";
import { BrandControls } from "../components/editor/BrandControls";
import { TypographyControls } from "../components/editor/TypographyControls";
import { ContactControls } from "../components/editor/ContactControls";
import { NavigationControls } from "../components/editor/NavigationControls";
import { SectionsManagerControls } from "../components/editor/SectionsManagerControls";
import { SocialControls } from "../components/editor/SocialControls";
import { NewsletterControls } from "../components/editor/NewsletterControls";
import { LegalControls } from "../components/editor/LegalControls";
import { PaymentControls } from "../components/editor/PaymentControls";
import { ColorPicker } from "../components/editor/ColorPicker";
import { GradientPicker } from "../components/editor/GradientPicker";
import { ImageUploader } from "../components/editor/ImageUploader";
import { DecorationControls } from "../components/editor/DecorationControls";
import { AnimationControls } from "../components/editor/AnimationControls";
import { LayoutControls } from "../components/editor/LayoutControls";
import { ConfirmationModal } from "../components/ui/ConfirmationModal";
import { downloadJsonFile } from "../utils/helpers";

/**
 * 13-panel Visual Festive Footer Builder.
 * Every visible element is editable with direct click-to-edit inside the live preview,
 * drag-and-drop ordering, JSON export/import, and strict separation of merchant content
 * from festival theme presets.
 */
const PANEL_LIST = [
  { id: "brand", label: "Brand & Logo", icon: Store, resetKey: "brand" },
  { id: "text", label: "Text & Typography", icon: Type, resetKey: "text", requiredPlan: "pro" },
  { id: "contact", label: "Contact Information", icon: Phone, resetKey: "contact" },
  { id: "navigation", label: "Navigation & URLs", icon: Link2, resetKey: "sections" },
  { id: "sections", label: "Footer Sections", icon: Layers, resetKey: "sections" },
  { id: "social", label: "Social Media", icon: Share2, resetKey: "social" },
  { id: "newsletter", label: "Newsletter", icon: Mail, resetKey: "newsletter" },
  { id: "legal", label: "Copyright & Policies", icon: ShieldCheck, resetKey: "legal" },
  { id: "payments", label: "Payment Icons", icon: CreditCard, resetKey: "payments" },
  { id: "background", label: "Background & Colors", icon: Paintbrush, resetKey: "background" },
  { id: "decorations", label: "Festive Decorations", icon: Sparkles, resetKey: "decorations" },
  { id: "animation", label: "Animations", icon: Play, resetKey: "animation", requiredPlan: "basic" },
  { id: "layout", label: "Layout & Spacing", icon: LayoutGrid, resetKey: "layout", requiredPlan: "pro" },
];

function PlanGateNotice({ requiredPlan, featureName, description, onUpgrade }) {
  const plan = getPlanById(requiredPlan);
  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 space-y-2">
      <div className="flex items-start gap-2">
        <Lock className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <div className="text-xs font-semibold text-indigo-900">
            {featureName} · {plan.name} Plan
          </div>
          <p className="text-[11px] text-indigo-800/90 mt-0.5 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onUpgrade}
        className="w-full btn-primary py-1.5 text-xs"
      >
        Upgrade to {plan.name} ({plan.priceLabel}{plan.periodLabel})
      </button>
    </div>
  );
}

export function CustomizeFooter() {
  const {
    themes,
    draftTheme,
    draftContent,
    updateDraft,
    updateDraftContent,
    undo,
    redo,
    canUndo,
    canRedo,
    isDirty,
    activeDesignId,
    loadThemeIntoEditor,
    resetDraftToOriginalTemplate,
    resetContentSection,
    cancelDraftChanges,
    saveDesign,
    duplicateDesign,
    exportConfiguration,
    importConfiguration,
    previewDevice,
    setPreviewDevice,
    storeContent,
    settings,
    openPreviewModal,
    openApplyModal,
    pushToast,
    currentPlan,
    canAccessTemplate,
    getRequiredPlanForTemplate,
    hasFeature,
    openUpgradeModal,
    isAtSavedDesignLimit,
    savedDesigns,
  } = useTheme();

  const [openSection, setOpenSection] = useState("brand");
  const [navFocusSecId, setNavFocusSecId] = useState(null);
  const [editMode, setEditMode] = useState(true);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [designName, setDesignName] = useState("");
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [resetIncludeContent, setResetIncludeContent] = useState(false);
  const [discardModalOpen, setDiscardModalOpen] = useState(false);

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const handleSelectRegion = (regionId, meta) => {
    if (!regionId) return;
    setOpenSection(regionId);
    if (regionId === "navigation" && meta?.sectionId) {
      setNavFocusSecId(meta.sectionId);
    }
    // Scroll the matching panel button smoothly into view
    const el = document.getElementById(`ff-panel-btn-${regionId}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleBackgroundChange = (nextBackground) => {
    updateDraft((prev) => ({ ...prev, background: nextBackground }));
  };

  const handleOpenSaveModal = () => {
    if (!activeDesignId && isAtSavedDesignLimit) {
      const nextRequired = currentPlan.id === PLAN_IDS.FREE ? PLAN_IDS.BASIC : PLAN_IDS.PRO;
      openUpgradeModal({
        requiredPlan: nextRequired,
        featureName: "More Saved Designs",
        reason: `Your ${currentPlan.name} plan allows up to ${currentPlan.savedDesignLimit} saved ${
          currentPlan.savedDesignLimit === 1 ? "design" : "designs"
        } (you currently have ${savedDesigns.length}). Upgrade to save more designs.`,
      });
      return;
    }
    setDesignName(`${draftTheme.festivalName} Custom Footer`);
    setSaveModalOpen(true);
  };

  const handleConfirmSave = () => {
    const res = saveDesign(designName, draftTheme, activeDesignId, draftContent);
    if (res.ok) setSaveModalOpen(false);
    else if (res.restricted) setSaveModalOpen(false);
  };

  const handleThemeSelectChange = (e) => {
    const nextId = e.target.value;
    if (nextId === draftTheme.id) return;
    const found = themes.find((t) => t.id === nextId);
    if (!found) return;
    if (!canAccessTemplate(found.id)) {
      const reqPlanId = getRequiredPlanForTemplate(found.id);
      const reqPlan = getPlanById(reqPlanId);
      openUpgradeModal({
        requiredPlan: reqPlanId,
        featureName: `${found.festivalName} Template`,
        reason: `Editing the "${found.festivalName}" template requires the ${reqPlan.name} plan (${reqPlan.priceLabel}${reqPlan.periodLabel}).`,
      });
      return;
    }
    // Preserve each template's independent customization when switching!
    loadThemeIntoEditor(found, { preserveContent: true });
  };

  const handleApplyClick = () => {
    if (!canAccessTemplate(draftTheme?.id)) {
      const reqPlanId = getRequiredPlanForTemplate(draftTheme?.id);
      const reqPlan = getPlanById(reqPlanId);
      openUpgradeModal({
        requiredPlan: reqPlanId,
        featureName: `${draftTheme.festivalName} Template`,
        reason: `Applying the "${draftTheme.festivalName}" template requires the ${reqPlan.name} plan (${reqPlan.priceLabel}${reqPlan.periodLabel}).`,
      });
      return;
    }
    openApplyModal(draftTheme, draftContent);
  };

  const hasFullColors = hasFeature("fullColors");
  const hasFestiveAnimations = hasFeature("festiveAnimations");
  const hasAllAnimations = hasFeature("allAnimations");
  const hasAdvancedTypography = hasFeature("advancedTypography");
  const hasAdvancedLayout = hasFeature("advancedLayout");
  const canRemoveBranding = hasFeature("removeBranding");

  const handleExport = () => {
    const data = exportConfiguration();
    const slug = (draftTheme.festivalName || "footer").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    downloadJsonFile(data, `festive-footer-${slug}.json`);
    pushToast("Exported footer configuration as JSON.", "success");
  };

  const handleImportFile = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      importConfiguration(String(reader.result || ""));
    };
    reader.onerror = () => {
      pushToast("Could not read the selected JSON file.", "error");
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)]">
      {/* Top Toolbar */}
      <EditorToolbar
        themeName={`${draftTheme.festivalName} · ${draftTheme.templateName}`}
        device={previewDevice}
        onDeviceChange={setPreviewDevice}
        editMode={editMode}
        onToggleEditMode={() => setEditMode((v) => !v)}
        canUndo={canUndo}
        canRedo={canRedo}
        isDirty={isDirty}
        onUndo={undo}
        onRedo={redo}
        onReset={() => {
          setResetIncludeContent(false);
          setResetModalOpen(true);
        }}
        onSave={handleOpenSaveModal}
        onDuplicate={() => duplicateDesign(draftTheme)}
        onExport={handleExport}
        onImportFile={handleImportFile}
        onPreview={() => openPreviewModal(draftTheme, draftContent)}
        onApply={handleApplyClick}
        onCancel={() => setDiscardModalOpen(true)}
      />

      {/* Split Visual Builder */}
      <div className="flex-1 flex flex-col-reverse lg:flex-row min-h-0 lg:overflow-hidden">
        {/* Left: 13 Collapsible Builder Panels */}
        <aside className="w-full lg:w-[390px] xl:w-[410px] lg:shrink-0 bg-white border-t lg:border-t-0 lg:border-r border-[#E1E3E5] lg:overflow-y-auto">
          {/* Festival Theme Switcher (preserves merchant content) */}
          <div className="p-3.5 border-b border-[#E1E3E5] bg-[#FAFAFB]">
            <label htmlFor="ff-editor-theme-select" className="shopify-label mb-1">
              Festival Theme (preserves your store content)
            </label>
            <select
              id="ff-editor-theme-select"
              value={themes.some((t) => t.id === draftTheme.id) ? draftTheme.id : ""}
              onChange={handleThemeSelectChange}
              className="shopify-select text-xs font-medium"
            >
              {!themes.some((t) => t.id === draftTheme.id) && (
                <option value="">{draftTheme.templateName} (Original)</option>
              )}
              {themes.map((t) => {
                const locked = !canAccessTemplate(t.id);
                const req = getRequiredPlanForTemplate(t.id);
                return (
                  <option key={t.id} value={t.id}>
                    {t.festivalName} — {t.templateName}
                    {locked ? ` [${req.toUpperCase()}]` : ""}
                  </option>
                );
              })}
            </select>
          </div>

          {/* 13 Accordion Panels */}
          <div className="divide-y divide-[#E1E3E5]">
            {PANEL_LIST.map((panel) => {
              const Icon = panel.icon;
              const isOpen = openSection === panel.id;
              const isPanelLocked =
                (panel.id === "text" && !hasAdvancedTypography) ||
                (panel.id === "animation" && !hasFestiveAnimations) ||
                (panel.id === "layout" && !hasAdvancedLayout);
              const badgePlan = isPanelLocked ? getPlanById(panel.requiredPlan) : null;
              return (
                <div key={panel.id}>
                  <div
                    className={`flex items-center justify-between pr-2 transition-colors ${
                      isOpen ? "bg-indigo-50/60" : "hover:bg-[#FAFAFB]"
                    }`}
                  >
                    <button
                      id={`ff-panel-btn-${panel.id}`}
                      type="button"
                      onClick={() => toggleSection(panel.id)}
                      aria-expanded={isOpen}
                      className={`flex-1 flex items-center justify-between px-4 py-3 text-left ${
                        isOpen ? "text-indigo-800" : "text-[#1A1C1E]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${isOpen ? "text-indigo-600" : "text-[#6D7175]"}`}
                        />
                        <span className="truncate">{panel.label}</span>
                        {badgePlan && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F1F2F4] text-[#4A4E54] text-[10px] font-semibold shrink-0">
                            <Lock className="w-2.5 h-2.5" />
                            {badgePlan.name}
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6D7175] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-indigo-600" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <button
                        type="button"
                        onClick={() => resetContentSection(panel.resetKey)}
                        title={`Reset ${panel.label} section`}
                        aria-label={`Reset ${panel.label}`}
                        className="p-1.5 rounded hover:bg-indigo-100 text-[#616569] hover:text-indigo-700"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {isOpen && (
                    <div className="px-4 pb-5 pt-2 bg-white space-y-4">
                      {panel.id === "brand" && (
                        <>
                          {!canRemoveBranding && (
                            <PlanGateNotice
                              requiredPlan={PLAN_IDS.BASIC}
                              featureName="FestiveFooter Branding Enabled"
                              description="Free plan displays a subtle 'Powered by FestiveFooter' link in the footer. Upgrade to Basic to remove it."
                              onUpgrade={() =>
                                openUpgradeModal({
                                  requiredPlan: PLAN_IDS.BASIC,
                                  featureName: "Remove FestiveFooter Branding",
                                  reason:
                                    "Upgrade to the Basic or Pro plan to remove the 'Powered by FestiveFooter' branding from your footer.",
                                })
                              }
                            />
                          )}
                          <BrandControls content={draftContent} onChange={updateDraftContent} />
                        </>
                      )}
                      {panel.id === "text" &&
                        (hasAdvancedTypography ? (
                          <TypographyControls theme={draftTheme} onChange={updateDraft} />
                        ) : (
                          <div className="space-y-3">
                            <PlanGateNotice
                              requiredPlan={PLAN_IDS.PRO}
                              featureName="Advanced Typography"
                              description="Custom fonts, sizes, weights, and letter spacing are unlocked on the Pro plan."
                              onUpgrade={() =>
                                openUpgradeModal({
                                  requiredPlan: PLAN_IDS.PRO,
                                  featureName: "Advanced Typography Customization",
                                  reason:
                                    "Upgrade to Pro to unlock full typography customization across your festive footer.",
                                })
                              }
                            />
                            <div className="opacity-50 pointer-events-none select-none">
                              <TypographyControls theme={draftTheme} onChange={updateDraft} />
                            </div>
                          </div>
                        ))}
                      {panel.id === "contact" && (
                        <ContactControls content={draftContent} onChange={updateDraftContent} />
                      )}
                      {panel.id === "navigation" && (
                        <NavigationControls
                          content={draftContent}
                          onChange={updateDraftContent}
                          focusSectionId={navFocusSecId}
                        />
                      )}
                      {panel.id === "sections" && (
                        <SectionsManagerControls
                          content={draftContent}
                          onChange={updateDraftContent}
                        />
                      )}
                      {panel.id === "social" && (
                        <SocialControls content={draftContent} onChange={updateDraftContent} />
                      )}
                      {panel.id === "newsletter" && (
                        <NewsletterControls
                          content={draftContent}
                          onChange={updateDraftContent}
                        />
                      )}
                      {panel.id === "legal" && (
                        <LegalControls content={draftContent} onChange={updateDraftContent} />
                      )}
                      {panel.id === "payments" && (
                        <PaymentControls content={draftContent} onChange={updateDraftContent} />
                      )}
                      {panel.id === "background" && (
                        <>
                          <div>
                            <span className="shopify-label">Background Type</span>
                            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F1F2F4] rounded-lg">
                              {["solid", "gradient"].map((mode) => (
                                <button
                                  key={mode}
                                  type="button"
                                  onClick={() => {
                                    if (mode === "gradient" && !hasFullColors) {
                                      openUpgradeModal({
                                        requiredPlan: PLAN_IDS.BASIC,
                                        featureName: "Full Color Customization",
                                        reason:
                                          "Gradients and custom background images are available on the Basic and Pro plans. Solid background colors remain available on Free.",
                                      });
                                      return;
                                    }
                                    handleBackgroundChange({
                                      ...draftTheme.background,
                                      type: mode,
                                    });
                                  }}
                                  className={`py-1.5 text-xs font-medium rounded-md capitalize transition-all inline-flex items-center justify-center gap-1 ${
                                    (draftTheme.background?.type || "solid") === mode
                                      ? "bg-white text-indigo-700 shadow-sm"
                                      : "text-[#616569] hover:text-[#1A1C1E]"
                                  }`}
                                >
                                  {mode === "gradient" && !hasFullColors && (
                                    <Lock className="w-3 h-3 text-[#6D7175]" />
                                  )}
                                  {mode}
                                </button>
                              ))}
                            </div>
                          </div>

                          {(draftTheme.background?.type || "solid") === "solid" ? (
                            <ColorPicker
                              id="ff-bg-solid"
                              label="Background Color"
                              value={draftTheme.background?.color || "#111827"}
                              onChange={(val) =>
                                handleBackgroundChange({
                                  ...draftTheme.background,
                                  color: val,
                                })
                              }
                            />
                          ) : hasFullColors ? (
                            <GradientPicker
                              background={draftTheme.background || {}}
                              onChange={handleBackgroundChange}
                            />
                          ) : (
                            <PlanGateNotice
                              requiredPlan={PLAN_IDS.BASIC}
                              featureName="Gradient Backgrounds"
                              description="Upgrade to Basic to customize multi-color gradients and background images."
                              onUpgrade={() =>
                                openUpgradeModal({
                                  requiredPlan: PLAN_IDS.BASIC,
                                  featureName: "Full Color Customization",
                                  reason:
                                    "Upgrade to Basic or Pro to customize gradients and background images.",
                                })
                              }
                            />
                          )}

                          {hasFullColors ? (
                            <ImageUploader
                              background={draftTheme.background || {}}
                              onChange={handleBackgroundChange}
                            />
                          ) : (
                            <PlanGateNotice
                              requiredPlan={PLAN_IDS.BASIC}
                              featureName="Background Images"
                              description="Basic and Pro plans unlock custom background image uploads and opacity controls."
                              onUpgrade={() =>
                                openUpgradeModal({
                                  requiredPlan: PLAN_IDS.BASIC,
                                  featureName: "Full Color & Background Customization",
                                  reason:
                                    "Upgrade to Basic or Pro to upload and customize footer background images.",
                                })
                              }
                            />
                          )}
                        </>
                      )}
                      {panel.id === "decorations" && (
                        <DecorationControls theme={draftTheme} onChange={updateDraft} />
                      )}
                      {panel.id === "animation" &&
                        (hasFestiveAnimations ? (
                          <div className="space-y-3">
                            {!hasAllAnimations && (
                              <PlanGateNotice
                                requiredPlan={PLAN_IDS.PRO}
                                featureName="All Available Animations"
                                description="Festive animations are enabled on Basic. Upgrade to Pro for full access to all animations."
                                onUpgrade={() =>
                                  openUpgradeModal({
                                    requiredPlan: PLAN_IDS.PRO,
                                    featureName: "All Available Animations",
                                    reason:
                                      "Upgrade to Pro to unlock every festive animation effect and customization option.",
                                  })
                                }
                              />
                            )}
                            <AnimationControls theme={draftTheme} onChange={updateDraft} />
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <PlanGateNotice
                              requiredPlan={PLAN_IDS.BASIC}
                              featureName="Festive Animations"
                              description="Falling snow, glowing diyas, confetti, and more are unlocked on the Basic and Pro plans."
                              onUpgrade={() =>
                                openUpgradeModal({
                                  requiredPlan: PLAN_IDS.BASIC,
                                  featureName: "Festive Animations",
                                  reason:
                                    "Upgrade to Basic to enable festive animations on your footer.",
                                })
                              }
                            />
                            <div className="opacity-50 pointer-events-none select-none">
                              <AnimationControls theme={draftTheme} onChange={updateDraft} />
                            </div>
                          </div>
                        ))}
                      {panel.id === "layout" &&
                        (hasAdvancedLayout ? (
                          <LayoutControls theme={draftTheme} onChange={updateDraft} />
                        ) : (
                          <div className="space-y-3">
                            <PlanGateNotice
                              requiredPlan={PLAN_IDS.PRO}
                              featureName="Advanced Layout & Spacing"
                              description="Full control over column counts, custom widths, padding, spacing, and mobile accordions requires Pro."
                              onUpgrade={() =>
                                openUpgradeModal({
                                  requiredPlan: PLAN_IDS.PRO,
                                  featureName: "Advanced Layout Customization",
                                  reason:
                                    "Upgrade to Pro to unlock advanced layout and spacing controls.",
                                })
                              }
                            />
                            <div className="opacity-50 pointer-events-none select-none">
                              <LayoutControls theme={draftTheme} onChange={updateDraft} />
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right: Real-Time Click-to-Edit Live Preview */}
        <section className="flex-1 bg-[#F1F2F4] p-4 sm:p-6 lg:overflow-y-auto flex flex-col items-center">
          <div className="w-full max-w-6xl">
            <LivePreview
              theme={draftTheme}
              content={draftContent}
              device={previewDevice}
              storeContent={storeContent}
              animationsEnabledGlobal={settings.animationsEnabledGlobal}
              showBranding={!canRemoveBranding}
              autoFit
              showZoomBar
              editable={editMode}
              activeRegion={openSection}
              onSelectRegion={handleSelectRegion}
            />
          </div>
        </section>
      </div>

      {/* Save Design Modal */}
      <ConfirmationModal
        open={saveModalOpen}
        title="Save Custom Design"
        description="Saves both your festival styling and customized footer content in My Designs (LocalStorage)."
        confirmLabel="Save Design"
        cancelLabel="Cancel"
        onConfirm={handleConfirmSave}
        onCancel={() => setSaveModalOpen(false)}
      >
        <div className="pt-1 pb-2">
          <label htmlFor="ff-save-design-name" className="shopify-label">
            Design Name
          </label>
          <input
            id="ff-save-design-name"
            type="text"
            value={designName}
            onChange={(e) => setDesignName(e.target.value)}
            placeholder="e.g. Diwali 2026 Store Footer"
            className="shopify-input"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleConfirmSave();
            }}
          />
        </div>
      </ConfirmationModal>

      {/* Reset Footer Modal */}
      <ConfirmationModal
        open={resetModalOpen}
        title="Reset Footer?"
        description="Choose whether to reset only the festive visual styling or also restore all default brand, link, contact, social, and policy content."
        confirmLabel={resetIncludeContent ? "Reset Everything" : "Reset Theme Styling"}
        cancelLabel="Cancel"
        variant="warning"
        onConfirm={() => {
          setResetModalOpen(false);
          resetDraftToOriginalTemplate({ includeContent: resetIncludeContent });
        }}
        onCancel={() => setResetModalOpen(false)}
      >
        <label className="flex items-center gap-2.5 p-2.5 rounded-lg bg-amber-50 border border-amber-200 cursor-pointer text-xs text-amber-900">
          <input
            type="checkbox"
            checked={resetIncludeContent}
            onChange={(e) => setResetIncludeContent(e.target.checked)}
            className="w-4 h-4 accent-amber-600"
          />
          <span>Also reset logo, brand name, links, contact info, social URLs, and policies</span>
        </label>
      </ConfirmationModal>

      {/* Discard Unsaved Changes Modal */}
      <ConfirmationModal
        open={discardModalOpen}
        title="Discard Unsaved Changes?"
        description="Revert all unsaved styling and content edits back to the last saved state?"
        confirmLabel="Discard Changes"
        cancelLabel="Keep Editing"
        variant="danger"
        onConfirm={() => {
          setDiscardModalOpen(false);
          cancelDraftChanges();
        }}
        onCancel={() => setDiscardModalOpen(false)}
      />
    </div>
  );
}
