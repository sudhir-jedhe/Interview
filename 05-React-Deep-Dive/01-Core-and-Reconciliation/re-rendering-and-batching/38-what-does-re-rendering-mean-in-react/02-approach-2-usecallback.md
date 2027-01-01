# Approach 2: useCallback

### **Approach 2: useCallback**

A function created inside a component gets a new reference on each render.

```javascript
const handleClick = () => {
  console.log("Clicked");
};
```

If passed to a memoized child, this new reference can cause the child to render again.

Use `useCallback` when preserving the function reference is useful:

```javascript
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

