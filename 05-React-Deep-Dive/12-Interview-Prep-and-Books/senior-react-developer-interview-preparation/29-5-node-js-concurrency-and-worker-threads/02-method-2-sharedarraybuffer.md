# Method 2: SharedArrayBuffer

### **Method 2: SharedArrayBuffer**

Multiple workers can access shared memory through `SharedArrayBuffer`.

```javascript
const sharedBuffer = new SharedArrayBuffer(4);

const sharedArray = new Int32Array(sharedBuffer);

Atomics.store(sharedArray, 0, 100);

console.log(Atomics.load(sharedArray, 0));
```

A shared buffer can be passed to workers:

```javascript
worker.postMessage({
  sharedBuffer,
});
```

Worker:

```javascript
const { parentPort } = require("worker_threads");

parentPort.on("message", ({ sharedBuffer }) => {
  const sharedArray = new Int32Array(sharedBuffer);

  Atomics.add(sharedArray, 0, 10);

  parentPort.postMessage(Atomics.load(sharedArray, 0));
});
```

**Why use Atomics?**

When multiple workers access shared memory, simultaneous reads and writes can create race conditions.

Atomics provides synchronization operations for shared memory.

