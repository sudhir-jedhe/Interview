# What is the purpose of the libuv library?

### 35. What is the purpose of the `libuv` library?

`libuv` is a C library providing the multiplatform asynchronous I/O engine behind Node.js. It encapsulates:

* Cross-platform event loop abstractions (`epoll`, `kqueue`, IOCP).
* File system operations.
* DNS lookups and network sockets.
* Thread pool management for offloading non-asynchronous OS primitives.

---

