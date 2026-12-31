# **Part 7: Quick Revision – Important Differences**

| Interview topic           | Key point to remember                            |
| ------------------------- | ------------------------------------------------ |
| EventEmitter              | In-process publish-subscribe mechanism           |
| Cluster                   | Multiple Node.js processes                       |
| Thread pool               | Libuv manages certain asynchronous operations    |
| WASI                      | Standard interface for WebAssembly system access |
| Worker Threads            | Parallel JavaScript execution using threads      |
| `performance.now()`       | Measures elapsed time                            |
| `monitorEventLoopDelay()` | Measures event-loop scheduling delay             |
| `eventLoopUtilization()`  | Measures event-loop activity                     |
| p95 / p99                 | Tail latency measurements                        |

## **Mock interview – Senior Node.js Developer**

Let's test the most important concepts with a realistic production scenario.

**Production scenario**

Senior level

Your Node.js banking application has eight CPU cores.

It receives a high volume of API requests. One endpoint generates large PDF financial statements, while other endpoints handle login, account balances and transaction history.

During PDF generation, the other APIs become slow.

**How would you redesign this architecture?**

Cover these points in your answer:

1. Would you use Cluster or Worker Threads?
2. How would you prevent PDF generation from blocking API requests?
3. Would you implement a worker pool?
4. How would you manage task queues and failures?
5. Which performance metrics would you monitor?

Evaluate my answer

