# Fix 1: Functional State Updates (Best Practice)

#### Fix 1: Functional State Updates (Best Practice)

Instead of referencing `seconds` directly inside the closure, pass a updater function to `setSeconds`. React will provide the fresh, current state:

```jsx
// ✅ Fix: No dependence on outer 'seconds' closure
setSeconds((prevSeconds) => prevSeconds + 1);
```

