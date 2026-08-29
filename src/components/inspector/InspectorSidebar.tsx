import React from 'react';
import { useEditorStore } from '../../store/editor-store';
import { resolveElementProperties, getPropertySource } from '../../engine/responsive';
import { ViewportScope, EditableProperties, EditCommand } from '../../types/template';
import {
  SlidersHorizontal,
  Type,
  Layout,
  Palette,
  History,
  RotateCcw,
  Info,
  Layers,
  Sparkles,
  AlignLeft,
  AlignCenter,
  AlignRight
} from 'lucide-react';

export const InspectorSidebar: React.FC = () => {
  const {
    template,
    selectedIds,
    activeViewport,
    activeScope,
    setActiveScope,
    applyEditCommand,
    history,
    restoreRevision
  } = useEditorStore();

  if (selectedIds.length === 0) {
    return (
      <aside className="w-80 bg-white border-l border-app-border flex flex-col items-center justify-center p-6 text-center select-none shrink-0 h-[calc(100vh-3.5rem)] z-20">
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3 text-app-subtle">
          <SlidersHorizontal className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-semibold text-app-text mb-1">No Element Selected</h3>
        <p className="text-xs text-app-muted max-w-[200px]">
          Click any element on the canvas or layer tree to inspect and edit content, styles, and responsive overrides.
        </p>
      </aside>
    );
  }

  // Multi-element selection mode
  if (selectedIds.length > 1) {
    const selectedElements = selectedIds.map((id) => template.elements[id]).filter(Boolean);

    const handleBatchStyleChange = (prop: keyof EditableProperties, value: any) => {
      const changes: Record<string, Partial<EditableProperties>> = {};
      for (const id of selectedIds) {
        changes[id] = { [prop]: value };
      }

      const command: EditCommand = {
        id: `cmd_batch_${Date.now()}`,
        source: 'manual',
        targetIds: selectedIds,
        viewportScope: activeScope,
        baseVersion: selectedElements[0]?.version || 1,
        changes,
        description: `Batch updated ${prop} on ${selectedIds.length} elements`
      };

      applyEditCommand(command);
    };

    return (
      <aside className="w-80 bg-white border-l border-app-border flex flex-col h-[calc(100vh-3.5rem)] select-none shrink-0 z-20">
        <div className="p-3 border-b border-app-border bg-blue-50/50 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-app-accent" />
            <span className="text-xs font-semibold text-blue-950">Multi-Selection Inspector</span>
          </div>
          <span className="text-[10px] font-mono bg-blue-600 text-white font-bold px-2 py-0.5 rounded-full">
            {selectedIds.length} elements
          </span>
        </div>

        <div className="p-4 border-b border-app-border bg-slate-50 space-y-2">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-app-muted block">
            Target Viewport Scope
          </label>
          <div className="grid grid-cols-4 gap-1 bg-white p-1 rounded-md border border-app-border">
            {(['all', 'desktop', 'tablet', 'mobile'] as ViewportScope[]).map((scope) => (
              <button
                key={scope}
                onClick={() => setActiveScope(scope)}
                className={`text-[11px] font-medium capitalize py-1 rounded transition-all ${
                  activeScope === scope
                    ? 'bg-app-accent text-white shadow-subtle font-semibold'
                    : 'text-app-muted hover:text-app-text hover:bg-app-panel'
                }`}
              >
                {scope}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-app-muted">
            Batch Styling
          </h4>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-app-text block mb-1">Text Color</label>
              <div className="flex space-x-2">
                <input
                  type="color"
                  onChange={(e) => handleBatchStyleChange('color', e.target.value)}
                  className="w-8 h-8 rounded border border-app-border cursor-pointer shrink-0"
                />
                <button
                  onClick={() => handleBatchStyleChange('color', '#2563EB')}
                  className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200"
                >
                  Blue
                </button>
                <button
                  onClick={() => handleBatchStyleChange('color', '#0F172A')}
                  className="px-2 py-1 bg-slate-100 text-slate-800 rounded text-xs hover:bg-slate-200"
                >
                  Dark
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-app-text block mb-1">Background Color</label>
              <div className="flex space-x-2">
                <input
                  type="color"
                  onChange={(e) => handleBatchStyleChange('backgroundColor', e.target.value)}
                  className="w-8 h-8 rounded border border-app-border cursor-pointer shrink-0"
                />
                <button
                  onClick={() => handleBatchStyleChange('backgroundColor', '#F8FAFC')}
                  className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs hover:bg-slate-200"
                >
                  Soft Slate
                </button>
                <button
                  onClick={() => handleBatchStyleChange('backgroundColor', '#EFF6FF')}
                  className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs hover:bg-blue-100"
                >
                  Soft Blue
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-app-text block mb-1">Border Radius</label>
              <input
                type="range"
                min="0"
                max="32"
                onChange={(e) => handleBatchStyleChange('borderRadius', Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </aside>
    );
  }

  // Single element selection mode
  const selectedElement = template.elements[selectedIds[0]];
  if (!selectedElement) return null;

  const resolved = resolveElementProperties(selectedElement, activeViewport);

  const handlePropertyChange = (prop: keyof EditableProperties, value: any) => {
    const command: EditCommand = {
      id: `cmd_manual_${Date.now()}`,
      source: 'manual',
      targetIds: [selectedElement.id],
      viewportScope: activeScope,
      baseVersion: selectedElement.version,
      changes: {
        [selectedElement.id]: {
          [prop]: value
        }
      },
      description: `Updated ${prop} to ${value} on ${activeScope} scope`
    };

    applyEditCommand(command);
  };

  const elementHistory = history.filter((h) => h.elementId === selectedElement.id);

  return (
    <aside className="w-80 bg-white border-l border-app-border flex flex-col h-[calc(100vh-3.5rem)] select-none shrink-0 z-20 overflow-hidden">
      {/* Header Info */}
      <div className="p-3 border-b border-app-border bg-app-panel flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-app-text truncate max-w-[170px]">
            {selectedElement.name}
          </h3>
          <span className="text-[10px] font-mono text-app-muted">#{selectedElement.id}</span>
        </div>
        <span className="text-[10px] uppercase tracking-wider font-semibold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
          {selectedElement.type}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-app-border">
        {/* 1. Responsive Scope Selector */}
        <div className="p-4 space-y-2.5 bg-slate-50/60">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-app-muted flex items-center space-x-1">
              <span>Responsive Edit Scope</span>
            </label>
            <span className="text-[10px] font-semibold text-app-accent bg-blue-50 px-1.5 py-0.5 rounded">
              Active: {activeScope}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1 bg-white p-1 rounded-md border border-app-border shadow-subtle">
            {(['all', 'desktop', 'tablet', 'mobile'] as ViewportScope[]).map((scope) => (
              <button
                key={scope}
                onClick={() => setActiveScope(scope)}
                className={`text-[11px] font-medium capitalize py-1 rounded transition-all ${
                  activeScope === scope
                    ? 'bg-app-accent text-white shadow-subtle font-semibold'
                    : 'text-app-muted hover:text-app-text hover:bg-app-panel'
                }`}
              >
                {scope}
              </button>
            ))}
          </div>

          <div className="flex items-start space-x-1.5 text-[11px] text-app-muted bg-white p-2 rounded border border-app-border">
            <Info className="w-3.5 h-3.5 text-app-accent shrink-0 mt-0.5" />
            <p>
              {activeScope === 'all'
                ? 'Edits apply to base values across all viewports unless overridden.'
                : `Edits target strictly the ${activeScope} scope without mutating other viewports.`}
            </p>
          </div>
        </div>

        {/* 2. Content Section */}
        <div className="p-4 space-y-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-app-muted flex items-center space-x-1.5">
            <Type className="w-3.5 h-3.5 text-app-accent" />
            <span>Content</span>
          </h4>

          {selectedElement.type === 'heading' ||
          selectedElement.type === 'paragraph' ||
          selectedElement.type === 'button' ||
          selectedElement.type === 'badge' ||
          selectedElement.type === 'card' ? (
            <div>
              <label className="text-xs font-medium text-app-text block mb-1">Text Content</label>
              {selectedElement.type === 'paragraph' || selectedElement.type === 'card' ? (
                <textarea
                  value={resolved.text || ''}
                  onChange={(e) => handlePropertyChange('text', e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2 border border-app-border rounded-md focus:ring-1 focus:ring-app-accent focus:border-app-accent outline-none font-sans"
                />
              ) : (
                <input
                  type="text"
                  value={resolved.text || ''}
                  onChange={(e) => handlePropertyChange('text', e.target.value)}
                  className="w-full text-xs p-2 border border-app-border rounded-md focus:ring-1 focus:ring-app-accent focus:border-app-accent outline-none font-sans"
                />
              )}
            </div>
          ) : null}

          {resolved.linkUrl !== undefined && (
            <div>
              <label className="text-xs font-medium text-app-text block mb-1">Link URL</label>
              <input
                type="text"
                value={resolved.linkUrl || ''}
                onChange={(e) => handlePropertyChange('linkUrl', e.target.value)}
                className="w-full text-xs p-2 border border-app-border rounded-md focus:ring-1 focus:ring-app-accent outline-none font-mono"
              />
            </div>
          )}
        </div>

        {/* 3. Typography Controls */}
        <div className="p-4 space-y-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-app-muted flex items-center space-x-1.5">
            <Type className="w-3.5 h-3.5 text-app-accent" />
            <span>Typography</span>
          </h4>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-app-text block mb-1">
                Font Size ({resolved.fontSize || 16}px)
              </label>
              <input
                type="number"
                min="10"
                max="96"
                value={resolved.fontSize || 16}
                onChange={(e) => handlePropertyChange('fontSize', Number(e.target.value))}
                className="w-full text-xs p-1.5 border border-app-border rounded-md outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-app-text block mb-1">Font Weight</label>
              <select
                value={resolved.fontWeight || 400}
                onChange={(e) => handlePropertyChange('fontWeight', Number(e.target.value))}
                className="w-full text-xs p-1.5 border border-app-border rounded-md outline-none bg-white"
              >
                <option value={400}>Regular (400)</option>
                <option value={500}>Medium (500)</option>
                <option value={600}>Semibold (600)</option>
                <option value={700}>Bold (700)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-app-text block mb-1">Alignment</label>
            <div className="flex space-x-1 bg-app-panel p-1 rounded-md border border-app-border">
              {(['left', 'center', 'right'] as const).map((align) => (
                <button
                  key={align}
                  onClick={() => handlePropertyChange('alignment', align)}
                  className={`flex-1 py-1 flex items-center justify-center rounded transition-all ${
                    resolved.alignment === align
                      ? 'bg-white text-app-accent shadow-subtle'
                      : 'text-app-muted hover:text-app-text'
                  }`}
                >
                  {align === 'left' && <AlignLeft className="w-3.5 h-3.5" />}
                  {align === 'center' && <AlignCenter className="w-3.5 h-3.5" />}
                  {align === 'right' && <AlignRight className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-app-text block mb-1">Text Color</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={resolved.color || '#000000'}
                onChange={(e) => handlePropertyChange('color', e.target.value)}
                className="w-7 h-7 rounded border border-app-border cursor-pointer shrink-0"
              />
              <input
                type="text"
                value={resolved.color || '#000000'}
                onChange={(e) => handlePropertyChange('color', e.target.value)}
                className="w-full text-xs font-mono p-1.5 border border-app-border rounded-md outline-none"
              />
            </div>
          </div>
        </div>

        {/* 4. Appearance Controls */}
        <div className="p-4 space-y-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-app-muted flex items-center space-x-1.5">
            <Palette className="w-3.5 h-3.5 text-app-accent" />
            <span>Appearance</span>
          </h4>

          <div>
            <label className="text-xs font-medium text-app-text block mb-1">Background Color</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={resolved.backgroundColor || '#ffffff'}
                onChange={(e) => handlePropertyChange('backgroundColor', e.target.value)}
                className="w-7 h-7 rounded border border-app-border cursor-pointer shrink-0"
              />
              <input
                type="text"
                value={resolved.backgroundColor || '#ffffff'}
                onChange={(e) => handlePropertyChange('backgroundColor', e.target.value)}
                className="w-full text-xs font-mono p-1.5 border border-app-border rounded-md outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-app-text block mb-1">
                Border Radius ({resolved.borderRadius || 0}px)
              </label>
              <input
                type="number"
                min="0"
                max="999"
                value={resolved.borderRadius || 0}
                onChange={(e) => handlePropertyChange('borderRadius', Number(e.target.value))}
                className="w-full text-xs p-1.5 border border-app-border rounded-md outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-app-text block mb-1">
                Opacity ({resolved.opacity ?? 1})
              </label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={resolved.opacity ?? 1}
                onChange={(e) => handlePropertyChange('opacity', Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          </div>
        </div>

        {/* 5. Granular Element History & Independent Recovery */}
        <div className="p-4 space-y-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-app-muted flex items-center space-x-1.5">
            <History className="w-3.5 h-3.5 text-app-accent" />
            <span>Element Revision History</span>
          </h4>

          {elementHistory.length === 0 ? (
            <p className="text-xs text-app-muted italic">No revisions logged for this element yet.</p>
          ) : (
            <div className="space-y-2">
              {elementHistory.slice(0, 5).map((entry) => (
                <div
                  key={entry.id}
                  className="p-2.5 bg-app-panel rounded-md border border-app-border text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-app-text capitalize flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
                      <span>{entry.source} Edit</span>
                    </span>
                    <span className="text-[10px] font-mono text-app-subtle">{entry.timestamp}</span>
                  </div>

                  <p className="text-[11px] text-app-muted truncate">{entry.description}</p>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                    <span className="text-[10px] font-mono text-app-subtle uppercase">
                      Scope: {entry.viewportScope}
                    </span>
                    <button
                      onClick={() => restoreRevision(entry)}
                      className="flex items-center space-x-1 text-[11px] font-medium text-app-accent hover:text-blue-700 bg-white hover:bg-blue-50 px-2 py-0.5 rounded border border-app-border transition-all"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Restore</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
