# Blocking vs Non-Blocking I/O & Hidden CPU Blocking

### 10. Blocking vs Non-Blocking I/O & Hidden CPU Blocking

**Deep Dive:**

* **Blocking I/O (`*Sync`):** Invokes the OS syscall directly on the main thread, halting V8 and libuv until the kernel returns.
* **Non-Blocking I/O:** Submits the request to libuv and immediately pops the frame from the call stack.
* **Hidden Blocking:** Even with 100% async I/O, synchronous CPU operations on the main thread (`JSON.parse` on a 50MB payload, `zlib.gzipSync`, catastrophic regex backtracking, or large `for` loops) block the event loop identically to `fs.readFileSync`.

```javascript
// safe-json-parse.mjs — Guarding against payload-size CPU blocking
import { Readable } from "node:stream";

async function parseJsonWithLimit(readableStream, maxBytes = 1024 * 1024) {
  let received = 0;
  const chunks = [];

  for await (const chunk of readableStream) {
    received += chunk.length;
    if (received > maxBytes) {
      readableStream.destroy();
      throw new RangeError(`Payload exceeds ${maxBytes} bytes limit`);
    }
    chunks.push(chunk);
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

```

---

