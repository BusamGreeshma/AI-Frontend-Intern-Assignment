import { create } from 'zustand';
import {
  WebsiteTemplate,
  Viewport,
  ViewportScope,
  HistoryEntry,
  AIProposal,
  EditCommand,
  EditableProperties
} from '../types/template';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';
import { validateCommand, applyCommandToTemplate } from '../engine/command';
import { createHistoryEntry, restoreElementRevision } from '../engine/history';
import { generateAIProposals } from '../ai/scenario-engine';
import { loadPersistedState, savePersistedState, clearPersistedState } from '../persistence/storage';

interface EditorState {
  template: WebsiteTemplate;
  activeViewport: Viewport;
  activeScope: ViewportScope;
  selectedIds: string[];
  history: HistoryEntry[];
  aiProposals: AIProposal[];

  // UI state
  isCodeEditorOpen: boolean;
  isImpactPreviewOpen: boolean;
  isWebsitePreviewOpen: boolean;
  pendingImpactCommand: EditCommand | null;
  validationError: string | null;
  isAiGenerating: boolean;

  // Actions
  selectElement: (id: string, isAdditive?: boolean) => void;
  setSelectedIds: (ids: string[]) => void;
  clearSelection: () => void;
  setActiveViewport: (viewport: Viewport) => void;
  setActiveScope: (scope: ViewportScope) => void;

  // Edit Pipeline
  applyEditCommand: (command: EditCommand, skipImpactPreview?: boolean) => boolean;
  commitPendingImpactCommand: () => void;
  cancelPendingImpactCommand: () => void;

  // AI Actions
  generateAIProposals: (instruction: string) => void;
  acceptAIProposal: (proposalId: string) => void;
  rejectAIProposal: (proposalId: string) => void;
  acceptAllProposals: () => void;
  rejectAllProposals: () => void;

  // Recovery & Code Edits
  restoreRevision: (historyEntry: HistoryEntry) => void;
  updateFromJSON: (jsonString: string, targetElementId?: string) => { success: boolean; error?: string };
  resetTemplate: () => void;

  // Modals & Panels
  setCodeEditorOpen: (open: boolean) => void;
  setImpactPreviewOpen: (open: boolean, command?: EditCommand | null) => void;
  setWebsitePreviewOpen: (open: boolean) => void;
  clearValidationError: () => void;
}

const initialPersisted = loadPersistedState();

export const useEditorStore = create<EditorState>((set, get) => ({
  template: initialPersisted.template,
  activeViewport: 'desktop',
  activeScope: 'all',
  selectedIds: initialPersisted.selectedIds,
  history: initialPersisted.history,
  aiProposals: [],

  isCodeEditorOpen: false,
  isImpactPreviewOpen: false,
  isWebsitePreviewOpen: false,
  pendingImpactCommand: null,
  validationError: null,
  isAiGenerating: false,

  selectElement: (id: string, isAdditive = false) => {
    set((state) => {
      let newSelectedIds: string[];
      if (isAdditive) {
        if (state.selectedIds.includes(id)) {
          // Toggle off if already selected in additive mode (unless it's the last selected item)
          newSelectedIds = state.selectedIds.length > 1
            ? state.selectedIds.filter((item) => item !== id)
            : state.selectedIds;
        } else {
          newSelectedIds = [...state.selectedIds, id];
        }
      } else {
        newSelectedIds = [id];
      }
      savePersistedState(state.template, state.history, newSelectedIds);
      return { selectedIds: newSelectedIds };
    });
  },

  setSelectedIds: (ids: string[]) => {
    set((state) => {
      savePersistedState(state.template, state.history, ids);
      return { selectedIds: ids };
    });
  },

  clearSelection: () => {
    set((state) => {
      savePersistedState(state.template, state.history, []);
      return { selectedIds: [] };
    });
  },

  setActiveViewport: (viewport: Viewport) => {
    set({ activeViewport: viewport });
  },

  setActiveScope: (scope: ViewportScope) => {
    set({ activeScope: scope });
  },

  applyEditCommand: (command: EditCommand, skipImpactPreview = false) => {
    const { template, selectedIds, history } = get();

    // Trigger Impact Preview for multi-element changes if not explicitly skipped
    if (!skipImpactPreview && command.targetIds.length > 1) {
      set({
        isImpactPreviewOpen: true,
        pendingImpactCommand: command
      });
      return true;
    }

    const validation = validateCommand(command, template, selectedIds);
    if (!validation.valid) {
      set({ validationError: validation.errors.join(' ') });
      return false;
    }

    // Capture history entries before applying change
    const newHistoryEntries: HistoryEntry[] = [];
    for (const targetId of command.targetIds) {
      const element = template.elements[targetId];
      if (!element) continue;

      const scope = command.viewportScope;
      const currentProps = scope === 'all'
        ? { ...element.base }
        : { ...(element.overrides[scope] || {}) };

      const entry = createHistoryEntry(
        element,
        scope,
        command.source,
        command.description || `Edited properties on ${scope} scope`,
        currentProps
      );
      newHistoryEntries.push(entry);
    }

    const updatedTemplate = applyCommandToTemplate(template, command);
    const updatedHistory = [...newHistoryEntries, ...history];

    savePersistedState(updatedTemplate, updatedHistory, selectedIds);

    set({
      template: updatedTemplate,
      history: updatedHistory,
      validationError: null,
      pendingImpactCommand: null,
      isImpactPreviewOpen: false
    });

    return true;
  },

  commitPendingImpactCommand: () => {
    const { pendingImpactCommand } = get();
    if (pendingImpactCommand) {
      get().applyEditCommand(pendingImpactCommand, true);
    }
  },

  cancelPendingImpactCommand: () => {
    set({ pendingImpactCommand: null, isImpactPreviewOpen: false });
  },

  generateAIProposals: (instruction: string) => {
    set({ isAiGenerating: true });

    setTimeout(() => {
      const { selectedIds, activeScope, template } = get();
      const proposals = generateAIProposals({
        instruction,
        selectedElementIds: selectedIds,
        viewportScope: activeScope,
        template
      });

      set({ aiProposals: proposals, isAiGenerating: false });
    }, 400); // realistic UI latency simulation
  },

  acceptAIProposal: (proposalId: string) => {
    const { aiProposals, template } = get();
    const proposal = aiProposals.find((p) => p.id === proposalId);
    if (!proposal || proposal.status !== 'pending') return;

    const command: EditCommand = {
      id: `cmd_ai_${proposalId}`,
      source: 'ai',
      targetIds: [proposal.elementId],
      viewportScope: proposal.viewportScope,
      baseVersion: proposal.baseVersion,
      changes: {
        [proposal.elementId]: proposal.proposedValue
      },
      description: `Applied AI Proposal: ${proposal.propertyDiffs.map((d) => d.property).join(', ')}`
    };

    const success = get().applyEditCommand(command, true);
    if (success) {
      set((state) => ({
        aiProposals: state.aiProposals.map((p) =>
          p.id === proposalId ? { ...p, status: 'accepted' } : p
        )
      }));
    }
  },

  rejectAIProposal: (proposalId: string) => {
    set((state) => ({
      aiProposals: state.aiProposals.map((p) =>
        p.id === proposalId ? { ...p, status: 'rejected' } : p
      )
    }));
  },

  acceptAllProposals: () => {
    const { aiProposals } = get();
    const pendingProposals = aiProposals.filter((p) => p.status === 'pending');

    if (pendingProposals.length === 0) return;

    const targetIds = pendingProposals.map((p) => p.elementId);
    const changes: Record<string, Partial<EditableProperties>> = {};
    const elementVersions: Record<string, number> = {};

    for (const prop of pendingProposals) {
      changes[prop.elementId] = prop.proposedValue;
      elementVersions[prop.elementId] = prop.baseVersion;
    }

    const firstProp = pendingProposals[0];
    const command: EditCommand = {
      id: `cmd_ai_batch_${Date.now()}`,
      source: 'ai',
      targetIds,
      viewportScope: firstProp.viewportScope,
      baseVersion: firstProp.baseVersion,
      elementVersions,
      changes,
      description: `Applied AI Batch Proposal for ${pendingProposals.length} elements`
    };

    const success = get().applyEditCommand(command, false); // Triggers impact preview if >1
    if (success) {
      set((state) => ({
        aiProposals: state.aiProposals.map((p) =>
          p.status === 'pending' ? { ...p, status: 'accepted' } : p
        )
      }));
    }
  },

  rejectAllProposals: () => {
    set((state) => ({
      aiProposals: state.aiProposals.map((p) =>
        p.status === 'pending' ? { ...p, status: 'rejected' } : p
      )
    }));
  },

  restoreRevision: (historyEntry: HistoryEntry) => {
    const { template, history, selectedIds } = get();
    try {
      const { updatedTemplate, newHistoryEntry } = restoreElementRevision(template, historyEntry);
      const updatedHistory = [newHistoryEntry, ...history];

      savePersistedState(updatedTemplate, updatedHistory, selectedIds);

      set({
        template: updatedTemplate,
        history: updatedHistory,
        validationError: null
      });
    } catch (err: any) {
      set({ validationError: err.message || 'Failed to restore revision' });
    }
  },

  updateFromJSON: (jsonString: string, targetElementId?: string) => {
    const { template, activeScope, selectedIds } = get();
    try {
      const parsed = JSON.parse(jsonString);

      // Mode A: Updating single target element JSON representation
      if (targetElementId || parsed.id) {
        const elemId = targetElementId || parsed.id;
        const targetElement = template.elements[elemId];

        if (!targetElement) {
          return { success: false, error: `Element ID "${elemId}" does not exist in template.` };
        }

        let changes: Partial<EditableProperties> = {};
        if (parsed.base) {
          changes = parsed.base;
        } else if (parsed.text !== undefined || parsed.fontSize !== undefined || parsed.color !== undefined) {
          changes = parsed;
        }

        const command: EditCommand = {
          id: `cmd_code_${Date.now()}`,
          source: 'code',
          targetIds: [elemId],
          viewportScope: activeScope,
          baseVersion: targetElement.version,
          changes: {
            [elemId]: changes
          },
          description: `Updated element ${targetElement.name} via Monaco Code Editor`
        };

        const success = get().applyEditCommand(command, true);
        return success
          ? { success: true }
          : { success: false, error: get().validationError || 'Code edit validation failed.' };
      }

      // Mode B: Replacing complete template JSON structure
      if (parsed.elements && parsed.rootElementIds) {
        set({ template: parsed, validationError: null });
        savePersistedState(parsed, get().history, selectedIds);
        return { success: true };
      }

      return { success: false, error: 'JSON must represent a valid TemplateElement or WebsiteTemplate.' };
    } catch (e: any) {
      return { success: false, error: `JSON Syntax Error: ${e.message}` };
    }
  },

  resetTemplate: () => {
    clearPersistedState();
    set({
      template: INITIAL_NORTHSTAR_TEMPLATE,
      history: [],
      selectedIds: ['hero-heading'],
      aiProposals: [],
      validationError: null
    });
  },

  setCodeEditorOpen: (open: boolean) => set({ isCodeEditorOpen: open }),
  setImpactPreviewOpen: (open: boolean, command = null) =>
    set({ isImpactPreviewOpen: open, pendingImpactCommand: command }),
  setWebsitePreviewOpen: (open: boolean) => set({ isWebsitePreviewOpen: open }),
  clearValidationError: () => set({ validationError: null })
}));
