# Question 71: What does concurrent rendering mean in React?

### Question 71: What does concurrent rendering mean in React?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** Concurrent rendering is React's interruptible Fiber rendering architecture that lets React prepare multiple UI versions in the background—pausing, resuming, or abandoning low-priority render work to keep urgent user interactions (typing, clicks) responsive.
- **Detailed Explanation:**
- **Render Phase:** Interruptible and side-effect-free; React can yield back to the browser main thread between work units.
- **Commit Phase:** Synchronous and atomic; React never commits a half-rendered UI tree to the DOM.

- **Example:**

```js
// Urgent input stays snappy while heavy list filtering runs as an interruptible Transition
startTransition(() => setFilterQuery(nextValue));
```

- **Common Trap:** Concurrent rendering is **cooperative priority scheduling on a single JS thread**, not multi-threaded parallel execution across CPU cores.

---
