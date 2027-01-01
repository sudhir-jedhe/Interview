# worker_threads vs cluster Architecture Comparison

### 68. `worker_threads` vs `cluster` Architecture Comparison

**Deep Dive:**
Both unlock multi-core hardware on a single host, but they operate at different OS isolation boundaries:

* **`node:cluster`:** Spawns separate OS processes via `child_process.fork()`. Each worker has its own PID, V8 isolate, libuv loop, and memory space. The primary process listens on the TCP socket and distributes incoming connections across workers (round-robin on Linux/macOS by default). Ideal for scaling stateless HTTP servers across CPU cores.
* **`node:worker_threads`:** Spawns lightweight OS threads inside the **same** process. Each thread runs an independent V8 isolate and event loop, but threads can exchange zero-copy `ArrayBuffer` transfers or share memory via `SharedArrayBuffer` + `Atomics`. Ideal for CPU-bound computation inside a single service.

---

