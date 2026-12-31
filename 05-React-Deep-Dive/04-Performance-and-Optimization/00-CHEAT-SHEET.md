# React Performance & Profiling — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Optimization Ladder (Cheapest → Heaviest)
1. **Colocate state** (move state down to the leaf that needs it)
2. **Pass JSX as `children`** (parent state changes won't re-render `children`)
3. **Measure** with React DevTools Profiler (`Highlight updates`, flamegraph)
4. **`React.memo` + `useCallback` / `useMemo`** (only for proven slow subtrees!)
5. **Virtualize** large lists (1,000+ DOM nodes)
6. **Code-split** heavy routes/modals with `React.lazy` + `<Suspense>`

## 2. Self-Check
### Q1. Why can wrapping a component in `React.memo` still fail to stop re-renders?
<details><summary>Show Answer</summary>
If the parent passes a **new object/array/function literal** every render (`style={{}}`, `onClick={() => {}}`), shallow prop comparison sees a new reference and re-renders anyway!
</details>
