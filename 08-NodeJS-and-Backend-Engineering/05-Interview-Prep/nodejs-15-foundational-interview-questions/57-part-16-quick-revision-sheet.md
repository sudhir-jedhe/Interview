# **Part 16 – Quick revision sheet**

| #   | Question                 | Key concept                                         |
| --- | ------------------------ | --------------------------------------------------- |
| 1   | Streams                  | Chunk-based processing, four stream types.          |
| 2   | Buffer                   | Binary data in memory.                              |
| 3   | Event Loop               | Phases, libuv and asynchronous I/O.                 |
| 4   | Worker Threads           | CPU-intensive operations.                           |
| 5   | Async/await vs Promises  | Asynchronous programming and error handling.        |
| 6   | Unhandled rejections     | Process-level error handling and graceful shutdown. |
| 7   | CPU optimization         | Profiling, Worker Threads and queues.               |
| 8   | Clustering               | Multiple Node.js processes.                         |
| 9   | nextTick vs setImmediate | Next-tick queue vs Check phase.                     |
| 10  | Backpressure             | Managing producer and consumer speed.               |
| 11  | Memory leaks             | Heap snapshots and retained objects.                |
| 12  | EventEmitter             | In-process event communication.                     |
| 13  | Performance optimization | Profiling, caching and database optimization.       |
| 14  | High concurrency         | Non-blocking I/O, pooling and horizontal scaling.   |

## **Senior-level interview practice**

These five questions are especially important because they combine several concepts from this part.

**Knowledge check**

0 / 5 answered

**1. A Node.js API processes a 1 GB file. Which approach helps prevent loading the entire file into memory?**

readFileSync()

Streams

JSON.stringify()

setTimeout()

**2. A CPU-intensive calculation blocks all other requests in a Node.js process. What is the best approach?**

More Promises

Worker Threads

process.nextTick()

EventEmitter

**3. What happens when writable.write(chunk) returns false?**

The data is rejected

The stream is closed

Wait for drain before writing more

The process exits

**4. Which issue can recursive process.nextTick() calls cause?**

Database deadlocks

Event Loop starvation

Memory encryption

Automatic clustering

**5. You have multiple Node.js instances behind a load balancer. Where should shared session data be stored?**

A local global variable

Each process's memory

A shared session store such as Redis

A closure

Submit answers

**Preparation tip:** For a senior Node.js interview, pay particular attention to Event Loop internals, Worker Threads versus Cluster, stream backpressure, memory-leak debugging and high-concurrency handling. These topics often lead to deeper production troubleshooting questions.
