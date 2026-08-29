import { describe, it, expect } from 'vitest';
import { validateCommand } from '../engine/command';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';
import { EditCommand } from '../types/template';

describe('AI Selection Scope Validation', () => {
  it('should reject AI commands targeting unselected elements', () => {
    const template = INITIAL_NORTHSTAR_TEMPLATE;
    const selectedIds = ['hero-heading'];

    const invalidAiCommand: EditCommand = {
      id: 'cmd_ai_test',
      source: 'ai',
      targetIds: ['cta-button'], // 'cta-button' is NOT selected
      viewportScope: 'all',
      baseVersion: 1,
      changes: {
        'cta-button': { text: 'Hacked Button' }
      }
    };

    const result = validateCommand(invalidAiCommand, template, selectedIds);
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain('targeted element "cta-button" which is not currently selected');
  });

  it('should accept AI commands targeting selected elements', () => {
    const template = INITIAL_NORTHSTAR_TEMPLATE;
    const selectedIds = ['hero-heading'];

    const validAiCommand: EditCommand = {
      id: 'cmd_ai_valid',
      source: 'ai',
      targetIds: ['hero-heading'],
      viewportScope: 'all',
      baseVersion: 1,
      changes: {
        'hero-heading': { text: 'New Premium Headline' }
      }
    };

    const result = validateCommand(validAiCommand, template, selectedIds);
    expect(result.valid).toBe(true);
  });
});
