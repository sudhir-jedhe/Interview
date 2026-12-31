# `SharedArrayBuffer` & `Atomics` — True Multi-Threading in JS

> Share **zero-copy raw memory** between main thread and Web Workers (or Node `worker_threads`) with atomic, race-free operations.

---

## 1. Why `Atomics` Is Required

Without synchronization, two threads running `arr[0]++` simultaneously can **overwrite each other's increment** (lost update race condition). `Atomics` guarantees hardware-level atomic read-modify-write ops and thread signaling (`wait` / `notify`).

```js
// Shared 4-byte Int32 counter across threads
const sab = new SharedArrayBuffer(4);
const counter = new Int32Array(sab);

Atomics.add(counter, 0, 1);        // thread-safe increment
const val = Atomics.load(counter, 0); // guaranteed fresh read
console.log(val); // 1
```

## 2. Browser Security Requirement (COOP + COEP)
After Spectre mitigations, browsers **disable `SharedArrayBuffer`** unless the page is **cross-origin isolated** via HTTP headers:
```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```
Verify in DevTools Console: `window.crossOriginIsolated === true`.

## 3. Self-Check Question
### Q1. Why can't you call `Atomics.wait()` on the browser's main UI thread?
<details><summary>Show Answer</summary>

`Atomics.wait()` **synchronously blocks** the calling thread until notified—blocking the main thread would freeze the entire browser tab, so browsers throw a `TypeError`. Use it inside Workers, or use `Atomics.waitAsync()` on the main thread.
</details>
