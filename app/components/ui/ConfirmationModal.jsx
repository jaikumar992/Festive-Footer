import React, { useEffect } from 'react';
import { X, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export function ConfirmationModal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'primary', // 'primary' | 'danger' | 'warning'
  loading = false,
  onConfirm,
  onCancel,
  children,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && !loading) onCancel?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, loading, onCancel]);

  if (!open) return null;

  const iconWrap =
    variant === 'danger'
      ? 'bg-rose-50 text-rose-600'
      : variant === 'warning'
        ? 'bg-amber-50 text-amber-600'
        : 'bg-indigo-50 text-indigo-600';

  const Icon =
    variant === 'danger' || variant === 'warning'
      ? AlertTriangle
      : variant === 'primary'
        ? CheckCircle2
        : Info;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ff-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onCancel?.();
      }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E1E3E5] shadow-modal overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-6 pt-5 pb-3">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconWrap}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 id="ff-modal-title" className="text-base font-semibold text-[#1A1C1E]">
                {title}
              </h3>
              {description && (
                <p className="mt-1 text-sm text-[#616569] leading-relaxed">{description}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            aria-label="Close modal"
            className="btn-ghost p-1.5 -mr-1.5 -mt-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {children && <div className="px-6 py-2">{children}</div>}

        <div className="flex items-center justify-end gap-2.5 px-6 py-4 mt-2 bg-[#F6F6F7] border-t border-[#E1E3E5]">
          <button type="button" onClick={onCancel} disabled={loading} className="btn-secondary">
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={variant === 'danger' ? 'btn-danger' : 'btn-primary'}
          >
            {loading ? 'Applying…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
