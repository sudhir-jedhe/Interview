# Modern React Deep Dive — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Master Roadmap:** [00-REACT-MASTER-ROADMAP.md](00-REACT-MASTER-ROADMAP.md) · **Searchable Index:** [INDEX.md](INDEX.md)

---

## 1. Fiber Render & Commit Lifecycle

```text
State/Props Change
  └── Render Phase (interruptible, pure!)
        • Build WorkInProgress Fiber tree & diff children
  └── Commit Phase (synchronous, atomic!)
        • Apply DOM mutations
        • Run useLayoutEffect (before browser paint)
        • Browser paints screen
        • Run useEffect (after paint, async)
```

---

## 2. Core Hooks Cheat Table

| Hook | Purpose | Common Pitfall |
| :--- | :--- | :--- |
| `useState` | Local reactive state | Stale closure inside async → use functional updater `c => c + 1` |
| `useReducer` | Complex state transitions | Great with Context to decouple dispatch from state |
| `useEffect` | Sync with external systems | Missing cleanup (timers, listeners, `AbortController`) |
| `useLayoutEffect` | Measure/mutate DOM before paint | Blocks paint; SSR warning |
| `useRef` | Mutable box / DOM ref (no re-render) | Don't read/write during render |
| `useMemo` / `useCallback` | Memoize value / fn reference | Only helps when paired with `React.memo` or effect deps |
| `useTransition` | Mark updates non-urgent | Don't wrap controlled `<input>` value state |
| `useOptimistic` (19) | Instant UI before server responds | Auto-reverts on rejected Action |
| `useActionState` (19) | Form action state + pending flag | Replaces boilerplate `isLoading` + `error` state |

---

## 3. Performance Decision Flow

| Symptom | First Fix |
| :--- | :--- |
| Parent re-renders slow subtree | **Colocate state** / pass subtree as `children` |
| Expensive pure calculation every render | `useMemo` |
| Giant list (1,000+ rows) lags scroll | **Virtualization** (`react-window` / TanStack Virtual) |
| Heavy route/widget bloats initial JS | `React.lazy` + `<Suspense>` code splitting |
| Typing stutters on filtered list | `useDeferredValue` or `useTransition` |
| Context change re-renders all consumers | Split state & dispatch contexts, or use Zustand/selectors |

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. Why must React Hooks never be called inside `if` statements or loops?
<details><summary>Show Answer</summary>

React stores hook state as a **linked list on the Fiber node** indexed strictly by **call order**. Conditional hooks shift positions across renders and corrupt hook state.
</details>

### Q2. Why is using array `index` as a `key` buggy for reorderable or filterable lists?
<details><summary>Show Answer</summary>

When items are inserted/deleted/sorted, keys stay tied to positions instead of identities—causing React to preserve wrong DOM/component state (like input values or focus).
</details>

### Q3. In React 18+, does `setState` batch inside `setTimeout` and `fetch().then()`?
<details><summary>Show Answer</summary>

**Yes — Automatic Batching** batches state updates inside promises, timeouts, and native event handlers. Use `flushSync()` only when an immediate DOM sync is required.
</details>
