import React, { useState } from 'react';
import { useEditorStore } from '../../store/editor-store';
import {
  Code2,
  Eye,
  RotateCcw,
  CheckCircle2,
  Layers,
  Sparkles,
  AlertTriangle
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    template,
    history,
    isCodeEditorOpen,
    setCodeEditorOpen,
    setWebsitePreviewOpen,
    resetTemplate
  } = useEditorStore();

  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const handleConfirmReset = () => {
    resetTemplate();
    setIsResetConfirmOpen(false);
  };

  return (
    <header className="h-14 bg-white border-b border-app-border px-4 flex items-center justify-between select-none z-30 relative shadow-subtle">
      {/* Left: Product Logo & Template Title */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 bg-app-text text-white px-2.5 py-1 rounded-md shadow-sm">
          <Layers className="w-4 h-4 text-app-accent" />
          <span className="font-semibold tracking-tight text-sm">Scoped</span>
          <span className="text-[10px] uppercase tracking-wider font-bold bg-app-accent text-white px-1.5 py-0.5 rounded">
            AI Engine
          </span>
        </div>

        <div className="h-4 w-px bg-app-border" />

        <div className="flex items-center space-x-2">
          <span className="text-xs font-medium text-app-text truncate max-w-[180px] sm:max-w-[260px]">
            {template.name}
          </span>
          <span className="text-[10px] text-app-muted bg-app-panel px-1.5 py-0.5 rounded font-mono">
            v{template.version}
          </span>
        </div>
      </div>

      {/* Center: Persistence Status & History Indicator */}
      <div className="hidden md:flex items-center space-x-3">
        <div className="flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span className="font-medium">Saved locally</span>
        </div>

        <div className="text-xs text-app-muted font-mono bg-app-panel px-2 py-1 rounded border border-app-border">
          Revisions: {history.length}
        </div>
      </div>

      {/* Right Actions: Code Editor, Preview, Reset, Avatar */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setCodeEditorOpen(!isCodeEditorOpen)}
          className={`flex items-center space-x-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-all ${
            isCodeEditorOpen
              ? 'bg-app-accent text-white border-app-accent shadow-sm'
              : 'bg-white text-app-text border-app-border hover:bg-app-panel'
          }`}
          title="Toggle Monaco Code Editor"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Code Editor</span>
        </button>

        <button
          onClick={() => setWebsitePreviewOpen(true)}
          className="flex items-center space-x-1.5 text-xs font-medium bg-white text-app-text border border-app-border hover:bg-app-panel px-3 py-1.5 rounded-md transition-all"
          title="Full Page Preview"
        >
          <Eye className="w-3.5 h-3.5 text-app-muted" />
          <span>Preview</span>
        </button>

        <button
          onClick={() => setIsResetConfirmOpen(true)}
          className="flex items-center space-x-1 text-xs text-app-muted hover:text-app-danger hover:bg-red-50 px-2.5 py-1.5 rounded-md transition-all border border-transparent hover:border-red-200"
          title="Reset to starter template"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        <div className="h-4 w-px bg-app-border mx-1" />

        {/* User Avatar Placeholder */}
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center font-semibold text-xs justify-center shadow-sm">
          NS
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-floating border border-app-border p-6 max-w-sm w-full space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center space-x-3 text-amber-600">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-app-text text-base">Reset Template?</h3>
                <p className="text-xs text-app-muted">This will erase all custom edits and restore Northstar Studio to initial state.</p>
              </div>
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setIsResetConfirmOpen(false)}
                className="px-3.5 py-1.5 text-xs font-medium text-app-muted hover:text-app-text bg-app-panel hover:bg-slate-200 rounded-md transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReset}
                className="px-3.5 py-1.5 text-xs font-medium text-white bg-app-danger hover:bg-red-600 rounded-md shadow-sm transition-all"
              >
                Reset Template
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
