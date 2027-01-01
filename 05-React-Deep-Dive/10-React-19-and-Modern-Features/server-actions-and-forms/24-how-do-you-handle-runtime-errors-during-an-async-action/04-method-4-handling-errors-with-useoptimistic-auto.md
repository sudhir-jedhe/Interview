# Method 4: Handling Errors with useOptimistic (Auto-Rollback)

## Method 4: Handling Errors with `useOptimistic` (Auto-Rollback)

When performing optimistic UI updates via `useOptimistic`, if the underlying async action throws an error, **React automatically rolls back the optimistic UI state** to match the server state.

```js
const [optimisticItems, addOptimisticItem] = useOptimistic(
  items,
  (current, newItem) => [...current, newItem]
);

const handleSubmit = async (formData: FormData) => {
  const text = formData.get('item') as string;

  // 1. Instantly update UI
  addOptimisticItem(text);

  try {
    // 2. Perform background action
    await saveItemAction(formData);
  } catch (err) {
    // 3. React AUTOMATICALLY rolls back optimistic UI state when action fails!
    alert('Failed to save item. UI rolled back.');
  }
};

```

---

## Summary Best Practices

| Action Type                              | Recommended Error Handling Approach                                                   |
| ---------------------------------------- | ------------------------------------------------------------------------------------- |
| **Form Submissions (`useActionState`)**  | Catch error inside the action and return `{ error: 'Message' }` in the result object. |
| **Event Handlers (`useTransition`)**     | Wrap async function inside `startTransition` with a standard `try / catch` block.     |
| **Optimistic Updates (`useOptimistic`)** | Let `useOptimistic` handle automatic rollbacks when the action throws or rejects.     |
| **Fatal / Unexpected Server Errors**     | Let uncaught errors bubble to the nearest `<ErrorBoundary>` fallback UI.              |
