# Question 39: What is the difference between useState and useReducer, and when would you ch

### Question 39: What is the difference between `useState` and `useReducer`, and when would you choose each?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `useState` is ideal for simple, independent state values, whereas `useReducer` centralizes complex, interdependent state transitions into a pure `(state, action) => nextState` reducer function.
- **Detailed Comparison:**

| Concern            | `useState`                          | `useReducer`                                    |
| ------------------ | ----------------------------------- | ----------------------------------------------- |
| **Update API**     | `setState(nextVal)`                 | `dispatch({ type: "..." })`                     |
| **Best Fit**       | Independent primitive/simple values | Multi-field state with complex transition rules |
| **Logic Location** | Distributed inside event handlers   | Consolidated in a testable pure reducer         |
| **Debugging**      | Shows final value                   | Action log describes _what event occurred_      |

- **Example:**

```js
const [state, dispatch] = useReducer(authReducer, {
  status: "idle",
  user: null,
  error: null,
});
// dispatch({ type: "LOGIN_SUCCESS", user }) updates status, user, and error atomically
```

- **Interview Nuance:** `useReducer` still creates local component-instance state (not global Redux store state) unless exposed via Context.

---
