# worker_threads Pool, Transferable Objects & SharedArrayBuffer

### 69. `worker_threads` Pool, Transferable Objects & `SharedArrayBuffer`

**Deep Dive:**
Passing large buffers via `worker.postMessage(buf)` normally performs a **structured clone** (copying all bytes across threads). Passing the underlying `ArrayBuffer` in the `transferList` (`worker.postMessage(buf, [buf.buffer])`) transfers ownership in `O(1)` time with zero copying (detaching the buffer from the sender thread).

```javascript
// inline-worker-thread.mjs
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

if (isMainThread) {
  export function computePrimesInWorker(limit) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(new URL(import.meta.url), {
        workerData: { limit },
      });
      worker.on("message", resolve);
      worker.on("error", reject);
      worker.on("exit", (code) => {
        if (code !== 0) reject(new Error(`Worker exited with code ${code}`));
      });
    });
  }

  console.log("Prime count:", await computePrimesInWorker(100_000));
} else {
  const { limit } = workerData;
  const sieve = new Uint8Array(limit + 1);
  let count = 0;
  for (let i = 2; i <= limit; i++) {
    if (!sieve[i]) {
      count++;
      for (let j = i * i; j <= limit; j += i) sieve[j] = 1;
    }
  }
  parentPort.postMessage(count);
}

```

---

