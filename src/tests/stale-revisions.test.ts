import { describe, it, expect } from 'vitest';
import { validateCommand } from '../engine/command';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';
import { EditCommand } from '../types/template';

describe('Stale Revision Protection', () => {
  it('should reject commands referencing an outdated element version', () => {
    const template = {
      ...INITIAL_NORTHSTAR_TEMPLATE,
      elements: {
        ...INITIAL_NORTHSTAR_TEMPLATE.elements,
        'hero-heading': {
          ...INITIAL_NORTHSTAR_TEMPLATE.elements['hero-heading'],
          version: 5 // Element is at version 5
        }
      }
    };

    const staleCommand: EditCommand = {
      id: 'cmd_stale',
      source: 'manual',
      targetIds: ['hero-heading'],
      viewportScope: 'all',
      baseVersion: 1, // Command prepared against version 1
      elementVersions: {
        'hero-heading': 1
      },
      changes: {
        'hero-heading': { text: 'Stale Edit' }
      }
    };

    const result = validateCommand(staleCommand, template, ['hero-heading']);
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain('Stale revision for element');
  });
});
