# Question 84: Why does React provide useSyncExternalStore instead of recommending a normal 

### Question 84: Why does React provide `useSyncExternalStore` instead of recommending a normal Effect subscription for external stores?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)` prevents **visual tearing** during concurrent rendering—where different components read inconsistent versions of a mutable external store mid-render—and provides explicit SSR hydration snapshots.
- **Detailed Explanation:**
- Used internally by Redux, Zustand, and browser API wrappers (`navigator.onLine`, `window.matchMedia`).
- Forces synchronous, consistent reads across the entire component tree whenever the store notifies subscribers.

- **Example:**

```js
function useOnlineStatus() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("online", cb);
      window.addEventListener("offline", cb);
      return () => {
        window.removeEventListener("online", cb);
        window.removeEventListener("offline", cb);
      };
    },
    () => navigator.onLine,
    () => true, // Server snapshot
  );
}
```

- **When to Reach For It:** Use it when subscribing to mutable external state outside React (Zustand, browser globals); prefer `useState`/`useReducer` for React-owned state.

---
