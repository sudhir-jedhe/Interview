# Problem Statement

To limit concurrent asynchronous executions to a specific batch size, there are two common approaches:

1. **Chunking / Rigid Batching:** Process tasks in distinct chunks (e.g., $N$ tasks at once, wait until all $N$ finish, then process the next $N$).
2. **Sliding Window / Worker Pool:** Maintain exactly $N$ active tasks at all times. As soon as any single task finishes, the next task from the queue starts immediately.

The **Sliding Window** approach is almost always preferred in production because it prevents a single slow task from holding back the entire batch.

---

