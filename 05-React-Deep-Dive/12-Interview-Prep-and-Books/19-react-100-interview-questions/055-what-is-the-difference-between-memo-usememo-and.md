# Question 55: What is the difference between memo, useMemo, and useCallback?

### Question 55: What is the difference between `memo`, `useMemo`, and `useCallback`?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `React.memo` wraps a **component** to skip re-rendering when props are unchanged; `useMemo` caches the **return value** of a function call; `useCallback` caches the **function reference** itself.
- **Detailed Comparison:**

| API           | What It Caches             | Primary Goal                                                      |
| ------------- | -------------------------- | ----------------------------------------------------------------- |
| `React.memo`  | Rendered component output  | Skip child re-render when props are shallowly equal               |
| `useMemo`     | Computed value (`fn()`)    | Avoid expensive recalculation or stabilize object/array reference |
| `useCallback` | Function definition (`fn`) | Stabilize callback reference for `memo` children or Effects       |

- **Example:**

```js
const MemoChild = memo(Child);
const config = useMemo(() => ({ dark: true }), []);
const onSave = useCallback(() => save(config), [config]);
```

- **Modern React Note:** React Compiler automates all three optimizations in compiler-enabled projects, though manual knowledge remains essential for debugging and legacy codebases.

---
