import React, { useRef } from "react";
import {
  Undo2,
  Redo2,
  RotateCcw,
  Save,
  Copy,
  Eye,
  Check,
  XCircle,
  Download,
  Upload,
  MousePointerClick,
} from "lucide-react";
import { DeviceSwitcher } from "./DeviceSwitcher";

export function EditorToolbar({
  themeName,
  device,
  onDeviceChange,
  editMode,
  onToggleEditMode,
  canUndo,
  canRedo,
  isDirty,
  onUndo,
  onRedo,
  onReset,
  onSave,
  onDuplicate,
  onExport,
  onImportFile,
  onPreview,
  onApply,
  onCancel,
}) {
  const importRef = useRef(null);

  return (
    <div className="bg-white border-b border-[#E1E3E5] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
      {/* Left: Undo/Redo + Click-to-edit toggle */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex items-center gap-0.5 pr-2 border-r border-[#E1E3E5]">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo"
            aria-label="Undo last change"
            className="btn-ghost p-1.5"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo"
            aria-label="Redo change"
            className="btn-ghost p-1.5"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleEditMode}
          title={editMode ? "Switch to Link-Test Preview Mode" : "Enable Click-to-Edit"}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            editMode
              ? "bg-indigo-50 text-indigo-700 border-indigo-300"
              : "bg-white text-[#4A4E54] border-[#C9CCCF] hover:bg-[#F6F6F7]"
          }`}
        >
          <MousePointerClick className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{editMode ? "Edit Mode" : "Test Links"}</span>
        </button>

        <div className="min-w-0 hidden md:block">
          <div className="text-xs font-semibold text-[#1A1C1E] truncate max-w-[180px]">
            {themeName}
          </div>
          <div className="text-[10px]">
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
        <input
          ref={importRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          aria-label="Import JSON configuration"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportFile?.(file);
            e.target.value = "";
          }}
        />

        <button
          type="button"
          onClick={onExport}
          title="Export configuration as JSON"
          className="btn-ghost px-2 py-1.5 text-xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden 2xl:inline">Export</span>
        </button>

        <button
          type="button"
          onClick={() => importRef.current?.click()}
          title="Import configuration from JSON"
          className="btn-ghost px-2 py-1.5 text-xs"
        >
          <Upload className="w-3.5 h-3.5" />
          <span className="hidden 2xl:inline">Import</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          title="Reset footer"
          className="btn-ghost px-2 py-1.5 text-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">Reset</span>
        </button>

        {isDirty && (
          <button
            type="button"
            onClick={onCancel}
            title="Discard unsaved changes"
            className="btn-ghost px-2 py-1.5 text-xs text-rose-600 hover:bg-rose-50 hover:text-rose-700"
          >
            <XCircle className="w-3.5 h-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={onDuplicate}
          title="Duplicate Design"
          className="btn-secondary px-2 py-1.5 text-xs"
        >
          <Copy className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onSave}
          className="btn-secondary px-2.5 py-1.5 text-xs"
        >
          <Save className="w-3.5 h-3.5 text-indigo-600" />
          <span className="hidden sm:inline">Save</span>
        </button>

        <button
          type="button"
          onClick={onPreview}
          className="btn-secondary px-2 py-1.5 text-xs"
          title="Full Preview"
        >
          <Eye className="w-3.5 h-3.5" />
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
