# Question 13: What causes a React component to re-render?

### Question 13: What causes a React component to re-render?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** A component re-renders when **1.** its own state updates, **2.** its parent component re-renders, or **3.** a Context value it consumes changes.
- **Detailed Explanation:**
- When a parent re-renders, React recursively re-renders its child components by default unless optimized (e.g., via `React.memo` or React Compiler).
- Re-rendering a component invokes its function to compute new JSX—it does **not** necessarily mutate the real DOM if the output hasn't changed.

- **Example:**

```js
function Parent() {
  const [n, setN] = useState(0);
  // Clicking re-renders Parent AND Child, even though Child takes no props
  return (
    <>
      <button onClick={() => setN(n + 1)}>{n}</button>
      <Child />
    </>
  );
}
```

- **Important Distinction:** **Rendering** (calculating virtual UI) and **DOM committing** (applying host mutations) are distinct phases.

---
