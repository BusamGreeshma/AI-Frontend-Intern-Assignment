import {
  WebsiteTemplate,
  ViewportScope,
  AIProposal,
  PropertyDiff,
  EditableProperties,
  TemplateElement
} from '../types/template';
import { resolveElementProperties } from '../engine/responsive';

export interface AIScenarioInput {
  instruction: string;
  selectedElementIds: string[];
  viewportScope: ViewportScope;
  template: WebsiteTemplate;
}

/**
 * Deterministic Local Scenario Engine
 * Evaluates instructions against selected elements and produces reproducible AI proposals.
 */
export function generateAIProposals(input: AIScenarioInput): AIProposal[] {
  const { instruction, selectedElementIds, viewportScope, template } = input;
  const normalizedInstruction = instruction.toLowerCase().trim();

  // Rule 1: Empty Selection Check
  if (!selectedElementIds || selectedElementIds.length === 0) {
    return [
      {
        id: `prop_${Date.now()}_err`,
        elementId: 'none',
        elementName: 'No Selection',
        viewportScope,
        propertyDiffs: [],
        beforeValue: {},
        proposedValue: {},
        status: 'invalid',
        invalidReason: 'No element selected. Please select at least one element to apply AI instructions.',
        baseVersion: 1
      }
    ];
  }

  // Rule 2: Check Safe Failure Examples (e.g. unsupported instruction like Comic Sans)
  if (
    normalizedInstruction.includes('comic sans') ||
    normalizedInstruction.includes('hack website') ||
    normalizedInstruction.includes('delete entire site') ||
    normalizedInstruction.includes('invalid field')
  ) {
    return [
      {
        id: `prop_${Date.now()}_invalid`,
        elementId: selectedElementIds[0],
        elementName: template.elements[selectedElementIds[0]]?.name || 'Element',
        viewportScope,
        propertyDiffs: [],
        beforeValue: {},
        proposedValue: {},
        status: 'invalid',
        invalidReason: `Unsupported instruction: "${instruction}". No changes were made to preserve design system safety.`,
        baseVersion: template.elements[selectedElementIds[0]]?.version || 1
      }
    ];
  }

  const proposals: AIProposal[] = [];

  for (const elementId of selectedElementIds) {
    const element = template.elements[elementId];
    if (!element) {
      proposals.push({
        id: `prop_${Date.now()}_${elementId}`,
        elementId,
        elementName: 'Unknown Element',
        viewportScope,
        propertyDiffs: [],
        beforeValue: {},
        proposedValue: {},
        status: 'invalid',
        invalidReason: `Element ID "${elementId}" not found in current template.`,
        baseVersion: 1
      });
      continue;
    }

    const effectiveViewport = viewportScope === 'all' ? 'desktop' : viewportScope;
    const currentResolvedProps = resolveElementProperties(element, effectiveViewport);
    const proposedChanges: Partial<EditableProperties> = {};

    // Scenario A: Content Rewrite (Heading / Paragraph / Button / Badge)
    if (
      normalizedInstruction.includes('rewrite') ||
      normalizedInstruction.includes('premium') ||
      normalizedInstruction.includes('punchy') ||
      normalizedInstruction.includes('sound more') ||
      normalizedInstruction.includes('copy')
    ) {
      if (element.type === 'heading') {
        proposedChanges.text = 'Architecting Next-Generation Digital Experiences';
      } else if (element.type === 'paragraph') {
        proposedChanges.text = 'We partner with ambitious teams to build high-precision digital products and cohesive design systems.';
      } else if (element.type === 'button') {
        proposedChanges.text = 'Explore Studio Work →';
      } else if (element.type === 'badge') {
        proposedChanges.text = '★ Award-Winning Studio';
      } else {
        proposedChanges.text = `${currentResolvedProps.text || ''} (Refined)`;
      }
    }
    // Scenario B: Style Change (Make button blue, dark background, softer style)
    else if (
      normalizedInstruction.includes('blue') ||
      normalizedInstruction.includes('color') ||
      normalizedInstruction.includes('style') ||
      normalizedInstruction.includes('soft') ||
      normalizedInstruction.includes('rounded') ||
      normalizedInstruction.includes('dark')
    ) {
      if (normalizedInstruction.includes('blue')) {
        proposedChanges.backgroundColor = '#2563EB';
        proposedChanges.color = '#FFFFFF';
      } else if (normalizedInstruction.includes('soft') || normalizedInstruction.includes('softer')) {
        proposedChanges.borderRadius = 16;
        proposedChanges.backgroundColor = '#F8FAFC';
        proposedChanges.borderColor = '#E2E8F0';
        proposedChanges.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
      } else if (normalizedInstruction.includes('rounded')) {
        proposedChanges.borderRadius = 9999;
      } else if (normalizedInstruction.includes('dark')) {
        proposedChanges.backgroundColor = '#0F172A';
        proposedChanges.color = '#F8FAFC';
      } else {
        proposedChanges.color = '#1D4ED8';
      }
    }
    // Scenario C: Move / Resize / Reorder
    else if (
      normalizedInstruction.includes('wider') ||
      normalizedInstruction.includes('width') ||
      normalizedInstruction.includes('height') ||
      normalizedInstruction.includes('resize') ||
      normalizedInstruction.includes('move') ||
      normalizedInstruction.includes('lower') ||
      normalizedInstruction.includes('larger')
    ) {
      if (normalizedInstruction.includes('wider')) {
        proposedChanges.width = '100%';
      } else if (normalizedInstruction.includes('lower') || normalizedInstruction.includes('move')) {
        proposedChanges.layoutOrder = (currentResolvedProps.layoutOrder || 0) + 1;
        proposedChanges.margin = '32px 0 0 0';
      } else {
        proposedChanges.padding = '24px 32px';
      }
    }
    // Scenario D: Responsive Change (e.g. smaller on mobile)
    else if (
      normalizedInstruction.includes('smaller') ||
      normalizedInstruction.includes('mobile') ||
      normalizedInstruction.includes('font size') ||
      normalizedInstruction.includes('typography')
    ) {
      if (element.type === 'heading') {
        proposedChanges.fontSize = viewportScope === 'mobile' ? 28 : 36;
        proposedChanges.lineHeight = 1.2;
      } else if (element.type === 'paragraph') {
        proposedChanges.fontSize = viewportScope === 'mobile' ? 14 : 16;
      } else {
        proposedChanges.fontSize = 14;
      }
    }
    // Scenario Fallback / Generic Improvement
    else {
      if (element.type === 'button') {
        proposedChanges.backgroundColor = '#1D4ED8';
        proposedChanges.borderRadius = 8;
      } else if (element.type === 'heading') {
        proposedChanges.color = '#0F172A';
        proposedChanges.fontWeight = 700;
      } else {
        proposedChanges.borderRadius = 12;
        proposedChanges.padding = '20px';
      }
    }

    // Build Diff List
    const diffs: PropertyDiff[] = [];
    const beforeVal: Partial<EditableProperties> = {};
    const propVal: Partial<EditableProperties> = {};

    for (const key of Object.keys(proposedChanges)) {
      const pKey = key as keyof EditableProperties;
      const bVal = currentResolvedProps[pKey];
      const aVal = proposedChanges[pKey];

      if (bVal !== aVal) {
        diffs.push({
          property: pKey,
          before: bVal ?? 'unset',
          after: aVal
        });
        (beforeVal as any)[pKey] = bVal;
        (propVal as any)[pKey] = aVal;
      }
    }

    if (diffs.length === 0) {
      proposals.push({
        id: `prop_${Date.now()}_${elementId}`,
        elementId,
        elementName: element.name,
        viewportScope,
        propertyDiffs: [],
        beforeValue: {},
        proposedValue: {},
        status: 'invalid',
        invalidReason: 'Proposed changes were identical to current element values.',
        baseVersion: element.version
      });
    } else {
      proposals.push({
        id: `prop_${Date.now()}_${elementId}`,
        elementId,
        elementName: element.name,
        viewportScope,
        propertyDiffs: diffs,
        beforeValue: beforeVal,
        proposedValue: propVal,
        status: 'pending',
        baseVersion: element.version
      });
    }
  }

  return proposals;
}
