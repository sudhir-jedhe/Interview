# Testing & Quality Assurance — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-QA/](01-QA/README.md)

---

## 1. The Testing Trophy (Frontend Focus)

```text
          / E2E (Playwright) \          ← Fewest, slowest, highest confidence (critical flows)
        /  Integration (RTL)   \        ← SWEET SPOT: test user behavior + components together
      /      Unit (Vitest/Jest)  \      ← Fast, isolated pure logic & edge cases
    /   Static (TS + ESLint)       \    ← Instant compile-time safety net
```

---

## 2. React Testing Library Query Priority

| Priority | Query | Why |
| :---: | :--- | :--- |
| 1 | `getByRole('button', { name: /save/i })` | Matches accessibility tree (best!) |
| 2 | `getByLabelText(/email/i)` | Form inputs as users see them |
| 3 | `getByPlaceholderText` / `getByText` | Non-interactive readable text |
| 4 | `getByTestId('chart')` | Last resort when no semantic role exists |

- **`getBy*`**: throws immediately if missing (assert presence)
- **`queryBy*`**: returns `null` if missing (assert **absence**: `expect(queryByText(...)).not.toBeInTheDocument()`)
- **`findBy*`**: async retry until found (wait for API/effects)

---

## 3. Playwright E2E Best Practices

- Use **web-first assertions**: `await expect(locator).toBeVisible()` (auto-retries, never `waitForTimeout`)
- Isolate every test (fresh browser context, API-seeded state)
- Use `page.route()` to mock flaky third-party APIs while keeping real backend smoke tests
- Record traces on retry (`trace: 'on-first-retry'`) for instant CI debugging

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. How do you assert that an error message is NOT rendered in React Testing Library?
<details><summary>Show Answer</summary>

Use `queryByText` (not `getByText`, which throws before `expect` runs):
`expect(screen.queryByText(/invalid/i)).not.toBeInTheDocument();`
</details>

### Q2. Why should you avoid `page.waitForTimeout(3000)` in Playwright?
<details><summary>Show Answer</summary>

Hard sleeps are both **slow** (always wait the full 3s) and **flaky** (still fail under CI load at 3.1s). Use auto-retrying web-first assertions like `await expect(el).toBeVisible()`.
</details>

### Q3. Mock vs. Stub vs. Spy — what is the core difference?
<details><summary>Show Answer</summary>

A **stub** returns canned data. A **spy** wraps a real function to record calls/args. A **mock** replaces a dependency and lets you assert both interactions and return behavior.
</details>
