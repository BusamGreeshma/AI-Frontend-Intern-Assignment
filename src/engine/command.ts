import {
  EditCommand,
  WebsiteTemplate,
  ValidationResult,
  EditableProperties,
  TemplateElement,
  ViewportScope
} from '../types/template';

const ALLOWED_PROPERTIES: Array<keyof EditableProperties> = [
  'text',
  'linkUrl',
  'imageUrl',
  'fontSize',
  'fontWeight',
  'lineHeight',
  'color',
  'alignment',
  'backgroundColor',
  'borderColor',
  'borderWidth',
  'borderRadius',
  'opacity',
  'boxShadow',
  'width',
  'height',
  'padding',
  'margin',
  'layoutOrder'
];

/**
 * Validates an EditCommand against the current template state and user context.
 */
export function validateCommand(
  command: EditCommand,
  template: WebsiteTemplate,
  selectedIds: string[]
): ValidationResult {
  const errors: string[] = [];

  if (!command.targetIds || command.targetIds.length === 0) {
    return { valid: false, errors: ['Edit command contains no target elements.'] };
  }

  // 1. Validate Target Existence
  for (const targetId of command.targetIds) {
    if (!template.elements[targetId]) {
      errors.push(`Target element ID "${targetId}" does not exist in template.`);
    }
  }

  // 2. Validate AI Selection Scope (AI proposals must target ONLY selected elements)
  if (command.source === 'ai') {
    const selectedSet = new Set(selectedIds);
    for (const targetId of command.targetIds) {
      if (!selectedSet.has(targetId)) {
        errors.push(`AI command targeted element "${targetId}" which is not currently selected.`);
      }
    }
  }

  // 3. Validate Stale Revisions & Forbidden Fields & Payloads
  for (const targetId of command.targetIds) {
    const element = template.elements[targetId];
    if (!element) continue;

    // Check Stale Version if provided
    const expectedVersion = command.elementVersions?.[targetId] ?? command.baseVersion;
    if (expectedVersion !== undefined && expectedVersion !== element.version) {
      errors.push(
        `Stale revision for element "${element.name}" (${targetId}). Expected version ${expectedVersion}, but current element version is ${element.version}.`
      );
    }

    const changes = command.changes[targetId];
    if (!changes) {
      errors.push(`No property changes specified for target element "${targetId}".`);
      continue;
    }

    // Check for unknown or forbidden fields
    for (const key of Object.keys(changes)) {
      const propKey = key as keyof EditableProperties;
      if (!ALLOWED_PROPERTIES.includes(propKey)) {
        errors.push(`Property "${key}" is not an allowed editable property for element "${targetId}".`);
      }

      // Check payload value safety
      const val = changes[propKey];
      if (propKey === 'fontSize' && typeof val === 'number' && (val <= 0 || val > 200)) {
        errors.push(`Invalid fontSize value ${val} for "${targetId}". Must be between 1 and 200.`);
      }
      if (propKey === 'opacity' && typeof val === 'number' && (val < 0 || val > 1)) {
        errors.push(`Invalid opacity value ${val} for "${targetId}". Must be between 0 and 1.`);
      }
      if (propKey === 'borderWidth' && typeof val === 'number' && val < 0) {
        errors.push(`Invalid borderWidth value ${val} for "${targetId}". Must be >= 0.`);
      }
      if (propKey === 'borderRadius' && typeof val === 'number' && val < 0) {
        errors.push(`Invalid borderRadius value ${val} for "${targetId}". Must be >= 0.`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Applies a validated EditCommand to produce a updated WebsiteTemplate.
 * Guarantees scope isolation:
 * - 'all' or 'base' updates element.base
 * - 'desktop', 'tablet', or 'mobile' updates element.overrides[viewportScope]
 */
export function applyCommandToTemplate(
  template: WebsiteTemplate,
  command: EditCommand
): WebsiteTemplate {
  const updatedElements = { ...template.elements };

  for (const targetId of command.targetIds) {
    const existingElement = updatedElements[targetId];
    if (!existingElement) continue;

    const propertyChanges = command.changes[targetId];
    if (!propertyChanges) continue;

    const newVersion = existingElement.version + 1;

    if (command.viewportScope === 'all') {
      // Modify base properties
      updatedElements[targetId] = {
        ...existingElement,
        base: {
          ...existingElement.base,
          ...propertyChanges
        },
        version: newVersion
      };
    } else {
      // Modify view-specific overrides
      const scope = command.viewportScope;
      const currentOverrides = existingElement.overrides || {};
      const scopeOverrides = currentOverrides[scope] || {};

      updatedElements[targetId] = {
        ...existingElement,
        overrides: {
          ...currentOverrides,
          [scope]: {
            ...scopeOverrides,
            ...propertyChanges
          }
        },
        version: newVersion
      };
    }
  }

  return {
    ...template,
    elements: updatedElements,
    version: template.version + 1
  };
}
