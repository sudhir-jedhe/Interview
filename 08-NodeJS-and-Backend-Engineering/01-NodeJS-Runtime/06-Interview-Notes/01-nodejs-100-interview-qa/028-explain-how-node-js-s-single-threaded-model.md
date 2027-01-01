# Explain how Node.js's single-threaded model handles multiple requests

### 28. Explain how Node.js's single-threaded model handles multiple requests

Node.js uses non-blocking event-driven I/O. When a client connects, the thread accepts it and sets up listeners. If database queries or file reads are needed, Node offloads the underlying operations to the kernel or libuv thread pool. The single main thread immediately accepts the next incoming request. Once an operation completes, its callback joins the queue to finish generating the response.

---

