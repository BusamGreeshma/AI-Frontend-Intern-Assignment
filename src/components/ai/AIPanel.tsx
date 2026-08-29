import React, { useState } from 'react';
import { useEditorStore } from '../../store/editor-store';
import { ProposalReviewModal } from './ProposalReviewModal';
import { ViewportScope } from '../../types/template';
import { Sparkles, Send, HelpCircle, ShieldAlert } from 'lucide-react';

const EXAMPLE_PROMPTS = [
  { label: 'Content Rewrite', prompt: 'Rewrite this heading to sound more premium' },
  { label: 'Style Change', prompt: 'Make this button blue' },
  { label: 'Move / Resize', prompt: 'Move this section lower' },
  { label: 'Mobile Specific', prompt: 'Make this heading smaller on mobile', scope: 'mobile' as ViewportScope },
  { label: 'Multi-Element', prompt: 'Update the selected cards to use a softer style' },
  { label: 'Safe Failure Demo', prompt: 'Make the entire website use Comic Sans' }
];

export const AIPanel: React.FC = () => {
  const {
    selectedIds,
    activeScope,
    setActiveScope,
    generateAIProposals,
    isAiGenerating,
    aiProposals
  } = useEditorStore();

  const [inputPrompt, setInputPrompt] = useState('');

  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputPrompt.trim() || isAiGenerating) return;
    generateAIProposals(inputPrompt.trim());
  };

  const handlePromptClick = (prompt: string, scope?: ViewportScope) => {
    setInputPrompt(prompt);
    if (scope) {
      setActiveScope(scope);
    }
    generateAIProposals(prompt);
  };

  return (
    <div className="bg-white border-t border-app-border px-6 py-3 shrink-0 z-30 shadow-panel select-none">
      {/* Example Prompt Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        <span className="text-[11px] font-semibold text-app-muted shrink-0 flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 text-app-accent" />
          <span>Try Deterministic Scenarios:</span>
        </span>
        {EXAMPLE_PROMPTS.map((ex, idx) => (
          <button
            key={idx}
            onClick={() => handlePromptClick(ex.prompt, ex.scope)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all shrink-0 flex items-center space-x-1 ${
              ex.label === 'Safe Failure Demo'
                ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                : 'bg-app-panel text-app-text border-app-border hover:bg-white hover:border-app-accent hover:text-app-accent'
            }`}
          >
            <span>{ex.prompt}</span>
            {ex.label === 'Safe Failure Demo' && <ShieldAlert className="w-3 h-3 text-amber-600" />}
          </button>
        ))}
      </div>

      {/* Main AI Command Bar */}
      <form onSubmit={handleGenerate} className="flex items-center space-x-3 pt-1">
        {/* Viewport Scope Selector */}
        <div className="flex items-center space-x-1 bg-app-panel p-1 rounded-lg border border-app-border shrink-0">
          <span className="text-[10px] uppercase font-bold text-app-muted px-1.5">Scope:</span>
          {(['all', 'desktop', 'tablet', 'mobile'] as ViewportScope[]).map((scope) => (
            <button
              type="button"
              key={scope}
              onClick={() => setActiveScope(scope)}
              className={`text-xs font-medium capitalize px-2 py-1 rounded transition-all ${
                activeScope === scope
                  ? 'bg-app-accent text-white font-semibold shadow-subtle'
                  : 'text-app-muted hover:text-app-text'
              }`}
            >
              {scope}
            </button>
          ))}
        </div>

        {/* Text Input */}
        <div className="flex-1 relative">
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder={
              selectedIds.length > 0
                ? `Describe a change to the ${selectedIds.length} selected element(s)...`
                : 'Select one or more elements above and describe a change...'
            }
            className="w-full text-xs py-2.5 pl-3 pr-10 border border-app-border rounded-lg focus:ring-2 focus:ring-app-accent/20 focus:border-app-accent outline-none bg-slate-50/50 focus:bg-white text-app-text placeholder:text-app-subtle transition-all font-sans"
          />
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={!inputPrompt.trim() || isAiGenerating || selectedIds.length === 0}
          className="flex items-center space-x-2 bg-app-accent hover:bg-app-accent-hover disabled:bg-slate-300 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all shrink-0"
        >
          {isAiGenerating ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate Proposal</span>
            </>
          )}
        </button>
      </form>

      {/* Render AI Proposal Review Modal when proposals are generated */}
      {aiProposals.length > 0 && <ProposalReviewModal />}
    </div>
  );
};
