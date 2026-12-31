# Node.js Runtime, Streams & Concurrency — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Golden Rule: Never Block the Event Loop
Avoid synchronous `*Sync` fs calls, giant `JSON.parse`, catastrophic regexes, and heavy crypto on the main thread. Offload CPU-bound work to **`worker_threads`** or background job queues.

## 2. Streams Over `readFile`
For large files (CSV/video/logs), use **`stream.pipeline(read, transform, write)`** for constant memory usage and automatic **backpressure** handling.
