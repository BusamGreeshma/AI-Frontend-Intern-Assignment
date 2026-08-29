import { describe, it, expect } from 'vitest';
import { useEditorStore } from '../store/editor-store';

describe('Invalid Code Handling', () => {
  it('should reject malformed JSON and preserve current template state', () => {
    const store = useEditorStore.getState();
    store.resetTemplate();

    const textBefore = useEditorStore.getState().template.elements['hero-heading'].base.text;

    const malformedJson = '{ "id": "hero-heading", text: BROKEN_JSON,,, }';
    const result = useEditorStore.getState().updateFromJSON(malformedJson, 'hero-heading');

    expect(result.success).toBe(false);
    expect(result.error).toContain('JSON Syntax Error');

    // State must remain intact!
    const textAfter = useEditorStore.getState().template.elements['hero-heading'].base.text;
    expect(textAfter).toBe(textBefore);
  });
});
