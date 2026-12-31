# Question 95: Why should WeakRef and FinalizationRegistry not be used for deterministic res

### Question 95: Why should `WeakRef` and `FinalizationRegistry` not be used for deterministic resource cleanup?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** JavaScript garbage collection timing is intentionally non-deterministic and engines do not guarantee when—or even if—an unreachable object will be collected, making `WeakRef` and `FinalizationRegistry` unsafe for closing files, sockets, or locks.
- **Detailed Explanation:**
- Engines optimize GC heuristics dynamically; an object may linger in memory long after becoming unreachable, or the process/tab may exit before finalizers run.
- Use `WeakRef` and `FinalizationRegistry` strictly for **opportunistic** memory optimizations (such as secondary caches), never for correctness-critical teardown.

- **Example:**

```javascript
const registry = new FinalizationRegistry((heldValue) => {
  console.log(`Opportunistic cleanup for ${heldValue}`);
});

let obj = { data: "large" };
registry.register(obj, "cache-entry-1");
obj = null; // Eligible for GC, but callback timing is NOT guaranteed
```

- **GC Principle:** Always manage critical resources via explicit lifecycle methods (`close()`, `dispose()`, `try/finally`, or Explicit Resource Management `using`).

---

