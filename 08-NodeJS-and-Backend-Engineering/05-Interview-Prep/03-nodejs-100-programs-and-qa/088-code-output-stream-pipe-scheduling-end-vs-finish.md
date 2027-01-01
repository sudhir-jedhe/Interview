# Code Output: Stream .pipe() Scheduling, 'end' vs 'finish' Lifecycle

### 88. Code Output: Stream `.pipe()` Scheduling, `'end'` vs `'finish'` Lifecycle

**Code:**

```javascript
import { Readable, Writable } from "node:stream";

const readable = Readable.from(["a", "b"]);
const writable = new Writable({
  write(chunk, _enc, cb) {
    console.log("chunk:", chunk.toString());
    cb();
  },
});

console.log("start");
readable.pipe(writable);
readable.on("end", () => console.log("end"));
writable.on("finish", () => console.log("done"));
console.log("sync after pipe");

```

**Exact Output:**

```text
start
sync after pipe
chunk: a
chunk: b
end
done

```

**Execution Trace:**

1. `console.log("start")` and `console.log("sync after pipe")` execute synchronously before `Readable.from` begins emitting chunks asynchronously on subsequent ticks.
2. `readable` emits `"a"` and `"b"` into `writable._write()`, printing **`chunk: a`** and **`chunk: b`**.
3. Once `readable` exhausts its iterable source, it emits **`'end'`** (signaling no more data will be read) and calls `writable.end()`.
4. After `writable` flushes all buffered writes, it emits **`'finish'`**, printing **`done`**.

---

