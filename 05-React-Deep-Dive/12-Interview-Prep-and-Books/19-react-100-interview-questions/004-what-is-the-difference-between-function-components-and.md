# Question 4: What is the difference between function components and class components in Rea

### Question 4: What is the difference between function components and class components in React?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** Function components are plain JavaScript functions returning JSX that use **Hooks** for state and effects; class components extend `React.Component` and rely on `this.state` and lifecycle methods, appearing primarily in legacy codebases.
- **Detailed Comparison:**

| Feature              | Function Component                    | Class Component                                    |
| -------------------- | ------------------------------------- | -------------------------------------------------- |
| **Definition**       | JavaScript function returning JSX     | ES6 class extending `React.Component`              |
| **State & Features** | Hooks (`useState`, `useEffect`, etc.) | `this.state`, `this.setState()`, lifecycle methods |
| **`this` Binding**   | Not required                          | Frequently required for event handlers             |
| **Modern Status**    | Standard approach for new React code  | Supported, mainly legacy/maintenance               |

- **Example:**

```js
// Modern Function Component
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

- **Interview Tip:** Explain modern solutions using function components and Hooks unless specifically asked about class lifecycles or Error Boundaries.

---
