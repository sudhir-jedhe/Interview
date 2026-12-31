# Solution 1: Add dependencies

### **Solution 1: Add dependencies**

```js
const handleClick = useCallback(() => {
  console.log(count);
}, [count]);
```

Now the callback updates whenever count changes.

