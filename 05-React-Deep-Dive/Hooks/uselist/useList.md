```js
import { useState } from 'react';

function useList(initialList = []) {
  const [list, setList] = useState(initialList);

  // Add an item to the list
  const addItem = (item) => {
    setList((prevList) => [...prevList, item]);
  };

  // Remove an item by its index
  const removeItem = (index) => {
    setList((prevList) => prevList.filter((_, i) => i !== index));
  };

  // Update an item by its index
  const updateItem = (index, updatedItem) => {
    setList((prevList) =>
      prevList.map((item, i) => (i === index ? updatedItem : item))
    );
  };

  // Clear all items in the list
  const clearList = () => {
    setList([]);
  };

  return {
    list,
    addItem,
    removeItem,
    updateItem,
    clearList,
  };
}

export default useList;

```

This `useList` implementation is clean and gets the most important part right: every mutation uses a **functional `setList((prevList) => ...)` updater**, so it avoids stale closures and returns new array references immutably.

Here is a focused **code review** comparing this baseline version to the production patterns we built earlier, followed by a couple of **interview talking points** straight from this snippet.

---

### **1. Subtle Gaps & Production Upgrades**

* **Functions aren't memoized (`useCallback`):**
On every render of the consuming component, `addItem`, `removeItem`, `updateItem`, and `clearList` are recreated as brand-new function references. If a child row is wrapped in `React.memo` or a handler sits inside a `useEffect` dependency array, it will re-render or re-run unnecessarily. Wrapping each handler in `useCallback(..., [])` fixes this cleanly since they already use functional updaters.
* **Index-based API (`removeItem(index)` / `updateItem(index, ...)`):**
Operating by array index is fine for simple static lists, *but* if a list supports deleting from the middle while another row is being edited, indices shift and edits can silently target the wrong item. Storing objects with stable IDs (`crypto.randomUUID()`) avoids index drift altogether.
* **No bounds guard on `index`:**
Calling `removeItem(-1)` or `updateItem(99, 'x')` still runs `.filter()` / `.map()` and returns a new array reference, triggering a pointless re-render. Checking `if (index < 0 || index >= prevList.length) return prevList;` makes out-of-range calls a safe no-op.
* **Unstable `initialList = []` default:**
While `useState(initialList)` only reads the initial value on mount, it's safe here—just be careful not to add `initialList` to a `useEffect` dependency array later, as a fresh `[]` literal creates a new reference on every render.

---

### **2. High-Signal Interview Questions from This Snippet**

* **Q1. Why can `useCallback` have an empty dependency array (`[]`) when wrapping these four functions?**
* *Answer:* Because React guarantees `setList` is referentially stable across renders, and the functional updater `(prevList) => ...` reads the latest state without closing over `list`.

* **Q2. What happens in React if `removeItem(99)` returns `prevList.filter(...)` when index `99` doesn't exist?**
* *Answer:* `.filter()` always allocates a *new* array reference, so React's `Object.is(prevState, nextState)` check evaluates to `false` and schedules an unnecessary re-render. Returning `prevList` directly bails out of the render.

Here is the expanded **`useList`** hook with **`insertAt`**, **`moveItem`** (for reordering), and a lightweight **undo snapshot helper** (`undo` + `canUndo`), all using functional state updaters, `useCallback` memoization, and bounds checks.

### What Was Added

* **`insertAt(index, item)`:** Inserts an item at any valid index (clamping out-of-range indices to `0` or `present.length` so negative or oversized indices behave predictably).
* **`moveItem(fromIndex, toIndex)`:** Reorders an item from `fromIndex` to `toIndex` using a single splice copy. Returns `prev` unchanged if either index is out of bounds or equal—avoiding wasted re-renders.
* **Lightweight undo snapshot (`past` + `present` inside one state object):** Storing `{ past: [], present: initialList }` keeps undo snapshots atomic with list updates, avoids extra render passes, and caps history at `maxHistory` (default `20`) so memory stays bounded.

---

### `useList.js`

```javascript
import { useCallback, useState } from 'react';

const DEFAULT_MAX_HISTORY = 20;

export default function useList(initialList = [], maxHistory = DEFAULT_MAX_HISTORY) {
  const [state, setState] = useState(() => ({
    past: [],
    present: initialList,
  }));

  // Internal helper: applies a mutation and pushes the previous list onto `past`
  const commit = useCallback(
    (updater) => {
      setState((prev) => {
        const nextPresent = updater(prev.present);
        // No-op guard: if updater returned the same reference, skip history & re-render
        if (nextPresent === prev.present) return prev;

        const nextPast = [...prev.past, prev.present];
        if (nextPast.length > maxHistory) {
          nextPast.shift();
        }

        return {
          past: nextPast,
          present: nextPresent,
        };
      });
    },
    [maxHistory]
  );

  const addItem = useCallback(
    (item) => {
      commit((prev) => [...prev, item]);
    },
    [commit]
  );

  const insertAt = useCallback(
    (index, item) => {
      commit((prev) => {
        const clampedIndex = Math.max(0, Math.min(index, prev.length));
        const next = [...prev];
        next.splice(clampedIndex, 0, item);
        return next;
      });
    },
    [commit]
  );

  const removeItem = useCallback(
    (index) => {
      commit((prev) => {
        if (index < 0 || index >= prev.length) return prev;
        return prev.filter((_, i) => i !== index);
      });
    },
    [commit]
  );

  const updateItem = useCallback(
    (index, updatedItem) => {
      commit((prev) => {
        if (index < 0 || index >= prev.length) return prev;
        if (Object.is(prev[index], updatedItem)) return prev;
        return prev.map((item, i) => (i === index ? updatedItem : item));
      });
    },
    [commit]
  );

  const moveItem = useCallback(
    (fromIndex, toIndex) => {
      commit((prev) => {
        if (
          fromIndex === toIndex ||
          fromIndex < 0 ||
          fromIndex >= prev.length ||
          toIndex < 0 ||
          toIndex >= prev.length
        ) {
          return prev;
        }
        const next = [...prev];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return next;
      });
    },
    [commit]
  );

  const clearList = useCallback(() => {
    commit((prev) => (prev.length === 0 ? prev : []));
  }, [commit]);

  const undo = useCallback(() => {
    setState((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      return {
        past: prev.past.slice(0, -1),
        present: previous,
      };
    });
  }, []);

  return {
    list: state.present,
    canUndo: state.past.length > 0,
    historyCount: state.past.length,
    addItem,
    insertAt,
    removeItem,
    updateItem,
    moveItem,
    clearList,
    undo,
  };
}

```

### Usage Example

```jsx
const {
  list,
  canUndo,
  addItem,
  insertAt,
  removeItem,
  updateItem,
  moveItem,
  clearList,
  undo,
} = useList(['Item A', 'Item B', 'Item C']);

insertAt(1, 'Inserted at 1'); // ['Item A', 'Inserted at 1', 'Item B', 'Item C']
moveItem(0, 2);                 // Reorders index 0 to index 2
undo();                         // Reverts the moveItem snapshot

```

Expand this useList hook with a future stack to support full undo and redo history.

Here is the expanded **`useList`** hook with a **`future` stack** for full **undo / redo** history—keeping `insertAt`, `moveItem`, bounds checks, `useCallback` memoization, and `maxHistory` capping intact.

### How the History Stacks Work

* **`past`:** Previous snapshots before the current `present` state (oldest first).
* **`present`:** The live array exposed as `list`.
* **`future`:** Snapshots undone via `undo()` (next redo step sits at index `0`).
* **New mutation (`commit`):** Pushes the current `present` onto `past` (capping at `maxHistory`) and **clears `future`** so branching edits don't leave stale redo states.

---

### `useList.js`

```javascript
import { useCallback, useState } from 'react';

const DEFAULT_MAX_HISTORY = 20;

export default function useList(
  initialList = [],
  maxHistory = DEFAULT_MAX_HISTORY
) {
  const [state, setState] = useState(() => ({
    past: [],
    present: initialList,
    future: [],
  }));

  // Internal helper: applies a mutation, records snapshot in `past`, and clears `future`
  const commit = useCallback(
    (updater) => {
      setState((prev) => {
        const nextPresent = updater(prev.present);
        // No-op guard: skip history & re-render when nothing changed
        if (nextPresent === prev.present) return prev;

        const nextPast = [...prev.past, prev.present];
        if (nextPast.length > maxHistory) {
          nextPast.shift();
        }

        return {
          past: nextPast,
          present: nextPresent,
          future: [],
        };
      });
    },
    [maxHistory]
  );

  const addItem = useCallback(
    (item) => {
      commit((prev) => [...prev, item]);
    },
    [commit]
  );

  const insertAt = useCallback(
    (index, item) => {
      commit((prev) => {
        const clampedIndex = Math.max(0, Math.min(index, prev.length));
        const next = [...prev];
        next.splice(clampedIndex, 0, item);
        return next;
      });
    },
    [commit]
  );

  const removeItem = useCallback(
    (index) => {
      commit((prev) => {
        if (index < 0 || index >= prev.length) return prev;
        return prev.filter((_, i) => i !== index);
      });
    },
    [commit]
  );

  const updateItem = useCallback(
    (index, updatedItem) => {
      commit((prev) => {
        if (index < 0 || index >= prev.length) return prev;
        if (Object.is(prev[index], updatedItem)) return prev;
        return prev.map((item, i) => (i === index ? updatedItem : item));
      });
    },
    [commit]
  );

  const moveItem = useCallback(
    (fromIndex, toIndex) => {
      commit((prev) => {
        if (
          fromIndex === toIndex ||
          fromIndex < 0 ||
          fromIndex >= prev.length ||
          toIndex < 0 ||
          toIndex >= prev.length
        ) {
          return prev;
        }
        const next = [...prev];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return next;
      });
    },
    [commit]
  );

  const clearList = useCallback(() => {
    commit((prev) => (prev.length === 0 ? prev : []));
  }, [commit]);

  const undo = useCallback(() => {
    setState((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      return {
        past: prev.past.slice(0, -1),
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: prev.future.slice(1),
      };
    });
  }, []);

  const resetHistory = useCallback(() => {
    setState((prev) => {
      if (prev.past.length === 0 && prev.future.length === 0) return prev;
      return {
        past: [],
        present: prev.present,
        future: [],
      };
    });
  }, []);

  return {
    list: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    pastCount: state.past.length,
    futureCount: state.future.length,
    addItem,
    insertAt,
    removeItem,
    updateItem,
    moveItem,
    clearList,
    undo,
    redo,
    resetHistory,
  };
}

```

### Usage Example

```jsx
const {
  list,
  canUndo,
  canRedo,
  addItem,
  moveItem,
  undo,
  redo,
} = useList(['A', 'B', 'C']);

addItem('D');    // past: [['A','B','C']], present: ['A','B','C','D'], future: []
undo();          // past: [],              present: ['A','B','C'],     future: [['A','B','C','D']]
redo();          // past: [['A','B','C']], present: ['A','B','C','D'], future: []
moveItem(0, 2);  // new mutation clears future stack

```
