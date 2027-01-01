# Building Custom Transform Streams with _transform and _flush

### 52. Building Custom `Transform` Streams with `_transform` and `_flush`

**Deep Dive:**
When implementing a custom `Transform` stream, network or disk chunk boundaries rarely align with logical record boundaries (e.g., a newline `\n` can split across two TCP packets). You must buffer trailing partial fragments in `_transform` and emit the final remainder inside `_flush(callback)` before the stream signals `'end'`.

```javascript
// ndjson-parser-transform.mjs
import { Transform } from "node:stream";

export class NdjsonParser extends Transform {
  #remainder = "";

  constructor() {
    super({ readableObjectMode: true });
  }

  _transform(chunk, _encoding, callback) {
    const text = this.#remainder + chunk.toString("utf8");
    const lines = text.split("\n");
    this.#remainder = lines.pop() ?? "";

    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        this.push(JSON.parse(line));
      } catch (err) {
        return callback(err);
      }
    }
    callback();
  }

  _flush(callback) {
    if (this.#remainder.trim()) {
      try {
        this.push(JSON.parse(this.#remainder));
      } catch (err) {
        return callback(err);
      }
    }
    callback();
  }
}

```

---

