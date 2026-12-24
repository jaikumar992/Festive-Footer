import React, { useState } from 'react';
import {
  ChevronDown,
  Paintbrush,
  Type,
  Sparkles,
  Play,
  LayoutGrid,
  Eye,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { EditorToolbar } from '../components/editor/EditorToolbar';
import { LivePreview } from '../components/editor/LivePreview';
import { ColorPicker } from '../components/editor/ColorPicker';
import { GradientPicker } from '../components/editor/GradientPicker';
import { ImageUploader } from '../components/editor/ImageUploader';
import { TypographyControls } from '../components/editor/TypographyControls';
import { DecorationControls } from '../components/editor/DecorationControls';
import { AnimationControls } from '../components/editor/AnimationControls';
import { LayoutControls } from '../components/editor/LayoutControls';
import { SectionVisibilityControls } from '../components/editor/SectionVisibilityControls';
import { ConfirmationModal } from '../components/ui/ConfirmationModal';

const SECTIONS = [
  { id: 'background', label: 'Background', icon: Paintbrush },
  { id: 'text', label: 'Text & Typography', icon: Type },
  { id: 'decorations', label: 'Festive Decorations', icon: Sparkles },
  { id: 'animation', label: 'Animations', icon: Play },
  { id: 'layout', label: 'Layout & Appearance', icon: LayoutGrid },
  { id: 'visibility', label: 'Section Visibility', icon: Eye },
];

export function CustomizeFooter() {
  const {
    themes,
    draftTheme,
    updateDraft,
    undo,
    redo,
    canUndo,
    canRedo,
    isDirty,
    activeDesignId,
    loadThemeIntoEditor,
    resetDraftToOriginalTemplate,
    cancelDraftChanges,
    saveDesign,
    duplicateDesign,
    previewDevice,
    setPreviewDevice,
    storeContent,
    settings,
    openPreviewModal,
    openApplyModal,
  } = useTheme();

  const [openSection, setOpenSection] = useState('background');
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [designName, setDesignName] = useState('');
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [discardModalOpen, setDiscardModalOpen] = useState(false);
  const [pendingSwitchThemeId, setPendingSwitchThemeId] = useState(null);

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const handleBackgroundChange = (nextBackground) => {
    updateDraft((prev) => ({
      ...prev,
      background: nextBackground,
    }));
  };

  const handleOpenSaveModal = () => {
    setDesignName(`${draftTheme.festivalName} Custom Footer`);
    setSaveModalOpen(true);
  };

  const handleConfirmSave = () => {
    const res = saveDesign(designName, draftTheme, activeDesignId);
    if (res.ok) {
      setSaveModalOpen(false);
    }
  };

  const handleThemeSelectChange = (e) => {
    const nextId = e.target.value;
    if (nextId === draftTheme.id) return;
    if (isDirty) {
      setPendingSwitchThemeId(nextId);
      setDiscardModalOpen(true);
      return;
    }
    const found = themes.find((t) => t.id === nextId);
    if (found) loadThemeIntoEditor(found);
  };

  const handleConfirmDiscard = () => {
    setDiscardModalOpen(false);
    if (pendingSwitchThemeId) {
      const found = themes.find((t) => t.id === pendingSwitchThemeId);
      if (found) loadThemeIntoEditor(found);
      setPendingSwitchThemeId(null);
    } else {
      cancelDraftChanges();
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)]">
      {/* Sticky Top Editor Toolbar */}
      <EditorToolbar
        themeName={`${draftTheme.festivalName} · ${draftTheme.templateName}`}
        device={previewDevice}
        onDeviceChange={setPreviewDevice}
        canUndo={canUndo}
        canRedo={canRedo}
        isDirty={isDirty}
        onUndo={undo}
        onRedo={redo}
        onReset={() => setResetModalOpen(true)}
        onSave={handleOpenSaveModal}
        onDuplicate={() => duplicateDesign(draftTheme)}
        onPreview={() => openPreviewModal(draftTheme)}
        onApply={() => openApplyModal(draftTheme)}
        onCancel={() => {
          setPendingSwitchThemeId(null);
          setDiscardModalOpen(true);
        }}
      />

      {/* Responsive Split Editor Layout */}
      <div className="flex-1 flex flex-col-reverse lg:flex-row min-h-0 lg:overflow-hidden">
        {/* Left: Customization Controls Panel */}
        <aside className="w-full lg:w-[370px] xl:w-[390px] lg:shrink-0 bg-white border-t lg:border-t-0 lg:border-r border-[#E1E3E5] lg:overflow-y-auto">
          {/* Quick Template Switcher */}
          <div className="p-4 border-b border-[#E1E3E5] bg-[#FAFAFB]">
            <label htmlFor="ff-editor-theme-select" className="shopify-label">
              Active Base Template
            </label>
            <select
              id="ff-editor-theme-select"
              value={themes.some((t) => t.id === draftTheme.id) ? draftTheme.id : ''}
              onChange={handleThemeSelectChange}
              className="shopify-select text-xs font-medium"
            >
              {!themes.some((t) => t.id === draftTheme.id) && (
                <option value="">{draftTheme.templateName} (Original)</option>
              )}
              {themes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.festivalName} — {t.templateName}
                </option>
              ))}
            </select>
          </div>

          {/* Accordion Sections */}
          <div className="divide-y divide-[#E1E3E5]">
            {SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const isOpen = openSection === sec.id;
              return (
                <div key={sec.id}>
                  <button
                    type="button"
                    onClick={() => toggleSection(sec.id)}
                    aria-expanded={isOpen}
                    className={`w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors ${
                      isOpen ? 'bg-indigo-50/50 text-indigo-800' : 'hover:bg-[#FAFAFB] text-[#1A1C1E]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium">
                      <Icon className={`w-4 h-4 ${isOpen ? 'text-indigo-600' : 'text-[#6D7175]'}`} />
                      {sec.label}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6D7175] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 pt-2 bg-white space-y-4">
                      {sec.id === 'background' && (
                        <>
                          <div>
                            <span className="shopify-label">Background Type</span>
                            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F1F2F4] rounded-lg">
                              {['solid', 'gradient'].map((mode) => (
                                <button
                                  key={mode}
                                  type="button"
                                  onClick={() =>
                                    handleBackgroundChange({
                                      ...draftTheme.background,
                                      type: mode,
                                    })
                                  }
                                  className={`py-1.5 text-xs font-medium rounded-md capitalize transition-all ${
                                    (draftTheme.background?.type || 'solid') === mode
                                      ? 'bg-white text-indigo-700 shadow-sm'
                                      : 'text-[#616569] hover:text-[#1A1C1E]'
                                  }`}
                                >
                                  {mode}
                                </button>
                              ))}
                            </div>
                          </div>

                          {(draftTheme.background?.type || 'solid') === 'solid' ? (
                            <ColorPicker
                              id="ff-bg-solid"
                              label="Background Color"
                              value={draftTheme.background?.color || '#111827'}
                              onChange={(val) =>
                                handleBackgroundChange({
                                  ...draftTheme.background,
                                  color: val,
                                })
                              }
                            />
                          ) : (
                            <GradientPicker
                              background={draftTheme.background || {}}
                              onChange={handleBackgroundChange}
                            />
                          )}

                          <ImageUploader
                            background={draftTheme.background || {}}
                            onChange={handleBackgroundChange}
                          />
                        </>
                      )}

                      {sec.id === 'text' && (
                        <TypographyControls theme={draftTheme} onChange={updateDraft} />
                      )}

                      {sec.id === 'decorations' && (
                        <DecorationControls theme={draftTheme} onChange={updateDraft} />
                      )}

                      {sec.id === 'animation' && (
                        <AnimationControls theme={draftTheme} onChange={updateDraft} />
                      )}

                      {sec.id === 'layout' && (
                        <LayoutControls theme={draftTheme} onChange={updateDraft} />
                      )}

                      {sec.id === 'visibility' && (
                        <SectionVisibilityControls theme={draftTheme} onChange={updateDraft} />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right: Live Preview Stage */}
        <section className="flex-1 bg-[#F1F2F4] p-4 sm:p-6 lg:overflow-y-auto flex flex-col items-center">
          <div className="w-full max-w-6xl">
            <LivePreview
              theme={draftTheme}
              device={previewDevice}
              storeContent={storeContent}
              animationsEnabledGlobal={settings.animationsEnabledGlobal}
              autoFit
              showZoomBar
            />
          </div>
        </section>
      </div>

      {/* Save Design Modal */}
      <ConfirmationModal
        open={saveModalOpen}
        title="Save Custom Design"
        description="Store this footer configuration in My Designs using your browser's LocalStorage so you can reuse or edit it anytime."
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
            placeholder="e.g. Diwali 2026 Royal Gold"
            className="shopify-input"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleConfirmSave();
            }}
          />
        </div>
      </ConfirmationModal>

      {/* Reset Template Confirmation */}
      <ConfirmationModal
        open={resetModalOpen}
        title="Reset to Original Template?"
        description={`This will restore all colors, typography, decorations, animations, and layout settings back to the default "${draftTheme.templateName}" configuration.`}
        confirmLabel="Reset Template"
        cancelLabel="Keep Customizations"
        variant="warning"
        onConfirm={() => {
          setResetModalOpen(false);
          resetDraftToOriginalTemplate();
        }}
        onCancel={() => setResetModalOpen(false)}
      />

      {/* Discard Unsaved Changes Confirmation */}
      <ConfirmationModal
        open={discardModalOpen}
        title="Discard Unsaved Changes?"
        description="You have unsaved customizations in the editor. Are you sure you want to discard them?"
        confirmLabel="Discard Changes"
        cancelLabel="Stay in Editor"
        variant="danger"
        onConfirm={handleConfirmDiscard}
        onCancel={() => {
          setDiscardModalOpen(false);
          setPendingSwitchThemeId(null);
        }}
      />
    </div>
  );
}
