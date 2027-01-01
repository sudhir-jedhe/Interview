# Vitest, React Testing Library & Playwright — Practical Interview Guide

> **Back to Module:** [README.md](README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)  
> Hands-on patterns for unit, integration, API mocking, and E2E testing — 100% pure Markdown.

---

## 1. Unit Testing Pure Logic (Vitest / Jest)

```ts
import { describe, it, expect, vi } from "vitest";
import { debounce } from "./debounce";

describe("debounce", () => {
  it("coalesces rapid calls into one execution", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("a");
    debounced("b");
    debounced("c");
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("c");
    vi.useRealTimers();
  });
});
```

---

## 2. React Testing Library (User-Centric Integration Tests)

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

test("shows validation error on empty submit, then submits valid email", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<LoginForm onSubmit={onSubmit} />);

  await user.click(screen.getByRole("button", { name: /sign in/i }));
  expect(await screen.findByText(/email is required/i)).toBeInTheDocument();

  await user.type(screen.getByLabelText(/email/i), "ada@example.com");
  await user.click(screen.getByRole("button", { name: /sign in/i }));

  expect(screen.queryByText(/email is required/i)).not.toBeInTheDocument();
  expect(onSubmit).toHaveBeenCalledWith({ email: "ada@example.com" });
});
```

**Query Rules:**
- `getBy*` → throws if missing (element must be present now)
- `queryBy*` → returns `null` if missing (assert **absence**!)
- `findBy*` → awaits appearance (async API / state updates)

---

## 3. Mocking APIs with MSW (Mock Service Worker)

```ts
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

const server = setupServer(
  http.get("/api/users", () =>
    HttpResponse.json([{ id: 1, name: "Ada" }])
  )
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

---

## 4. Playwright E2E (Flake-Free Web-First Assertions)

```ts
import { test, expect } from "@playwright/test";

test("search filters results and cancels stale calls", async ({ page }) => {
  await page.goto("/products");
  await page.getByRole("searchbox", { name: /search/i }).fill("keyboard");
  await expect(page.getByRole("listitem")).toHaveCount(3);
  await expect(page.getByText(/mechanical keyboard/i)).toBeVisible();
});
```

---

## 5. Top 3 Interview Q&A

1. **Why avoid testing internal React state or `wrapper.setState()`?**
   > **Answer:** Refactoring state shape breaks tests even when user behavior is unchanged. Test observable outputs (DOM roles, text, aria state, network calls).

2. **Mock vs. Spy vs. Stub?**
   > **Answer:** A stub returns canned data; a spy records calls on a real function; a mock replaces a dependency to control output and assert interactions.

3. **Why never use `page.waitForTimeout(3000)` in Playwright?**
   > **Answer:** Hard sleeps are slow when fast and flaky when CI is slow. Use auto-retrying assertions (`await expect(locator).toBeVisible()`).
