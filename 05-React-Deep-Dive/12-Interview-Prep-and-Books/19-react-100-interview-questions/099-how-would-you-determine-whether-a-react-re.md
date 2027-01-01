# Question 99: How would you determine whether a React re-render is actually a performance p

### Question 99: How would you determine whether a React re-render is actually a performance problem?

- **Category:** Practical | **Level:** Advanced
- **Direct Answer:** Measure before optimizing using **React DevTools Profiler** (Flamegraph / Ranked chart) or the `<Profiler>` component to inspect `actualDuration` vs. `baseDuration`, identify which interactions exceed frame budgets (>16 ms), and optimize only the bottleneck subtree.
- **Detailed Explanation:**
- Fast re-renders (<1–2 ms) are harmless; premature memoization adds complexity without user-visible improvement.
- Look for wide bars in the Profiler flamegraph caused by unmemoized large lists, cascading Context updates, or expensive render computations.

- **Example:**

```js
<Profiler
  id="DataGrid"
  onRender={(id, phase, actualDuration, baseDuration) => {
    if (actualDuration > 16)
      console.warn(`${id} slow ${phase}: ${actualDuration}ms`);
  }}
>
  <DataGrid rows={rows} />
</Profiler>
```

- **Optimization Workflow:** **Profile interaction $\rightarrow$ identify expensive commit $\rightarrow$ trace root trigger $\rightarrow$ apply targeted fix $\rightarrow$ verify improvement.**

---
