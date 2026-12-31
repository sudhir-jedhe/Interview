# Why do microtasks execute before macrotasks?

#### 3. Why do microtasks execute before macrotasks?

Microtasks (Promises, `queueMicrotask`, `MutationObserver`) represent tasks that need to run immediately after the current synchronous script finishes execution, **before the browser re-renders the screen or picks up the next macrotask**.

This priority guarantees state consistency across async operations so that the user does not see intermediate, half-rendered frames between async state updates.

```javascript
setTimeout(() => console.log('Macrotask: UI update or Timer'), 0);

Promise.resolve().then(() => {
  console.log('Microtask 1');
  return Promise.resolve();
}).then(() => {
  console.log('Microtask 2'); // Drains the microtask queue completely before macrotasks
});

// Output:
// Microtask 1
// Microtask 2
// Macrotask: UI update or Timer

```

---

