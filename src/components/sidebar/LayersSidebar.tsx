import React, { useEffect } from 'react';
import { useEditorStore } from '../../store/editor-store';
import {
  Type,
  Layout,
  MousePointer,
  Square,
  Navigation,
  FileText,
  BadgeAlert,
  Sparkles,
  Layers,
  CheckSquare
} from 'lucide-react';
import { ElementType, TemplateElement } from '../../types/template';

const getElementIcon = (type: ElementType) => {
  switch (type) {
    case 'nav':
      return <Navigation className="w-3.5 h-3.5 text-indigo-500 shrink-0" />;
    case 'heading':
      return <Type className="w-3.5 h-3.5 text-blue-500 shrink-0" />;
    case 'paragraph':
      return <FileText className="w-3.5 h-3.5 text-emerald-500 shrink-0" />;
    case 'button':
      return <MousePointer className="w-3.5 h-3.5 text-purple-500 shrink-0" />;
    case 'badge':
      return <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />;
    case 'card':
      return <Square className="w-3.5 h-3.5 text-cyan-500 shrink-0" />;
    case 'footer':
      return <Layout className="w-3.5 h-3.5 text-slate-500 shrink-0" />;
    default:
      return <Layout className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
  }
};

export const LayersSidebar: React.FC = () => {
  const { template, selectedIds, selectElement, clearSelection } = useEditorStore();

  const elementList = Object.values(template.elements);

  // Keyboard navigation support in tree
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept keypresses if user is editing in an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.key === 'Escape') {
        clearSelection();
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const currentIndex = elementList.findIndex((el) => selectedIds.includes(el.id));
        if (currentIndex === -1) {
          if (elementList.length > 0) selectElement(elementList[0].id);
          return;
        }

        const nextIndex =
          e.key === 'ArrowDown'
            ? Math.min(currentIndex + 1, elementList.length - 1)
            : Math.max(currentIndex - 1, 0);

        const isAdditive = e.shiftKey || e.ctrlKey || e.metaKey;
        selectElement(elementList[nextIndex].id, isAdditive);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [elementList, selectedIds, selectElement, clearSelection]);

  return (
    <aside className="w-64 bg-white border-r border-app-border flex flex-col h-[calc(100vh-3.5rem)] select-none shrink-0 z-20">
      {/* Sidebar Header */}
      <div className="p-3 border-b border-app-border flex items-center justify-between bg-app-panel">
        <div className="flex items-center space-x-2">
          <Layers className="w-4 h-4 text-app-accent" />
          <span className="text-xs font-semibold uppercase tracking-wider text-app-text">
            Page Structure
          </span>
        </div>
        {selectedIds.length > 0 && (
          <span className="text-[10px] font-mono bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
            {selectedIds.length} selected
          </span>
        )}
      </div>

      {/* Helper instruction */}
      <div className="px-3 py-2 bg-slate-50 border-b border-app-border text-[11px] text-app-muted flex items-center justify-between">
        <span>Shift/Ctrl + Click to multi-select</span>
        {selectedIds.length > 1 && (
          <button
            onClick={() => clearSelection()}
            className="text-app-accent hover:underline text-[10px] font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Layer Tree */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {template.rootElementIds.map((rootId) => {
          const rootElement = template.elements[rootId];
          if (!rootElement) return null;

          const isRootSelected = selectedIds.includes(rootElement.id);

          return (
            <div key={rootElement.id} className="space-y-1">
              {/* Root / Section Item */}
              <div
                onClick={(e) => {
                  const isAdditive = e.shiftKey || e.ctrlKey || e.metaKey;
                  selectElement(rootElement.id, isAdditive);
                }}
                className={`group flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${
                  isRootSelected
                    ? 'bg-blue-50 text-app-accent ring-1 ring-app-accent/30 shadow-subtle'
                    : 'text-app-text hover:bg-app-panel'
                }`}
              >
                <div className="flex items-center space-x-2 min-w-0 truncate">
                  {getElementIcon(rootElement.type)}
                  <span className="truncate">{rootElement.name}</span>
                </div>
                <span className="text-[10px] font-mono text-app-subtle group-hover:text-app-muted truncate ml-1">
                  #{rootElement.id}
                </span>
              </div>

              {/* Children Elements */}
              {rootElement.children && rootElement.children.length > 0 && (
                <div className="ml-4 pl-2 border-l border-slate-200 space-y-1 my-1">
                  {rootElement.children.map((childId) => {
                    const childElement = template.elements[childId];
                    if (!childElement) return null;

                    const isChildSelected = selectedIds.includes(childElement.id);

                    return (
                      <div
                        key={childElement.id}
                        onClick={(e) => {
                          const isAdditive = e.shiftKey || e.ctrlKey || e.metaKey;
                          selectElement(childElement.id, isAdditive);
                        }}
                        className={`group flex items-center justify-between px-2 py-1 rounded text-xs cursor-pointer transition-all ${
                          isChildSelected
                            ? 'bg-blue-50 text-app-accent font-medium ring-1 ring-app-accent/30'
                            : 'text-app-muted hover:text-app-text hover:bg-app-panel'
                        }`}
                      >
                        <div className="flex items-center space-x-2 min-w-0 truncate">
                          {getElementIcon(childElement.type)}
                          <span className="truncate">{childElement.name}</span>
                        </div>
                        <span className="text-[9px] font-mono text-app-subtle group-hover:text-app-muted truncate ml-1">
                          #{childElement.id}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sidebar Footer info */}
      <div className="p-3 border-t border-app-border bg-app-panel text-[11px] text-app-muted flex items-center justify-between">
        <span>Total elements:</span>
        <span className="font-mono text-app-text font-semibold">{elementList.length}</span>
      </div>
    </aside>
  );
};
