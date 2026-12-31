# Why can stale closures create bugs?

## **9. Why can stale closures create bugs?**

A closure captures access to the variables from the lexical environment in which it was created.

In React, each render creates its own state and callback environment.

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <button onClick={() => setCount((c) => c + 1)}>Increment</button>;
}
```

The interval continues to see the initial `count` value because the effect runs only once.

Fix:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    setCount((c) => c + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

The functional state update uses the latest queued state.

