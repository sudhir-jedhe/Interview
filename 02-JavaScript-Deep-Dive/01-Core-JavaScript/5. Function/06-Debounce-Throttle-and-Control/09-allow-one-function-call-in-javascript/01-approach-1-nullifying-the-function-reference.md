# Approach 1: Nullifying the function reference

### **Approach 1: Nullifying the function reference**

```javascript
function once(fn) {
  return function(...args) {
    if (fn) {
      const result = fn(...args);
      fn = null;
      return result;
    }

    return undefined;
  };
}
```

This uses the function reference itself as the execution flag.

**Important correction:** This approach has a problem.

If `fn()` throws an exception, `fn = null` is never executed. A subsequent call can execute the original function again.

A safer version is:

```javascript
function once(fn) {
  return function(...args) {
    if (fn === null) {
      return undefined;
    }

    const originalFn = fn;
    fn = null;

    return originalFn.apply(this, args);
  };
}
```

This marks the function as consumed before execution.

