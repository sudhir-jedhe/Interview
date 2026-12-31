# Partial

**139. `\_.partial()**`

```javascript
function partial(fn, ...partials) {
  return function (...args) {
    const full = partials.map((p) =>
      p === partial.placeholder && args.length ? args.shift() : p,
    );
    return fn.apply(this, [...full, ...args]);
  };
}
partial.placeholder = Symbol();
```

