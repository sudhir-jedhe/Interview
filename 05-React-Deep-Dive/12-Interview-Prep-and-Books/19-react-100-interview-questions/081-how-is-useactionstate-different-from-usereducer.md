# Question 81: How is useActionState different from useReducer?

### Question 81: How is `useActionState` different from `useReducer`?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** `useReducer` runs synchronous, pure UI state transitions immediately, whereas `useActionState(actionFn, initialState)` wraps an **asynchronous Action** (which can perform side effects/mutations), tracks `isPending`, and queues sequential dispatches in order.
- **Detailed Comparison:**

| Concern               | `useReducer`                        | `useActionState`                                       |
| --------------------- | ----------------------------------- | ------------------------------------------------------ |
| **Action Purity**     | Must be strictly pure & synchronous | May be `async` and perform network/server mutations    |
| **Pending Indicator** | None (must manage manually)         | Returns `[state, formAction, isPending]`               |
| **Execution Order**   | Synchronous state update            | Queues sequential Action runs, passing previous result |

- **Example:**

```js
const [error, submitAction, isPending] = useActionState(
  async (prevState, formData) => {
    const err = await updateProfile(formData.get("name"));
    return err ?? null;
  },
  null,
);
```

- **Interview Framing:** Use `useReducer` for synchronous client state machines and `useActionState` for async form/mutation workflows.

---
