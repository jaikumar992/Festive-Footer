import React from 'react';
import {
  Undo2,
  Redo2,
  RotateCcw,
  Save,
  Copy,
  Eye,
  Check,
  XCircle,
} from 'lucide-react';
import { DeviceSwitcher } from './DeviceSwitcher';

export function EditorToolbar({
  themeName,
  device,
  onDeviceChange,
  canUndo,
  canRedo,
  isDirty,
  onUndo,
  onRedo,
  onReset,
  onSave,
  onDuplicate,
  onPreview,
  onApply,
  onCancel,
}) {
  return (
    <div className="bg-white border-b border-[#E1E3E5] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
      {/* Left: Editing indicator + Undo/Redo */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex items-center gap-1 pr-2 border-r border-[#E1E3E5]">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo"
            aria-label="Undo last change"
            className="btn-ghost p-2"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo"
            aria-label="Redo change"
            className="btn-ghost p-2"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <div className="min-w-0">
          <div className="text-xs font-semibold text-[#1A1C1E] truncate max-w-[160px] sm:max-w-[220px]">
            {themeName}
          </div>
          <div className="text-[11px] flex items-center gap-1.5">
            {isDirty ? (
              <span className="text-amber-600 font-medium">Unsaved changes</span>
            ) : (
              <span className="text-emerald-600 font-medium">Up to date</span>
            )}
          </div>
        </div>
      </div>

      {/* Center: Device Switcher */}
      <DeviceSwitcher value={device} onChange={onDeviceChange} />

      {/* Right: Editor Actions */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onReset}
          title="Reset to original template"
          className="btn-ghost px-2.5 py-1.5 text-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">Reset</span>
        </button>

        {isDirty && (
          <button
            type="button"
            onClick={onCancel}
            title="Discard unsaved changes"
            className="btn-ghost px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 hover:text-rose-700"
          >
            <XCircle className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Cancel</span>
          </button>
        )}

        <button
          type="button"
          onClick={onDuplicate}
          title="Duplicate Design"
          className="btn-secondary px-2.5 py-1.5 text-xs"
        >
          <Copy className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Duplicate</span>
        </button>

        <button
          type="button"
          onClick={onSave}
          className="btn-secondary px-3 py-1.5 text-xs"
        >
          <Save className="w-3.5 h-3.5 text-indigo-600" />
          <span>Save Design</span>
        </button>

        <button
          type="button"
          onClick={onPreview}
          className="btn-secondary px-2.5 py-1.5 text-xs"
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Preview</span>
        </button>

        <button
          type="button"
          onClick={onApply}
          className="btn-primary px-3 py-1.5 text-xs"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Apply</span>
        </button>
      </div>
    </div>
  );
}
