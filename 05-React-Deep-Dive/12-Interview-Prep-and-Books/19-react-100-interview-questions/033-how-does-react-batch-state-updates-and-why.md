# Question 33: How does React batch state updates, and why does it matter?

### Question 33: How does React batch state updates, and why does it matter?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** Automatic batching groups multiple state updates triggered within the same event, Promise, timeout, or native handler into a **single re-render**, improving performance and preventing half-updated intermediate UI states.
- **Detailed Explanation:**
- Since React 18+, automatic batching applies everywhere (not just inside React synthetic event handlers).
- Within a single handler, all setter calls queue updates against the current render's snapshot and flush together once the synchronous stack unwinds.

- **Example:**

```js
function handleLogin() {
  setUser(nextUser);
  setIsAuthenticated(true);
  setLoading(false);
  // React batches all three updates into ONE re-render
}
```

- **Interview Nuance:** Batching optimizes render frequency while preserving immutable snapshot semantics within each event handler.

---
