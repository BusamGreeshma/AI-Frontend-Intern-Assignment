import {
  HistoryEntry,
  TemplateElement,
  ViewportScope,
  EditableProperties,
  WebsiteTemplate
} from '../types/template';

/**
 * Creates a HistoryEntry record snapshotting the previous state of an element before modification.
 */
export function createHistoryEntry(
  element: TemplateElement,
  viewportScope: ViewportScope,
  source: 'manual' | 'ai' | 'code' | 'restore',
  description: string,
  snapshot: Partial<EditableProperties>
): HistoryEntry {
  return {
    id: `hist_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    elementId: element.id,
    elementName: element.name,
    viewportScope,
    source,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    description,
    version: element.version,
    snapshot
  };
}

/**
 * Restores a specific element's properties for a given viewport scope back to a historic snapshot.
 * This operation is isolated strictly to (elementId, viewportScope) and creates a NEW history entry.
 */
export function restoreElementRevision(
  template: WebsiteTemplate,
  historyEntry: HistoryEntry
): { updatedTemplate: WebsiteTemplate; newHistoryEntry: HistoryEntry } {
  const { elementId, viewportScope, snapshot } = historyEntry;
  const element = template.elements[elementId];

  if (!element) {
    throw new Error(`Cannot restore element "${elementId}" as it no longer exists.`);
  }

  // Capture current state before restoring to record as a new history entry
  const currentSnapshot =
    viewportScope === 'all'
      ? { ...element.base }
      : { ...(element.overrides[viewportScope] || {}) };

  const newVersion = element.version + 1;
  let updatedElement: TemplateElement;

  if (viewportScope === 'all') {
    updatedElement = {
      ...element,
      base: {
        ...element.base,
        ...snapshot
      },
      version: newVersion
    };
  } else {
    updatedElement = {
      ...element,
      overrides: {
        ...element.overrides,
        [viewportScope]: {
          ...(element.overrides[viewportScope] || {}),
          ...snapshot
        }
      },
      version: newVersion
    };
  }

  const updatedTemplate: WebsiteTemplate = {
    ...template,
    elements: {
      ...template.elements,
      [elementId]: updatedElement
    },
    version: template.version + 1
  };

  const newHistoryEntry: HistoryEntry = {
    id: `hist_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    elementId: element.id,
    elementName: element.name,
    viewportScope,
    source: 'restore',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    description: `Restored to revision from ${historyEntry.timestamp}`,
    version: newVersion,
    snapshot: currentSnapshot
  };

  return { updatedTemplate, newHistoryEntry };
}
