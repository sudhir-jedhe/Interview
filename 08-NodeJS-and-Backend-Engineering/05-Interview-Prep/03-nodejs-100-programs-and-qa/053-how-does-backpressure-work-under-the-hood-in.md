# How does Backpressure work under the hood in Node.js streams?

### 53. How does Backpressure work under the hood in Node.js streams?

**Deep Dive:**
Backpressure prevents a fast producer (e.g., NVMe disk read at 2 GB/s) from overwhelming a slow consumer (e.g., mobile HTTP client at 500 KB/s):

1. Every `Writable` maintains an internal write buffer with a threshold defined by `highWaterMark` (default **16 KB** for byte streams, **16 objects** for `objectMode`).
2. When `writable.write(chunk)` is called, if the buffered byte count reaches or exceeds `highWaterMark`, `.write()` still accepts the chunk into memory but returns **`false`**.
3. The producer must pause (`readable.pause()`) until the consumer flushes its underlying OS socket/file buffer below `highWaterMark` and emits the **`'drain'`** event.

```javascript
// manual-backpressure-generator.mjs
import { once } from "node:events";
import fs from "node:fs";

export async function writeRecordsWithBackpressure(filePath, totalRecords) {
  const stream = fs.createWriteStream(filePath);

  for (let i = 0; i < totalRecords; i++) {
    const line = JSON.stringify({ id: i, ts: Date.now() }) + "\n";
    const canContinue = stream.write(line);

    if (!canContinue) {
      // Internal buffer reached highWaterMark; suspend loop until kernel drains buffer
      await once(stream, "drain");
    }
  }

  stream.end();
  await once(stream, "finish");
}

```

---

