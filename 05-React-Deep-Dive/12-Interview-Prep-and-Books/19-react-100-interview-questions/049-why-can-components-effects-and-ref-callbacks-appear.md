# Question 49: Why can components, Effects, and ref callbacks appear to run twice in React S

### Question 49: Why can components, Effects, and ref callbacks appear to run twice in React Strict Mode?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** In development only, `<StrictMode>` intentionally double-invokes component render functions, `useMemo`/`useReducer` updaters, and runs an extra `setup -> cleanup -> setup` cycle on Effects and callback refs to expose impure renders and missing cleanups early.
- **Detailed Explanation:**
- Helps ensure components survive future features like Fast Refresh, offscreen pre-rendering (`<Activity>`), and concurrent render restarts.
- Automatically stripped out in production builds.

- **Example:**

```js
useEffect(() => {
  const sub = api.subscribe();
  return () => sub.unsubscribe(); // Strict Mode verifies this cleanup works properly!
}, []);
```

- **Common Mistake:** Do not add `const didRun = useRef(false)` guards to suppress Strict Mode—fix the underlying missing cleanup or render impurity instead.

---
