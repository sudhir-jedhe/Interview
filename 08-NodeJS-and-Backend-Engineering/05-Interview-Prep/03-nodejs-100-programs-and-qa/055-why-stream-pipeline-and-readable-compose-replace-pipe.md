# Why stream.pipeline() and Readable.compose() replace .pipe()

### 55. Why `stream.pipeline()` and `Readable.compose()` replace `.pipe()`

**Deep Dive:**
Classic `readable.pipe(transform).pipe(writable)` has two major flaws in production:

1. **No Error Forwarding:** An `'error'` emitted on `readable` or `transform` does not propagate to `writable`, causing unhandled error crashes.
2. **Resource Leaks:** If `writable` closes early (e.g., an HTTP client aborts mid-download), `readable` stays open and leaks file descriptors.

`stream.promises.pipeline()` binds error and close listeners across every stage in the chain, destroys all upstream/downstream streams on any failure, and supports `AbortSignal` cancellation.

```javascript
// pipeline-with-abort.mjs
import { pipeline } from "node:stream/promises";
import { Readable, Transform } from "node:stream";

const ac = new AbortController();
setTimeout(() => ac.abort(new Error("Stream timed out")), 100);

const slowSource = Readable.from(
  (async function* () {
    for (let i = 0; i < 10; i++) {
      await new Promise((r) => setTimeout(r, 30));
      yield `chunk-${i}\n`;
    }
  })()
);

try {
  await pipeline(
    slowSource,
    new Transform({
      transform(chunk, _enc, cb) {
        cb(null, chunk.toString().toUpperCase());
      },
    }),
    process.stdout,
    { signal: ac.signal }
  );
} catch (err) {
  console.error("Pipeline cleanly aborted:", err.message);
}

```

---

