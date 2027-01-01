# Question 76: How is useDeferredValue different from debouncing and throttling?

### Question 76: How is `useDeferredValue` different from debouncing and throttling?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** `useDeferredValue` integrates with React's concurrent scheduler to render a lagging version of a value only when the main thread is idle (with no fixed delay), whereas debouncing and throttling impose fixed wall-clock timers to limit how often functions or API calls run.
- **Detailed Comparison:**

| Technique          | What It Controls                                | Fixed Delay?                | Typical Use Case                                     |
| ------------------ | ----------------------------------------------- | --------------------------- | ---------------------------------------------------- |
| `useDeferredValue` | Background rendering priority of a value        | No (adapts to device speed) | Keeping UI responsive during expensive local renders |
| **Debounce**       | Delays execution until quiet period after input | Yes (e.g., 300 ms)          | Reducing backend search API requests                 |
| **Throttle**       | Caps execution rate during continuous events    | Yes (e.g., 100 ms)          | Scroll/resize telemetry                              |

- **Example:**

```js
function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;
  return (
    <div style={{ opacity: isStale ? 0.6 : 1 }}>
      <SlowList query={deferredQuery} />
    </div>
  );
}
```

- **Common Trap:** `useDeferredValue` does **not** debounce network requests—combine debouncing for network throttling with `useDeferredValue` for CPU-bound rendering.

---
