# What are Streams in Node.js and why are they critical for scalability?

### 49. What are Streams in Node.js and why are they critical for scalability?

**Deep Dive:**
Streams are composable abstractions over sequential I/O (`EventEmitter` subclasses) that process data in discrete chunks (`Buffer` or JS objects in `objectMode`) rather than buffering entire payloads on the V8 heap.

* **V8 Heap Ceiling:** V8 enforces a default heap limit (~2GB–4GB on 64-bit systems) and a maximum single `Buffer` size (`buffer.constants.MAX_LENGTH`, ~4GB). Reading a 2GB export via `fs.readFile` spikes RSS memory and triggers prolonged GC stop-the-world pauses, whereas streaming keeps memory footprint flat (~16KB–64KB buffer windows) regardless of file size.

```javascript
// stream-memory-footprint.mjs
import fs from "node:fs";
import { pipeline } from "node:stream/promises";
import { createBrotliCompress } from "node:zlib";

// Compresses multi-gigabyte files with constant ~64KB memory footprint
export async function compressLargeAsset(inputPath, outputPath) {
  await pipeline(
    fs.createReadStream(inputPath, { highWaterMark: 64 * 1024 }),
    createBrotliCompress(),
    fs.createWriteStream(outputPath)
  );
}

```

---

