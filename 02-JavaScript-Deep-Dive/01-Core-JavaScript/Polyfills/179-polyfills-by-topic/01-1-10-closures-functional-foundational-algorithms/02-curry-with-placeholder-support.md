# curry() with Placeholder Support

**2. `curry()` with Placeholder Support**

```javascript
function curry(fn) {
  return function curried(...args) {
    const complete =
      args.length >= fn.length &&
      !args.slice(0, fn.length).includes(curry.placeholder);
    if (complete) return fn.apply(this, args);
    return function (...next) {
      const merged = args.map((a) =>
        a === curry.placeholder && next.length ? next.shift() : a,
      );
      return curried.apply(this, [...merged, ...next]);
    };
  };
}
curry.placeholder = Symbol();
```

