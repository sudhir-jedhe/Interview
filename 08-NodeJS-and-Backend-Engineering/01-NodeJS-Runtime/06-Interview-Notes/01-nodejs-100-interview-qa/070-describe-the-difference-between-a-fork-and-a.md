# Describe the difference between a fork() and a spawn() process model

### 70. Describe the difference between a `fork()` and a `spawn()` process model

`spawn()` creates a generic operating system child process executing any binary. `fork()` is built specifically for Node.js scripts; it provisions a new V8 runtime and establishes a dedicated IPC channel between parent and child via file descriptor 3.

---

