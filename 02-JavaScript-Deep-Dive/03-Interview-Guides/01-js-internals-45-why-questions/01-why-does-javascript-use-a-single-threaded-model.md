# Why does JavaScript use a single-threaded model?

## **1. Why does JavaScript use a single-threaded model?**

JavaScript traditionally executes application code on a single main thread with one call stack.

This simplifies execution because two pieces of JavaScript code don't simultaneously modify the same objects on that thread.

For example:

```javascript
let count = 0;

function increment() {
  count++;
}

increment();
increment();

console.log(count); // 2
```

JavaScript executes these statements sequentially.

**Why is this useful?**

- Simpler execution model.
- Avoids many shared-memory synchronization problems.
- Makes DOM manipulation easier to coordinate.

However, JavaScript environments can use multiple threads internally, including browser workers and Node.js worker threads.

**Interview point:** Single-threaded JavaScript execution does not mean the entire browser or Node.js runtime is single-threaded.

