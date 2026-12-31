# Question 94: Why do SharedArrayBuffer and Atomics require a different mental model from or

### Question 94: Why do `SharedArrayBuffer` and `Atomics` require a different mental model from ordinary JavaScript object access?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `SharedArrayBuffer` allows multiple threads/workers to read and write the exact same underlying bytes concurrently, introducing data races and memory-reordering hazards that require `Atomics` operations for synchronization.
- **Detailed Explanation:**
- Ordinary JavaScript guarantees run-to-completion isolation on a single thread. With `SharedArrayBuffer`, non-atomic increments (`view[0]++`) can lose updates across threads.
- `Atomics.add()`, `Atomics.load()`, `Atomics.store()`, `Atomics.compareExchange()`, and `Atomics.wait()`/`Atomics.notify()` enforce atomic read-modify-write guarantees and memory barriers.

- **Example:**

```javascript
const sab = new SharedArrayBuffer(4);
const int32 = new Int32Array(sab);

Atomics.add(int32, 0, 1); // Thread-safe atomic increment
console.log(Atomics.load(int32, 0)); // 1
```

- **Browser Security Context:** Due to Spectre-class side-channel risks, browsers expose `SharedArrayBuffer` only in **cross-origin isolated** contexts (`Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`).

---

