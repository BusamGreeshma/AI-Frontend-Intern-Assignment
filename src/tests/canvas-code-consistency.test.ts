import { describe, it, expect } from 'vitest';
import { useEditorStore } from '../store/editor-store';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';

describe('Canvas and Code Editor State Consistency', () => {
  it('should update canonical state and rendered values when code JSON edit is committed', () => {
    const store = useEditorStore.getState();
    store.resetTemplate();

    const targetId = 'hero-heading';
    const jsonUpdate = JSON.stringify({
      id: targetId,
      type: 'heading',
      base: {
        text: 'Updated via Monaco Editor JSON'
      }
    });

    const result = useEditorStore.getState().updateFromJSON(jsonUpdate, targetId);
    expect(result.success).toBe(true);

    const updatedTemplate = useEditorStore.getState().template;
    expect(updatedTemplate.elements[targetId].base.text).toBe('Updated via Monaco Editor JSON');
  });
});
