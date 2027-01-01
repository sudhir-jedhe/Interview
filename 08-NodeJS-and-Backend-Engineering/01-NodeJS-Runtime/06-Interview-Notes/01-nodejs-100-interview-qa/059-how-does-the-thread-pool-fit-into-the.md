# How does the thread pool fit into the Node.js architecture?

### 59. How does the thread pool fit into the Node.js architecture?

The libuv thread pool handles CPU-bound or blocking operations that the operating system cannot perform asynchronously at the kernel level. By default, it consists of 4 threads (configurable up to 1024 via the `UV_THREADPOOL_SIZE` environment variable). It handles:

* `fs` operations (file system).
* `crypto` operations (e.g., `pbkdf2`, `randomBytes`).
* `zlib` compression.
* `dns.lookup()`.

---

