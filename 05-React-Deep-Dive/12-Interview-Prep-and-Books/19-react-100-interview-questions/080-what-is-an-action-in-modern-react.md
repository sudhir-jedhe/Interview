# Question 80: What is an Action in modern React?

### Question 80: What is an Action in modern React?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** In React 19+, an **Action** is any async function executed inside `startTransition` (or passed to `<form action={fn}>`) that performs a data mutation while React automatically coordinates `isPending` state, optimistic updates (`useOptimistic`), and error boundaries.
- **Detailed Explanation:**
- Eliminates manual `isLoading`, `error`, and `try/catch` boilerplate around async form submissions and mutations.

- **Example:**

```js
function RenameButton({ saveName }) {
  const [isPending, startTransition] = useTransition();

  function handleRename() {
    startTransition(async () => {
      await saveName("Ada"); // `isPending` stays true until awaited Promise settles
    });
  }

  return (
    <button disabled={isPending} onClick={handleRename}>
      Rename
    </button>
  );
}
```

- **Naming Nuance:** Every Server Action is a React Action, but client-side async transition functions are also React Actions.

---
