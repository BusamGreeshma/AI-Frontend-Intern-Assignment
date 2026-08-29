import { WebsiteTemplate, HistoryEntry } from '../types/template';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';

const STORAGE_KEYS = {
  TEMPLATE: 'scoped_editor_template_v1',
  HISTORY: 'scoped_editor_history_v1',
  SELECTION: 'scoped_editor_selection_v1'
};

export interface PersistedState {
  template: WebsiteTemplate;
  history: HistoryEntry[];
  selectedIds: string[];
}

export function loadPersistedState(): PersistedState {
  try {
    const rawTemplate = localStorage.getItem(STORAGE_KEYS.TEMPLATE);
    const rawHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
    const rawSelection = localStorage.getItem(STORAGE_KEYS.SELECTION);

    const template: WebsiteTemplate = rawTemplate
      ? JSON.parse(rawTemplate)
      : INITIAL_NORTHSTAR_TEMPLATE;

    const history: HistoryEntry[] = rawHistory ? JSON.parse(rawHistory) : [];
    const selectedIds: string[] = rawSelection ? JSON.parse(rawSelection) : ['hero-heading'];

    return { template, history, selectedIds };
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
    return {
      template: INITIAL_NORTHSTAR_TEMPLATE,
      history: [],
      selectedIds: ['hero-heading']
    };
  }
}

export function savePersistedState(
  template: WebsiteTemplate,
  history: HistoryEntry[],
  selectedIds: string[]
): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TEMPLATE, JSON.stringify(template));
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    localStorage.setItem(STORAGE_KEYS.SELECTION, JSON.stringify(selectedIds));
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
  }
}

export function clearPersistedState(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.TEMPLATE);
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    localStorage.removeItem(STORAGE_KEYS.SELECTION);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
}
