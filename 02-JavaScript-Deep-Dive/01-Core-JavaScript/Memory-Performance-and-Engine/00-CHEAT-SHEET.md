# JS Engine (V8), Memory, GC, Perf & CORS — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Common JS Memory Leaks
- Forgotten `setInterval` / `setTimeout` or DOM event listeners
- Detached DOM nodes still referenced by arrays/closures
- Accidental global variables (missing `let`/`const` in sloppy mode)
- Unbounded in-memory caches (`Map` without LRU/size cap or `WeakMap`)

## 2. CORS Preflight Rule
Simple requests (`GET`/`POST` with safe headers) skip preflight. Custom headers (`Authorization`, `Content-Type: application/json`) or `PUT`/`DELETE` trigger an **`OPTIONS` preflight** check.
