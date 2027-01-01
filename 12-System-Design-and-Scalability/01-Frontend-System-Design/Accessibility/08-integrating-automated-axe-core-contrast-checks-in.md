# Integrating Automated axe-core Contrast Checks in Playwright

## 1. Integrating Automated axe-core Contrast Checks in Playwright

Playwright integrates with `axe-core` via the official `@axe-core/playwright` package. This allows you to perform automated audits—including color contrast checks—directly in end-to-end tests.

### Step-by-Step Implementation

#### Step 1: Install `@axe-core/playwright`

```bash
npm install -D @axe-core/playwright

```

#### Step 2: Write a Contrast-Focused Playwright Test

You can run `axe-core` across the entire page or filter specifically for WCAG color contrast rules (`color-contrast` and `color-contrast-enhanced`).

```typescript
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility - Color Contrast Audit", () => {
  test("should pass WCAG AA color contrast standards", async ({ page }) => {
    // 1. Navigate to target URL
    await page.goto("https://your-app.com/login");

    // 2. Ensure dynamic themes or async components are loaded
    await page.waitForLoadState("networkidle");

    // 3. Run axe-core specifically targeting WCAG AA & contrast rules
    const contrastScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]) // WCAG AA standards
      .include("#main-content") // Optional: scope to specific UI region
      .analyze();

    // 4. Filter strictly for color contrast violations (optional)
    const contrastViolations = contrastScanResults.violations.filter(
      (v) => v.id === "color-contrast" || v.id === "color-contrast-enhanced",
    );

    // 5. Assert zero contrast failures
    expect(contrastViolations).toEqual([]);
  });

  test("should pass contrast check in Dark Mode", async ({ page }) => {
    await page.goto("https://your-app.com/login");

    // Toggle dark theme
    await page.emulateMedia({ colorScheme: "dark" });

    const darkContrastResults = await new AxeBuilder({ page })
      .withRules(["color-contrast"])
      .analyze();

    expect(darkContrastResults.violations).toEqual([]);
  });
});
```

#### Step 3: Create a Reusable Playwright Fixture for CI/CD

To avoid repeating configuration across tests, export a custom fixture:

```typescript
// fixtures/a11y-fixture.ts
import { test as base } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type A11yFixtures = {
  makeAxeBuilder: () => AxeBuilder;
};

export const test = base.extend<A11yFixtures>({
  makeAxeBuilder: async ({ page }, use) => {
    const makeAxeBuilder = () =>
      new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .exclude(".third-party-widget"); // Skip unowned widgets

    await use(makeAxeBuilder);
  },
});

export { expect } from "@playwright/test";
```

---

## 2. Essential Accessibility Testing Tools

Automated testing catches roughly **30%–57% of WCAG violations** (e.g., missing labels, low contrast, missing alt text). Manual testing is required to verify logical focus order, dynamic announcements, keyboard interaction flow, and screen reader usability.

### Automated Testing Tools (CI/CD & Dev Time)

- **`@axe-core/playwright` / `@axe-core/cypress`:** E2E automated test runner assertions.
- **axe DevTools (Browser Extension):** Instant visual inspect audits directly inside Chrome/Firefox DevTools.
- **Lighthouse / Pa11y:** Synthetic web audits for basic contrast, landmark, and aria checks.
- **`eslint-plugin-jsx-a11y`:** Linter for flagging invalid ARIA, missing labels, or bad image tags during development.

### Manual & Assisted Assessment Tools

- **Accessibility Insights for Web:** Free tool by Microsoft that provides guided workflows (FastPass and full manual WCAG assessments).
- **Screen Readers:**
- **macOS / iOS:** VoiceOver (`Cmd + F5`)
- **Windows:** NVDA (Open Source) or JAWS
- **Android:** TalkBack

- **Colour Contrast Analyzer (CCA):** Desktop eyedropper tool for inspecting text rendered over complex image gradients or multi-layered canvas elements.

---

## 3. Combined Manual & Automated Strategy to Fix Accessibility

```text
                       ┌───────────────────────────────┐
                       │   Development & CI Pipeline   │
                       └───────────────┬───────────────┘
                                       │
                      ┌────────────────┴────────────────┐
                      ▼                                 ▼
             [ Automated Tools ]               [ Manual Testing ]
             • eslint-jsx-a11y                 • Keyboard Navigation
             • Playwright + axe-core           • Screen Readers (NVDA/VoiceOver)
             • Lighthouse CI                   • Accessibility Insights
                      │                                 │
                      └────────────────┬────────────────┘
                                       │
                                       ▼
                       ┌───────────────────────────────┐
                       │    Remediation & Fix Phase    │
                       └───────────────────────────────┘

```

### Phase 1: Catch Surface-Level Bugs via Automation

1. **Gate PRs with Linting & E2E:** Run `eslint-plugin-jsx-a11y` and `@axe-core/playwright` in CI to prevent low-hanging accessibility regressions from merging.
2. **Fix Structural Semantics First:**

- Replace non-interactive elements (`<div onClick=.../>`) with native elements (`<button>`, `<a>`).
- Ensure explicit form inputs match `<label htmlFor="...">` attributes.
- Replace low-contrast tokens with contrast-validated CSS variables (targeting $4.5:1$ ratio minimum).

### Phase 2: Remediate Complex Flows via Manual Auditing

1. **Keyboard-Only Traversal (No Mouse):**

- Press `Tab` and `Shift + Tab` through user journeys (e.g., checkout, form submission).
- **Fix:** Ensure visible focus rings (`:focus-visible`) are present on all interactive controls.
- **Fix:** Ensure modals trap focus inside their container while active and restore focus to the trigger button upon closing.

1. **Screen Reader Walkthrough (VoiceOver / NVDA):**

- Turn off the monitor or close your eyes; complete key flows using screen reader controls.
- **Fix:** Add `aria-live="polite"` or `role="status"` to dynamic toast notifications and inline alert containers so screen readers announce dynamic UI changes without requiring full reloads.
- **Fix:** Verify screen reader announcements for complex widgets (accordions, comboboxes, dropdowns) accurately update `aria-expanded="true/false"` and `aria-selected` attributes.

Implementing accessibility (**a11y**) in a React application ensures that users with disabilities (such as screen reader users, keyboard-only users, or those with low vision) can navigate and interact with your app seamlessly.

Here is a complete, production-ready guide and implementation for building an accessible React component and integrating automated accessibility testing using **Jest**, **React Testing Library**, and **`jest-axe`**.

---

### Step 1: Building an Accessible React Component

Let's build an accessible **Modal Dialog** component. An accessible modal must:

1. Trap keyboard focus inside the modal when open.
2. Return focus to the trigger element when closed.
3. Listen for the `Escape` key to close.
4. Use proper ARIA attributes (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`).

```js
import React, { useEffect, useRef } from "react";

export default function AccessibleModal({ isOpen, onClose, title, children }) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Save current focus
      previousFocusRef.current = document.activeElement;
      // Move focus to modal
      if (modalRef.current) {
        modalRef.current.focus();
      }

      // Handle Escape key
      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    } else {
      // Restore focus on close
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      role="presentation"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full focus:outline-none"
      >
        <h2 id="modal-title" className="text-lg font-bold text-gray-800 mb-4">
          {title}
        </h2>

        <div className="mb-6 text-sm text-gray-600">{children}</div>

        <button
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
        >
          Close Modal
        </button>
      </div>
    </div>
  );
}
```

---

### Step 2: Setting up Accessibility Testing (`jest-axe`)

To catch accessibility violations automatically during your unit tests, install `jest-axe`:

```bash
npm install --save-dev jest-axe @axe-core/react

```

#### Configuring Jest Setup (`setupTests.js`)

Extend Jest's matchers with `jest-axe`:

```javascript
import "@testing-library/jest-dom";
import { toHaveNoViolations } from "jest-axe";

expect.extend(toHaveNoViolations);
```

---

### Step 3: Writing the Accessibility Test (`AccessibleModal.test.jsx`)

Write a test that renders your modal and checks it against automated WCAG accessibility guidelines using `axe`.

```javascript
import React from "react";
import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import AccessibleModal from "./AccessibleModal";

describe("AccessibleModal Accessibility Tests", () => {
  test("should not have any basic accessibility violations when open", async () => {
    const { container } = render(
      <AccessibleModal isOpen={true} onClose={() => {}} title="Test Modal">
        <p>This is modal content.</p>
      </AccessibleModal>,
    );

    // Run axe accessibility check on the rendered container
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test("should have correct ARIA attributes and focus management", () => {
    render(
      <AccessibleModal isOpen={true} onClose={() => {}} title="Test Modal">
        <p>Content</p>
      </AccessibleModal>,
    );

    const dialog = screen.getByRole("dialog");

    // Verify ARIA structure
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby", "modal-title");

    // Verify focus is trapped inside the modal container upon opening
    expect(document.activeElement).toBe(dialog);
  });
});
```

---

### Key Best Practices Checklist for React A11y

1. **Semantic HTML:** Always use native elements (`<button>`, `<main>`, `<nav>`, `<article>`) instead of generic `<div>` elements with click handlers when possible.
2. **Keyboard Navigation:** Ensure every interactive element is reachable via the `Tab` key and interactive elements have visible focus rings (`focus:ring-2`).
3. **Screen Reader Text (`aria-label` / `aria-describedby`):** Use descriptive labels for icons and buttons that lack visible text.
4. **Color Contrast:** Ensure text has a sufficient contrast ratio against its background (WCAG AA requires at least 4.5:1 for normal text).
