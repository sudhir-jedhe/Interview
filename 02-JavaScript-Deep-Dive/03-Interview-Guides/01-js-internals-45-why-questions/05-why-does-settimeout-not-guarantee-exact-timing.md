# Why does setTimeout not guarantee exact timing?

## **5. Why does setTimeout not guarantee exact timing?**

`setTimeout` specifies a minimum delay before a callback becomes eligible to run, not an exact execution time.

```javascript
setTimeout(() => {
  console.log("Executed");
}, 1000);
```

The callback can execute later because:

- The call stack is busy.
- Microtasks are pending.
- Other tasks are executing.
- Browser background-tab throttling applies.

For accurate elapsed-time measurements, use:

```javascript
const start = performance.now();
```

Don't use timer callbacks as a precise clock.

