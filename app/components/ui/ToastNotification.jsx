import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function ToastNotification() {
  const { toasts, dismissToast } = useTheme();
  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        const Icon = isError ? AlertCircle : isInfo ? Info : CheckCircle2;
        const styleClass = isError
          ? 'bg-rose-950 text-rose-50 border-rose-800'
          : isInfo
            ? 'bg-slate-900 text-slate-50 border-slate-700'
            : 'bg-[#111827] text-white border-emerald-500/40';
        const iconColor = isError ? 'text-rose-400' : isInfo ? 'text-indigo-300' : 'text-emerald-400';

        return (
          <div
            key={toast.id}
            className={`ff-toast-in pointer-events-auto flex items-start gap-2.5 px-4 py-3 rounded-xl border shadow-modal text-sm ${styleClass}`}
            role="status"
          >
            <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} />
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
