# How the Event Loop Works in JavaScript

### 5. **How the Event Loop Works in JavaScript**

JavaScript has a single-threaded execution model, meaning only one thing can happen at a time. However, it uses an event loop to manage asynchronous operations efficiently without blocking the main thread.

#### Event Loop Steps

1. **Call Stack**: The stack of functions that are currently being executed.
2. **Callback Queue**: Holds functions that are waiting to be executed (callbacks from `setTimeout`, `promises`, etc.).
3. **Web APIs**: External APIs (like `setTimeout`) run in the background, and when they finish, they push their callbacks to the callback queue.

#### Example

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Middle");
}, 0);

console.log("End");

// Output:
// Start
// End
// Middle
```

In this example, the callback from `setTimeout` is pushed to the callback queue and executed after the current call stack is cleared.

---

