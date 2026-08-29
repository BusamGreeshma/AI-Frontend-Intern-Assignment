import React from 'react';
import { Header } from './components/header/Header';
import { LayersSidebar } from './components/sidebar/LayersSidebar';
import { Canvas } from './components/canvas/Canvas';
import { InspectorSidebar } from './components/inspector/InspectorSidebar';
import { AIPanel } from './components/ai/AIPanel';
import { CodeEditorDrawer } from './components/code/CodeEditorDrawer';
import { ChangeImpactModal } from './components/preview/ChangeImpactModal';
import { WebsitePreviewModal } from './components/preview/WebsitePreviewModal';
import { useEditorStore } from './store/editor-store';
import { AlertCircle, X } from 'lucide-react';

export const App: React.FC = () => {
  const { validationError, clearValidationError } = useEditorStore();

  return (
    <div className="h-screen w-screen flex flex-col bg-app-bg text-app-text overflow-hidden font-sans select-none">
      {/* Top Header */}
      <Header />

      {/* Center Editor Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        <LayersSidebar />
        <Canvas />
        <InspectorSidebar />
      </div>

      {/* Bottom AI Command Bar */}
      <AIPanel />

      {/* Slide-over & Modal Overlays */}
      <CodeEditorDrawer />
      <ChangeImpactModal />
      <WebsitePreviewModal />

      {/* Global Validation Error Toast Banner */}
      {validationError && (
        <div className="fixed top-16 right-6 z-50 bg-red-600 text-white px-4 py-3 rounded-lg shadow-floating flex items-center space-x-3 text-xs max-w-md animate-in slide-in-from-top-2 duration-150">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-200" />
          <div className="flex-1">
            <span className="font-semibold block text-sm">Validation Guardrail Triggered</span>
            <span className="text-red-100">{validationError}</span>
          </div>
          <button
            onClick={clearValidationError}
            className="p-1 hover:bg-red-700 rounded-md transition-all text-red-200 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
