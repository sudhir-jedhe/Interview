# Why Can T I Just Push To An Array In State

"Why can't I just push to an array in state?" Because React may never notice.

React Interview Prep · Day 7/50

React decides whether state changed by comparing the old and new values with Object.is. If you mutate the same object or array, the reference doesn't change, so React can skip the update.

Key points:

- Always create a new object or array when updating state

- Use spread, map, filter, or a helper like Immer for nested data

- Immutability makes change detection cheap and predictable

- It is also what makes React.memo and other memoization work

Common mistake: items.push(item) followed by setItems(items). Same reference, so the UI may not update.

This is one of the most critical foundational concepts in React, and it directly ties back to how Fiber reconciliation, state scheduling, and bailout paths operate under the hood.

Here is an architectural breakdown of why this happens and what breaks when immutability is violated.

---

### 1. The Bailout: `Object.is` at the Fiber Level

Inside React’s `updateReducer` / `updateState` implementation in Fiber:

```javascript
if (Object.is(currentState, nextState)) {
  // Eager Bailout: Exit render phase early without scheduling lanes
  return;
}
```

When you write:

```javascript
items.push(newItem); // Mutates array in place (reference remains 0x00A1)
setItems(items); // Passes 0x00A1
```

React evaluates:

$$\text{Object.is}(0\text{x00A1}, 0\text{x00A1}) \implies \mathbf{true}$$

React assumes **nothing changed**. The Fiber node is never marked with dirty lanes, the component function is never called, and the Virtual DOM diffing pass never runs.

---

### 2. Breaking Downstream Memoization (`React.memo`, `useMemo`)

Even if a parent component forces a re-render through unrelated state (e.g., a counter increment), mutating arrays or objects in-place breaks downstream performance optimizations:

```js
const ChildList = React.memo(({ items }) => {
  return (
    <ul>
      {items.map((i) => (
        <li key={i.id}>{i.name}</li>
      ))}
    </ul>
  );
});
```

- `React.memo` runs a **shallow comparison** (`prevProps.items === nextProps.items`).
- Because the array reference wasn't cloned, `prevProps.items === nextProps.items` evaluates to `true`.
- `ChildList` **skips re-rendering**, leaving the user looking at a stale list even though the underlying data in memory was modified.

---

### 3. Destruction of React's Concurrent Architecture

In Concurrent React (`useTransition`, `<Suspense>`, and double-buffering):

- React keeps two copies of the component tree: the **Current Tree** (visible on screen) and the **Work-in-Progress (WIP) Tree** (being prepared in memory).
- If you mutate state directly, you mutate the data living in the **Current Tree** before the WIP render finishes.
- If a concurrent transition suspends or gets aborted by high-priority user input, the in-flight render is discarded—**but your mutation has already permanently corrupted the visible UI state**, creating irreversible UI tearing and desynchronization.

---

### 4. Clean Patterns: Safe Immutability

#### Array Operations

| Intent             | Mutable Anti-Pattern           | Immutable Replacement                                                        |
| ------------------ | ------------------------------ | ---------------------------------------------------------------------------- |
| **Append**         | `arr.push(item)`               | `[...arr, item]`                                                             |
| **Prepend**        | `arr.unshift(item)`            | `[item, ...arr]`                                                             |
| **Remove**         | `arr.splice(index, 1)`         | `arr.filter((_, idx) => idx !== targetIdx)` or `arr.toSpliced(targetIdx, 1)` |
| **Update Item**    | `arr[index].val = x`           | `arr.map((item, idx) => idx === targetIdx ? { ...item, val: x } : item)`     |
| **Sort / Reverse** | `arr.sort()` / `arr.reverse()` | `arr.toSorted()` / `arr.toReversed()` or `[...arr].sort()`                   |

_(Note: Modern ECMAScript methods like `toSpliced`, `toSorted`, and `toReversed` return clean, cloned arrays natively)._

#### Deeply Nested State: Immer or Path Reducers

For deeply nested hierarchies where spreading becomes unwieldy:

```typescript
import { produce } from "immer";

// Immer uses JavaScript Proxies to record changes and construct
// a structural-sharing copy without mutating the original reference
setBoard(
  produce((draft) => {
    draft.columns[0].tasks[2].completed = true;
  }),
);
```

### The Takeaway

Immutability in React is not an aesthetic preference—it is the **contract** that enables $O(1)$ change detection, non-blocking concurrent rendering, and accurate memoization bailouts.
