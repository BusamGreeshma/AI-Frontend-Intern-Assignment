# AI Usage & Collaboration Log

This document details how AI assistance (Google Antigravity / Gemini 3.6 Flash) was utilized during the design, planning, implementation, and testing of the **Scoped AI Template Editor**.

---

## 1. Tools & Models Used

- **Primary AI Agent**: Antigravity AI Assistant (powered by Gemini 3.6 Flash).
- **Tasks Delegated**:
  - Technical planning and architectural formulation (state store, command validation, responsive fallback logic).
  - Draft creation of TypeScript domain models (`src/types/template.ts`).
  - Unit test suite setup using Vitest (`src/tests/`).
  - Technical documentation synthesis (`README.md`, `PRODUCT_NOTES.md`).

---

## 2. Redacted Dialogue Extracts

### Extract A: Planning & Product-Framing Interaction
> **User/Prompt**: "We need a deterministic AI editing system where the user is always in control and changes never automatically overwrite the page. How should we structure the proposal review pipeline?"
>
> **AI Response / Architecture Proposal**:
> "We should separate proposal generation from state mutation. The AI Scenario Engine accepts `(instruction, selectedElementIds, viewportScope, currentTemplate)` and outputs transient `AIProposal[]` objects. Each proposal has a status of `'pending'`, `'accepted'`, `'rejected'`, or `'invalid'`.
> Proposals are rendered in a dedicated Proposal Review Modal where the user sees side-by-side property diffs. Only when the user clicks 'Accept' does the store dispatch an `EditCommand` to the validation pipeline and update canonical state."

### Extract B: Implementation & Testing Interaction
> **User/Prompt**: "Write a Vitest test proving that changing a mobile override on `hero-heading` does not mutate desktop or tablet values."
>
> **AI Response / Test Implementation**:
> "Created `src/tests/viewport-isolation.test.ts`. The test captures `resolveElementProperties(element, 'desktop')` before and after applying a mobile `EditCommand`. It asserts that `desktop` properties remain identical while `mobile` properties reflect the new `fontSize` and `color` changes."

---

## 3. AI Suggestion Rejected / Materially Corrected

- **Initial AI Suggestion**: The AI initially suggested storing revision history as full copies of the entire `WebsiteTemplate` object for every edit.
- **Reason for Rejection**: Storing full template snapshots in memory/localStorage for every micro-edit creates massive redundancy and violates the core requirement: *"Every manual or accepted AI change can be recovered per element without rolling back unrelated work."*
- **Resulting Change**: Refactored history to store granular `HistoryEntry` records snapshotting properties strictly per `(elementId, viewportScope)`. Restoring an element applies properties only to that targeted element ID and scope.

---

## 4. Verification & Testing Methodology

- **Automated Tests Executed**:
  - `npm run test` (Vitest unit suite testing AI scope, field validation, viewport isolation, canvas/code consistency, recovery, invalid code handling, persistence).
  - `npm run build` (TypeScript compiler type checks & Vite production bundle verification).
- **Manual Verification Scenarios**:
  - Multi-element Shift-click selection in layers sidebar.
  - Manual font size & color edits in inspector.
  - Viewport switching (Desktop 1440px -> Tablet 768px -> Mobile 375px) with mobile-only styling.
  - AI scenario testing ("Rewrite heading", "Make button blue", "Make heading smaller on mobile", "Update cards to softer style").
  - Safe failure verification ("Make entire website use Comic Sans").
  - Independent element recovery testing in inspector history timeline.
  - Monaco Code Editor JSON edits and malformed JSON error handling.
  - Page refresh persistence & reset template confirmation.

---

## 5. Limitation Noticed & Future Adjustments

- **Limitation**: AI coding assistants can sometimes generate CSS class utility suggestions (like Tailwind classes) inline inside element data models instead of storing structured, strongly typed CSS property values (`fontSize`, `backgroundColor`, `borderRadius`).
- **Adjustment for Next Time**: Explicitly instruct the AI up front to maintain strict separation between design tokens in the JSON schema and CSS utility classes, ensuring canvas rendering components explicitly map JSON numbers into inline style objects.
