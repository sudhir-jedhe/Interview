# Why can stale closures create bugs?

## **3. Why can stale closures create bugs?**

Functions retain access to variables from the render in which they were created.

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(count + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h2>{count}</h2>;
}
```

The interval captures the initial `count`, so it repeatedly requests the same update.

Fix:

```javascript
setCount((previous) => previous + 1);
```

Alternatively, synchronize the effect with the necessary dependencies or use a ref when the callback needs access to the latest value without resubscribing.

