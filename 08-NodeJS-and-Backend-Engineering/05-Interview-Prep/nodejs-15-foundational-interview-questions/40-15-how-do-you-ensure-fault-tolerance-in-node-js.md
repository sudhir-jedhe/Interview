# **15. How do you ensure fault tolerance in Node.js distributed systems?**

### **Real-world scenario**

Suppose our banking application contains:

- Payment Service.
- Account Service.
- Notification Service.
- Customer Service.

Now imagine the Notification Service goes down.

Should the Payment Service also stop working?

Ideally, no. A notification failure should not bring down the payment functionality.

Fault tolerance means the system continues operating, possibly with reduced functionality, even when some components fail.

### **1. High-level architecture**

**API Gateway / Load Balancer**

**Payment Service 1**

**Payment Service 2**

**Circuit Breaker**

Protects downstream calls

**Message Queue**

Buffers asynchronous work

**Independent downstream services**

### **2. Implement retries with exponential backoff**

Suppose an external service temporarily fails.

Instead of immediately retrying continuously, gradually increase the delay.

Example:

| Attempt | Delay     |
| ------- | --------- |
| 1       | Immediate |
| 2       | 1 second  |
| 3       | 2 seconds |
| 4       | 4 seconds |
| 5       | 8 seconds |

Add random jitter to prevent multiple services retrying at exactly the same time.

```javascript
async function retryOperation(
  operation,
  maxRetries = 3
) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const baseDelay = 1000 * 2 ** attempt;
      const jitter = Math.random() * 500;

      await new Promise(resolve =>
        setTimeout(resolve, baseDelay + jitter)
      );
    }
  }
}
```

Only retry transient failures, and only when the operation is safe to retry or protected by idempotency. Always use request timeouts and a retry budget.

### **3. Implement circuit breaker**

A circuit breaker prevents continuous calls to a failing downstream service.

It has three states:

CLOSED

Requests allowed

OPEN

Requests blocked

HALF-OPEN

Test requests allowed

1. **Closed:** Requests pass through normally.
2. **Open:** After a failure threshold, requests are rejected quickly.
3. **Half-open:** A limited number of test requests are allowed to check recovery.

### **Example using Opossum**

Install:

```bash
npm install opossum
```

Implementation:

```javascript
const CircuitBreaker = require("opossum");

async function callAccountService(accountId) {
  const response = await fetch(
    `http://account-service/accounts/${accountId}`,
    { signal: AbortSignal.timeout(3000) }
  );

  if (!response.ok) {
    throw new Error("Account service unavailable");
  }

  return response.json();
}

const breaker = new CircuitBreaker(
  callAccountService,
  {
    timeout: 4000,
    errorThresholdPercentage: 50,
    resetTimeout: 10000
  }
);

breaker.fallback(() => ({
  status: "temporarily_unavailable"
}));

breaker.fire("account-101")
  .then(console.log)
  .catch(console.error);
```

The fallback is illustrative. For a payment or account operation, never substitute fake or stale success data. Return an appropriate unavailable response or use a safe business fallback.

### **4. Health checks and automatic recovery**

Implement separate health endpoints:

| Endpoint        | Purpose                                             |
| --------------- | --------------------------------------------------- |
| `/health/live`  | Determines whether the process is alive.            |
| `/health/ready` | Determines whether the instance can accept traffic. |

Kubernetes can use these probes to restart unhealthy containers or remove unready instances from service.

### **5. Horizontal scaling and redundancy**

Run multiple instances behind a load balancer.

If one instance fails, traffic can be routed to healthy instances.

Also consider:

- Multiple availability zones.
- Database backups and failover.
- Redis availability.
- Durable message queues.
- Replicated services.
- Graceful shutdown.

### **6. Fault tolerance versus high availability**

These concepts are related but different.

| Concept           | Meaning                                               |
| ----------------- | ----------------------------------------------------- |
| Fault tolerance   | System continues functioning when components fail.    |
| High availability | System remains accessible with minimal downtime.      |
| Disaster recovery | System can recover after a major failure.             |
| Resilience        | System can withstand failures and recover gracefully. |

### **Interview-ready answer**

I ensure fault tolerance by avoiding single points of failure and designing services to handle dependency failures gracefully.

I use multiple service instances behind a load balancer, health checks, automatic recovery and graceful shutdown. For communication between services, I implement timeouts, retries with exponential backoff and jitter, and circuit breakers to prevent cascading failures.

For asynchronous operations, I use durable message queues with retries and dead-letter handling. I also implement idempotency, centralized monitoring and distributed tracing so failures can be detected and investigated quickly.

For critical financial operations, I ensure that failure handling never reports an uncertain transaction as successful.

