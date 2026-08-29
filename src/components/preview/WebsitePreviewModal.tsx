import React, { useState } from 'react';
import { useEditorStore } from '../../store/editor-store';
import { RenderedElement } from '../canvas/RenderedElement';
import { Viewport } from '../../types/template';
import { Monitor, Tablet, Smartphone, X } from 'lucide-react';

export const WebsitePreviewModal: React.FC = () => {
  const { template, isWebsitePreviewOpen, setWebsitePreviewOpen } = useEditorStore();
  const [previewViewport, setPreviewViewport] = useState<Viewport>('desktop');

  if (!isWebsitePreviewOpen) return null;

  const getViewportFrameStyle = () => {
    switch (previewViewport) {
      case 'mobile':
        return { width: '375px' };
      case 'tablet':
        return { width: '768px' };
      case 'desktop':
      default:
        return { width: '100%', maxWidth: '1280px' };
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex flex-col select-none animate-in fade-in duration-150">
      {/* Top Floating Control Bar */}
      <div className="h-14 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between shrink-0 shadow-lg">
        <div className="flex items-center space-x-3">
          <span className="text-white text-xs font-semibold tracking-wide">
            Live Preview: Northstar Studio
          </span>
          <span className="text-[10px] bg-blue-600 text-white font-bold px-2 py-0.5 rounded">
            Clean View Mode
          </span>
        </div>

        {/* Viewport Switcher */}
        <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setPreviewViewport('desktop')}
            className={`flex items-center space-x-1 text-xs font-medium px-3 py-1 rounded transition-all ${
              previewViewport === 'desktop'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => setPreviewViewport('tablet')}
            className={`flex items-center space-x-1 text-xs font-medium px-3 py-1 rounded transition-all ${
              previewViewport === 'tablet'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span>Tablet</span>
          </button>
          <button
            onClick={() => setPreviewViewport('mobile')}
            className={`flex items-center space-x-1 text-xs font-medium px-3 py-1 rounded transition-all ${
              previewViewport === 'mobile'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
          </button>
        </div>

        <button
          onClick={() => setWebsitePreviewOpen(false)}
          className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Preview Surface Container */}
      <div className="flex-1 overflow-auto p-8 flex justify-center items-start">
        <div
          style={getViewportFrameStyle()}
          className="bg-white rounded-xl shadow-2xl overflow-hidden transition-all duration-300 my-4"
        >
          {template.rootElementIds.map((rootId) => {
            const rootElement = template.elements[rootId];
            if (!rootElement) return null;
            return (
              <RenderedElement
                key={rootElement.id}
                element={rootElement}
                activeViewport={previewViewport}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
