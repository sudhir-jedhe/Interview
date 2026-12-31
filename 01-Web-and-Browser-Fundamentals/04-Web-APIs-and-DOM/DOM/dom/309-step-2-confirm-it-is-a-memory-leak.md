# Step 2: Confirm It Is a Memory Leak

Open:

```text
Chrome DevTools
→ Performance Monitor
```

Watch:

```text
JS Heap Size
DOM Node Count
Event Listener Count
```

Expected:

```text
Memory goes up
↓
GC runs
↓
Memory drops
```

Leak:

```text
Memory goes up
↓
GC runs
↓
Memory stays high
↓
Repeats forever
```

This indicates objects are still reachable and cannot be garbage collected.

---

