# 3. Automated Accessibility Testing Tools

Automated accessibility testing is essential in modern React apps.

You must combine:

✅ Static analysis

✅ Unit tests

✅ Storybook accessibility

✅ E2E accessibility

✅ CI/CD accessibility gate

Below is the complete tooling landscape.

---

## 3.1 axe-core (Industry Standard)

Used by:

- Vercel
- Amazon
- LinkedIn
- Meta
- Slack

Test example:

```js
const results = await axe(document.body);

expect(results.violations).toEqual([]);
```

Detects:

- Missing labels
- Contrast issues
- Semantic issues
- ARIA misuse

Powered by Deque Systems.

---

## 3.2 jest-axe (React Testing)

Install:

```bash
npm i jest-axe
```

Example test:

```jsx
import { axe } from "jest-axe";

test("Form is accessible", async () => {
  const { container } = render(<Form />);

  const results = await axe(container);

  expect(results).toHaveNoViolations();
});
```

Runs during CI.

Excellent for React apps.

---

## 3.3 Playwright + axe

Best E2E accessibility tester.

Example:

```js
import { injectAxe, checkA11y } from "axe-playwright";

await injectAxe(page);

await checkA11y(page);
```

Tests full flows:

- Modals
- Menus
- Focus traps
- Keyboard flows

Used in modern CI pipelines.

---

## 3.4 Cypress + axe

Popular for a11y automation:

```js
cy.injectAxe();
cy.checkA11y();
```

Runs on full pages.

---

## 3.5 Lighthouse (Chrome / CI)

Runs comprehensive accessibility audits.

Enterprise apps run Lighthouse in CI:

- On PR
- On staging deploys

Used by:

- Vercel
- LinkedIn
- Airbnb

---

## 3.6 Storybook Accessibility Addon

Every design system must use this.

Add:

```bash
npm i @storybook/addon-a11y
```

Storybook shows:

- Violations
- Warnings
- Notes

Used by:

- Vercel
- Uber Base Web
- Chakra UI

---

## 3.7 eslint-plugin-jsx-a11y

Prevents accessibility issues at code level.

Detects:

- Missing alt attributes
- Incorrect ARIA
- Missing label associations
- Invalid role usage

Enforced in enterprise CI pipelines.

---

## 3.8 WAVE (Web Accessibility Evaluation Tool)

Great manual tool.

Highlights:

- Missing labels
- Contrast issues
- Structural issues

Used by product designers.

---

## 3.9 pa11y

Command-line accessibility testing.

Example:

```bash
pa11y https://example.com
```

Runs a full a11y report.

Great for CI + performance testing.

---

## 3.10 NVDA / JAWS / VoiceOver Testing

Manual testing is required.

- **NVDA**: Windows
- **JAWS**: Enterprise Windows
- **VoiceOver**: macOS + iOS

Automated tools can't detect UX issues.

Enterprises hire dedicated accessibility QA.

Used by:

- Google
- Apple
- Salesforce

---

## 3.11 axe DevTools (Browser Extension)

Excellent for developer testing.

Runs deep audits.

Used inside dev browsers.

---

## 3.12 Real-World CI Setup

Enterprise pipelines run:

1. eslint-plugin-jsx-a11y
2. Storybook a11y addon
3. jest-axe unit tests
4. Playwright a11y checks
5. Lighthouse CI on deploy
6. Screen reader manual QA

Used by:

- Airbnb
- Salesforce
- LinkedIn
- Vercel

---

