# Why can useEffect create infinite loops?

## **23. Why can useEffect create infinite loops?**

An effect can repeatedly trigger state updates that change one of its dependencies.

```javascript
function Component() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, [count]);

  return <p>{count}</p>;
}
```

Sequence:

```plaintext
Effect executes
     ↓
State updates
     ↓
Component renders
     ↓
Dependency changes
     ↓
Effect executes again
```

Solutions:

- Remove unnecessary effects.
- Derive values during rendering.
- Correct dependencies.
- Avoid unconditional state updates that change dependencies.

