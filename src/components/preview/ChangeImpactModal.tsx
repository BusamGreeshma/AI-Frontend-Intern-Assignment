import React from 'react';
import { useEditorStore } from '../../store/editor-store';
import { ShieldCheck, AlertTriangle, ArrowRight, X } from 'lucide-react';

export const ChangeImpactModal: React.FC = () => {
  const {
    isImpactPreviewOpen,
    pendingImpactCommand,
    commitPendingImpactCommand,
    cancelPendingImpactCommand,
    template
  } = useEditorStore();

  if (!isImpactPreviewOpen || !pendingImpactCommand) return null;

  const targetCount = pendingImpactCommand.targetIds.length;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none">
      <div className="bg-white rounded-xl shadow-floating border border-app-border max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-app-border bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-app-accent flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-app-text text-sm">Change Impact Preview</h3>
              <p className="text-xs text-app-muted">
                Review scope and property modifications before committing.
              </p>
            </div>
          </div>
          <button
            onClick={cancelPendingImpactCommand}
            className="p-1 rounded-md text-app-muted hover:text-app-text hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
          {/* Summary Badges */}
          <div className="grid grid-cols-2 gap-3 bg-app-panel p-3 rounded-lg border border-app-border text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-app-muted block">
                Affected Elements
              </span>
              <span className="font-semibold text-app-text text-sm">{targetCount} Elements</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-app-muted block">
                Target Viewport Scope
              </span>
              <span className="font-semibold text-app-accent text-sm capitalize">
                {pendingImpactCommand.viewportScope} Scope
              </span>
            </div>
          </div>

          {/* List of Affected Elements and Property Diffs */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-app-muted uppercase tracking-wider">
              Element Diff Details
            </h4>
            {pendingImpactCommand.targetIds.map((targetId) => {
              const element = template.elements[targetId];
              const changes = pendingImpactCommand.changes[targetId] || {};

              return (
                <div
                  key={targetId}
                  className="p-3 bg-white rounded-md border border-app-border space-y-2 shadow-subtle text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-app-text">{element?.name || targetId}</span>
                    <span className="text-[10px] font-mono text-app-subtle">#{targetId}</span>
                  </div>

                  <div className="space-y-1 font-mono text-[11px]">
                    {Object.entries(changes).map(([prop, val]) => (
                      <div
                        key={prop}
                        className="flex items-center justify-between bg-slate-50 p-1.5 rounded"
                      >
                        <span className="text-app-muted font-sans font-medium capitalize">{prop}</span>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-app-accent font-semibold">{String(val)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-app-border bg-slate-50 flex items-center justify-end space-x-2">
          <button
            onClick={cancelPendingImpactCommand}
            className="px-4 py-2 text-xs font-medium text-app-muted hover:text-app-text bg-app-panel hover:bg-slate-200 rounded-md transition-all"
          >
            Cancel
          </button>
          <button
            onClick={commitPendingImpactCommand}
            className="px-4 py-2 text-xs font-semibold text-white bg-app-accent hover:bg-app-accent-hover rounded-md shadow-sm transition-all"
          >
            Accept & Commit Changes
          </button>
        </div>
      </div>
    </div>
  );
};
