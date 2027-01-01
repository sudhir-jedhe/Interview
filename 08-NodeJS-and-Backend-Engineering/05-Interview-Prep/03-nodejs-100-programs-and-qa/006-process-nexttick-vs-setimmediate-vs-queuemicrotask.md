# process.nextTick() vs setImmediate() vs queueMicrotask()

### 6. `process.nextTick()` vs `setImmediate()` vs `queueMicrotask()`

**Deep Dive:**

* **`process.nextTick(fn)`:** Part of Node's C++ environment (not libuv). Its queue is drained completely **before** V8's microtask queue (`Promise.then`) and **before** transitioning to the next event loop phase. Recursive `nextTick` calls starve I/O completely.
* **`queueMicrotask(fn)` / `Promise.then`:** Standard ECMAScript microtasks managed by V8. Drained immediately after `nextTick` and before returning control to libuv.
* **`setImmediate(fn)`:** Queued in libuv's **Check** phase. Allows I/O polling (`Poll` phase) to occur first before running, making it safe for yielding long synchronous loops without starving network connections.

```javascript
// yielding-cpu-safely.mjs
// Splitting a heavy computation without starving incoming HTTP requests
function processLargeArrayAsync(items, chunkSize, onComplete) {
  let index = 0;

  function processChunk() {
    const end = Math.min(index + chunkSize, items.length);
    for (; index < end; index++) {
      // Simulate synchronous CPU work per item
      items[index] = Math.sqrt(items[index]) * 2;
    }

    if (index < items.length) {
      // Yield to the event loop so Poll phase can serve pending network I/O
      setImmediate(processChunk);
    } else {
      onComplete(items);
    }
  }

  setImmediate(processChunk);
}

processLargeArrayAsync(new Array(100_000).fill(144), 10_000, (res) => {
  console.log("Processed length:", res.length);
});

```

---

