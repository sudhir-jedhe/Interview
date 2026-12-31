# **6. Senior-Level Scenario: Build a Worker Pool**

Imagine a Node.js application receives 100 CPU-intensive jobs simultaneously.

Creating 100 workers for 100 jobs can create significant overhead.

Instead, create a fixed-size worker pool.

**Example: Four-worker pool**

**Incoming jobs**

100 requests

**Job Queue**

Waiting jobs

**Worker 1**

Processing

**Worker 2**

Processing

**Worker 3**

Processing

**Worker 4**

Processing

Four workers process jobs concurrently; remaining jobs wait in the queue.

### **Production worker pool considerations**

1. Limit the number of workers based on available CPU resources.
2. Queue incoming jobs when all workers are busy.
3. Handle worker crashes and restart workers when appropriate.
4. Implement job timeouts and cancellation.
5. Handle errors without crashing the entire application.
6. Track queue length and processing time.
7. Avoid transferring unnecessarily large amounts of data.
8. Shut down workers gracefully.

For production, you can use an existing worker-pool library such as Piscina rather than implementing all lifecycle and scheduling logic yourself.

### **Worker Threads vs Cluster vs Child Process**

| Feature       | Worker Threads                 | Cluster                          | Child Process              |
| ------------- | ------------------------------ | -------------------------------- | -------------------------- |
| Execution     | Separate threads               | Separate processes               | Separate processes         |
| Memory        | Can share memory explicitly    | Separate process memory          | Separate process memory    |
| Best for      | CPU-heavy JS                   | Scaling HTTP servers across CPUs | Isolated commands/services |
| Communication | Messages/shared memory         | IPC                              | IPC/stdin/stdout           |
| Overhead      | Generally lower than processes | Higher                           | Higher                     |

**Important senior interview distinction:**

- Use `Worker Threads` for CPU-intensive JavaScript.
- Use asynchronous I/O for database and network operations.
- Use `Cluster` or multiple application instances when you want to scale HTTP handling across CPU cores.
- Use job queues when tasks should run independently of the HTTP request lifecycle.

## **Final revision: Important interview questions**

| Topic                      | Key concept to remember                      |
| -------------------------- | -------------------------------------------- |
| JavaScript single-threaded | One main JS execution thread                 |
| Event loop                 | Coordinates asynchronous callbacks           |
| libuv                      | Native I/O and thread-pool coordination      |
| Thread pool                | Selected filesystem, DNS and crypto work     |
| Worker Threads             | Parallel JavaScript execution                |
| V8 isolate                 | Independent JavaScript execution environment |
| SharedArrayBuffer          | Shared memory between threads                |
| Atomics                    | Safe synchronization operations              |
| MessageChannel             | Communication through ports                  |
| Worker Pool                | Reuse workers and limit concurrency          |

**One important senior-level statement:** Node.js is single-threaded for normal JavaScript execution, not single-threaded in its entire runtime architecture. Its runtime uses native threads and operating-system asynchronous facilities, and Worker Threads allow application JavaScript itself to execute in parallel.
