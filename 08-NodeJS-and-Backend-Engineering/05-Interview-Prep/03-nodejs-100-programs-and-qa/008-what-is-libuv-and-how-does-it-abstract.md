# What is libuv and how does it abstract OS I/O?

### 8. What is libuv and how does it abstract OS I/O?

**Deep Dive:**
libuv is a multi-platform C library originally written for Node.js to unify asynchronous I/O across operating systems:

* **Linux:** Uses `epoll` (O(1) event notification) and, in newer kernels/libuv builds, `io_uring` for true async file operations.
* **macOS / BSD:** Uses `kqueue`.
* **Windows:** Uses **IOCP** (I/O Completion Ports).

Because POSIX filesystems historically lacked uniform non-blocking file read notifications across OSs, libuv routes file system calls through its user-space worker thread pool while keeping network sockets on kernel-level async polling.

---

