# Question 42: Do two components using the same custom Hook share the same state?

### Question 42: Do two components using the same custom Hook share the same state?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** **No.** A custom Hook reuses stateful _logic_, not state itself—each component calling the custom Hook receives completely isolated state slots tied to its own position in the React tree.
- **Detailed Explanation:**
- Calling `useFormInput()` in `<FirstName/>` and `<LastName/>` is identical to calling `useState()` twice independently.
- To share state across components, connect the custom Hook to Context, URL state, or an external store (`useSyncExternalStore`).

- **Example:**

```js
function Form() {
  const first = useInput(""); // Independent state #1
  const last = useInput(""); // Independent state #2
  return (
    <>
      <input {...first} />
      <input {...last} />
    </>
  );
}
```

- **Common Trap:** Never describe custom Hooks as global singletons—they are per-instance logic abstractions.

---
