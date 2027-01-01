# Question 40: What makes a well-designed reducer in React?

### Question 40: What makes a well-designed reducer in React?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** A well-designed reducer is a **pure, deterministic function** `(state, action) => nextState` that never mutates the incoming `state` object, performs zero side effects, and models domain events rather than low-level property setters.
- **Detailed Explanation:**
- **Pure:** Given identical `(state, action)`, it always returns an identical result (React may call reducers twice in dev Strict Mode).
- **No Side Effects:** Network requests, timers, and `localStorage` writes belong in event handlers or Effects, never inside the reducer.
- **Event-Driven Actions:** Dispatch `{ type: "ITEM_ADDED", item }` instead of `{ type: "SET_ITEMS", items }`.

- **Example:**

```js
function tasksReducer(state, action) {
  switch (action.type) {
    case "added":
      return [...state, { id: action.id, text: action.text, done: false }];
    case "toggled":
      return state.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    default:
      return state;
  }
}
```

- **Common Mistake:** Mutating `state.push(...)` and returning `state` violates immutability and prevents React from detecting changes.

---
