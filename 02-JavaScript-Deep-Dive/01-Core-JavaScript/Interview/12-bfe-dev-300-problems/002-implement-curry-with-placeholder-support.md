# Implement curry() with Placeholder Support

### 2. Implement `curry()` with Placeholder Support

```javascript
function curry(fn) {
  return function curried(...args) {
    // Check if arguments up to fn.length contain any placeholders
    const complete = args.length >= fn.length &&
      !args.slice(0, fn.length).includes(curry.placeholder);

    if (complete) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      // Merge nextArgs into args, replacing placeholders first
      const merged = args.map(arg =>
        arg === curry.placeholder && nextArgs.length ? nextArgs.shift() : arg
      ).concat(nextArgs);

      return curried.apply(this, merged);
    };
  };
}

curry.placeholder = Symbol();

```

---

