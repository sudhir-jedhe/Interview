# Question 82: How does useOptimistic work, and what happens when an Action fails?

### Question 82: How does `useOptimistic` work, and what happens when an Action fails?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `useOptimistic(canonicalState)` displays an immediate temporary UI state while an async Action is in flight; once the Action completes, React automatically reverts to the canonical state—rolling back cleanly if the server request failed.
- **Detailed Explanation:**
- Must be updated inside a Transition / Action (`startTransition` or `<form action>`).
- If the mutation succeeds and updates the canonical prop/state, the UI stays updated seamlessly; if it throws/rejects without updating canonical state, the optimistic overlay vanishes automatically.

- **Example:**

```js
function LikeButton({ liked, saveLike }) {
  const [optimisticLiked, setOptimisticLiked] = useOptimistic(liked);

  function handleClick() {
    startTransition(async () => {
      setOptimisticLiked(true); // Instant UI feedback
      await saveLike(); // If this rejects, UI reverts to `liked`
    });
  }

  return (
    <button onClick={handleClick}>
      {optimisticLiked ? "❤️ Liked" : "🤍 Like"}
    </button>
  );
}
```

- **Design Requirement:** Always pair optimistic rollback with clear error feedback (toast/banner) so users know why their action reverted.

---
