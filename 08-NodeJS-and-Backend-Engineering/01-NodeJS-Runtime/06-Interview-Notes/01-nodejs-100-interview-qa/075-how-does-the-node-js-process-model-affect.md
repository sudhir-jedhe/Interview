# How does the Node.js process model affect its scalability?

### 75. How does the Node.js process model affect its scalability?

The single-threaded execution model scales well horizontally for I/O-bound systems because each process has a low memory footprint (~30-50MB base). However, it does not scale vertically across multi-core CPUs without running multiple processes via clustering, container replication, or PM2.

---

