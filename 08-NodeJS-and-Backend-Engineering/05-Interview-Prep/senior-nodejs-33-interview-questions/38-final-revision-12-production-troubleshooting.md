# **Final revision – 12 production troubleshooting questions**

| #   | Topic                | Main technical concept                      |
| --- | -------------------- | ------------------------------------------- |
| 1   | Safe diagnostics     | CPU profiles, heap snapshots                |
| 2   | Headers already sent | Single response path                        |
| 3   | Work isolation       | Processes, workers, queues                  |
| 4   | Streaming endpoints  | Backpressure, pagination, limits            |
| 5   | Resilience patterns  | Circuit breakers, bulkheads, fallbacks      |
| 6   | Runtime bottlenecks  | Event loop, thread pool, DB pool            |
| 7   | Memory investigation | Leak vs cache vs GC pressure                |
| 8   | CPU hotspots         | Loops, ReDoS, serialization, polling        |
| 9   | Cache consistency    | HTTP headers, TTL, invalidation             |
| 10  | Slow APIs            | Distributed tracing and latency breakdown   |
| 11  | API abuse            | WAF, rate limits, validation, authorization |
| 12  | Middleware security  | Registration order and integration tests    |

## **Important senior-level follow-up questions**

These are particularly useful to practise after understanding the 12 answers:

1. What happens if a heap snapshot itself causes an out-of-memory error?
2. How do you prevent duplicate payment execution when a client retries after a timeout?
3. What happens if a streaming response fails after half the file has already been sent?
4. Can a circuit breaker incorrectly open because of client-side validation errors?
5. How do you detect connection-pool exhaustion across multiple application replicas?
6. How do you invalidate Redis cache entries when multiple services update the same customer?
7. How do you ensure authentication cannot be bypassed through an incorrectly mounted Express router?

**My recommendation:** Practise questions 2, 5, 6, 7, 10 and 12 particularly well. They test production debugging, architecture decisions and security reasoning rather than just Node.js definitions.
