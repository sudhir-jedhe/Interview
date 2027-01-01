# Why is Node.js considered single-threaded, and how does the event loop handle async operat

### 3. Why is Node.js considered single-threaded, and how does the event loop handle async operations?

Node.js executes user code on a **single main execution thread** (one call stack). It achieves high concurrency by delegating blocking tasks (file I/O, DNS, crypto, compression) to **libuv**, which manages an underlying worker thread pool (default 4 threads) and system-level asynchronous non-blocking kernel primitives (e.g., `epoll` on Linux, `kqueue` on macOS). Once background work completes, libuv delivers the callback to the event loop's task queue.

```javascript
const fs = require('fs');

console.log('1: Main thread starts');

// Handled asynchronously in libuv's thread pool
fs.readFile(__filename, () => {
  console.log('3: I/O finished, callback run by event loop');
});

console.log('2: Main thread continues without blocking');

```

---

