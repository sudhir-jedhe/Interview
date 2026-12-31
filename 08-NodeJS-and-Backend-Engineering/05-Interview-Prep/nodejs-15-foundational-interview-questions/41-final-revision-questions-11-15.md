# **Final revision: Questions 11–15**

| Question                       | Important concepts                                                      |
| ------------------------------ | ----------------------------------------------------------------------- |
| 11. Microservices architecture | API Gateway, REST/gRPC, Kafka, service discovery, observability.        |
| 12. Performance debugging      | CPU profiling, heap snapshots, event-loop delay, database optimization. |
| 13. Real-time analytics        | Event streaming, Redis, Socket.IO, aggregation and throttling.          |
| 14. Distributed transactions   | Saga, orchestration, choreography, Outbox, compensation.                |
| 15. Fault tolerance            | Retry, timeout, circuit breaker, health checks, redundancy.             |

## **Senior-level follow-up questions**

Try answering these without looking at the explanations:

**Scenario practice**

1 / 5

## **Your Account Service is down. Should Payment Service continue accepting transfers?**

**Expected answer**\
Not if account validation or ledger operations are required. It should fail safely or keep the transfer in a clearly defined pending state. It must not report success without confirmation.

Reveal answerNext question

**My recommendation for the interview:** Give a 2–3 minute architecture explanation first, then discuss one real failure scenario and how you would recover from it. This is much stronger than simply listing technologies.

