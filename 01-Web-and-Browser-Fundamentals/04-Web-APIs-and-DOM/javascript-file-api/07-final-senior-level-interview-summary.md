# **Final senior-level interview summary**

| Question               | Core concept to demonstrate                 |
| ---------------------- | ------------------------------------------- |
| 1. Three workers       | Bounded concurrency                         |
| 2. UUID                | Stable identity                             |
| 3. Duplicate chunks    | Atomic scheduling and idempotency           |
| 4. Lost response       | At-least-once delivery and retry safety     |
| 5. Cancellation        | Explicit lifecycle states                   |
| 6. Component unmount   | Resource cleanup and ownership              |
| 7. Browser refresh     | Persistence and recovery                    |
| 8. 10 GB video         | Streaming and multipart storage             |
| 9. Progress            | Byte-based accounting                       |
| 10. Multiple instances | Stateless services and shared durable state |

## **Five follow-up questions an interviewer may ask**

1. What happens if the user cancels while the server is finalizing the upload?
2. How do you prevent a malicious user from claiming another user's upload session?
3. How do you verify that all chunks belong to the same original file?
4. What happens if the backend crashes halfway through finalization?
5. How do you guarantee that a completed upload is not processed twice?

**The central senior-level principle:** Design uploads around failure recovery, idempotency, resource limits, and durable state—not around the happy path of sending a file successfully.

These five questions go deeper into **distributed systems, upload consistency, security, and transaction management**. They are particularly important when designing a production-ready file-upload service.

