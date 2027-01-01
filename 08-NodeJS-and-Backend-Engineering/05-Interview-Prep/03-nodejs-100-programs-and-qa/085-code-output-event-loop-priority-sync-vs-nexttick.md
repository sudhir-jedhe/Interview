# Code Output: Event Loop Priority (sync vs nextTick vs Promise vs setTimeout)

### 85. Code Output: Event Loop Priority (`sync` vs `nextTick` vs `Promise` vs `setTimeout`)

**Code:**

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
process.nextTick(() => console.log("4"));
console.log("5");

```

**Exact Output:** `1`, `5`, `4`, `3`, `2`
**Execution Trace:**

1. `console.log("1")` executes synchronously on the main call stack → **`1`**.
2. `setTimeout(..., 0)` registers a timer in libuv's **Timers** phase min-heap (clamped to `1ms`).
3. `Promise.resolve().then(...)` schedules a callback in V8's **Microtask Queue**.
4. `process.nextTick(...)` schedules a callback in Node's **nextTick Queue**.
5. `console.log("5")` executes synchronously → **`5`**.
6. Call stack is now empty. Before entering libuv's event loop, Node drains the **nextTick Queue** first → **`4`**, then V8's **Microtask Queue** → **`3`**.
7. Node enters the **Timers** phase and executes the expired timer callback → **`2`**.

---

