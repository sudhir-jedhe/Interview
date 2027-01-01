# Code Organization

**Title:** How to Scale Your Frontend Architecture for AI Coding Agents (With Practical Code Examples)

When multiple AI coding agents (like Cursor, Claude Code, or Codex) work in parallel on a frontend codebase, architectural weak spots turn into merge conflicts, duplicated components, and bundle bloat within days. Scaling for a team of agents requires enforcing strict boundaries, predictable conventions, and automated guardrails across six core areas.

---

### 1. Code Organization

- **Organize by feature (`features/auth/`):** Group components, hooks, types, and tests inside self-contained feature folders so an agent only needs to read one directory rather than scanning the entire repository.
- **Assign `CODEOWNERS` per feature:** Automatically route AI-generated pull requests to the human engineer responsible for that domain.
- **Enforce one-way dependencies (`app` → `features` → `shared`):** Prevent lower-level shared utilities from importing feature-specific code, avoiding circular dependency tangles.
- **Watch out for "shared" junk drawers:** Massive dumping-ground `utils/` files tightly couple unrelated features and bloat agent context windows.

```text
src/
├── app/                 # Routing & page composition (imports from features & shared)
├── features/
│   ├── auth/            # Self-contained context for an agent working on auth
│   │   ├── components/
│   │   ├── hooks/
│   │   └── auth.test.tsx
│   └── billing/
└── shared/              # Pure UI primitives & narrow helpers (never imports features)

```

---

### 2. Component Architecture

- **Build a centralized component library:** Give agents canonical UI primitives (`<Button>`, `<Modal>`, `<DataTable>`) so they compose existing blocks instead of inventing ad-hoc markup.
- **Define design tokens once:** Expose spacing, colors, and typography via CSS variables or Tailwind theme tokens so agents reference `var(--color-surface-primary)` instead of hardcoding hex values.
- **Evolve APIs with deprecations and codemods:** Avoid sudden breaking prop renames that leave older code and agent prompts out of sync.
- **Document components clearly:** Agents rebuild what they cannot find—undocumented components lead directly to duplicate implementations.

```js
// ✅ Agent reuses design tokens & shared primitives instead of hardcoding hex values
import { Button } from "@/shared/ui/Button";

export function UpgradeBanner() {
  return (
    <div
      style={{
        backgroundColor: "var(--surface-elevated)",
        padding: "var(--space-4)",
      }}
    >
      <Button variant="primary">Upgrade Plan</Button>
    </div>
  );
}
```

---

### 3. State Management

- **Isolate server state from client state:** Use dedicated async cache managers (TanStack Query, SWR) for API data and lightweight stores (Zustand) strictly for ephemeral UI state.
- **Colocate state to the lowest common ancestor:** Keep modal toggles and form inputs local rather than lifting everything into global stores.
- **Centralize query keys in a factory:** Guarantee every agent and feature invalidates the exact same cache keys.
- **Avoid monolithic app-wide stores:** A single global Redux/store file becomes a constant merge-conflict hotspot when parallel agents edit features simultaneously.

```typescript
// features/invoices/api/invoiceKeys.ts — Single source of truth for cache invalidation
export const invoiceKeys = {
  all: ["invoices"] as const,
  detail: (id: string) => [...invoiceKeys.all, id] as const,
};
```

---

### 4. Build & CI

- **Enable persistent build caching:** Use Turborepo or Nx remote caching so unaffected packages skip redundant builds when agents open frequent PRs.
- **Shard tests in parallel:** Split Playwright/Jest suites across CI workers so feedback loops stay under a few minutes.
- **Enforce bundle size budgets in CI:** Agents frequently install heavy npm packages to solve trivial tasks; automated bundle checks block accidental bloat before merge.
- **Automate PR verification:** Line-by-line human review of massive AI diffs doesn't scale—rely on strict typechecking, lint gates, and CI checks to catch regressions automatically.

---

### 5. Testing Strategy

- **Prioritize integration tests:** End-to-end user flows act as the executable specification that lets you safely merge AI-written refactors.
- **Add visual regression testing:** Tools like Chromatic or Percy catch subtle CSS layout breakages that unit tests miss.
- **Test user behavior, not implementation details:** Query elements with accessible roles (`getByRole`) rather than brittle CSS classes or internal state.
- **Ignore vanity 100% coverage metrics:** AI agents can pad line coverage with meaningless assertions in seconds—focus strictly on critical user journeys.

```js
// ✅ Resilient behavioral test an agent can run and verify safely
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("submits login credentials", async () => {
  render(<LoginForm />);
  await userEvent.type(
    screen.getByRole("textbox", { name: /email/i }),
    "ada@example.com",
  );
  await userEvent.click(screen.getByRole("button", { name: /sign in/i }));
  expect(await screen.findByRole("status")).toHaveTextContent(/welcome/i);
});
```

---

### 6. Developer Experience (DX)

- **Use code generators (Plop / Hygen):** Ensure every new feature scaffold starts from your exact folder, test, and export conventions.
- **Treat lint rules as architecture:** Agents follow compiler and ESLint errors reliably, whereas undocumented "tribal knowledge" gets ignored.
- **Keep docs inside the repo (`AGENTS.md`, TSDoc):** Store architectural rules, commands, and anti-patterns right next to the code so agents read the exact same playbook as human engineers.
- **Never leave bad patterns around to "fix later":** Agents learn by imitating nearby files—one messy shortcut in a feature folder quickly multiplies across new PRs.

```javascript
// eslint.config.js — Enforce one-way architectural boundaries automatically
export default [
  {
    files: ["src/shared/**/*"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["@/features/*", "@/app/*"] },
      ],
    },
  },
];
```
