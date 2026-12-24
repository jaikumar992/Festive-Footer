import { Link, useLocation } from "react-router";
import { Eye, Check, Store } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export function Header() {
  const {
    settings,
    draftTheme,
    draftContent,
    activeTheme,
    activeContent,
    openPreviewModal,
    openApplyModal,
    canAccessTemplate,
    getRequiredPlanForTemplate,
    openUpgradeModal,
  } = useTheme();
  const location = useLocation();

  const isEditor = location.pathname.startsWith("/app/customize");
  const currentTarget = isEditor ? draftTheme : activeTheme;
  const currentContent = isEditor ? draftContent : activeContent;
  const isTargetLocked = !canAccessTemplate(currentTarget?.id);

  const handleApplyClick = () => {
    if (isTargetLocked) {
      const reqPlan = getRequiredPlanForTemplate(currentTarget?.id);
      openUpgradeModal({
        requiredPlan: reqPlan,
        featureName: `${currentTarget?.festivalName || "Premium"} Template`,
        reason: `Applying the ${currentTarget?.festivalName || "selected"} template requires the ${reqPlan.charAt(0).toUpperCase() + reqPlan.slice(1)} plan or higher.`,
      });
      return;
    }
    openApplyModal(currentTarget, currentContent);
  };

  return (
    <header className="sticky top-0 z-40 h-16 w-full bg-white border-b border-[#E1E3E5] px-4 sm:px-6 flex items-center justify-between gap-3">
      {/* Left: Festive Footer Logo + App Name + Demo Store */}
      <div className="flex items-center gap-3 min-w-0">
        <Link to="/app" className="flex items-center gap-2.5 min-w-0 group">
          <img
            src="/assets/icons/festive-footer-logo.svg"
            alt="Festive Footer logo"
            className="w-9 h-9 rounded-lg shadow-sm shrink-0 transition-transform group-hover:scale-105"
          />
          <div className="min-w-0">
            <div className="text-[15px] font-semibold text-[#1A1C1E] tracking-tight leading-tight truncate">
              Festive Footer
            </div>
            <div className="hidden sm:block text-[11px] text-[#616569] leading-tight truncate">
              Make Your Store Festive.
            </div>
          </div>
        </Link>

        {/* Demo Store Pill */}
        <div className="hidden md:flex items-center gap-1.5 ml-3 pl-3 border-l border-[#E1E3E5]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F6F6F7] border border-[#E1E3E5] text-xs font-medium text-[#4A4E54]">
            <Store className="w-3.5 h-3.5 text-indigo-600" />
            <span className="max-w-[180px] truncate">{settings.demoStoreName}</span>
            <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700">
              Demo
            </span>
          </span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => openPreviewModal(currentTarget, currentContent)}
          className="btn-secondary px-3 py-2 text-xs sm:text-sm"
        >
          <Eye className="w-4 h-4 text-[#4A4E54]" />
          <span className="hidden sm:inline">Preview</span>
        </button>

        <button
          type="button"
          onClick={handleApplyClick}
          className="btn-primary px-3 sm:px-4 py-2 text-xs sm:text-sm"
        >
          <Check className="w-4 h-4" />
          <span>{isTargetLocked ? "Upgrade to Apply" : "Apply Theme"}</span>
        </button>
      </div>
    </header>
  );
}
