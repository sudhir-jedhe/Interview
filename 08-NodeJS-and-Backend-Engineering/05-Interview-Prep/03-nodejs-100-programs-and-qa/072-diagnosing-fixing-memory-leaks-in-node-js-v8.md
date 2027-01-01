# Diagnosing & Fixing Memory Leaks in Node.js (V8 Heap & Native Off-Heap)

### 72. Diagnosing & Fixing Memory Leaks in Node.js (V8 Heap & Native Off-Heap)

**Deep Dive:**
Memory leaks in long-lived Node services occur when references prevent V8's Mark-Sweep-Compact collector from reclaiming unreachable objects, or when native C++ bindings (`Buffer`, `zlib`, `sharp`) allocate off-heap memory (`external` / `arrayBuffers` in `process.memoryUsage()`).

* **Common Leak Vectors:**

1. Unbounded in-memory `Map`/`Set` caches lacking TTL or LRU eviction.
2. Closures inside long-lived callbacks capturing large parent request/response objects.
3. Unremoved `EventEmitter` listeners on global singletons.
4. Un-cleared `setInterval` timers retaining closure references.

* **Three-Snapshot Heap Comparison:** Take a V8 heap snapshot (`v8.writeHeapSnapshot()`) at baseline, run load, trigger GC (`global.gc()` with `--expose-gc`), and take a second and third snapshot. Comparing objects allocated between Snapshot 1 and Snapshot 2 that still survive in Snapshot 3 isolates true leaks from normal warm caches.

```javascript
// bounded-ttl-cache.mjs
import v8 from "node:v8";

export class BoundedTtlCache {
  #maxEntries;
  #ttlMs;
  #store = new Map();

  constructor({ maxEntries = 1000, ttlMs = 60_000 } = {}) {
    this.#maxEntries = maxEntries;
    this.#ttlMs = ttlMs;
  }

  get(key) {
    const entry = this.#store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.#store.delete(key);
      return undefined;
    }
    // Refresh insertion order for LRU behavior
    this.#store.delete(key);
    this.#store.set(key, entry);
    return entry.value;
  }

  set(key, value) {
    if (this.#store.has(key)) this.#store.delete(key);
    else if (this.#store.size >= this.#maxEntries) {
      const oldestKey = this.#store.keys().next().value;
      this.#store.delete(oldestKey);
    }
    this.#store.set(key, { value, expiresAt: Date.now() + this.#ttlMs });
  }
}

export function captureHeapSnapshot() {
  const filename = v8.writeHeapSnapshot();
  console.log("Wrote V8 heap snapshot to:", filename);
}

```

---

