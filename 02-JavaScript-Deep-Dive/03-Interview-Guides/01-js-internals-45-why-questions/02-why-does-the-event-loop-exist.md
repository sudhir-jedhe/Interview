# Why does the event loop exist?

## **2. Why does the event loop exist?**

JavaScript needs to handle asynchronous operations without blocking the main execution thread while waiting for them.

The event loop coordinates:

- Call stack.
- Microtask queue.
- Task queue.
- Browser rendering opportunities.

Example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```plaintext
Start
End
Promise
Timer
```

The event loop allows asynchronous callbacks to execute after the current synchronous work finishes.

