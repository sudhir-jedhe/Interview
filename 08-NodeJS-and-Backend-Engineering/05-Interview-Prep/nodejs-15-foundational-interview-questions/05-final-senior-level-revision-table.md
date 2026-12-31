# **Final senior-level revision table**

| Question                  | Most important point to remember                                        |
| ------------------------- | ----------------------------------------------------------------------- |
| `beforeExit` vs `exit`    | Only `beforeExit` can schedule additional asynchronous work             |
| Promise vs Callback       | Promise provides standardized chaining and rejection handling           |
| async/await               | Syntax built on Promises; does not block the main thread while awaiting |
| HTTP vs HTTPS             | HTTPS adds TLS encryption and authentication                            |
| `process.env` vs `.env`   | Runtime environment object vs configuration file                        |
| Child processes           | Separate processes for commands and workload isolation                  |
| Cluster vs Worker Threads | Processes for scaling; threads for CPU-intensive JavaScript             |
| Middleware                | Request-response pipeline and execution order                           |
| EventEmitter              | In-process event communication                                          |
| Security                  | Defense in depth                                                        |
| `require.cache`           | CommonJS module caching                                                 |
| nextTick vs Promise       | Separate queues with different scheduling priorities                    |

## **Five additional questions I recommend preparing**

1. What is the difference between `uncaughtException` and `unhandledRejection`?
2. What happens if an EventEmitter has too many listeners?
3. How do you implement centralized error handling in Express?
4. How do you prevent memory leaks in a long-running Node.js application?
5. How would you design a scalable Node.js API for a banking application?

These five questions are particularly useful for moving from basic Node.js knowledge to senior-level production troubleshooting and architecture discussions.

