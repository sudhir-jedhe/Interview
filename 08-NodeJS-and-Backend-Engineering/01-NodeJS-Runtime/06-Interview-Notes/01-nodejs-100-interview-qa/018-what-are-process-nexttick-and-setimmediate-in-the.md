# What are process.nextTick() and setImmediate() in the context of the event loop?

### 18. What are `process.nextTick()` and `setImmediate()` in the context of the event loop?

* **`process.nextTick()`:** Not strictly part of the event loop. Executes immediately after the current operation finishes, before the event loop advances to its next phase or processes any I/O.
* **`setImmediate()`:** Executes in the **Check phase** of the event loop, directly after the **Poll (I/O) phase**.

```javascript
setImmediate(() => {
  console.log('2: setImmediate (Check phase)');
});

process.nextTick(() => {
  console.log('1: process.nextTick (Microtask queue, runs first)');
});

```

---

