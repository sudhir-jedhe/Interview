# Code Output: Nested Promise Microtask Checkpoint Draining

### 89. Code Output: Nested Promise Microtask Checkpoint Draining

**Code:**

```javascript
console.log("1");
Promise.resolve().then(() => console.log("2"));
Promise.resolve().then(() => {
  console.log("3");
  Promise.resolve().then(() => console.log("4"));
});
setTimeout(() => console.log("timeout"), 0);
console.log("5");

```

**Exact Output:** `1`, `5`, `2`, `3`, `4`, `timeout`
**Execution Trace:**

1. Synchronous logs run first → **`1`**, **`5`**.
2. V8 drains the microtask queue in FIFO order:

* First `.then` runs → **`2`**.
* Second `.then` runs → **`3`**, and synchronously enqueues a *new* microtask (`console.log("4")`) onto the tail of the currently draining microtask queue.

1. Because V8 drains the microtask queue **until completely empty** (including microtasks queued during the checkpoint) before yielding back to libuv's event loop, **`4`** executes *before* libuv advances to the **Timers** phase for **`timeout`**.

---

