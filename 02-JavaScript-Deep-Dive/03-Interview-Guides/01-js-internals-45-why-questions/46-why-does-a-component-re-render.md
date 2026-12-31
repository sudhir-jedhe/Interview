# Why does a component re-render?

## **1. Why does a component re-render?**

A React component can re-render when:

1. Its state changes.
2. Its parent re-renders.
3. A Context value it consumes changes.
4. An external store subscription notifies it.
5. Its props change as part of a parent render.

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

When `count` changes, React schedules an update and renders the component again.

**Important:** A re-render does not necessarily mean the DOM changes. React compares the rendered result and commits necessary DOM updates.

