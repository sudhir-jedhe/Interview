**_Webhooks vs. Polling.md_**

# **Webhooks vs. Polling**

This is an important backend and frontend architecture topic, especially for **real-time updates, notifications, payment status, and React dashboards**.

## **1. What is Polling?**

Polling means the client repeatedly sends requests to the server at fixed intervals to check whether new data is available.

**Example:** A React dashboard checks the server every 5 seconds for updated transaction status.

```javascript
async function pollTransactionStatus(transactionId) {
  try {
    const response = await fetch(`/api/transactions/${transactionId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch transaction");
    }

    const data = await response.json();
    console.log(data.status);
  } catch (error) {
    console.error(error);
  }
}

// Check every 5 seconds
const timer = setInterval(() => {
  pollTransactionStatus("TXN123");
}, 5000);

// Stop polling when no longer needed
clearInterval(timer);
```

**How it works:**

**React Client**

GET request every 5 seconds

**Backend API**

Return current status

**Database**

Even when there is no new data, the client continues making requests.

## **2. What are Webhooks?**

A webhook is an HTTP callback where one system sends an event notification to another system when something happens.

Instead of repeatedly asking for updates, the receiving server gets notified.

**Example:** A payment provider notifies your backend when a payment succeeds.

**Payment Provider**

POST /webhooks/payment

**Your Backend**

Verify signature and process event

**Database**

Update payment status

Example webhook endpoint using Node.js and Express:

```javascript
app.post("/webhooks/payment", async (req, res) => {
  const event = req.body;

  // Verify the provider's webhook signature
  // before trusting or processing the event.

  if (event.type === "payment.succeeded") {
    await updatePaymentStatus(event.data.paymentId, "SUCCESS");
  }

  // Acknowledge receipt
  res.status(200).json({ received: true });
});
```

The actual signature verification depends on the payment provider and should use the raw request body where required.

## **3. Webhooks vs Polling**

| Feature          | Polling                 | Webhooks                                    |
| ---------------- | ----------------------- | ------------------------------------------- |
| Communication    | Client asks server      | Provider sends event                        |
| Initiator        | Client                  | Event-producing server                      |
| Updates          | Periodic                | Event-driven                                |
| Latency          | Depends on interval     | Usually lower                               |
| Network requests | Can be frequent         | Usually fewer                               |
| Implementation   | Simpler                 | Requires endpoint                           |
| Reliability      | Client retries requests | Requires delivery retries and deduplication |
| Best for         | Status checks           | Event notifications                         |

## **4. Real-world scenarios**

| Scenario                            | Recommended approach   |
| ----------------------------------- | ---------------------- |
| Payment status updates              | Webhooks               |
| Email delivery notification         | Webhooks               |
| Order status from external provider | Webhooks               |
| Dashboard refresh                   | Polling                |
| Search suggestions                  | Debounced API requests |
| Background job progress             | Polling or WebSockets  |
| Third-party service events          | Webhooks               |

## **5. How do Webhooks update a React UI?**

An important architectural detail:

**Webhooks normally communicate with your backend, not directly with your React browser application.**

For example:

1. React initiates a payment.
2. Payment provider processes it.
3. Provider sends a webhook to your backend.
4. Backend verifies the event and updates the database.
5. React learns about the updated status through polling, WebSockets, or Server-Sent Events.

```plaintext

React Application
      |
      | Initiate payment
      v
Your Backend -------> Payment Provider
      ^                      |
      |                      |
      | Webhook event        |
      +----------------------+
      |
      | Update database
      v
Database
      |
      | Polling / WebSocket / SSE
      v
React UI

```

## **6. Important production edge cases**

For senior developer interviews, understand these:

- **Duplicate webhook delivery:** Providers may deliver the same event more than once. Use event IDs and idempotent processing.
- **Out-of-order events:** An older event may arrive after a newer one. Use resource versions or valid state transitions.
- **Webhook failure:** Return an appropriate response and use provider retries or a durable internal queue.
- **Security:** Verify webhook signatures and reject invalid events.
- **Slow processing:** Acknowledge receipt quickly after safely accepting the event, then process asynchronously.
- **Polling cleanup:** Stop timers when a component unmounts.
- **Overlapping polling requests:** Avoid starting a new request before the previous one finishes.
- **Rate limits:** Use sensible intervals and backoff when the server returns 429.

## **7. React polling example with cleanup**

This implementation avoids overlapping requests and cleans up when the component unmounts.

```javascript
import { useEffect, useState } from "react";

function PaymentStatus({ paymentId }) {
  const [status, setStatus] = useState("PENDING");

  useEffect(() => {
    let active = true;
    let timer;
    const controller = new AbortController();

    async function checkStatus() {
      try {
        const response = await fetch(`/api/payments/${paymentId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();

        if (!active) return;

        setStatus(data.status);

        if (data.status === "PENDING") {
          timer = setTimeout(checkStatus, 5000);
        }
      } catch (error) {
        if (error.name !== "AbortError" && active) {
          timer = setTimeout(checkStatus, 10000);
        }
      }
    }

    checkStatus();

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [paymentId]);

  return <h2>Payment status: {status}</h2>;
}
```

## **8. Senior-level interview questions**

1. Why should a payment provider send webhooks to the backend instead of directly to React?
2. What happens when the same webhook event is delivered three times?
3. What happens if a webhook arrives before the payment API response?
4. How do you handle webhook events arriving out of order?
5. What if your backend processes the event but crashes before acknowledging it?
6. How would you prevent two polling requests from executing simultaneously?
7. How do you stop polling when a payment reaches a terminal status?
8. How would you scale polling when 100,000 users are checking their dashboards?
9. When would you choose WebSockets instead of polling?
10. How do you guarantee reliable event processing when your backend has multiple instances?

## **Interview-ready answer**

> Polling is a client-driven communication mechanism where the client periodically requests data from the server. Webhooks are server-to-server event notifications where the source system sends an HTTP request when an event occurs.
>
> Polling is simpler and useful when clients need periodic updates. Webhooks are more efficient for event-driven integrations such as payment notifications and order updates.
>
> In production, webhooks require signature verification, idempotent processing, duplicate detection, retry handling, and out-of-order event protection. For React applications, the backend typically receives webhooks and communicates updated state to the frontend using polling, WebSockets, or SSE.

**Key distinction:** Webhooks notify your backend; polling lets your client ask for the latest state.

# **Webhooks vs. Polling – 10 Senior-Level Interview Answers**

These questions test distributed systems concepts such as **idempotency, race conditions, event ordering, retries, concurrency, scalability, and eventual consistency**.

Let's use a payment application as our running example.

## **1. Why should a payment provider send webhooks to the backend instead of directly to React?**

**Answer:** Because React runs in the user's browser, which is not a reliable or trusted destination for payment-provider events.

There are several problems:

- The browser may be closed or disconnected.
- Users can manipulate frontend code and state.
- Exposing webhook secrets in frontend code would compromise security.
- The provider needs a stable, publicly reachable endpoint.
- Payment status must be stored centrally, not only in browser memory.

**Recommended architecture:**

```plaintext

Payment Provider
      |
      | Signed webhook
      v
Backend API
      |
      | Verify signature
      | Validate event
      | Update payment
      v
Database
      |
      | Notify / expose latest status
      v
React Application

```

React can receive updates through polling, WebSockets, or SSE.

**Interview point:** Never treat frontend payment state as proof that a payment succeeded. The backend must verify the payment with a trusted provider event or provider API.

## **2. What happens when the same webhook event is delivered three times?**

This is called **duplicate event delivery**.

Webhook providers commonly retry when they don't receive an acknowledgement or encounter a delivery failure.

For example:

```plaintext
Event ID: evt_123
Payment ID: pay_456
Type: payment.succeeded
```

The same event might arrive three times.

Without protection, your backend might process the same payment event repeatedly.

**Solution: Idempotency using event ID.**

```javascript
async function processWebhook(event) {
  await db.transaction(async (tx) => {
    // event_id has a UNIQUE constraint
    const inserted = await tx.webhookEvents.insertIfAbsent({
      eventId: event.id,
      status: "PROCESSING",
    });

    if (!inserted) {
      // Already received or processed
      return;
    }

    await tx.payments.updateStatus(event.data.paymentId, "SUCCESS");

    await tx.webhookEvents.update(event.id, {
      status: "PROCESSED",
    });
  });
}
```

Database constraint:

```sql
CREATE UNIQUE INDEX unique_webhook_event
ON webhook_events(event_id);
```

The event record and payment update should be committed in the same database transaction when possible.

**Important:** A duplicate event should receive a successful acknowledgement if it was already safely processed. Otherwise, the provider may continue retrying it.

**Interview answer:** I use the provider's unique event ID, a database unique constraint, and transactional processing to ensure that duplicate webhook deliveries don't cause duplicate business operations.

## **3. What happens if a webhook arrives before the payment API response?**

This is a classic **race condition**.

Consider this sequence:

```plaintext
1. React requests payment creation.
2. Backend sends request to payment provider.
3. Provider processes payment very quickly.
4. Provider sends webhook.
5. Backend receives webhook.
6. Original payment API response arrives later.
```

The webhook may arrive before the backend has saved the provider's response.

### **Solution: Create a local payment record first**

Use a local payment ID to correlate both operations.

```javascript
async function createPayment(orderId) {
  // Step 1: Create local record first
  const payment = await db.payments.create({
    orderId,
    status: "INITIATED",
  });

  // Step 2: Send request to provider
  const providerPayment = await paymentProvider.create({
    orderId,
    metadata: {
      internalPaymentId: payment.id,
    },
  });

  // Step 3: Update provider reference
  await db.payments.update(payment.id, {
    providerPaymentId: providerPayment.id,
  });

  return payment;
}
```

Webhook handler:

```javascript
async function handlePaymentWebhook(event) {
  const paymentId = event.data.metadata.internalPaymentId;

  await updatePaymentUsingValidTransition(paymentId, event.type);
}
```

### **Additional protection**

- Use a unique internal payment ID.
- Pass correlation metadata to the provider.
- Ensure the webhook can identify the local payment.
- Make payment state transitions safe and idempotent.
- Reconcile payments if the provider response or webhook is delayed.

**Interview point:** Never assume API responses and webhook events arrive in the same order in which operations were initiated.

## **4. How do you handle webhook events arriving out of order?**

Imagine these events:

```plaintext
Event A: payment.pending
Event B: payment.succeeded
Event C: payment.processing
```

Suppose they arrive in this order:

```plaintext
payment.succeeded
payment.pending
payment.processing
```

A naive implementation might overwrite `SUCCESS` with `PENDING`.

That creates incorrect payment state.

### **Solution 1: Use version numbers**

If the provider supplies a reliable resource version or sequence number, store it.

```javascript
async function updatePayment(event) {
  const payment = await db.payments.findById(event.data.paymentId);

  if (event.data.version <= payment.version) {
    return; // Old or duplicate state
  }

  await db.payments.update(payment.id, {
    status: event.data.status,
    version: event.data.version,
  });
}
```

Use an atomic conditional update in the database to prevent concurrent workers from both accepting conflicting versions.

### **Solution 2: Validate state transitions**

Define allowed transitions:

**INITIATED**

**PENDING**

**SUCCESS**

Alternative terminal outcome: FAILED or CANCELLED, according to business rules.

A transition from `SUCCESS` back to `PENDING` should not be accepted unless the provider's documented state model explicitly supports that transition.

**Important:** Not every provider supplies sequence numbers. If ordering is uncertain, retrieve the latest authoritative payment state from the provider instead of guessing based on event arrival time.

**Interview answer:** I use event IDs for deduplication, resource versions for ordering when available, and a state machine to reject invalid transitions.

## **5. What if your backend processes the event but crashes before acknowledging it?**

This is a distributed-systems reliability problem.

Example:

```plaintext
1. Provider sends webhook.
2. Backend receives event.
3. Backend updates payment to SUCCESS.
4. Backend crashes before returning HTTP 200.
5. Provider assumes delivery failed.
6. Provider retries the same event.
```

Now the same event is delivered again.

### **Solution: Transactional idempotency**

Perform the following operations in one database transaction:

1. Insert the event ID with a unique constraint.
2. Update the payment.
3. Mark the event as processed.
4. Commit the transaction.
5. Return HTTP 200.

```plaintext
BEGIN TRANSACTION

INSERT webhook_event
  (event_id, status)
  VALUES ('evt_123', 'PROCESSING')

UPDATE payment
  SET status = 'SUCCESS'
  WHERE id = 'pay_456'

UPDATE webhook_event
  SET status = 'PROCESSED'
  WHERE event_id = 'evt_123'

COMMIT

Return HTTP 200
```

If the process crashes before commit, the transaction rolls back and a retry can process the event.

If it crashes after commit but before acknowledgement, the retry finds the existing event and safely acknowledges it without repeating the business operation.

### **What if processing involves an external service?**

A database transaction cannot atomically include an unrelated external API call.

Use:

- Transactional outbox pattern.
- Durable message queue.
- Idempotent consumers.
- Provider-side idempotency keys where supported.
- Reconciliation for uncertain outcomes.

**Interview point:** We cannot guarantee that a network request is delivered exactly once. We design for at-least-once delivery and effectively-once business processing through idempotency.

## **6. How would you prevent two polling requests from executing simultaneously?**

Using `setInterval()` can create overlapping requests.

For example:

```plaintext
Request 1 starts at 0 seconds.
Request 1 is still running at 5 seconds.
Request 2 starts at 5 seconds.
Request 3 starts at 10 seconds.
```

Now multiple requests may be executing simultaneously.

### **Solution: Recursive setTimeout**

Schedule the next poll only after the current request finishes.

```javascript
async function startPolling(paymentId) {
  let stopped = false;
  let timer;

  async function poll() {
    if (stopped) return;

    try {
      const response = await fetch(`/api/payments/${paymentId}`);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      console.log(data.status);

      if (["SUCCESS", "FAILED", "CANCELLED"].includes(data.status)) {
        stopped = true;
        return;
      }
    } catch (error) {
      console.error("Polling failed:", error);
    }

    if (!stopped) {
      timer = setTimeout(poll, 5000);
    }
  }

  poll();

  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}

const stopPolling = await startPolling("pay_123");

// Later:
// stopPolling();
```

The next request starts only after the previous request completes.

**Why is this better than&#x20;**`setInterval()`**?**

- Prevents overlapping requests.
- Handles slow network responses.
- Makes retry intervals easier to control.
- Allows polling to stop when the operation finishes.

For a React application, put this logic inside an effect or custom hook and clean it up when the payment ID changes or the component unmounts.

## **7. How do you stop polling when a payment reaches a terminal status?**

First, define terminal states.

| Payment status | Terminal? |
| -------------- | --------- |
| INITIATED      | No        |
| PENDING        | No        |
| PROCESSING     | No        |
| SUCCESS        | Yes       |
| FAILED         | Yes       |
| CANCELLED      | Yes       |

Once a payment reaches a terminal state, schedule no more polling requests.

### **React implementation**

```javascript
import { useEffect, useState } from "react";

const TERMINAL_STATES = ["SUCCESS", "FAILED", "CANCELLED"];

function PaymentStatus({ paymentId }) {
  const [status, setStatus] = useState("PENDING");

  useEffect(() => {
    let active = true;
    let timer;
    const controller = new AbortController();

    async function poll() {
      try {
        const response = await fetch(`/api/payments/${paymentId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();

        if (!active) return;

        setStatus(data.status);

        if (TERMINAL_STATES.includes(data.status)) {
          return;
        }

        timer = setTimeout(poll, 5000);
      } catch (error) {
        if (error.name !== "AbortError" && active) {
          timer = setTimeout(poll, 10000);
        }
      }
    }

    poll();

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [paymentId]);

  return <h2>Payment status: {status}</h2>;
}
```

**Important edge cases:**

- Payment ID changes while polling.
- Component unmounts.
- Network request fails.
- Server returns 429.
- Payment remains pending for a long time.
- Payment status changes while a previous request is in flight.

In production, use bounded retries, exponential backoff, and a maximum polling duration. If the status is uncertain after that, show a pending or verification state rather than assuming failure.

## **8. How would you scale polling when 100,000 users are checking their dashboards?**

This is a scalability problem.

Suppose:

- 100,000 active users.
- Each user polls every 5 seconds.

That creates:

\\[ \frac{100000}{5}=20,000 \\]

20,000 requests/second

Even if most requests return unchanged data, the backend must still handle them.

### **Solution: Multiple optimizations**

**1. Increase polling intervals when appropriate**

Instead of polling every second, use a reasonable interval such as 10–30 seconds for non-critical dashboard data.

**2. Add exponential backoff**

When requests fail or are rate-limited, increase the retry interval.

```javascript
const delay = Math.min(1000 * 2 ** retryCount, 30000);
```

Add random jitter so clients don't all retry simultaneously.

**3. Use conditional HTTP requests**

Use ETag and `If-None-Match`.

```http
GET /api/dashboard
If-None-Match: "version-123"
```

If the representation has not changed:

```http
HTTP/1.1 304 Not Modified
```

The client can reuse its cached response rather than downloading the full representation again. Note that 304 still requires a request to reach the server.

**4. Cache frequently requested data**

Use Redis or an appropriate shared cache for expensive dashboard queries.

**5. Use push-based communication**

For genuinely real-time updates, consider WebSockets or Server-Sent Events.

**6. Stagger polling**

Avoid having all clients poll at exactly the same interval.

**7. Use pagination and incremental updates**

Return only changed records or updated data since a known version or cursor.

**Architecture:**

```plaintext

100,000 React Clients
         |
         | Poll / Subscribe
         v
Load Balancer
         |
         v
API Gateway
         |
         v
Backend Instances
         |
    +----+------+
    |           |
   Redis     Database
    |
    v
Cached Dashboard Data

```

**Senior-level point:** Don't automatically replace polling with WebSockets for every dashboard. Choose the communication mechanism based on update frequency, latency requirements, connection cost, and infrastructure capacity.

## **9. When would you choose WebSockets instead of polling?**

WebSockets provide a persistent, bidirectional communication channel between the client and server.

Unlike polling, the client doesn't need to repeatedly request updates.

### **Polling vs WebSockets**

**Polling**

React Client

Backend API

Repeated HTTP requests

**WebSockets**

React Client

WebSocket Server

Persistent, bidirectional connection

### **When to choose each?**

| Scenario                          | Technology        |
| --------------------------------- | ----------------- |
| Dashboard updated every minute    | Polling           |
| Live chat                         | WebSockets        |
| Live collaborative editing        | WebSockets        |
| Live trading dashboard            | WebSockets        |
| Simple payment status checking    | Polling           |
| Real-time multiplayer application | WebSockets        |
| Server-to-client notifications    | SSE or WebSockets |

### **React WebSocket example**

```javascript
import { useEffect, useState } from "react";

function LiveDashboard() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("wss://example.com/ws");

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);

      setMessages((previous) => [...previous, message]);
    };

    return () => {
      socket.close();
    };
  }, []);

  return (
    <div>
      {messages.map((message, index) => (
        <p key={message.id ?? index}>{message.text}</p>
      ))}
    </div>
  );
}
```

### **Important production considerations**

WebSockets introduce additional responsibilities:

- Connection lifecycle management.
- Reconnection with exponential backoff and jitter.
- Authentication and authorization.
- Heartbeats and dead-connection detection.
- Message ordering and duplicate handling.
- Cross-instance message distribution.
- Recovery after disconnection.

**Interview answer:** I choose WebSockets when the application needs low-latency, frequent, bidirectional communication. For occasional updates, polling is usually simpler. For one-way server notifications, SSE can also be a good alternative.

## **10. How do you guarantee reliable event processing when your backend has multiple instances?**

Imagine you have three backend instances:

```plaintext

              Payment Provider
                     |
                Webhook Events
                     |
               Load Balancer
              /      |      \
             v       v       v
          API-1    API-2    API-3
             \       |       /
              \      |      /
                Database
                    |
                Message Queue
                    |
             Multiple Workers

```

The same event might be delivered to different instances.

For example:

```plaintext
API-1 receives evt_123
API-2 receives evt_123
API-3 receives evt_123
```

If each instance independently processes the event, duplicate business operations can occur.

### **Solution: Database-level idempotency**

Do not depend on an in-memory JavaScript variable:

```javascript
// Incorrect for multiple instances
const processedEvents = new Set();
```

Each backend instance has its own memory. API-1 cannot see what API-2 has processed.

Instead, use a shared database with a unique constraint.

```sql
CREATE TABLE webhook_events (
  event_id VARCHAR(255) PRIMARY KEY,
  status VARCHAR(30) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Every instance attempts to insert the event ID.

Only one instance can successfully reserve that event ID.

### **Production architecture: Transactional Outbox**

For reliable asynchronous processing, use the transactional outbox pattern.

**Step 1:** Receive the webhook.

**Step 2:** Verify its signature.

**Step 3:** In one database transaction:

- Insert the event ID.
- Update the payment record.
- Insert an outbox message.

**Step 4:** Commit the transaction.

**Step 5:** A background worker reads the outbox and publishes the message to a queue.

**Step 6:** Consumers process messages idempotently.

```plaintext

Webhook Provider
       |
       v
Backend Instance
       |
       v
Database Transaction
   |        |         |
   v        v         v
Event    Payment    Outbox
Record   Update     Record
   |        |         |
   +--------+---------+
            |
          COMMIT
            |
            v
      Outbox Publisher
            |
            v
       Message Queue
            |
       +----+----+
       |         |
       v         v
    Worker 1  Worker 2
       |         |
       +----+----+
            |
            v
     Idempotent Consumer

```

### **What happens if a worker crashes?**

Suppose Worker 1 processes a message but crashes before acknowledging it.

The queue may redeliver the message to Worker 2.

Therefore, consumers must also be idempotent.

For external operations, use provider-supported idempotency keys and reconciliation where necessary.

### **Useful technologies**

| Technology           | Responsibility                           |
| -------------------- | ---------------------------------------- |
| PostgreSQL / MySQL   | Transactions and unique constraints      |
| Redis                | Distributed coordination and caching     |
| Kafka                | Distributed event streaming              |
| RabbitMQ             | Message delivery and acknowledgement     |
| BullMQ               | Redis-backed background jobs             |
| Transactional Outbox | Reliable database-to-message publication |

**Important distinction:** A distributed lock alone does not guarantee exactly-once business processing. Durable storage, atomic operations, idempotent consumers, and recovery mechanisms are still needed.

## **Final revision: 10 concepts to remember**

| Question | Key concept                                     |
| -------- | ----------------------------------------------- |
| 1        | Backend security and trusted event delivery     |
| 2        | Idempotency and duplicate detection             |
| 3        | Race conditions and event correlation           |
| 4        | Event ordering and state machines               |
| 5        | Crash recovery and at-least-once delivery       |
| 6        | Concurrency control                             |
| 7        | Terminal states and lifecycle cleanup           |
| 8        | Scalability and load reduction                  |
| 9        | Real-time communication                         |
| 10       | Distributed processing and transactional outbox |

## **One complete senior-level payment architecture**

```plaintext

                 React Application
                        |
                  Create Payment
                        |
                        v
                  Backend API
                        |
               Create Local Payment
                        |
                        v
                 Payment Provider
                        |
                 Payment Processing
                        |
                        v
                  Webhook Event
                        |
                        v
                Webhook Controller
                        |
              Signature Verification
                        |
              Idempotency Validation
                        |
                        v
               Database Transaction
                 /      |       \
                /       |        \
          Payment    Event      Outbox
          Status     Record     Record
                \       |        /
                 \      |       /
                    COMMIT
                      |
                      v
                Message Queue
                      |
                 Background Worker
                      |
                      v
              Notification Service
                      |
                WebSocket / SSE
                      |
                      v
                 React Dashboard

```

**The most important senior-level takeaway:**

A reliable payment system should not depend on a single HTTP request, a single backend instance, or a single event delivery.

It should be designed around durable state, idempotent operations, safe retries, event ordering, and recovery from failures.
