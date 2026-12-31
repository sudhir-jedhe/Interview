# Why does garbage collection not clean everything instantly?

#### 29. Why does garbage collection not clean everything instantly?

Modern JavaScript engines use a **Mark-and-Sweep** garbage collection algorithm.

GC cycles run periodically and non-deterministically to avoid locking the main thread. Running garbage collection after every single object allocation would destroy application performance and frame rates, so the runtime batches garbage sweeps based on heap size metrics.

```text
 ┌────────────────────────────────────────────────────────┐
 │                     ROOT OBJECT                        │
 └───────────────────────────┬────────────────────────────┘
                             │
            ┌────────────────┴────────────────┐
            ▼                                 ▼
   [Reachable Node A]               [Reachable Node B]
            │
            ▼
   [Reachable Node C]               [Unreachable Node D] ──► (Swept during next GC)

```

---

