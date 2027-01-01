# Question 85: What bugs occur if getSnapshot in useSyncExternalStore returns a new object e

### Question 85: What bugs occur if `getSnapshot` in `useSyncExternalStore` returns a new object every time?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** React compares consecutive `getSnapshot()` results using `Object.is()`; if `getSnapshot()` allocates a fresh object/array reference on every call even when underlying data hasn't changed, React assumes the store mutated and enters an **infinite re-render loop**.
- **Detailed Explanation:**
- `getSnapshot()` must return a cached, referentially stable immutable snapshot until the store actually changes.

- **Example:**

```js
// BUG: Infinite loop because `{ todos: ... }` creates a new reference on every call!
// const getSnapshot = () => ({ todos: store.todos });

// FIX: Return cached immutable reference directly
const getSnapshot = () => store.todos;
```

- **Common Mistake:** Never compute `.filter()` or `.map()` inside `getSnapshot` without memoizing the snapshot inside the store itself.

---
