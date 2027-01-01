# How does the event loop prioritize different async function calls?

### 34. How does the event loop prioritize different async function calls?

Priority order:

1. **Microtasks (`process.nextTick`):** Runs immediately after the current operation, before any other microtasks.
2. **Microtasks (Promises):** Standard Promise `.then()` / `.catch()` / `await` ticks run right after `nextTick`.
3. **Macrotasks:** The event loop cycles through Timers $\rightarrow$ Poll (I/O) $\rightarrow$ Check (`setImmediate`).

```javascript
setTimeout(() => console.log('Timeout'), 0);
setImmediate(() => console.log('Immediate'));
Promise.resolve().then(() => console.log('Promise microtask'));
process.nextTick(() => console.log('nextTick microtask'));

// Output Order:
// 1: nextTick microtask
// 2: Promise microtask
// 3: Timeout (or Immediate depending on loop entry timing)

```

---

