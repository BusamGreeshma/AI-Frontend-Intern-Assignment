# Scoped AI Template Editor

> 🌐 **Live Web Application Demo**: [https://scoped-ai-template-editor-green.vercel.app](https://scoped-ai-template-editor-green.vercel.app)

A production-quality browser-based website builder prototype designed for non-technical small-business owners. Built on the core product principle: **"Nothing changes until the user explicitly approves it, and every change can be independently recovered."**

---

## 🚀 Quick Setup & Running Locally

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x

### Installation
```bash
# Clone or navigate to the repository directory
cd "AI FRONTEND INTERN ASSIGNMENT"

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will launch at `http://localhost:5173`.

### Running Tests
```bash
# Run full Vitest suite
npm run test

# Run build verification
npm run build
```

---

## 🎨 Chosen Template Source & Attribution
- **Template Name**: Northstar Studio Landing Page (`INITIAL_NORTHSTAR_TEMPLATE`)
- **Source**: Custom original responsive landing page design engineered specifically for this assignment. Built using clean design principles inspired by modern agency sites (Linear, Framer, Vercel).
- **License**: MIT / Open Assignment License. All typography utilizes Google Fonts (Inter).

---

## 🏗️ System Architecture & Data Flow

```
                                +-----------------------------------+
                                |     Zustand Editor Store          |
                                | (Single Source of Truth + Storage)|
                                +-----------------+-----------------+
                                                  |
                    +-----------------------------+-----------------------------+
                    |                             |                             |
          +---------v---------+         +---------v---------+         +---------v---------+
          | Edit Pipeline     |         | Local AI Scenario |         | Monaco JSON Code  |
          | & Safe Validation |         | Engine (Predefined|         | Surface           |
          +---------+---------+         | Proposals)        |         +---------+---------+
                    |                   +---------+---------+                   |
                    +-----------------------------+-----------------------------+
                                                  |
                                        +---------v---------+
                                        | Visual Canvas &   |
                                        | Inspector Panel   |
                                        +-------------------+
```

### Key Architectural Boundaries
1. **Canonical State Model**: State lives strictly in Zustand (`src/store/editor-store.ts`) and persists to `localStorage`. The DOM is NEVER the source of truth.
2. **Edit Command Pipeline (`src/engine/command.ts`)**: Every manual edit, AI edit, code edit, or restoration command is packaged into an `EditCommand` and validated before mutating state.
3. **Responsive Resolution Engine (`src/engine/responsive.ts`)**: Property lookup follows an explicit cascade:
   `Viewport Override (e.g. mobile) → Intermediate Fallback (tablet/desktop) → Base Properties`.
   *Crucial safety guarantee: Modifying a mobile override NEVER alters desktop or tablet properties.*
4. **Deterministic AI Engine (`src/ai/scenario-engine.ts`)**: Pure local function executing predefined scenarios based on text prompts and current selection state. No external API calls.
5. **Granular History & Recovery (`src/engine/history.ts`)**: History snapshots are stored per `(elementId, viewportScope)`. Restoring `hero-heading` on `mobile` reverts only that element and viewport scope, leaving `hero-cta` and `desktop` states untouched.

---

## 🤖 Deterministic AI Demo Examples

Try these exact prompts in the bottom AI command bar:

| Scenario Type | Example Prompt | Behavior |
| :--- | :--- | :--- |
| **Content Rewrite** | *"Rewrite this heading to sound more premium"* | Updates `text` property of selected heading to a high-converting agency tagline. |
| **Style Change** | *"Make this button blue"* | Changes `backgroundColor` to `#2563EB` and `color` to `#FFFFFF` on selected button. |
| **Move / Resize** | *"Move this section lower"* | Adjusts `layoutOrder` and `margin` properties of selected section. |
| **Mobile Specific** | *"Make this heading smaller on mobile"* | Automatically sets scope to `mobile` and sets `fontSize` to `28px` without affecting desktop. |
| **Multi-Element** | *"Update the selected cards to use a softer style"* | Generates independent proposal cards for each selected card with rounded corners (`borderRadius: 16px`). |
| **Safe Failure Demo** | *"Make the entire website use Comic Sans"* | Triggers validation guardrail. Displays: *"Unsupported instruction. No changes were made."* |

---

## 🛠️ Requirement Mapping Table

| Requirement | Implementation Location | Test Coverage |
| :--- | :--- | :--- |
| **Canonical JSON Model** | `src/types/template.ts`, `src/template/northstar-template.ts` | `canvas-code-consistency.test.ts` |
| **Responsive Resolution Cascade** | `src/engine/responsive.ts` | `viewport-isolation.test.ts` |
| **Selection & Multi-Select** | `src/components/sidebar/LayersSidebar.tsx`, `src/store/editor-store.ts` | Interactive keyboard & Shift-click |
| **Manual Canvas & Inspector Edits** | `src/components/inspector/InspectorSidebar.tsx`, `src/components/canvas/` | Tested via store commands |
| **Monaco Code Editing & Validation** | `src/components/code/CodeEditorDrawer.tsx` | `invalid-code.test.ts` |
| **Edit Command & Guardrails** | `src/engine/command.ts` | `ai-scope.test.ts`, `ai-validation.test.ts` |
| **Deterministic AI & Proposals** | `src/ai/scenario-engine.ts`, `src/components/ai/` | Tested via scenario engine |
| **Proposal Review (Before/After Diff)** | `src/components/ai/ProposalReviewModal.tsx` | Independent Accept/Reject |
| **Granular Per-Element Recovery** | `src/engine/history.ts`, `src/components/inspector/` | `independent-recovery.test.ts` |
| **LocalStorage Persistence** | `src/persistence/storage.ts` | `persistence.test.ts` |
| **Extra Product Capability** | `src/components/preview/ChangeImpactModal.tsx` | Change Impact Preview Modal |

---

## ⚖️ Commit Boundary & Architecture Trade-Offs

### Commit Boundary
- The **commit boundary** is defined as the explicit approval step in the UI:
  - For manual edits & code edits: Instant validation & commit to canonical state upon input blur/save.
  - For AI edits: AI output enters a transient `pending` proposal queue in memory. State is modified **only** when the user clicks `Accept Change` or `Accept All`.

### Architecture Trade-Off Analysis
- **Trade-off**: Storing template elements in a normalized flat map (`Record<string, TemplateElement>`) vs. a deeply nested tree.
- **Why chosen**: A flat lookup table indexed by stable element ID (`#hero-heading`) drastically simplifies per-element history tracking, fast lookups during AI proposal validation, and multi-element batch editing without requiring complex tree-traversal algorithms.

---

## 📦 Dependencies Breakdown

- `react` & `react-dom`: UI rendering layer.
- `zustand`: Typed, zero-boilerplate state management supporting clean persistence subscribers.
- `@monaco-editor/react`: VS Code-grade code editor for canonical JSON editing with schema highlighting.
- `lucide-react`: Lightweight, clean vector icon set.
- `tailwindcss`: Utility-first CSS framework customized with productivity light-theme tokens.
- `vitest` & `@testing-library/react`: Fast unit and component testing.

---

## ⚠️ Known Limitations
- The current deterministic AI scenario engine relies on pattern-matching keywords rather than live LLM inference (as explicitly instructed by assignment guidelines).
- Drag-and-drop reordering is simulated via numerical `layoutOrder` in the inspector rather than mouse-based drag marquee.
