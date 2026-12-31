# `ArrayBuffer`, `TypedArray` & `DataView` — Binary Data in JS

> Work directly with raw bytes for files, WebSockets, WebGL, Canvas pixels, audio, crypto, and high-throughput numeric algorithms.

---

## 1. Mental Model

```text
ArrayBuffer (raw fixed-length bytes — cannot read/write directly!)
   ├── TypedArray view  (`Uint8Array`, `Int32Array`, `Float64Array`) — fast, platform endianness
   └── DataView         (mixed types + explicit big/little-endian control for binary protocols)
```

## 2. Runnable Example

```js
const buf = new ArrayBuffer(8); // 8 raw bytes (zero-initialized)

const bytes = new Uint8Array(buf);
bytes[0] = 0xff;

const view = new DataView(buf);
view.setInt16(2, 1024, false); // big-endian at byte offset 2
console.log(bytes[0], view.getInt16(2, false)); // 255 1024

// Zero-copy slice vs copy:
const sub = bytes.subarray(0, 4); // shares underlying ArrayBuffer!
const copy = bytes.slice(0, 4);   // allocates a NEW ArrayBuffer
```

## 3. Self-Check Question
### Q1. `typedArr.subarray(0, 4)` vs `typedArr.slice(0, 4)` — which allocates new memory?
<details><summary>Show Answer</summary>

`slice()` copies into a **new** `ArrayBuffer`. `subarray()` creates a **zero-copy view** over the exact same underlying buffer (mutating one mutates the other!).
</details>
