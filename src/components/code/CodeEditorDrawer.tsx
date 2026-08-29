import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useEditorStore } from '../../store/editor-store';
import { Code2, X, Check, AlertCircle, Save, Layers } from 'lucide-react';

export const CodeEditorDrawer: React.FC = () => {
  const {
    template,
    selectedIds,
    isCodeEditorOpen,
    setCodeEditorOpen,
    updateFromJSON
  } = useEditorStore();

  const selectedElement = selectedIds.length === 1 ? template.elements[selectedIds[0]] : null;

  // Initial code state format
  const getInitialCode = () => {
    if (selectedElement) {
      return JSON.stringify(
        {
          id: selectedElement.id,
          name: selectedElement.name,
          type: selectedElement.type,
          base: selectedElement.base,
          overrides: selectedElement.overrides,
          version: selectedElement.version
        },
        null,
        2
      );
    }
    return JSON.stringify(template, null, 2);
  };

  const [codeValue, setCodeValue] = useState(getInitialCode());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setCodeValue(getInitialCode());
    setErrorMessage(null);
  }, [selectedIds, template]);

  if (!isCodeEditorOpen) return null;

  const handleApplyCode = () => {
    setErrorMessage(null);
    setSaveSuccess(false);

    const result = updateFromJSON(codeValue, selectedElement?.id);

    if (result.success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } else {
      setErrorMessage(result.error || 'Invalid code structure.');
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-[520px] bg-slate-900 text-slate-100 shadow-2xl z-40 flex flex-col select-none animate-in slide-in-from-right duration-200 border-l border-slate-800">
      {/* Header */}
      <div className="h-12 bg-slate-950 px-4 flex items-center justify-between border-b border-slate-800 shrink-0">
        <div className="flex items-center space-x-2">
          <Code2 className="w-4 h-4 text-blue-400" />
          <span className="font-mono text-xs font-semibold text-white">
            {selectedElement ? `Canonical JSON: #${selectedElement.id}` : 'Canonical Template JSON'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleApplyCode}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.2 rounded shadow-sm transition-all"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Apply Edits</span>
          </button>
          <button
            onClick={() => setCodeEditorOpen(false)}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Code Notice Banner */}
      <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
        <span>
          {selectedElement
            ? `Editing target: ${selectedElement.name} (#${selectedElement.id})`
            : 'Editing full template JSON model'}
        </span>
        <span className="font-mono text-[10px] text-blue-400">Strict Validation On</span>
      </div>

      {/* Validation Error Banner */}
      {errorMessage && (
        <div className="p-3 bg-red-950/80 border-b border-red-800 text-xs text-red-200 flex items-start space-x-2 shrink-0 animate-in fade-in duration-100">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-semibold block text-red-300">Code Validation Error</span>
            <span className="font-mono text-[11px] leading-relaxed">{errorMessage}</span>
          </div>
        </div>
      )}

      {/* Success Notification Banner */}
      {saveSuccess && (
        <div className="p-2.5 bg-emerald-950/80 border-b border-emerald-800 text-xs text-emerald-200 flex items-center space-x-2 shrink-0 animate-in fade-in duration-100">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Canonical state successfully updated! Canvas refreshed.</span>
        </div>
      )}

      {/* Monaco Code Editor Container */}
      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="json"
          theme="vs-dark"
          value={codeValue}
          onChange={(val) => setCodeValue(val || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 12,
            fontFamily: 'JetBrains Mono, monospace',
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            automaticLayout: true,
            tabSize: 2
          }}
        />
      </div>

      {/* Footer Info */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between font-mono">
        <span>Format: JSON Schema v1</span>
        <span>Keyboard: Ctrl/Cmd + S to Apply</span>
      </div>
    </div>
  );
};
