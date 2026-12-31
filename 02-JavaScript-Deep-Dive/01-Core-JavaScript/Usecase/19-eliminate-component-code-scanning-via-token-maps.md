# Eliminate Component Code Scanning via Token Maps

To keep your token spend low when using AI agents on a large front-end codebase—especially in complex setups like **Micro Front-Ends (MFEs)** or enterprise design systems—you must eliminate the need for the AI to "think," scan raw code files, or reinvent structural boilerplate.

The strategy comes down to **maximizing context efficiency**: converting hundreds of lines of visual and architectural code into concise, machine-readable contracts.

Here is an architectural breakdown of how to minimize token consumption in AI-driven front-end engineering.

---

## 1. Eliminate Component Code Scanning via Token Maps

When an AI agent needs to build or modify a UI screen, the biggest token drain is having it scan component implementations (`.tsx` files, CSS/Tailwind definitions, and utility helpers) just to figure out how to style a card or button.

### Strategy: Feed High-Density Token Manifests

Extract design tokens (colors, spacing, typography, radii, elevation) into a tiny, centralized JSON/TypeScript token manifest or Figma MCP export. Feed this lightweight manifest to the AI's system context instead of entire component files.

```typescript
// tokens.json (~50 tokens = ~100 input tokens)
// Instead of scanning 1,000 lines of CSS/Tailwind classes
{
  "space": { "xs": "0.25rem", "sm": "0.5rem", "md": "1rem", "lg": "1.5rem" },
  "color": { "brand-primary": "var(--color-primary)", "bg-surface": "var(--color-surface)" },
  "radius": { "sm": "0.25rem", "md": "0.5rem" }
}

```

- **Token Savings:** Saves **5,000 to 20,000 input tokens per prompt** by preventing the AI from reading raw component CSS or SCSS modules.

---

## 2. Micro Front-End (MFE) Standardization: Interface Shells

In Micro Front-End architectures (e.g., Module Federation, Single-SPA), AI agents consume immense context trying to understand cross-MFE boundaries, shared dependencies, and remote routing states.

```text
┌──────────────────────────────────────────────────────────┐
│                  Host Shell (Orchestrator)              │
└──────────────┬────────────────────────────┬──────────────┘
               │ (Shared Contracts Only)    │
               ▼                            ▼
┌────────────────────────────┐┌────────────────────────────┐
│   Checkout MFE Context     ││    User Profile MFE        │
│  (Isolated Interface File) ││ (Isolated Interface File)  │
└────────────────────────────┘└────────────────────────────┘

```

### Strategy: Create Lightweight Public "Shell" Contracts

Do not let the AI analyze the internal implementation of neighboring MFEs. Expose a single, concise `contracts.d.ts` per MFE that defines only its public interface and shared state contract.

```typescript
// @mfe/checkout-contract.d.ts (< 30 lines)
export interface CheckoutRemoteProps {
  cartId: string;
  currency: "USD" | "EUR";
  onCheckoutComplete: (orderId: string) => void;
}
export type CheckoutState = "idle" | "processing" | "complete" | "failed";
```

When prompting the AI to build a feature inside MFE `A` that interacts with MFE `B`, **only supply `checkout-contract.d.ts**`.

- **Token Savings:** Reduces MFE prompt context from tens of thousands of lines across repositories down to **100–200 token contract files**.

---

## 3. Atomic Design System Indexing

Instead of passing entire UI component source codes (`<Button>`, `<Modal>`, `<Table>`), provide the AI with a **Component Index File** containing only component names, prop types, and usage signatures.

```typescript
// .ai/component-index.d.ts
// Single compact file indexing your entire design system UI library

import { ReactNode } from "react";

export declare function PrimaryButton(props: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}): JSX.Element;
export declare function Modal(props: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}): JSX.Element;
export declare function DataGrid<T>(props: {
  data: T[];
  columns: Array<{ header: string; accessor: keyof T }>;
}): JSX.Element;
```

When an AI agent writes code, it uses this `.d.ts` index to assemble layouts. It knows exactly how to invoke `<PrimaryButton label="Save"/>` without needing to read the 200-line implementation of `PrimaryButton.tsx`.

---

## 4. Context Budgeting Rules for AI Tools (Cursor / Windsurf)

If you use AI tools with context retrieval (e.g., Cursor `.cursorrules` or system prompt configurations), enforce strict context retrieval boundaries:

1. **Exclude Heavy Folders:** Add `.pnpm-store`, `dist`, `build`, `.next`, `node_modules`, and storybook build outputs to `.cursorignore` so indexing models don't auto-pull compiled artifacts into token context.
2. **Limit Semantic Search Scope:** Configure vector indexing to ignore test mock payloads, large SVG files, and auto-generated API clients (e.g., OpenApi/Swagger code output).
3. **Draft Contracts First:** Force the AI to output *only* TypeScript interfaces first before generating full implementations. Reviewing a 20-line interface prevents regenerating 300 lines of implementation code multiple times.

---

## 5. Summary: Token Reduction Impact

| Architecture Strategy    | Traditional AI Prompting                  | Token-Optimized Strategy                                      | Estimated Token Reduction |
| ------------------------ | ----------------------------------------- | ------------------------------------------------------------- | ------------------------- |
| **Styling & Layout**     | Feeds full CSS/SCSS/Tailwind files        | Feeds compact JSON Design Token Map                           | **80% - 90%**             |
| **Design System Usage**  | Feeds `.tsx` source code of UI components | Feeds compact `.d.ts` Component Index                         | **85% - 95%**             |
| **Micro Front-Ends**     | Reads neighboring MFE repositories        | Reads lightweight MFE Public Contract                         | **90%+**                  |
| **Iterations / Retries** | Fixes errors by rewriting entire files    | Local AST linter / `tsc` loop pinpointing specific line diffs | **60% - 70%**             |
