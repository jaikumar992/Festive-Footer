import React, { useState, useEffect } from 'react';
import { RotateCcw, Trash2, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ConfirmationModal } from '../components/ui/ConfirmationModal';

export function Settings() {
  const { settings, updateSettings, resetSettings, clearDemoData, pushToast, setPreviewDevice } =
    useTheme();

  const [storeNameInput, setStoreNameInput] = useState(settings.demoStoreName);

  useEffect(() => {
    setStoreNameInput(settings.demoStoreName);
  }, [settings.demoStoreName]);
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const handleSaveStoreName = (e) => {
    e.preventDefault();
    const cleaned = storeNameInput.trim() || 'Aura Goods Co.';
    updateSettings({ demoStoreName: cleaned });
    setStoreNameInput(cleaned);
    pushToast('Updated demo store name.', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#1A1C1E] tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-[#616569]">
          Configure demo store preferences and local browser storage for Festive Footer.
        </p>
      </div>

      {/* Storefront Demo Settings */}
      <section className="shopify-card p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[#1A1C1E]">Demo Storefront Preferences</h2>
          <p className="text-xs text-[#616569] mt-0.5">
            These settings control how the mock storefront displays in your footer previews.
          </p>
        </div>

        <form onSubmit={handleSaveStoreName} className="space-y-2">
          <label htmlFor="ff-settings-store-name" className="shopify-label">
            Demo Store Name
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="ff-settings-store-name"
              type="text"
              value={storeNameInput}
              onChange={(e) => setStoreNameInput(e.target.value)}
              placeholder="Aura Goods Co."
              className="shopify-input flex-1"
            />
            <button type="submit" className="btn-primary shrink-0">
              Save Name
            </button>
          </div>
        </form>

        <div>
          <label htmlFor="ff-settings-default-device" className="shopify-label">
            Default Preview Device
          </label>
          <select
            id="ff-settings-default-device"
            value={settings.defaultPreviewDevice || 'desktop'}
            onChange={(e) => {
              const next = e.target.value;
              updateSettings({ defaultPreviewDevice: next });
              setPreviewDevice(next);
              pushToast(`Default preview device set to ${next}.`, 'info');
            }}
            className="shopify-select max-w-xs"
          >
            <option value="desktop">Desktop (1440px)</option>
            <option value="tablet">Tablet (768px)</option>
            <option value="mobile">Mobile (375px)</option>
            <option value="storefront">Full Storefront</option>
          </select>
        </div>
      </section>

      {/* Animation Preferences */}
      <section className="shopify-card p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#1A1C1E]">Animation Preferences</h2>
          <p className="text-xs text-[#616569] mt-0.5">
            Control festive animations globally inside previews and the dashboard.
          </p>
        </div>

        <label className="flex items-center justify-between gap-4 p-3.5 rounded-lg border border-[#E1E3E5] bg-[#FAFAFB] cursor-pointer">
          <div>
            <div className="text-sm font-medium text-[#1A1C1E]">Enable Footer Animations</div>
            <div className="text-xs text-[#616569] mt-0.5">
              Turn off to preview all footers statically. System reduced-motion preferences are always respected.
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.animationsEnabledGlobal !== false}
            onChange={(e) => {
              updateSettings({ animationsEnabledGlobal: e.target.checked });
              pushToast(
                e.target.checked ? 'Footer animations enabled.' : 'Footer animations paused.',
                'info'
              );
            }}
            className="w-4 h-4 accent-indigo-600 rounded cursor-pointer shrink-0"
          />
        </label>
      </section>

      {/* Prototype Info */}
      <section className="rounded-xl bg-indigo-50/70 border border-indigo-100 p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <p className="text-xs text-indigo-900 leading-relaxed">
          <strong>Frontend Prototype Mode:</strong> All themes, edits, and saved designs are stored locally in your browser using LocalStorage. No backend server, external database, billing plan, or live Shopify API is connected in this phase.
        </p>
      </section>

      {/* Reset & Clear Data */}
      <section className="shopify-card p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#1A1C1E]">Reset & Local Data</h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E1E3E5]">
          <div>
            <div className="text-sm font-medium text-[#1A1C1E]">Reset Application Settings</div>
            <div className="text-xs text-[#616569]">
              Restores default store name, preview viewport, and animation toggles. Saved designs are kept.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="btn-secondary shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Settings
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-sm font-medium text-rose-700">Clear Saved Demo Data</div>
            <div className="text-xs text-[#616569]">
              Removes all saved designs, active theme customizations, and preferences from LocalStorage.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setClearModalOpen(true)}
            className="btn-danger shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            Clear Demo Data
          </button>
        </div>
      </section>

      <ConfirmationModal
        open={resetModalOpen}
        title="Reset Application Settings?"
        description="This will reset your demo store name, default preview device, and global animation toggle back to defaults."
        confirmLabel="Reset Settings"
        cancelLabel="Cancel"
        variant="warning"
        onConfirm={() => {
          resetSettings();
          setStoreNameInput('Aura Goods Co.');
          setResetModalOpen(false);
        }}
        onCancel={() => setResetModalOpen(false)}
      />

      <ConfirmationModal
        open={clearModalOpen}
        title="Clear All Saved Demo Data?"
        description="This will permanently erase every saved design, recent theme history, draft edits, and settings stored in this browser."
        confirmLabel="Clear Everything"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={() => {
          clearDemoData();
          setStoreNameInput('Aura Goods Co.');
          setClearModalOpen(false);
        }}
        onCancel={() => setClearModalOpen(false)}
      />
    </div>
  );
}
