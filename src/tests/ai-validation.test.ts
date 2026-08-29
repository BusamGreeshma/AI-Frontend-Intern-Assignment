import { describe, it, expect } from 'vitest';
import { validateCommand } from '../engine/command';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';
import { EditCommand } from '../types/template';

describe('AI Field & Payload Guardrails', () => {
  it('should reject modifications to forbidden/unallowed properties', () => {
    const template = INITIAL_NORTHSTAR_TEMPLATE;
    const selectedIds = ['hero-heading'];

    const forbiddenFieldCommand: EditCommand = {
      id: 'cmd_forbidden',
      source: 'manual',
      targetIds: ['hero-heading'],
      viewportScope: 'all',
      baseVersion: 1,
      changes: {
        'hero-heading': {
          // @ts-ignore testing forbidden field injection
          dangerouslySetInnerHTML: '<script>alert("hack")</script>'
        }
      }
    };

    const result = validateCommand(forbiddenFieldCommand, template, selectedIds);
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain('is not an allowed editable property');
  });

  it('should reject invalid payload values (e.g. negative fontSize or invalid opacity)', () => {
    const template = INITIAL_NORTHSTAR_TEMPLATE;
    const selectedIds = ['hero-heading'];

    const invalidPayloadCommand: EditCommand = {
      id: 'cmd_invalid_val',
      source: 'manual',
      targetIds: ['hero-heading'],
      viewportScope: 'all',
      baseVersion: 1,
      changes: {
        'hero-heading': {
          fontSize: -20,
          opacity: 2.5
        }
      }
    };

    const result = validateCommand(invalidPayloadCommand, template, selectedIds);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(1);
  });
});
