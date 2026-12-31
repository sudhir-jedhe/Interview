# **Putting everything together: production architecture**

**React + TypeScript**

Upload queue · Three workers · Progress · Cancel · Resume

**API Gateway / Load Balancer**

Authentication · Rate limiting · Authorization

**Upload API**

Session management, chunk validation, state transitions

**Database**

Session ownership, chunk records, job states, outbox

**Object Storage**

Durable multipart chunks and completed files

**Durable Queue**

Upload-completed events · Retry · Dead-letter handling

**Background Processing Workers**

Integrity checks · Malware scanning · Video transcoding

## **Interview revision: five critical concepts**

| Problem                           | Production solution                               |
| --------------------------------- | ------------------------------------------------- |
| Cancellation vs finalization race | Atomic state transitions                          |
| Unauthorized session access       | Authentication + ownership checks                 |
| Mixed or corrupted chunks         | Per-chunk and final SHA-256 validation            |
| Backend crash                     | Durable jobs + recoverable finalization           |
| Duplicate processing              | Idempotent consumer + unique constraints + outbox |

## **A practical senior-level challenge**

Try implementing this scenario in your React + TypeScript + Node.js project:

**Scenario:** A user uploads a 2 GB video. The server successfully stores 80% of its chunks. The user refreshes the browser. Another backend instance receives the resume request. During finalization, the worker crashes. The queue later redelivers the completion event.

Your implementation should demonstrate:

1. Session ownership verification.
2. Server-authoritative missing-chunk detection.
3. Checksum verification.
4. Recovery from interrupted finalization.
5. Idempotent processing.

If you can implement and explain this scenario, you're demonstrating real production-level upload architecture rather than just file input handling.

