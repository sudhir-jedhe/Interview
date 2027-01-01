# Question 87: What causes hydration mismatches, and how should you debug them?

### Question 87: What causes hydration mismatches, and how should you debug them?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** A hydration mismatch happens when the client's first render produces different HTML text or DOM structure than the server generated—commonly caused by reading `window`/`localStorage`, `Date.now()`, `Math.random()`, timezone differences, or invalid HTML nesting (like `<p><div>...</div></p>`).
- **Detailed Explanation:**
- **Debug Workflow:** Inspect the React diff warning in dev console to pinpoint the mismatched component, ensure the initial client render uses identical props/locale/data as the server, and defer client-only overrides (like `localStorage` theme) into a post-hydration `useEffect` or `useSyncExternalStore` with `getServerSnapshot`.

- **Example:**

```js
// Fix client-only differences using getServerSnapshot:
const isClient = useSyncExternalStore(
  () => () => {},
  () => true,
  () => false,
);
```

- **Do Not Hide Real Bugs:** Only use `suppressHydrationWarning` on unavoidable single-element leaf nodes like server timestamps—never on layout containers.

---
