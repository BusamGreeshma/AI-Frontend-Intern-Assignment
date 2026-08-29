import { TemplateElement, Viewport, EditableProperties } from '../types/template';

/**
 * Resolves rendered element properties for a specific viewport.
 * 
 * Resolution Order:
 * 1. Specific Viewport Override (e.g. overrides.mobile)
 * 2. Intermediate Fallback (e.g. tablet fallback for mobile if tablet override exists, desktop fallback for tablet)
 * 3. Base/Shared Properties
 * 
 * Crucial Rule: Modifying a mobile override NEVER alters desktop or tablet values.
 */
export function resolveElementProperties(
  element: TemplateElement,
  viewport: Viewport
): EditableProperties {
  const base = element.base || {};
  const overrides = element.overrides || {};

  if (viewport === 'mobile') {
    return {
      ...base,
      ...overrides.desktop,
      ...overrides.tablet,
      ...overrides.mobile,
    };
  }

  if (viewport === 'tablet') {
    return {
      ...base,
      ...overrides.desktop,
      ...overrides.tablet,
    };
  }

  // desktop
  return {
    ...base,
    ...overrides.desktop,
  };
}

/**
 * Returns property source information indicating whether a property is inherited from base
 * or overridden in a specific viewport.
 */
export function getPropertySource(
  element: TemplateElement,
  property: keyof EditableProperties,
  viewport: Viewport
): 'base' | 'desktop' | 'tablet' | 'mobile' {
  const overrides = element.overrides || {};

  if (viewport === 'mobile' && overrides.mobile && property in overrides.mobile) {
    return 'mobile';
  }
  if ((viewport === 'mobile' || viewport === 'tablet') && overrides.tablet && property in overrides.tablet) {
    return 'tablet';
  }
  if (overrides.desktop && property in overrides.desktop) {
    return 'desktop';
  }
  return 'base';
}
