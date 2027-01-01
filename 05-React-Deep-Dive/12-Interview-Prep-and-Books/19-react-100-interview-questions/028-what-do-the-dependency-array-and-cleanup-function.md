# Question 28: What do the dependency array and cleanup function do in useEffect?

### Question 28: What do the dependency array and cleanup function do in `useEffect`?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** The dependency array specifies which reactive values trigger the Effect to re-synchronize when changed, while the optional returned cleanup function tears down the previous Effect before re-running or unmounting.
- **Detailed Comparison:**

| `useEffect` Form           | Execution Behavior                                           |
| -------------------------- | ------------------------------------------------------------ |
| `useEffect(setup)`         | Runs after **every** committed render                        |
| `useEffect(setup, [])`     | Runs after initial mount (and remount in dev Strict Mode)    |
| `useEffect(setup, [a, b])` | Re-runs whenever `a` or `b` changes via `Object.is`          |
| `return () => cleanup()`   | Runs before the next Effect setup and upon component unmount |

- **Example:**

```js
useEffect(() => {
  const id = setInterval(() => console.log(query), 1000);
  return () => clearInterval(id); // Cleanup prevents leaked intervals
}, [query]);
```

- **Do Not Fight Exhaustive Dependencies:** Omitting reactive dependencies from the array creates stale closure bugs—refactor the Effect rather than suppressing the linter.

---
