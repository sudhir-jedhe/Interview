# Method 4: Offloading to a Web Worker (True Multi-Threading)

### Method 4: Offloading to a Web Worker (True Multi-Threading)

If the heavy function does not require direct DOM manipulation, moving it off the main UI thread entirely is the most resilient approach:

```javascript
// worker.js
self.onmessage = function (e) {
  const data = e.data;
  // Compute intensive operations off the main thread...
  const result = data.map((x) => heavyComputation(x));
  self.postMessage(result);
};

// main.js
const worker = new Worker('worker.js');
worker.postMessage(largeDataSet);
worker.onmessage = (e) => {
  console.log('Processed without freezing UI:', e.data);
};

```

---

### Comparison of Chunking Techniques

| Technique                                  | Latency / Overhead               | Prevents Starvation?                          | Best Used For                                  |
| ------------------------------------------ | -------------------------------- | --------------------------------------------- | ---------------------------------------------- |
| **`scheduler.yield()` / `MessageChannel**` | Lowest (0ms delay)               | Yes (executes as soon as input/render passes) | Modern general task scheduling                 |
| **`requestIdleCallback` (with `timeout`)** | Low-Medium (waits for idle)      | Yes (via `timeout` option)                    | Background analytics, low-priority prefetching |
| **`requestAnimationFrame` + Budget**       | Synced to monitor refresh (16ms) | Yes                                           | Smooth UI animations and canvas work           |
| **`Web Worker`**                           | Zero main thread blocking        | N/A (runs on separate OS thread)              | Heavy data transformations, crypto, parsing    |
