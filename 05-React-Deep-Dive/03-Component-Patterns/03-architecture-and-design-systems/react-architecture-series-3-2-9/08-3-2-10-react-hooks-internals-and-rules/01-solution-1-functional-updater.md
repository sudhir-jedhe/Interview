# Solution 1: Functional updater

### **Solution 1: Functional updater**

```js
function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h2>{count}</h2>;
}
```

This is generally the simplest solution when the next state depends only on the previous state.
