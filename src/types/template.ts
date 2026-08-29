export type ViewportScope = 'all' | 'desktop' | 'tablet' | 'mobile';

export type Viewport = 'desktop' | 'tablet' | 'mobile';

export type ElementType =
  | 'container'
  | 'nav'
  | 'heading'
  | 'paragraph'
  | 'button'
  | 'image'
  | 'card'
  | 'footer'
  | 'badge';

export interface EditableProperties {
  text?: string;
  linkUrl?: string;
  imageUrl?: string;

  // Typography
  fontSize?: number; // in px
  fontWeight?: number | string; // e.g. 400, 500, 600, 700
  lineHeight?: number; // e.g. 1.2, 1.5
  color?: string; // hex or hsl/rgb string
  alignment?: 'left' | 'center' | 'right' | 'justify';

  // Appearance & Background
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number; // in px
  opacity?: number; // 0 to 1
  boxShadow?: string;

  // Layout & Sizing
  width?: string | number; // e.g. '100%', 320, 'auto'
  height?: string | number;
  padding?: string; // e.g. '12px 24px'
  margin?: string;
  layoutOrder?: number;
}

export interface ResponsiveOverrides {
  desktop?: Partial<EditableProperties>;
  tablet?: Partial<EditableProperties>;
  mobile?: Partial<EditableProperties>;
}

export interface TemplateElement {
  id: string;
  name: string;
  type: ElementType;
  parentId?: string;
  children?: string[];

  base: EditableProperties;
  overrides: ResponsiveOverrides;

  version: number;
}

export interface WebsiteTemplate {
  id: string;
  name: string;
  rootElementIds: string[];
  elements: Record<string, TemplateElement>;
  version: number;
}

export interface EditCommand {
  id: string;
  source: 'manual' | 'ai' | 'code' | 'restore';
  targetIds: string[];
  viewportScope: ViewportScope;
  baseVersion: number; // or per-element version map
  elementVersions?: Record<string, number>;
  changes: Record<string, Partial<EditableProperties>>;
  description?: string;
}

export type ProposalStatus = 'pending' | 'accepted' | 'rejected' | 'invalid';

export interface PropertyDiff {
  property: keyof EditableProperties;
  before: any;
  after: any;
}

export interface AIProposal {
  id: string;
  elementId: string;
  elementName: string;
  viewportScope: ViewportScope;
  propertyDiffs: PropertyDiff[];
  beforeValue: Partial<EditableProperties>;
  proposedValue: Partial<EditableProperties>;
  status: ProposalStatus;
  invalidReason?: string;
  baseVersion: number;
}

export interface HistoryEntry {
  id: string;
  elementId: string;
  elementName: string;
  viewportScope: ViewportScope;
  source: 'manual' | 'ai' | 'code' | 'restore';
  timestamp: string;
  description: string;
  version: number;
  snapshot: Partial<EditableProperties>;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}
