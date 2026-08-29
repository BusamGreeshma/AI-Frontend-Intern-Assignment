# Product Notes & Design Contract

## 1. Primary User & Job To Be Done

- **Primary User**: Non-technical small-business owner or non-developer site administrator (e.g. Elena, owner of a digital agency or local service business).
- **User Job**: Safely adapt an existing responsive website template to match brand identity, refine copywriting, adjust mobile layouts, and utilize AI assistance without fear of breaking screen sizes or losing work.
- **Definition of Safe Completed Edit**: An edit is considered safely completed **only when**:
  1. The user explicitly approves the change (for AI proposals) or commits a valid property input.
  2. The edit is validated against forbidden fields and payload guardrails.
  3. The change is isolated to the selected element IDs and active viewport scope.
  4. A granular recovery entry is recorded in history for independent rollback.

---

## 2. Core Definitions & Boundaries

- **Element**: A modular component node identified by a permanent, immutable string ID (`#hero-heading`, `#nav-bar`, `#card-design`). DOM classes and text content are never used as identifiers.
- **Group Selection**: An array of stable element IDs (`selectedIds: string[]`) populated via Shift/Ctrl/Cmd additive clicks or tree multi-select. Operations target elements in this set as independent targets.
- **Committed Step**: A validated state transition packaged as an `EditCommand` that increments element version and persists to LocalStorage.
- **Viewport Scope**: Target boundary for edits:
  - `all`: Modifies shared base properties.
  - `desktop` / `tablet` / `mobile`: Modifies view-specific overrides without mutating other viewports.
- **Editable Property Boundary**: Restricted strictly to typed design system tokens: `text`, `linkUrl`, `imageUrl`, `fontSize`, `fontWeight`, `lineHeight`, `color`, `alignment`, `backgroundColor`, `borderColor`, `borderWidth`, `borderRadius`, `opacity`, `boxShadow`, `width`, `height`, `padding`, `margin`, `layoutOrder`.

---

## 3. Shared State & Responsive Resolution Rules

- **Shared State**: Canvas, Inspector, Monaco Code Editor, AI Engine, and LocalStorage share a single Zustand state store.
- **Resolution Order**:
  `Viewport Override (e.g. mobile) → Intermediate Fallback (tablet/desktop) → Base Properties → Rendered Style`
- **Isolation Guarantee**: Modifying `element.overrides.mobile` leaves `element.overrides.desktop` and `element.base` completely untouched.

---

## 4. Deterministic AI Safety & Guardrails

- **Selection Authority**: AI proposals MUST reference target IDs that exist within `selectedElementIds`. Unselected targets trigger a validation rejection.
- **Stale Revision Guardrail**: Commands referencing an outdated `baseVersion` are rejected to prevent overwriting concurrent edits.
- **Review & Partial Acceptance Policy**:
  - AI output is NEVER automatically applied to template state.
  - In multi-element AI results, each element proposal receives an independent `[Accept]` and `[Reject]` button.
  - Accepting card A applies changes to card A only; rejecting card B discards changes for card B without penalty.

---

## 5. Granular Recovery Policy

- Reversions are scoped strictly to `(elementId, viewportScope)`.
- Restoring `#hero-heading` on `mobile` reverts only that element's mobile override. Unrelated elements (`#hero-cta`, `#card-1`) and other viewports (`desktop`) remain undisturbed.
- Every restore operation creates a new history entry for auditability.

---

## 6. One Extra Product Capability: "Change Impact Preview"

### User Problem
When executing multi-element edits or batch AI instructions (e.g. *"Update all cards to soft styling"*), non-technical users experience anxiety about which specific elements and screen sizes will be altered.

### Why Chosen
The **Change Impact Preview** modal acts as a pre-commit confirmation dialog. It calculates and summarizes:
- Total number of affected elements.
- Active viewport scope.
- Exact property diffs (before → after values).

### Product Validation (How to Test Impact)
To validate whether this capability improves user confidence:
1. **Quantitative Metric**: Measure **Restoration Rate After Batch Edits**. A lower restoration rate after batch AI edits indicates higher initial user confidence and satisfaction.
2. **User Survey / Task Success**: Conduct A/B testing measuring task completion speed and confidence rating (1-5 scale) when approving multi-element proposals with vs. without Change Impact Preview.

---

## 7. Cuts, Assumptions & Next 3 Improvements

### Cuts & Assumptions
- Connected to a deterministic scenario engine rather than live OpenAI/Gemini API calls (per assignment rules).
- Reordering elements is supported via `layoutOrder` inputs rather than full drag-and-drop.

### Next 3 Priority Improvements
1. **Visual Drag & Drop Canvas Reordering**: Direct canvas drag marquee selection and spatial reordering handles.
2. **Custom Color Palette / Global Theme Swapper**: One-click global design system theme switching (e.g. Warm Studio -> Sleek Tech -> Dark Mode).
3. **Export Full HTML/CSS Bundle**: One-click download of production-ready static HTML and Tailwind CSS files for deployment.
