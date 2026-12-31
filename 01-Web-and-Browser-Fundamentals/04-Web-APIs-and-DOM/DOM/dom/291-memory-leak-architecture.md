# Memory Leak Architecture

```text
DOM Node
    ↓
Referenced by JS
    ↓
Removed from DOM
    ↓
Still Referenced
    ↓
Garbage Collector
Cannot Free Memory
    ↓
Memory Leak
```

The root cause of nearly every DOM memory leak is:

```text
Unwanted References
```

---

