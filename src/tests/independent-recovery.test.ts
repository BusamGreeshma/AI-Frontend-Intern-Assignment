import { describe, it, expect } from 'vitest';
import { applyCommandToTemplate } from '../engine/command';
import { createHistoryEntry, restoreElementRevision } from '../engine/history';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';
import { EditCommand } from '../types/template';

describe('Independent Per-Element Recovery', () => {
  it('should restore element A without disturbing unrelated element B', () => {
    let template = INITIAL_NORTHSTAR_TEMPLATE;

    const originalTitleText = template.elements['hero-heading'].base.text;
    const originalCtaText = template.elements['hero-cta-primary'].base.text;

    // Step 1: Edit Title
    const titleHistory = createHistoryEntry(
      template.elements['hero-heading'],
      'all',
      'manual',
      'Original title state',
      { ...template.elements['hero-heading'].base }
    );

    const editTitleCmd: EditCommand = {
      id: 'cmd_1',
      source: 'manual',
      targetIds: ['hero-heading'],
      viewportScope: 'all',
      baseVersion: 1,
      changes: { 'hero-heading': { text: 'Title Edit 1' } }
    };
    template = applyCommandToTemplate(template, editTitleCmd);

    // Step 2: Edit CTA button
    const editCtaCmd: EditCommand = {
      id: 'cmd_2',
      source: 'manual',
      targetIds: ['hero-cta-primary'],
      viewportScope: 'all',
      baseVersion: 1,
      changes: { 'hero-cta-primary': { text: 'CTA Edit 1' } }
    };
    template = applyCommandToTemplate(template, editCtaCmd);

    expect(template.elements['hero-heading'].base.text).toBe('Title Edit 1');
    expect(template.elements['hero-cta-primary'].base.text).toBe('CTA Edit 1');

    // Step 3: Restore ONLY hero-heading using titleHistory
    const { updatedTemplate } = restoreElementRevision(template, titleHistory);

    // Verify Title was restored back to original text
    expect(updatedTemplate.elements['hero-heading'].base.text).toBe(originalTitleText);

    // Verify CTA button remained at CTA Edit 1!
    expect(updatedTemplate.elements['hero-cta-primary'].base.text).toBe('CTA Edit 1');
  });
});
