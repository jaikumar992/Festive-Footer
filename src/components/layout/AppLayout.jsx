import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import { ToastNotification } from '../ui/ToastNotification';
import { PreviewModal } from '../ui/PreviewModal';
import { useTheme } from '../../context/ThemeContext';
import { FooterRenderer } from '../footer/FooterRenderer';

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { applyModal, closeApplyModal, confirmApplyTheme, settings, storeContent } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F7]">
      <Header onOpenMobileNav={() => setMobileOpen(true)} />

      <div className="flex flex-1 min-h-0">
        <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
        <main className="flex-1 min-w-0 overflow-x-hidden">
          <Outlet />
        </main>
      </div>

      {/* Global Apply Theme Confirmation Modal */}
      <ConfirmationModal
        open={applyModal.open}
        title="Apply Theme to Demo Storefront?"
        description={`This will update your active footer on the demo storefront (${settings.demoStoreName}) and refresh your dashboard preview. No live Shopify store will be modified in this prototype.`}
        confirmLabel="Apply to Demo Store"
        cancelLabel="Cancel"
        variant="primary"
        loading={applyModal.loading}
        onConfirm={confirmApplyTheme}
        onCancel={closeApplyModal}
      >
        {applyModal.theme && (
          <div className="rounded-xl border border-[#E1E3E5] overflow-hidden mt-1">
            <FooterRenderer
              theme={applyModal.theme}
              storeContent={storeContent}
              animationsEnabledGlobal={false}
              compact
            />
          </div>
        )}
      </ConfirmationModal>

      <PreviewModal />
      <ToastNotification />
    </div>
  );
}
