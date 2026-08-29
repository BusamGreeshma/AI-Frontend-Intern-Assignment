import { describe, it, expect } from 'vitest';
import { applyCommandToTemplate } from '../engine/command';
import { resolveElementProperties } from '../engine/responsive';
import { INITIAL_NORTHSTAR_TEMPLATE } from '../template/northstar-template';
import { EditCommand } from '../types/template';

describe('Viewport Scope Isolation', () => {
  it('should isolate mobile overrides so desktop and tablet values remain untouched', () => {
    const template = INITIAL_NORTHSTAR_TEMPLATE;
    const elementId = 'hero-heading';

    const desktopPropsBefore = resolveElementProperties(template.elements[elementId], 'desktop');
    const tabletPropsBefore = resolveElementProperties(template.elements[elementId], 'tablet');

    // Apply mobile-only edit
    const mobileEditCommand: EditCommand = {
      id: 'cmd_mobile_edit',
      source: 'manual',
      targetIds: [elementId],
      viewportScope: 'mobile',
      baseVersion: 1,
      changes: {
        [elementId]: {
          fontSize: 24,
          color: '#FF0000'
        }
      }
    };

    const updatedTemplate = applyCommandToTemplate(template, mobileEditCommand);

    const desktopPropsAfter = resolveElementProperties(updatedTemplate.elements[elementId], 'desktop');
    const tabletPropsAfter = resolveElementProperties(updatedTemplate.elements[elementId], 'tablet');
    const mobilePropsAfter = resolveElementProperties(updatedTemplate.elements[elementId], 'mobile');

    // Verify Mobile changed
    expect(mobilePropsAfter.fontSize).toBe(24);
    expect(mobilePropsAfter.color).toBe('#FF0000');

    // Verify Desktop & Tablet remained UNCHANGED
    expect(desktopPropsAfter.fontSize).toBe(desktopPropsBefore.fontSize);
    expect(desktopPropsAfter.color).toBe(desktopPropsBefore.color);
    expect(tabletPropsAfter.fontSize).toBe(tabletPropsBefore.fontSize);
  });
});
