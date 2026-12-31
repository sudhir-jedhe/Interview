# Typical Root Causes I Find

| Leak Source        | What I Check                             |
| ------------------ | ---------------------------------------- |
| Detached DOM Nodes | Heap Snapshot → Detached Elements        |
| Event Listeners    | Missing `removeEventListener`            |
| Closures           | Large captured objects                   |
| Timers             | Missing `clearInterval` / `clearTimeout` |
| Fetch Calls        | Missing `AbortController`                |
| WebSockets         | Missing `close()`                        |
| Observers          | Missing `disconnect()`                   |
| Global Caches      | Unbounded growth                         |

These patterns are consistently identified in memory leak investigations and DevTools guidance.

---

