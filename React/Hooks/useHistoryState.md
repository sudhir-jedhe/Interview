`useHistoryState` (from `@uidotdev/usehooks`) is a custom React hook that wraps a state value with undo, redo, and reset capabilities. It maintains three internal slices—`past`, `present`, and `future`—inside a `useReducer`, returning `{ state, set, undo, redo, clear, canUndo, canRedo }`.

### Implementation

```javascript
import { useReducer, useCallback, useRef } from 'react';

const initialState = {
  past: [],
  present: null,
  future: [],
};

function reducer(state, action) {
  const { past, present, future } = state;

  switch (action.type) {
    case 'UNDO': {
      if (past.length === 0) return state;
      const previous = past[past.length - 1];
      const newPast = past.slice(0, past.length - 1);

      return {
        past: newPast,
        present: previous,
        future: [present, ...future],
      };
    }

    case 'REDO': {
      if (future.length === 0) return state;
      const next = future[0];
      const newFuture = future.slice(1);

      return {
        past: [...past, present],
        present: next,
        future: newFuture,
      };
    }

    case 'SET': {
      const { newPresent } = action;
      if (Object.is(newPresent, present)) return state;

      return {
        past: [...past, present],
        present: newPresent,
        future: [], // Recording a new state clears the forward redo branch
      };
    }

    case 'CLEAR': {
      return {
        past: [],
        present: action.initialPresent,
        future: [],
      };
    }

    default:
      throw new Error(`Unsupported action type: ${action.type}`);
  }
}

export function useHistoryState(initialPresent = {}) {
  const initialPresentRef = useRef(initialPresent);

  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
    present: initialPresentRef.current,
  });

  const canUndo = state.past.length !== 0;
  const canRedo = state.future.length !== 0;

  const undo = useCallback(() => {
    if (canUndo) {
      dispatch({ type: 'UNDO' });
    }
  }, [canUndo]);

  const redo = useCallback(() => {
    if (canRedo) {
      dispatch({ type: 'REDO' });
    }
  }, [canRedo]);

  const set = useCallback((newPresent) => {
    dispatch({ type: 'SET', newPresent });
  }, []);

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR', initialPresent: initialPresentRef.current });
  }, []);

  return {
    state: state.present,
    set,
    undo,
    redo,
    clear,
    canUndo,
    canRedo,
  };
}

```

### Usage Example: Todo List with Undo / Redo / Clear

```jsx
import { useState } from 'react';
import { useHistoryState } from '@uidotdev/usehooks'; // or './useHistoryState'

function TodoWithHistory() {
  const [text, setText] = useState('');
  const { state, set, undo, redo, clear, canUndo, canRedo } = useHistoryState({
    todos: ['Learn React hooks', 'Build undo/redo'],
  });

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    set({
      todos: [...state.todos, text.trim()],
    });
    setText('');
  };

  const handleRemoveTodo = (indexToRemove) => {
    set({
      todos: state.todos.filter((_, index) => index !== indexToRemove),
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button type="button" onClick={undo} disabled={!canUndo}>
          Undo
        </button>
        <button type="button" onClick={redo} disabled={!canRedo}>
          Redo
        </button>
        <button
          type="button"
          onClick={clear}
          disabled={!canUndo && !canRedo}
        >
          Clear &amp; Reset
        </button>
      </div>

      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {state.todos.map((todo, index) => (
          <li key={`${todo}-${index}`}>
            {todo}{' '}
            <button type="button" onClick={() => handleRemoveTodo(index)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

```

### Key Behaviors & Nuances

* **How `clear()` behaves in `@uidotdev/usehooks`:** Unlike a history-only purge, `clear()` empties both `past` and `future` **and** resets `state` back to the `initialPresent` value captured on mount via `initialPresentRef`.
* **Direct value replacement (`set(newPresent)`):** In `@uidotdev/usehooks`'s default API, `set` expects the next state value directly (rather than a `prev => next` functional updater), so compute the next state from `state` before passing it into `set(...)`.
* **Redo branch invalidation:** Calling `set(newValue)` after one or more `undo()` calls clears `future` (`[]`), matching standard undo/redo behavior in text editors and design tools.

| Property / Function   | Type                      | Description                                                                                       |
| --------------------- | ------------------------- | ------------------------------------------------------------------------------------------------- |
| **`state`**           | `T` (default `{}`)        | The current active state snapshot (`present`).                                                    |
| **`set(newPresent)`** | `(newPresent: T) => void` | Pushes current `state` onto `past`, sets `newPresent` as current, and clears `future`.            |
| **`undo()`**          | `() => void`              | Moves the most recent snapshot from `past` into `state` and pushes the old `state` onto `future`. |
| **`redo()`**          | `() => void`              | Moves the earliest snapshot from `future` into `state` and pushes the old `state` onto `past`.    |
| **`clear()`**         | `() => void`              | Empties `past` and `future` and resets `state` back to `initialPresent`.                          |
| **`canUndo`**         | `boolean`                 | `true` when `past.length > 0`.                                                                    |
| **`canRedo`**         | `boolean`                 | `true` when `future.length > 0`.                                                                  |

Show how to wire global Ctrl+Z and Cmd+Shift+Z keyboard shortcuts to useHistoryState safely without stale closures.

Notice a subtle detail in the `@uidotdev/usehooks` version of `useHistoryState`: `undo` and `redo` have `[canUndo]` and `[canRedo]` in their `useCallback` dependency arrays, meaning their function identities change whenever `canUndo` or `canRedo` flips. If you attach a `window.addEventListener('keydown', ...)` without keeping those callbacks fresh, your listener either captures stale `undo`/`redo` references or tears down and re-registers on every state change.

There are two clean ways to wire global `Ctrl+Z` / `Cmd+Z` (undo) and `Ctrl+Shift+Z` / `Cmd+Shift+Z` / `Ctrl+Y` (redo) shortcuts without stale closures or listener churn.

### Approach 1: Latest-Ref Pattern (Zero Listener Re-attachments)

Storing `undo`, `redo`, `canUndo`, and `canRedo` inside a single `ref` updated on render allows `useEffect` to register the `keydown` listener **once** on mount while always invoking the latest callbacks:

```jsx
import { useEffect, useRef } from 'react';
import { useHistoryState } from '@uidotdev/usehooks'; // or './useHistoryState'

export function useHistoryShortcuts({
  undo,
  redo,
  canUndo,
  canRedo,
  enabled = true,
  ignoreInputs = true,
}) {
  // Always points to the latest closures without re-subscribing the DOM listener
  const latestRef = useRef({ undo, redo, canUndo, canRedo, ignoreInputs });
  latestRef.current = { undo, redo, canUndo, canRedo, ignoreInputs };

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const handleKeyDown = (event) => {
      const { undo, redo, canUndo, canRedo, ignoreInputs } = latestRef.current;

      // Let native browser undo/redo work inside text fields unless opted out
      if (ignoreInputs) {
        const target = event.target;
        const isEditable =
          target instanceof HTMLElement &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable);

        if (isEditable) return;
      }

      const isMod = event.metaKey || event.ctrlKey;
      if (!isMod || event.altKey) return;

      const key = event.key.toLowerCase();

      // Undo: Ctrl+Z or Cmd+Z (without Shift)
      if (key === 'z' && !event.shiftKey) {
        if (!canUndo) return;
        event.preventDefault();
        undo();
        return;
      }

      // Redo: Ctrl+Shift+Z, Cmd+Shift+Z, or Ctrl+Y (Windows/Linux convention)
      const isShiftZ = key === 'z' && event.shiftKey;
      const isCtrlY = key === 'y' && event.ctrlKey && !event.metaKey;

      if (isShiftZ || isCtrlY) {
        if (!canRedo) return;
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled]);
}

```

### Approach 2: Usage in a Canvas / Board Component

Pair `useHistoryShortcuts` directly with `useHistoryState`:

```jsx
import { useHistoryState } from '@uidotdev/usehooks';
import { useHistoryShortcuts } from './useHistoryShortcuts';

function KanbanBoardWithShortcuts() {
  const { state, set, undo, redo, clear, canUndo, canRedo } = useHistoryState({
    items: ['Design system', 'API integration'],
  });

  // Wired once on mount; never suffers from stale `canUndo` / `canRedo` closures
  useHistoryShortcuts({
    undo,
    redo,
    canUndo,
    canRedo,
    ignoreInputs: true, // Preserves native Ctrl+Z inside <input> elements
  });

  const addItem = () => {
    set({
      items: [...state.items, `Task #${state.items.length + 1}`],
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button type="button" onClick={addItem}>
          + Add Task
        </button>
        <button type="button" onClick={undo} disabled={!canUndo}>
          Undo (Ctrl/Cmd+Z)
        </button>
        <button type="button" onClick={redo} disabled={!canRedo}>
          Redo (Ctrl/Cmd+Shift+Z)
        </button>
        <button type="button" onClick={clear} disabled={!canUndo && !canRedo}>
          Reset
        </button>
      </div>

      <ul>
        {state.items.map((item, idx) => (
          <li key={`${item}-${idx}`}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

```

### Key Pitfalls Prevented

* **Native `<input>` / `<textarea>` collision (`ignoreInputs`):** Without checking `target.isContentEditable` or `INPUT` / `TEXTAREA`, pressing `Cmd+Z` while typing inside a search bar would hijack the browser's native text undo and revert your app-level state instead.
* **Cross-platform Redo parity:** macOS users universally use `Cmd+Shift+Z`, whereas Windows and Linux users expect both `Ctrl+Shift+Z` and `Ctrl+Y`. Supporting both (while ignoring `Cmd+Y`, which opens browser History on macOS) feels native on every OS.
* **Modifier key isolation (`!event.altKey`):** Rejecting `Alt` prevents accidental triggers on international keyboards where `Ctrl+Alt+Z` (AltGr) produces special characters.
* **No-op `preventDefault()` guard:** Only calling `event.preventDefault()` when `canUndo` or `canRedo` is actually `true` avoids swallowing keystrokes unnecessarily when the stack is empty.

| Shortcut                                | Platform        | Action                                     |
| --------------------------------------- | --------------- | ------------------------------------------ |
| **`Cmd + Z`**                           | macOS           | Triggers `undo()` when `canUndo` is `true` |
| **`Ctrl + Z`**                          | Windows / Linux | Triggers `undo()` when `canUndo` is `true` |
| **`Cmd + Shift + Z`**                   | macOS           | Triggers `redo()` when `canRedo` is `true` |
| **`Ctrl + Shift + Z`** / **`Ctrl + Y`** | Windows / Linux | Triggers `redo()` when `canRedo` is `true` |
