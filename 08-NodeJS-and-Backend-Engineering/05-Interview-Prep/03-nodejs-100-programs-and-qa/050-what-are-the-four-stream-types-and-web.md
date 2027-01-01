# What are the four Stream types and Web Streams interoperability?

### 50. What are the four Stream types and Web Streams interoperability?

**Deep Dive:**
Node implements four classic stream base classes in `node:stream` alongside WHATWG Web Streams (`ReadableStream`, `WritableStream`, `TransformStream`) in `node:stream/web`:

1. **`Readable`:** Data producer (`fs.createReadStream`, `http.IncomingMessage`, `process.stdin`).
2. **`Writable`:** Data consumer (`fs.createWriteStream`, `http.ServerResponse`, `process.stdout`).
3. **`Duplex`:** Independent `Readable` + `Writable` sides sharing one object (`net.Socket`, `tls.TLSSocket`). Writing does not automatically feed reading; each side has its own internal buffer (`readableHighWaterMark` and `writableHighWaterMark`).
4. **`Transform`:** A `Duplex` stream where output is computed from input via `_transform(chunk, encoding, callback)` (`zlib.createGzip`, `crypto.createCipheriv`).

```javascript
// web-to-node-stream-interop.mjs
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import fs from "node:fs";

// Bridging WHATWG fetch() response.body (Web ReadableStream) into Node stream pipeline
export async function downloadToFile(url, destPath) {
  const response = await fetch(url);
  if (!response.ok || !response.body) {
    throw new Error(`HTTP ${response.status}`);
  }

  const nodeReadable = Readable.fromWeb(response.body);
  await pipeline(nodeReadable, fs.createWriteStream(destPath));
}

```

---

