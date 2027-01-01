# Question 60: How can useReducer and Context work together for a complex screen?

### Question 60: How can `useReducer` and Context work together for a complex screen?

- **Category:** Practical | **Level:** Intermediate
- **Direct Answer:** Manage screen state at a high-level provider using `useReducer`, then expose `state` and `dispatch` through **two separate Contexts** so action-only components (like "Add" buttons) don't re-render when state changes.
- **Detailed Explanation:**
- Because React guarantees `dispatch` has a stable identity across renders, consumers of `DispatchContext` never re-render when `tasks` updates.

- **Example:**

```js
const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  return (
    <TasksContext value={tasks}>
      <TasksDispatchContext value={dispatch}>{children}</TasksDispatchContext>
    </TasksContext>
  );
}
```

- **Architecture Nuance:** Great for medium-complexity subtree state; for server cache or high-frequency global state, dedicated libraries (TanStack Query, Zustand) offer finer-grained subscriptions.

---
