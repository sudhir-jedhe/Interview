# sum() with Infinite Invocation

**23. `sum()` with Infinite Invocation**

```javascript
function sum(num) {
  const fn = (next) => sum(num + next);
  fn.valueOf = () => num;
  fn[Symbol.toPrimitive] = () => num;
  return fn;
}
```

