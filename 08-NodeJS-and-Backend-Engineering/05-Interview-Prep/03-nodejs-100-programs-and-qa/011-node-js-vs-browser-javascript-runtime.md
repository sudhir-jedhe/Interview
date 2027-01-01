# Node.js vs Browser JavaScript Runtime

### 11. Node.js vs Browser JavaScript Runtime

**Deep Dive:**
Both execute ECMAScript via engines like V8, but their **Host Environments** expose completely different Web APIs vs Node APIs:

* **Security Boundary:** Browsers sandbox JS inside an origin (CORS, no raw filesystem, no raw TCP sockets). Node.js runs with full OS user privileges (raw sockets, filesystem, child processes).
* **Binary Data:** Browsers rely on `ArrayBuffer` and `Uint8Array`; Node provides `Buffer` (a subclass of `Uint8Array` backed by Node's slab allocator for fast small-buffer allocations).
* **Globals:** Browsers expose `window`, `document`, `localStorage`; Node exposes `process`, `Buffer`, and `global` (with `globalThis` standardized across both).

---

