# Step 1: Reproduce the Problem

First, I want a deterministic reproduction.

```text
Home
↓
Dashboard
↓
Settings
↓
Back
↓
Repeat 20-50 Times
```

I'm looking for:

```text
Memory Increase
DOM Node Increase
Listener Increase
```

that never returns to baseline.

A common indicator is memory continuing to grow after components mount and unmount repeatedly.

---

