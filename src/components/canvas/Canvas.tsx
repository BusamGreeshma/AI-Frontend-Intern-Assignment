import React from 'react';
import { useEditorStore } from '../../store/editor-store';
import { RenderedElement } from './RenderedElement';
import { Viewport } from '../../types/template';
import { Monitor, Tablet, Smartphone, Sparkles, X, CheckSquare } from 'lucide-react';

export const Canvas: React.FC = () => {
  const {
    template,
    activeViewport,
    setActiveViewport,
    selectedIds,
    clearSelection,
    activeScope
  } = useEditorStore();

  const handleViewportChange = (vp: Viewport) => {
    setActiveViewport(vp);
  };

  // Determine width based on active viewport preview
  const getViewportFrameStyle = () => {
    switch (activeViewport) {
      case 'mobile':
        return { width: '375px', minHeight: '667px' };
      case 'tablet':
        return { width: '768px', minHeight: '800px' };
      case 'desktop':
      default:
        return { width: '100%', maxWidth: '1280px', minHeight: '800px' };
    }
  };

  return (
    <main className="flex-1 bg-[#F1F5F9] flex flex-col h-[calc(100vh-3.5rem)] overflow-hidden relative select-none">
      {/* Canvas Top Bar / Viewport Switcher */}
      <div className="h-11 bg-white border-b border-app-border px-4 flex items-center justify-between shrink-0 shadow-subtle z-20">
        {/* Viewport Tabs */}
        <div className="flex items-center space-x-1 bg-app-panel p-1 rounded-lg border border-app-border">
          <button
            onClick={() => handleViewportChange('desktop')}
            className={`flex items-center space-x-1.5 text-xs font-medium px-3 py-1 rounded-md transition-all ${
              activeViewport === 'desktop'
                ? 'bg-white text-app-text shadow-subtle font-semibold'
                : 'text-app-muted hover:text-app-text'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
            <span className="text-[10px] text-app-subtle font-mono">1280px</span>
          </button>

          <button
            onClick={() => handleViewportChange('tablet')}
            className={`flex items-center space-x-1.5 text-xs font-medium px-3 py-1 rounded-md transition-all ${
              activeViewport === 'tablet'
                ? 'bg-white text-app-text shadow-subtle font-semibold'
                : 'text-app-muted hover:text-app-text'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span>Tablet</span>
            <span className="text-[10px] text-app-subtle font-mono">768px</span>
          </button>

          <button
            onClick={() => handleViewportChange('mobile')}
            className={`flex items-center space-x-1.5 text-xs font-medium px-3 py-1 rounded-md transition-all ${
              activeViewport === 'mobile'
                ? 'bg-white text-app-text shadow-subtle font-semibold'
                : 'text-app-muted hover:text-app-text'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
            <span className="text-[10px] text-app-subtle font-mono">375px</span>
          </button>
        </div>

        {/* Floating Multi-Selection Quick Bar */}
        {selectedIds.length > 0 && (
          <div className="flex items-center space-x-2 bg-blue-50 border border-blue-200 text-blue-800 text-xs px-3 py-1 rounded-full shadow-subtle animate-in fade-in duration-150">
            <CheckSquare className="w-3.5 h-3.5 text-app-accent" />
            <span className="font-semibold">
              {selectedIds.length === 1
                ? template.elements[selectedIds[0]]?.name || selectedIds[0]
                : `${selectedIds.length} Elements Selected`}
            </span>
            <span className="text-[10px] uppercase font-mono bg-blue-600 text-white px-1.5 py-0.2 rounded font-bold">
              Scope: {activeScope}
            </span>
            <button
              onClick={() => clearSelection()}
              className="text-blue-600 hover:text-blue-900 ml-1 p-0.5 rounded-full hover:bg-blue-100 transition-all"
              title="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Canvas Scrollable Workspace Surface */}
      <div
        onClick={() => clearSelection()}
        className="flex-1 overflow-auto p-8 flex justify-center items-start relative"
      >
        <div
          onClick={(e) => e.stopPropagation()} // Prevent canvas background click from deselecting
          style={getViewportFrameStyle()}
          className={`bg-white rounded-xl border border-slate-300 shadow-floating transition-all duration-300 relative overflow-hidden flex flex-col ${
            activeViewport !== 'desktop' ? 'my-4 ring-1 ring-slate-200' : ''
          }`}
        >
          {/* Device Frame Notch indicator for mobile/tablet */}
          {activeViewport !== 'desktop' && (
            <div className="h-6 bg-slate-100 border-b border-slate-200 flex items-center justify-center space-x-2 shrink-0">
              <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
              <div className="w-2 h-2 rounded-full bg-slate-300" />
            </div>
          )}

          {/* Render Root Template Sections */}
          <div className="flex-1 flex flex-col w-full">
            {template.rootElementIds.map((rootId) => {
              const rootElement = template.elements[rootId];
              if (!rootElement) return null;
              return (
                <RenderedElement
                  key={rootElement.id}
                  element={rootElement}
                  activeViewport={activeViewport}
                />
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
};
