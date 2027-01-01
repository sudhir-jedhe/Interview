# Question 41: What is a custom Hook in React, and when should you create one?

### Question 41: What is a custom Hook in React, and when should you create one?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** A custom Hook is a JavaScript function starting with `use` that encapsulates and reuses built-in Hooks (`useState`, `useEffect`, `useRef`) across multiple components without adding wrapper components to the tree.
- **Detailed Explanation:**
- Custom Hooks follow all Rules of Hooks and replace legacy Higher-Order Components (HOCs) and Render Props for logic reuse.
- Extract a custom Hook when multiple components share stateful/external synchronization logic, or to isolate complex Effect mechanics behind a clean domain API (`useOnlineStatus()`, `useDebounce()`).

- **Example:**

```js
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  return isOnline;
}
```

- **Extraction Signal:** Name custom Hooks after their domain purpose (`useWindowSize`), not lifecycle mechanics (`useMountEffect`).

---
