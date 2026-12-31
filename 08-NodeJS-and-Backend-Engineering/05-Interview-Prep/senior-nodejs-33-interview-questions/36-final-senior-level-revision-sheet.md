# **Final senior-level revision sheet**

| #   | Topic                         | What the interviewer expects                  |
| --- | ----------------------------- | --------------------------------------------- |
| 1   | Cluster vs Worker Threads     | Process scaling vs CPU-heavy work             |
| 2   | Event-loop blocking           | Detection, profiling and remediation          |
| 3   | Memory leaks                  | Heap snapshots and retained references        |
| 4   | Production metrics            | Latency, traffic, errors, saturation          |
| 5   | Backpressure                  | `write()`, `drain`, `pipeline()`              |
| 6   | Graceful shutdown             | SIGTERM, readiness and connection draining    |
| 7   | Zero-downtime deployment      | Rolling, blue-green and canary                |
| 8   | Retries and timeouts          | Backoff, jitter and circuit breakers          |
| 9   | Process vs thread concurrency | Isolation, memory and parallelism             |
| 10  | Node.js security              | Secrets, headers, validation and dependencies |
| 11  | Configuration management      | 12-factor principles                          |
| 12  | Node.js monorepo              | Workspaces, package boundaries and CI/CD      |

## **Senior Node.js mock interview – Production incident**

**Scenario: Banking application under heavy traffic**

Senior level

Your Node.js banking application is deployed with four instances behind a load balancer.

Suddenly, you observe:

- API p99 latency increases from 300 ms to 8 seconds.
- CPU utilization reaches 95%.
- Memory usage continuously increases.
- Payment service calls start timing out.
- Clients retry failed requests, increasing traffic further.

**How would you investigate and resolve this production incident?**

Your answer should cover:

1. How you identify event-loop blocking.
2. How you investigate memory leaks.
3. How you isolate CPU-intensive tasks.
4. How you prevent retry storms.
5. How you protect payment operations from duplicates.
6. How you deploy a fix without downtime.
7. Which metrics you monitor after deployment.

Submit my interview answer

