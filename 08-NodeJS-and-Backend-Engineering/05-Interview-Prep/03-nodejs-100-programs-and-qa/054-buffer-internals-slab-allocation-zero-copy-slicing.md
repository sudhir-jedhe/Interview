# Buffer Internals, Slab Allocation & Zero-Copy Slicing

### 54. `Buffer` Internals, Slab Allocation & Zero-Copy Slicing

**Deep Dive:**
`Buffer` instances allocate raw memory **outside** the V8 heap (tracked under `process.memoryUsage().external` / `arrayBuffers`).

* **8KB Slab Allocator:** Calling `Buffer.allocUnsafe(size)` for sizes `< 4096` bytes slices from a pre-allocated internal 8KB slab pool (`Buffer.poolSize = 8192`), avoiding expensive C++ `malloc()` syscalls per small allocation. Because `allocUnsafe` does not zero-fill memory, it can expose stale heap/slab bytes if exposed to clients before overwriting—always use `Buffer.alloc(size)` for untrusted buffers.
* **Shared Memory Views:** `buf.subarray(start, end)` creates a zero-copy view over the exact same underlying `ArrayBuffer`; mutating the slice mutates the parent buffer.

```javascript
// buffer-slab-and-views.mjs
// Safe zero-initialized allocation
const secureBuf = Buffer.alloc(16);

// Zero-copy view sharing underlying memory
const original = Buffer.from("Header:Payload", "utf8");
const headerView = original.subarray(0, 6);
headerView.write("HEADER");

console.log(original.toString("utf8")); // "HEADER:Payload"

```

---

