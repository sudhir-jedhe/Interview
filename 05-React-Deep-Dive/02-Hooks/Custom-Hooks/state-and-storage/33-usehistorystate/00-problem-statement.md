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

