import { Outlet } from "react-router";
import { Header } from "./Header";
import { ConfirmationModal } from "../ui/ConfirmationModal";
import { ToastNotification } from "../ui/ToastNotification";
import { PreviewModal } from "../ui/PreviewModal";
import { UpgradeModal } from "../ui/UpgradeModal";
import { useTheme } from "../../context/ThemeContext";
import { FooterRenderer } from "../footer/FooterRenderer";

export function AppLayout() {
  const {
    applyModal,
    closeApplyModal,
    confirmApplyTheme,
    connectedShop,
    themeEditorUrl,
    settings,
    storeContent,
    hasFeature,
  } = useTheme();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F6F6F7]">
      <Header />

      <main className="flex-1 w-full min-w-0 overflow-x-hidden">
        <Outlet />
      </main>

      {/* Global Apply Theme Confirmation Modal */}
      <ConfirmationModal
        open={applyModal.open}
        title="Publish Theme to Your Storefront?"
        description={
          connectedShop
            ? `This will publish this footer theme to ${connectedShop} immediately. Make sure "Festive Footer Embed" is turned ON under Theme Editor → App embeds.`
            : `This will update your active footer on the storefront (${settings.demoStoreName}).`
        }
        confirmLabel="Publish to Storefront"
        cancelLabel="Cancel"
        variant="primary"
        loading={applyModal.loading}
        onConfirm={confirmApplyTheme}
        onCancel={closeApplyModal}
      >
        {applyModal.theme && (
          <div className="space-y-2.5 mt-1">
            <div className="rounded-xl border border-[#E1E3E5] overflow-hidden">
              <FooterRenderer
                theme={applyModal.theme}
                content={applyModal.content}
                storeContent={storeContent}
                animationsEnabledGlobal={false}
                showBranding={!hasFeature("removeBranding")}
                compact
              />
            </div>
            {themeEditorUrl && (
              <a
                href={themeEditorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 hover:underline"
              >
                Open Theme Editor (App embeds) →
              </a>
            )}
          </div>
        )}
      </ConfirmationModal>

      <PreviewModal />
      <UpgradeModal />
      <ToastNotification />
    </div>
  );
}
