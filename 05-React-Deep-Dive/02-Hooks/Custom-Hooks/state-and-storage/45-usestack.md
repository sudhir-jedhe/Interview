# Implementation

Show how to implement a companion useStack (LIFO) React hook with push, pop, peek, and clear helpers.

`useStack` is a custom React hook that manages a **LIFO (Last-In, First-Out)** stack data structure in reactive state, exposing `push`, `pop`, `peek`, `clear`, and `reset` helpers alongside `top`, `size`, `isEmpty`, and `stack` snapshots.

### Implementation

Because React state updates must be immutable and batched updates in React 18+ may defer state updater functions, keeping a lightweight `ref` mirror (`stackRef`) alongside `useState` ensures `pop()` and `peek()` always return the exact top item synchronously—even inside `<StrictMode>` or batched event handlers:

```javascript
import { useState, useRef, useCallback } from "react";

export function useStack(initialValue = []) {
  const [stack, setStack] = useState(() => [...initialValue]);
  const stackRef = useRef(stack);
  stackRef.current = stack;

  // Push: adds an element to the top (end) of the stack
  const push = useCallback((element) => {
    setStack((prev) => {
      const next = [...prev, element];
      stackRef.current = next;
      return next;
    });
  }, []);

  // Pop: removes and synchronously returns the top element from the stack
  const pop = useCallback(() => {
    const current = stackRef.current;
    if (current.length === 0) return undefined;

    const poppedElement = current[current.length - 1];
    const next = current.slice(0, -1);
    stackRef.current = next;
    setStack(next);

    return poppedElement;
  }, []);

  // Peek: returns the top element without modifying the stack
  const peek = useCallback(() => {
    const current = stackRef.current;
    return current[current.length - 1];
  }, []);

  // Clear: empties the entire stack
  const clear = useCallback(() => {
    if (stackRef.current.length === 0) return;
    stackRef.current = [];
    setStack([]);
  }, []);

  // Reset: restores the initial stack values
  const reset = useCallback(() => {
    const next = [...initialValue];
    stackRef.current = next;
    setStack(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    push,
    pop,
    peek,
    clear,
    reset,
    top: stack[stack.length - 1],
    size: stack.length,
    isEmpty: stack.length === 0,
    stack,
  };
}
```

### Usage Example: Undo / Action History Stack

`useStack` fits naturally into undo/redo managers, breadcrumb/navigation back-stacks, and modal layers where the most recently added item is always resolved first:

```js
import { useState } from "react";
import { useStack } from "./useStack";

function DrawingCanvasHistory() {
  const [shapes, setShapes] = useState([]);
  const { push, pop, clear, top, size, isEmpty, stack } = useStack();

  const addShape = (shapeName) => {
    const entry = `${shapeName} #${shapes.length + 1}`;
    setShapes((prev) => [...prev, entry]);
    push(entry);
  };

  const handleUndo = () => {
    const lastAction = pop();
    if (!lastAction) return;
    setShapes((prev) => prev.slice(0, -1));
  };

  const handleClearAll = () => {
    setShapes([]);
    clear();
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={() => addShape("Circle")}>
          + Add Circle
        </button>
        <button type="button" onClick={() => addShape("Square")}>
          + Add Square
        </button>
        <button type="button" onClick={handleUndo} disabled={isEmpty}>
          Undo ({top ?? "Nothing"})
        </button>
        <button type="button" onClick={handleClearAll} disabled={isEmpty}>
          Clear History
        </button>
      </div>

      <p>
        <strong>Stack Depth:</strong> {size} | <strong>Top of Stack:</strong>{" "}
        {top ?? "Empty"}
      </p>

      <ul>
        {[...stack].reverse().map((action, index) => (
          <li key={`${action}-${index}`}>
            {index === 0 ? <strong>{action} (Top)</strong> : action}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### API Reference

| Property / Method   | Type                | Description                                                                  |
| ------------------- | ------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **`push(element)`** | `(item: T) => void` | Pushes `element` onto the top of the stack.                                  |
| **`pop()`**         | `() => T            | undefined`                                                                   | Removes and returns the top element (`undefined` if empty).        |
| **`peek()`**        | `() => T            | undefined`                                                                   | Reads the current top element via ref without causing a re-render. |
| **`clear()`**       | `() => void`        | Empties all elements from the stack (no-op if already empty).                |
| **`reset()`**       | `() => void`        | Restores the stack to `initialValue`.                                        |
| **`top`**           | `T                  | undefined`                                                                   | Reactive value of the top element for direct JSX rendering.        |
| **`size`**          | `number`            | Current number of elements in the stack.                                     |
| **`isEmpty`**       | `boolean`           | `true` when `size === 0`.                                                    |
| **`stack`**         | `T[]`               | Read-only array ordered from bottom (`stack[0]`) to top (`stack[size - 1]`). |

A classic undo/redo manager models state transitions using three pieces of state: a **`past`** stack (previous snapshots in chronological order), the **`present`** value, and a **`future`** stack (undone snapshots available for redo). Grouping all three into a single state object—or a `useReducer`—ensures that `set`, `undo`, `redo`, and `reset` update all three slices atomically in a single render.

### Implementation

```javascript
import { useReducer, useCallback } from "react";

function historyReducer(state, action) {
  const { past, present, future } = state;

  switch (action.type) {
    case "SET": {
      const nextPresent =
        typeof action.newPresent === "function"
          ? action.newPresent(present)
          : action.newPresent;

      // Bail out if the new value is identical to the current value
      if (Object.is(nextPresent, present)) return state;

      const updatedPast = [...past, present];
      // Enforce optional maxHistory cap by dropping the oldest entry
      const cappedPast =
        action.maxHistory && updatedPast.length > action.maxHistory
          ? updatedPast.slice(updatedPast.length - action.maxHistory)
          : updatedPast;

      return {
        past: cappedPast,
        present: nextPresent,
        future: [], // Any new mutation invalidates the redo branch
      };
    }

    case "UNDO": {
      if (past.length === 0) return state;

      const previous = past[past.length - 1];
      const newPast = past.slice(0, -1);

      return {
        past: newPast,
        present: previous,
        future: [present, ...future],
      };
    }

    case "REDO": {
      if (future.length === 0) return state;

      const next = future[0];
      const newFuture = future.slice(1);

      return {
        past: [...past, present],
        present: next,
        future: newFuture,
      };
    }

    case "RESET": {
      return {
        past: [],
        present: action.initialPresent,
        future: [],
      };
    }

    case "CLEAR_HISTORY": {
      if (past.length === 0 && future.length === 0) return state;
      return {
        past: [],
        present,
        future: [],
      };
    }

    default:
      return state;
  }
}

export function useHistory(initialPresent, { maxHistory = 50 } = {}) {
  const [state, dispatch] = useReducer(historyReducer, {
    past: [],
    present:
      typeof initialPresent === "function" ? initialPresent() : initialPresent,
    future: [],
  });

  const set = useCallback(
    (newPresent) => {
      dispatch({ type: "SET", newPresent, maxHistory });
    },
    [maxHistory],
  );

  const undo = useCallback(() => {
    dispatch({ type: "UNDO" });
  }, []);

  const redo = useCallback(() => {
    dispatch({ type: "REDO" });
  }, []);

  const reset = useCallback(
    (newInitial = initialPresent) => {
      const resolved =
        typeof newInitial === "function" ? newInitial() : newInitial;
      dispatch({ type: "RESET", initialPresent: resolved });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const clearHistory = useCallback(() => {
    dispatch({ type: "CLEAR_HISTORY" });
  }, []);

  return {
    state: state.present,
    set,
    undo,
    redo,
    reset,
    clearHistory,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    past: state.past,
    future: state.future,
  };
}
```

### How the Two Stacks Transition

| Action              | `past` Stack | `present` | `future` Stack       |
| ------------------- | ------------ | --------- | -------------------- |
| **Initial (`'A'`)** | `[]`         | `'A'`     | `[]`                 |
| **`set('B')`**      | `['A']`      | `'B'`     | `[]`                 |
| **`set('C')`**      | `['A', 'B']` | `'C'`     | `[]`                 |
| **`undo()`**        | `['A']`      | `'B'`     | `['C']`              |
| **`undo()`**        | `[]`         | `'A'`     | `['B', 'C']`         |
| **`redo()`**        | `['A']`      | `'B'`     | `['C']`              |
| **`set('D')`**      | `['A', 'B']` | `'D'`     | `[]` (`'C'` cleared) |

### Usage Example: Text & Tag Editor with Keyboard Shortcuts

Because `set`, `undo`, and `redo` are backed by `dispatch`, their references remain permanently stable—making them safe to attach directly inside keyboard shortcut listeners (`Ctrl+Z` / `Cmd+Z` and `Ctrl+Y` / `Cmd+Shift+Z`):

```js
import { useEffect } from "react";
import { useHistory } from "./useHistory";

function NoteEditor() {
  const {
    state: content,
    set: setContent,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
    past,
    future,
  } = useHistory("Initial draft...");

  useEffect(() => {
    const handleKeyDown = (e) => {
      const isMod = e.metaKey || e.ctrlKey;
      if (!isMod || e.key.toLowerCase() !== "z") return;

      e.preventDefault();
      if (e.shiftKey) {
        redo();
      } else {
        undo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <button type="button" onClick={undo} disabled={!canUndo}>
          Undo ({past.length})
        </button>
        <button type="button" onClick={redo} disabled={!canRedo}>
          Redo ({future.length})
        </button>
        <button type="button" onClick={() => reset("Initial draft...")}>
          Reset
        </button>
      </div>

      <textarea
        rows={5}
        cols={40}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <p>
        <small>
          Past snapshots: {past.length} | Redo stack: {future.length}
        </small>
      </p>
    </div>
  );
}
```

### Key Architectural Advantages

- **Atomic updates via `useReducer`:** Updating `past`, `present`, and `future` in a single reducer action prevents torn states where `past` updates without `present` or causes extra intermediate re-renders.
- **Memory bounding (`maxHistory`):** Real-world editors can accumulate thousands of snapshots quickly; slicing `updatedPast` when it exceeds `maxHistory` caps memory usage automatically.
- **Functional updater support:** Calling `set((prev) => ({ ...prev, count: prev.count + 1 }))` works identically to `React.useState`.
- **Grouping rapid edits (debounced checkpoints):** For `<textarea>` inputs where every keystroke would otherwise create a separate undo step, pair `useHistory` with a local draft state or debounced `set` call so each pause in typing records one clean checkpoint.

Extend useHistory with a jumpTo(index) method that lets users jump directly to any snapshot in the timeline.

You can add direct time-travel navigation (`jumpTo(index)`) by treating `[...past, present, ...future]` as a single unified timeline array indexed from `0` to `total - 1`. Jumping to any `targetIndex` simply partitions that combined timeline at `targetIndex`: everything before it becomes `past`, the element at `targetIndex` becomes `present`, and everything after it becomes `future`.

### Extended Implementation

```javascript
import { useReducer, useCallback, useMemo } from "react";

function historyReducer(state, action) {
  const { past, present, future } = state;

  switch (action.type) {
    case "SET": {
      const nextPresent =
        typeof action.newPresent === "function"
          ? action.newPresent(present)
          : action.newPresent;

      if (Object.is(nextPresent, present)) return state;

      const updatedPast = [...past, present];
      const cappedPast =
        action.maxHistory && updatedPast.length > action.maxHistory
          ? updatedPast.slice(updatedPast.length - action.maxHistory)
          : updatedPast;

      return {
        past: cappedPast,
        present: nextPresent,
        future: [],
      };
    }

    case "UNDO": {
      if (past.length === 0) return state;

      const previous = past[past.length - 1];
      return {
        past: past.slice(0, -1),
        present: previous,
        future: [present, ...future],
      };
    }

    case "REDO": {
      if (future.length === 0) return state;

      const [next, ...newFuture] = future;
      return {
        past: [...past, present],
        present: next,
        future: newFuture,
      };
    }

    case "JUMP_TO": {
      const timeline = [...past, present, ...future];
      const { index } = action;

      // Ignore out-of-bounds indices or jumping to the already-active index
      if (index < 0 || index >= timeline.length || index === past.length) {
        return state;
      }

      return {
        past: timeline.slice(0, index),
        present: timeline[index],
        future: timeline.slice(index + 1),
      };
    }

    case "RESET": {
      return {
        past: [],
        present: action.initialPresent,
        future: [],
      };
    }

    case "CLEAR_HISTORY": {
      if (past.length === 0 && future.length === 0) return state;
      return {
        past: [],
        present,
        future: [],
      };
    }

    default:
      return state;
  }
}

export function useHistory(initialPresent, { maxHistory = 50 } = {}) {
  const [state, dispatch] = useReducer(historyReducer, {
    past: [],
    present:
      typeof initialPresent === "function" ? initialPresent() : initialPresent,
    future: [],
  });

  const set = useCallback(
    (newPresent) => {
      dispatch({ type: "SET", newPresent, maxHistory });
    },
    [maxHistory],
  );

  const undo = useCallback(() => {
    dispatch({ type: "UNDO" });
  }, []);

  const redo = useCallback(() => {
    dispatch({ type: "REDO" });
  }, []);

  const jumpTo = useCallback((index) => {
    dispatch({ type: "JUMP_TO", index });
  }, []);

  const reset = useCallback(
    (newInitial = initialPresent) => {
      const resolved =
        typeof newInitial === "function" ? newInitial() : newInitial;
      dispatch({ type: "RESET", initialPresent: resolved });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const clearHistory = useCallback(() => {
    dispatch({ type: "CLEAR_HISTORY" });
  }, []);

  // Unified timeline and active cursor index for sliders or snapshot lists
  const timeline = useMemo(
    () => [...state.past, state.present, ...state.future],
    [state.past, state.present, state.future],
  );

  return {
    state: state.present,
    set,
    undo,
    redo,
    jumpTo,
    reset,
    clearHistory,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    currentIndex: state.past.length,
    timeline,
    past: state.past,
    future: state.future,
  };
}
```

### How `jumpTo(index)` Partitions the Timeline

Suppose your timeline contains `['v1', 'v2', 'v3', 'v4']` and `'v3'` is currently active (`currentIndex === 2`):

| Action                           | `past` (`timeline.slice(0, i)`) | `present` (`timeline[i]`) | `future` (`timeline.slice(i + 1)`) |
| -------------------------------- | ------------------------------- | ------------------------- | ---------------------------------- |
| **Starting state (`index = 2`)** | `['v1', 'v2']`                  | `'v3'`                    | `['v4']`                           |
| **`jumpTo(0)`**                  | `[]`                            | `'v1'`                    | `['v2', 'v3', 'v4']`               |
| **`jumpTo(3)`**                  | `['v1', 'v2', 'v3']`            | `'v4'`                    | `[]`                               |
| **`jumpTo(2)`**                  | No-op (`index === past.length`) | `'v3'`                    | `['v4']`                           |

### Usage Example: Interactive Time-Travel Scrubber & Snapshot List

Exposing `timeline`, `currentIndex`, and `jumpTo` lets you render both an `<input type="range">` time-travel scrubber and a clickable revision history list:

```js
import { useHistory } from "./useHistory";

const COLOR_SWATCHES = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

function ColorTimeTraveler() {
  const {
    state: color,
    set: setColor,
    undo,
    redo,
    jumpTo,
    canUndo,
    canRedo,
    currentIndex,
    timeline,
  } = useHistory("#3b82f6");

  return (
    <div>
      {/* Color selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {COLOR_SWATCHES.map((swatch) => (
          <button
            key={swatch}
            type="button"
            onClick={() => setColor(swatch)}
            style={{
              backgroundColor: swatch,
              width: 32,
              height: 32,
              border: color === swatch ? "3px solid #111" : "1px solid #ccc",
            }}
            aria-label={`Select ${swatch}`}
          />
        ))}
      </div>

      {/* Undo / Redo + Range Scrubber */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button type="button" onClick={undo} disabled={!canUndo}>
          Undo
        </button>
        <input
          type="range"
          min={0}
          max={timeline.length - 1}
          value={currentIndex}
          onChange={(e) => jumpTo(Number(e.target.value))}
          disabled={timeline.length <= 1}
        />
        <button type="button" onClick={redo} disabled={!canRedo}>
          Redo
        </button>
        <span>
          Step {currentIndex + 1} of {timeline.length}
        </span>
      </div>

      {/* Clickable Snapshot List */}
      <ol style={{ marginTop: 12 }}>
        {timeline.map((snapshotColor, index) => (
          <li key={`${snapshotColor}-${index}`}>
            <button
              type="button"
              onClick={() => jumpTo(index)}
              style={{
                fontWeight: index === currentIndex ? "bold" : "normal",
                textDecoration: index > currentIndex ? "line-through" : "none",
              }}
            >
              Snapshot #{index + 1}: {snapshotColor}
              {index === currentIndex ? " (Current)" : ""}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
```

### Key Details

- **Zero data loss when scrubbing:** Unlike `set()`, calling `jumpTo(index)` moves snapshots between `past` and `future` without discarding the redo branch—so users can freely scrub backward and forward across the entire timeline until they make a new edit.
- **No-op guard:** If `index === past.length` (the snapshot is already `present`) or `index` is out of bounds (`< 0` or `>= timeline.length`), the reducer returns `state` unchanged so React skips re-rendering.
- **Derived `currentIndex`:** Because `past` holds all snapshots strictly prior to `present`, `past.length` is always the exact 0-based index of `present` within `timeline`.

Extend useHistory so each snapshot stores metadata such as an action label and timestamp alongside the state value.

To store rich metadata (such as an action `label`, `timestamp`, and a unique `id`) alongside every state change without altering how callers read `state`, wrap each entry in a **snapshot envelope** `{ id, value, label, timestamp }` internally inside the reducer, while exposing `state: state.present.value` and `presentSnapshot: state.present` at the hook boundary.

### Extended Implementation

```javascript
import { useReducer, useCallback, useMemo } from "react";

function createSnapshot(value, label = "Update") {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    value,
    label,
    timestamp: Date.now(),
  };
}

function historyReducer(state, action) {
  const { past, present, future } = state;

  switch (action.type) {
    case "SET": {
      const nextValue =
        typeof action.newPresent === "function"
          ? action.newPresent(present.value)
          : action.newPresent;

      // Bail out if the underlying value did not change
      if (Object.is(nextValue, present.value)) return state;

      const nextSnapshot = createSnapshot(nextValue, action.label);
      const updatedPast = [...past, present];
      const cappedPast =
        action.maxHistory && updatedPast.length > action.maxHistory
          ? updatedPast.slice(updatedPast.length - action.maxHistory)
          : updatedPast;

      return {
        past: cappedPast,
        present: nextSnapshot,
        future: [],
      };
    }

    case "UNDO": {
      if (past.length === 0) return state;

      const previous = past[past.length - 1];
      return {
        past: past.slice(0, -1),
        present: previous,
        future: [present, ...future],
      };
    }

    case "REDO": {
      if (future.length === 0) return state;

      const [next, ...newFuture] = future;
      return {
        past: [...past, present],
        present: next,
        future: newFuture,
      };
    }

    case "JUMP_TO": {
      const timeline = [...past, present, ...future];
      const { index } = action;

      if (index < 0 || index >= timeline.length || index === past.length) {
        return state;
      }

      return {
        past: timeline.slice(0, index),
        present: timeline[index],
        future: timeline.slice(index + 1),
      };
    }

    case "RESET": {
      return {
        past: [],
        present: createSnapshot(action.initialPresent, action.label),
        future: [],
      };
    }

    case "CLEAR_HISTORY": {
      if (past.length === 0 && future.length === 0) return state;
      return {
        past: [],
        present,
        future: [],
      };
    }

    default:
      return state;
  }
}

export function useHistory(
  initialPresent,
  { maxHistory = 50, initialLabel = "Initial state" } = {},
) {
  const [state, dispatch] = useReducer(historyReducer, null, () => {
    const resolved =
      typeof initialPresent === "function" ? initialPresent() : initialPresent;
    return {
      past: [],
      present: createSnapshot(resolved, initialLabel),
      future: [],
    };
  });

  // Accepts an optional second `label` argument: set(nextState, 'Changed font size')
  const set = useCallback(
    (newPresent, label = "Update") => {
      dispatch({ type: "SET", newPresent, label, maxHistory });
    },
    [maxHistory],
  );

  const undo = useCallback(() => {
    dispatch({ type: "UNDO" });
  }, []);

  const redo = useCallback(() => {
    dispatch({ type: "REDO" });
  }, []);

  const jumpTo = useCallback((index) => {
    dispatch({ type: "JUMP_TO", index });
  }, []);

  const reset = useCallback(
    (newInitial = initialPresent, label = initialLabel) => {
      const resolved =
        typeof newInitial === "function" ? newInitial() : newInitial;
      dispatch({ type: "RESET", initialPresent: resolved, label });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const clearHistory = useCallback(() => {
    dispatch({ type: "CLEAR_HISTORY" });
  }, []);

  const timeline = useMemo(
    () => [...state.past, state.present, ...state.future],
    [state.past, state.present, state.future],
  );

  return {
    // Unwrapped current value for seamless component usage
    state: state.present.value,
    // Full snapshot envelope { id, value, label, timestamp }
    presentSnapshot: state.present,
    set,
    undo,
    redo,
    jumpTo,
    reset,
    clearHistory,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    currentIndex: state.past.length,
    timeline,
    past: state.past,
    future: state.future,
  };
}
```

### Usage Example: Document Style Audit Log

Passing a human-readable label as the second argument to `set(nextState, label)` turns `timeline` into an interactive audit log (similar to Photoshop's History panel or Figma's version history):

```js
import { useHistory } from "./useHistory";

function CardStyleEditor() {
  const {
    state: style,
    presentSnapshot,
    set,
    undo,
    redo,
    jumpTo,
    canUndo,
    canRedo,
    currentIndex,
    timeline,
  } = useHistory(
    { background: "#ffffff", padding: 16, rounded: false },
    { initialLabel: "Created card" },
  );

  const toggleRounded = () =>
    set(
      (prev) => ({ ...prev, rounded: !prev.rounded }),
      style.rounded ? "Removed border radius" : "Enabled rounded corners",
    );

  const increasePadding = () =>
    set(
      (prev) => ({ ...prev, padding: prev.padding + 8 }),
      `Increased padding to ${style.padding + 8}px`,
    );

  const setDarkTheme = () =>
    set(
      (prev) => ({ ...prev, background: "#1e293b" }),
      "Applied dark background",
    );

  return (
    <div style={{ display: "flex", gap: 24 }}>
      <div>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button type="button" onClick={toggleRounded}>
            Toggle Rounded
          </button>
          <button type="button" onClick={increasePadding}>
            +8px Padding
          </button>
          <button type="button" onClick={setDarkTheme}>
            Dark Theme
          </button>
          <button type="button" onClick={undo} disabled={!canUndo}>
            Undo
          </button>
          <button type="button" onClick={redo} disabled={!canRedo}>
            Redo
          </button>
        </div>

        <div
          style={{
            backgroundColor: style.background,
            color: style.background === "#ffffff" ? "#111" : "#f8fafc",
            padding: style.padding,
            borderRadius: style.rounded ? 12 : 0,
            border: "1px solid #cbd5e1",
          }}
        >
          Current action: <strong>{presentSnapshot.label}</strong>
        </div>
      </div>

      {/* Audit Log / History Panel */}
      <div>
        <h4>History ({timeline.length})</h4>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {timeline.map((snapshot, index) => (
            <li key={snapshot.id} style={{ marginBottom: 6 }}>
              <button
                type="button"
                onClick={() => jumpTo(index)}
                style={{
                  fontWeight: index === currentIndex ? "bold" : "normal",
                  opacity: index > currentIndex ? 0.55 : 1,
                }}
              >
                {snapshot.label}{" "}
                <small>
                  ({new Date(snapshot.timestamp).toLocaleTimeString()})
                </small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
```

### Key Design Choices

- **Lazy reducer initializer (`useReducer(reducer, null, init)`):** Passing the initializer function as the third argument ensures `createSnapshot` runs only once on mount rather than creating unused snapshot objects on every re-render.
- **Stable `id` per snapshot:** Generating a unique `snapshot.id` provides a reliable React `key` when rendering the timeline list—preventing reconciliation bugs when two different steps happen to hold identical values (such as toggling a boolean on and back off).
- **Ergonomic defaults:** Calling `set(nextValue)` without a second argument automatically falls back to `'Update'`, preserving full backward compatibility with callers that do not need custom labels.

Extend useHistory so consecutive updates with the same label within a short time window merge into a single snapshot instead of flooding the history stack.

You can implement **snapshot coalescing** (also called action merging) directly inside the reducer's `SET` case by checking whether the incoming update shares the same `label` as `present` and occurred within a configurable `mergeWindowMs` (for example, `1000ms`). When both conditions hold, the reducer replaces `present` in place—updating its `value` and `timestamp`—without pushing the old `present` onto `past`.

### Extended Implementation

```javascript
import { useReducer, useCallback, useMemo } from "react";

function createSnapshot(value, label = "Update", timestamp = Date.now()) {
  return {
    id: `${timestamp}-${Math.random().toString(36).slice(2, 7)}`,
    value,
    label,
    timestamp,
  };
}

function historyReducer(state, action) {
  const { past, present, future } = state;

  switch (action.type) {
    case "SET": {
      const nextValue =
        typeof action.newPresent === "function"
          ? action.newPresent(present.value)
          : action.newPresent;

      if (Object.is(nextValue, present.value)) return state;

      const now = Date.now();
      const mergeWindowMs = action.mergeWindowMs ?? 0;

      // Coalesce if:
      // 1. A merge window is enabled (> 0) and merging is not explicitly disabled
      // 2. There is at least one prior entry in `past` (so we never overwrite the initial state)
      // 3. The label matches `present.label` and the elapsed time is within `mergeWindowMs`
      const canCoalesce =
        action.merge !== false &&
        mergeWindowMs > 0 &&
        past.length > 0 &&
        present.label === action.label &&
        now - present.timestamp <= mergeWindowMs;

      if (canCoalesce) {
        return {
          past,
          present: {
            ...present, // Preserve original snapshot `id`
            value: nextValue,
            timestamp: now, // Slide the merge window forward
          },
          future: [],
        };
      }

      const nextSnapshot = createSnapshot(nextValue, action.label, now);
      const updatedPast = [...past, present];
      const cappedPast =
        action.maxHistory && updatedPast.length > action.maxHistory
          ? updatedPast.slice(updatedPast.length - action.maxHistory)
          : updatedPast;

      return {
        past: cappedPast,
        present: nextSnapshot,
        future: [],
      };
    }

    case "UNDO": {
      if (past.length === 0) return state;

      const previous = past[past.length - 1];
      return {
        past: past.slice(0, -1),
        present: previous,
        future: [present, ...future],
      };
    }

    case "REDO": {
      if (future.length === 0) return state;

      const [next, ...newFuture] = future;
      return {
        past: [...past, present],
        present: next,
        future: newFuture,
      };
    }

    case "JUMP_TO": {
      const timeline = [...past, present, ...future];
      const { index } = action;

      if (index < 0 || index >= timeline.length || index === past.length) {
        return state;
      }

      return {
        past: timeline.slice(0, index),
        present: timeline[index],
        future: timeline.slice(index + 1),
      };
    }

    case "RESET": {
      return {
        past: [],
        present: createSnapshot(action.initialPresent, action.label),
        future: [],
      };
    }

    case "CLEAR_HISTORY": {
      if (past.length === 0 && future.length === 0) return state;
      return {
        past: [],
        present,
        future: [],
      };
    }

    default:
      return state;
  }
}

export function useHistory(
  initialPresent,
  {
    maxHistory = 50,
    initialLabel = "Initial state",
    mergeWindowMs = 1000,
  } = {},
) {
  const [state, dispatch] = useReducer(historyReducer, null, () => {
    const resolved =
      typeof initialPresent === "function" ? initialPresent() : initialPresent;
    return {
      past: [],
      present: createSnapshot(resolved, initialLabel),
      future: [],
    };
  });

  // `options` allows per-call overrides like { merge: false, mergeWindowMs: 500 }
  const set = useCallback(
    (newPresent, label = "Update", options = {}) => {
      dispatch({
        type: "SET",
        newPresent,
        label,
        maxHistory,
        mergeWindowMs: options.mergeWindowMs ?? mergeWindowMs,
        merge: options.merge,
      });
    },
    [maxHistory, mergeWindowMs],
  );

  const undo = useCallback(() => {
    dispatch({ type: "UNDO" });
  }, []);

  const redo = useCallback(() => {
    dispatch({ type: "REDO" });
  }, []);

  const jumpTo = useCallback((index) => {
    dispatch({ type: "JUMP_TO", index });
  }, []);

  const reset = useCallback(
    (newInitial = initialPresent, label = initialLabel) => {
      const resolved =
        typeof newInitial === "function" ? newInitial() : newInitial;
      dispatch({ type: "RESET", initialPresent: resolved, label });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const clearHistory = useCallback(() => {
    dispatch({ type: "CLEAR_HISTORY" });
  }, []);

  const timeline = useMemo(
    () => [...state.past, state.present, ...state.future],
    [state.past, state.present, state.future],
  );

  return {
    state: state.present.value,
    presentSnapshot: state.present,
    set,
    undo,
    redo,
    jumpTo,
    reset,
    clearHistory,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    currentIndex: state.past.length,
    timeline,
    past: state.past,
    future: state.future,
  };
}
```

### Usage Example: Rapid Slider Dragging & Typing

Coalescing prevents continuous interactions—like dragging a range slider, nudging an element with arrow keys, or typing a sentence—from creating dozens of noisy snapshots while immediately starting a new snapshot whenever the user switches actions or pauses longer than `mergeWindowMs`:

```js
import { useHistory } from "./useHistory";

function TypographyInspector() {
  const {
    state: config,
    set,
    undo,
    redo,
    jumpTo,
    canUndo,
    canRedo,
    currentIndex,
    timeline,
  } = useHistory(
    { text: "Hello World", fontSize: 24 },
    { initialLabel: "Initial typography", mergeWindowMs: 800 },
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 360,
        }}
      >
        {/* Rapid keystrokes within 800ms merge under 'Edit text' */}
        <label>
          Text:
          <input
            type="text"
            value={config.text}
            onChange={(e) =>
              set((prev) => ({ ...prev, text: e.target.value }), "Edit text")
            }
          />
        </label>

        {/* Continuous slider dragging within 800ms merges under 'Resize font' */}
        <label>
          Font Size ({config.fontSize}px):
          <input
            type="range"
            min={12}
            max={64}
            value={config.fontSize}
            onChange={(e) =>
              set(
                (prev) => ({ ...prev, fontSize: Number(e.target.value) }),
                "Resize font",
              )
            }
          />
        </label>

        {/* Explicit { merge: false } forces a distinct checkpoint every click */}
        <button
          type="button"
          onClick={() =>
            set({ text: "Hello World", fontSize: 24 }, "Reset defaults", {
              merge: false,
            })
          }
        >
          Apply Defaults (Always New Step)
        </button>
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button type="button" onClick={undo} disabled={!canUndo}>
          Undo
        </button>
        <button type="button" onClick={redo} disabled={!canRedo}>
          Redo
        </button>
      </div>

      <p style={{ fontSize: config.fontSize }}>{config.text}</p>

      <h4>Coalesced History ({timeline.length} snapshots)</h4>
      <ul>
        {timeline.map((snap, idx) => (
          <li key={snap.id}>
            <button
              type="button"
              onClick={() => jumpTo(idx)}
              style={{ fontWeight: idx === currentIndex ? "bold" : "normal" }}
            >
              {snap.label} — "{snap.value.text}" ({snap.value.fontSize}px)
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Critical Edge Cases Handled

- **Protecting the initial state (`past.length > 0`):** Even if the user starts typing within milliseconds of component mount with a matching label, `past.length > 0` prevents coalescing into the root snapshot—ensuring the user can always undo all the way back to the clean initial state.
- **Sliding merge window (`timestamp: now`):** Updating `present.timestamp = now` on each merged step keeps the window open as long as the user continues typing or dragging without pausing longer than `mergeWindowMs`. Once they pause or trigger a different label (e.g., switching from `'Edit text'` to `'Resize font'`), the next edit commits a fresh snapshot.
- **Preserving snapshot `id`:** Keeping `...present` (including its original `id`) prevents React list keys in your history panel from remounting on every keystroke during an active merge.
- **Per-call opt-out (`{ merge: false }`):** Discrete button clicks that might repeat the same label (such as `'Duplicate layer'` or `'Insert row'`) can pass `{ merge: false }` so rapid double-clicks still record two separate undoable actions.
