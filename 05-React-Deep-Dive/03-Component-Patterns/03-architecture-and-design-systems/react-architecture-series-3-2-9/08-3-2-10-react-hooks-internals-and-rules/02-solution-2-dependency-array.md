# Solution 2: Dependency array

### **Solution 2: Dependency array**

```js
useEffect(() => {
  const timer = setInterval(() => {
    setCount(count + 1);
  }, 1000);

  return () => clearInterval(timer);
}, [count]);
```

Here the effect is recreated whenever `count` changes.

The previous interval is cleaned up before the new synchronization is established.

This works, but repeatedly creates and clears the interval.

