# How do you prevent resource starvation in a Node.js application?

### 71. How do you prevent resource starvation in a Node.js application?

* Enforce strict request timeouts.
* Implement backpressure on streaming I/O to avoid exhausting heap buffers.
* Set concurrency limits on task pools using semaphores (e.g., `p-limit`).
* Implement rate limiters and payload size caps (`body-parser` limits).

---

