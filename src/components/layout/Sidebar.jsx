import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Palette,
  SlidersHorizontal,
  Bookmark,
  Settings,
  X,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/themes', label: 'Theme Library', icon: Palette },
  { to: '/customize', label: 'Customize Footer', icon: SlidersHorizontal },
  { to: '/designs', label: 'My Designs', icon: Bookmark },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ mobileOpen, onCloseMobile }) {
  const { savedDesigns, themes, activeTheme } = useTheme();

  const navContent = (
    <div className="flex flex-col h-full">
      {/* Brand header on mobile drawer */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-[#E1E3E5] lg:hidden">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/icons/festive-footer-logo.svg"
            alt="Festive Footer logo"
            className="w-8 h-8 rounded-lg"
          />
          <div>
            <div className="text-sm font-semibold text-[#1A1C1E] leading-tight">Festive Footer</div>
            <div className="text-[11px] text-[#616569]">Make Your Store Festive.</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="btn-ghost p-1.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main Navigation">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#6D7175]">
          Workspace
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const badge =
            item.to === '/themes'
              ? themes.length
              : item.to === '/designs' && savedDesigns.length > 0
                ? savedDesigns.length
                : null;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-[#4A4E54] hover:bg-[#F1F2F4] hover:text-[#1A1C1E]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 ${
                        isActive ? 'text-indigo-600' : 'text-[#6D7175]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {badge !== null && (
                    <span
                      className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${
                        isActive
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'bg-[#EDEEEF] text-[#5C5F62]'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Active Theme Compact Status Card */}
      <div className="p-3 m-3 rounded-xl bg-[#F6F6F7] border border-[#E1E3E5]">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-[#6D7175]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Active on Demo Store
        </div>
        <div className="mt-2 flex items-center gap-2.5">
          <div className="flex -space-x-1 shrink-0">
            {(activeTheme.swatchColors || [activeTheme.background?.color || '#111827']).slice(0, 3).map((c, idx) => (
              <span
                key={idx}
                className="w-4 h-4 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#1A1C1E] truncate">
              {activeTheme.festivalName}
            </div>
            <div className="text-[11px] text-[#616569] truncate">
              {activeTheme.templateName}
            </div>
          </div>
        </div>
        <div className="mt-2.5 pt-2.5 border-t border-[#E1E3E5] flex items-center gap-1.5 text-[11px] text-indigo-700 font-medium">
          <Sparkles className="w-3 h-3" />
          <span>All {themes.length} templates unlocked</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-[#E1E3E5] h-[calc(100vh-4rem)] sticky top-16">
        {navContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-white h-full shadow-modal flex flex-col">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
