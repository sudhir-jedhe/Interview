# Solution 1: Add the dependency

### **Solution 1: Add the dependency**

```js
useEffect(() => {
  const timer = setInterval(() => {
    console.log(count);
  }, 1000);

  return () => clearInterval(timer);
}, [count]);
```

Now the effect is cleaned up and recreated whenever `count` changes.

