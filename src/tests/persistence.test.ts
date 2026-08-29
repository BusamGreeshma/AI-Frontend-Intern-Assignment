import { describe, it, expect } from 'vitest';
import { savePersistedState, loadPersistedState } from '../persistence/storage';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';
import { HistoryEntry } from '../types/template';

describe('LocalStorage Persistence', () => {
  it('should accurately save and reload template state, history, and selected IDs', () => {
    const mockTemplate = {
      ...INITIAL_NORTHSTAR_TEMPLATE,
      elements: {
        ...INITIAL_NORTHSTAR_TEMPLATE.elements,
        'hero-heading': {
          ...INITIAL_NORTHSTAR_TEMPLATE.elements['hero-heading'],
          base: {
            ...INITIAL_NORTHSTAR_TEMPLATE.elements['hero-heading'].base,
            text: 'Persisted Headline Test'
          }
        }
      }
    };

    const mockHistory: HistoryEntry[] = [
      {
        id: 'hist_1',
        elementId: 'hero-heading',
        elementName: 'Hero Heading',
        viewportScope: 'all',
        source: 'manual',
        timestamp: '12:00:00',
        description: 'Test history item',
        version: 1,
        snapshot: { text: 'Old Text' }
      }
    ];

    const mockSelection = ['hero-heading', 'hero-badge'];

    savePersistedState(mockTemplate, mockHistory, mockSelection);

    const reloaded = loadPersistedState();

    expect(reloaded.template.elements['hero-heading'].base.text).toBe('Persisted Headline Test');
    expect(reloaded.history.length).toBe(1);
    expect(reloaded.selectedIds).toEqual(mockSelection);
  });
});
