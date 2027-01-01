# When would you use worker threads instead of a child process?

### 37. When would you use worker threads instead of a child process?

Use **Worker Threads** (`worker_threads` module) when running CPU-intensive operations (image resizing, cryptographic calculations, compression) that need to share memory buffers (`SharedArrayBuffer`) with minimal IPC overhead. Use **Child Processes** when running separate system binaries, untrusted code requiring full process isolation, or independent micro-services.

```javascript
// main.js
const { Worker } = require('worker_threads');

function runWorker(workerData) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./worker.js', { workerData });
    worker.on('message', resolve);
    worker.on('error', reject);
  });
}

```

---

