# **Tatkal Booking System Design – Complete Architecture**

Let's design a high-concurrency railway ticket booking platform using:

- **Frontend:** React + TypeScript
- **Backend:** Node.js + Express
- **API Gateway:** Nginx / AWS API Gateway
- **Queue:** Kafka
- **Cache and coordination:** Redis
- **Primary database:** PostgreSQL
- **Background processing:** Node.js workers
- **Observability:** Prometheus, Grafana, OpenTelemetry

Our design target is a hypothetical booking window with millions of users competing for a limited number of seats.

System design example

 This is a reference architecture, not a description of IRCTC's private internal implementation.

## **1. High-level architecture**

**React Web / Mobile Clients**

Login · Search · Book · Payment · Ticket

**CDN + WAF + Rate Limiter**

Bot protection · DDoS protection · Request limits

**Load Balancer + API Gateway**

Routing · Authentication · Request IDs

**Booking Service**

Reservation workflow

**Queue Service**

Admission and ordering

**Inventory Service**

Seat allocation

**Payment Service**

Payment lifecycle

**Kafka Event Streaming**

Booking events · Payment events · Notifications

**Redis**

Cache / Queue metadata

**PostgreSQL**

Bookings / Inventory

**Workers**

Expiry / Notifications

The most important design decision:

**PostgreSQL is the source of truth for confirmed inventory. Redis and Kafka help coordinate traffic, but neither should independently decide that a seat is sold.**

## **2. What happens at exactly 10:00 AM?**

Let's follow one booking request.

1. **User clicks Book Now**

   React sends a booking request with an authentication token and an idempotency key.

2. **API Gateway validates the request**

   Authentication, rate limits, request size, and admission eligibility are checked.

3. **Virtual Queue admits the user**

   The system assigns a queue position or admission token according to its published fairness policy.

4. **Booking Service validates availability**

   It checks the journey, train, travel date, passenger details, and booking rules.

5. **Inventory Service reserves a seat**

   An atomic database transaction ensures that only one booking can reserve a particular seat.

6. **Payment Service processes payment**

   The seat is temporarily held while payment is completed within a defined expiry window.

7. **Booking is confirmed**

   After successful payment and final validation, the booking becomes confirmed.

8. **Kafka triggers downstream events**

   Notifications, email, SMS, analytics, and other non-critical tasks run asynchronously.

Let's examine each layer in detail.

## **3. API Gateway and Load Balancer**

Suppose 1 million users click Book Now within a short period.

Sending every request directly to one Node.js server would overwhelm it.

Instead:

```plaintext
             1 Million Requests
                     |
                     v
              Load Balancer
                     |
          +----------+----------+
          |          |          |
          v          v          v
       Node 1     Node 2     Node 3
       10K RPS    10K RPS    10K RPS
          |          |          |
          +----------+----------+
                     |
                Redis / Kafka
```

The numbers above are illustrative, not capacity estimates.

### **Responsibilities**

| Component     | Responsibility            |
| ------------- | ------------------------- |
| CDN           | Serve static files        |
| WAF           | Filter malicious requests |
| Load balancer | Distribute traffic        |
| API Gateway   | Route and authenticate    |
| Rate limiter  | Control request volume    |
| Node.js       | Execute business logic    |

### **Node.js API example**

```typescript
app.post(
  "/api/bookings",
  authenticateUser,
  rateLimit,
  async (req, res, next) => {
    try {
      const result = await bookingService.create(
        req.user.id,
        req.body,
        req.get("Idempotency-Key"),
      );

      res.status(202).json(result);
    } catch (error) {
      next(error);
    }
  },
);
```

Why return `202 Accepted`?

Because the request may have entered an admission or booking workflow without a final ticket confirmation.

Use `201 Created` when the booking resource has actually been created according to the API contract.

## **4. Virtual Queue – Managing millions of users**

This is one of the most interesting parts of the architecture.

The platform cannot allow every user to execute expensive booking operations simultaneously.

Instead, it can introduce a virtual waiting room.

```plaintext
             10:00 AM
                 |
                 v
          Queue Admission
                 |
       +---------+---------+
       |         |         |
       v         v         v
    User A    User B    User C
    #100      #101      #102
       |         |         |
       +---------+---------+
                 |
                 v
          Admission Workers
                 |
                 v
           Booking Service
```

### **How can the queue work?**

1. Assign each eligible request a queue ticket.
2. Store queue state in Redis or a dedicated durable queue system.
3. Admit a controlled number of users per second.
4. Give admitted users short-lived admission tokens.
5. Reject or delay requests that have not been admitted.
6. Validate tokens again at the booking API.

### **Important fairness decision**

A system must define what "first" means:

- First request received by the admission service.
- First valid request accepted by the queue.
- Randomized allocation among eligible requests.
- A documented priority policy.

A load balancer alone cannot guarantee fairness.

### **Redis queue example**

A Redis sorted set can maintain queue positions.

```typescript
import { createClient } from "redis";

const redis = createClient();

async function joinQueue(userId: string, requestId: string, sequence: number) {
  await redis.zAdd("tatkal:queue", {
    score: sequence,
    value: requestId,
  });

  await redis.set(`tatkal:request:${requestId}`, userId, { EX: 300 });
}
```

Read the next waiting users:

```typescript
async function getNextUsers(limit: number) {
  return redis.zRange("tatkal:queue", 0, limit - 1);
}
```

Production considerations:

- Generate sequence numbers atomically.
- Authenticate queue tickets.
- Prevent duplicate queue entries.
- Use Redis replication and persistence appropriately.
- Define recovery behavior if Redis becomes unavailable.
- Use a durable admission log if queue position must survive failures.

**Important:** A Redis sorted set is a useful queue representation, but it is not automatically a complete, fault-tolerant admission system.

## **5. Seat Inventory – The Most Critical Layer**

Suppose:

# **4 seats**

Available inventory before booking

**Seat 1**

Available

**Seat 2**

Available

**Seat 3**

Available

**Seat 4**

Available

1,000 booking requests arrive for the same inventory.

The system must guarantee:

\\[ \text{Confirmed seats} \leq \text{Available seats} \\]

### **Bad implementation**

```typescript
const available = await getAvailableSeats();

if (available > 0) {
  await createBooking(userId);
  await decreaseAvailableSeats();
}
```

Why is this dangerous?

Two requests can read the same availability before either updates it.

```plaintext
Request A reads 4
Request B reads 4

Request A books
Request B books

Both believe a seat is available.
```

This is a race condition.

### **Better approach: Atomic database update**

For a simple capacity-based inventory model, PostgreSQL can atomically reserve one unit.

```sql
UPDATE inventory
SET available_seats = available_seats - 1
WHERE train_id = $1
  AND journey_date = $2
  AND class = $3
  AND available_seats > 0
RETURNING available_seats;
```

If the query returns a row, one seat was reserved.

If it returns zero rows, no inventory remains.

PostgreSQL serializes conflicting updates to the same row, so concurrent requests cannot all successfully decrement the same last seat.

### **For individually numbered seats**

Use a seat table:

```sql
CREATE TABLE seats (
  id BIGSERIAL PRIMARY KEY,
  train_id BIGINT NOT NULL,
  journey_date DATE NOT NULL,
  coach VARCHAR(10) NOT NULL,
  seat_number VARCHAR(10) NOT NULL,
  status VARCHAR(20) NOT NULL,
  UNIQUE (
    train_id,
    journey_date,
    coach,
    seat_number
  )
);
```

Then reserve using a conditional update:

```sql
UPDATE seats
SET status = 'HELD'
WHERE id = $1
  AND status = 'AVAILABLE'
RETURNING id;
```

Only one concurrent transaction can successfully change a given seat from `AVAILABLE` to `HELD`.

For multiple-seat requests, reserve all requested seats in one transaction, with deterministic locking order and rollback if any reservation fails.

## **6. Seat Hold – What happens before payment?**

A common mistake is holding a database lock while a user completes payment.

Never keep a database transaction open while waiting for an external payment provider.

Instead, use a temporary reservation.

```plaintext
AVAILABLE
    |
    v
HELD
    |
    +------ Payment Success ------> CONFIRMED
    |
    +------ Payment Failure ------> AVAILABLE
    |
    +------ Hold Expired ---------> AVAILABLE
```

Example table:

```sql
CREATE TABLE reservations (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  seat_id BIGINT NOT NULL,
  status VARCHAR(20) NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

A seat hold should be created transactionally.

Simplified example:

```typescript
async function reserveSeat(client: any, seatId: number, userId: string) {
  await client.query("BEGIN");

  try {
    const result = await client.query(
      `UPDATE seats
       SET status = 'HELD'
       WHERE id = $1
         AND status = 'AVAILABLE'
       RETURNING id`,
      [seatId],
    );

    if (result.rowCount !== 1) {
      throw new Error("Seat unavailable");
    }

    const reservationId = crypto.randomUUID();

    await client.query(
      `INSERT INTO reservations
       (id, user_id, seat_id, status, expires_at)
       VALUES ($1, $2, $3, 'HELD',
               NOW() + INTERVAL '5 minutes')`,
      [reservationId, userId, seatId],
    );

    await client.query("COMMIT");

    return reservationId;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
}
```

In real code, also release the database connection in `finally`, enforce foreign keys and uniqueness, and use a secure server-generated reservation ID.

### **Expired hold processing**

A background worker periodically finds expired reservations and releases them.

```sql
BEGIN;

SELECT id, seat_id
FROM reservations
WHERE status = 'HELD'
  AND expires_at < NOW()
FOR UPDATE SKIP LOCKED
LIMIT 100;

-- Update expired reservations and release their seats
-- in the same transaction.

COMMIT;
```

`SKIP LOCKED` allows multiple workers to process different records without waiting on one another.

## **7. Payment Service – Prevent duplicate payments**

Imagine:

1. User clicks Pay.
2. Payment provider receives the request.
3. Payment succeeds.
4. Network response gets lost.
5. User clicks Pay again.

Without protection, duplicate payment attempts may occur.

### **Solution: Idempotency key**

```http
POST /api/payments
Idempotency-Key: 8c8f7d-example
```

The backend stores the key with the payment operation.

```sql
CREATE TABLE payment_requests (
  id UUID PRIMARY KEY,
  idempotency_key VARCHAR(100) UNIQUE NOT NULL,
  booking_id UUID NOT NULL,
  status VARCHAR(30) NOT NULL
);
```

If the same key arrives again, return the existing payment result rather than creating a new payment operation.

Use the payment provider's own idempotency mechanism too, where supported.

### **Payment workflow**

```plaintext
Booking Service
      |
      v
Create Payment Intent
      |
      v
Payment Provider
      |
      v
Payment Webhook
      |
      v
Verify Signature
      |
      v
Update Payment Status
      |
      v
Confirm Booking
```

Never trust a browser redirect alone as proof of payment. Verify the provider's signed webhook or retrieve the payment status through a trusted server-to-server API.

## **8. Kafka – Asynchronous communication**

Why do we need Kafka?

Suppose a booking succeeds. The user needs a ticket, but the system also needs to:

- Send SMS.
- Send email.
- Update analytics.
- Notify downstream services.
- Generate a booking event.

These tasks should not all block the booking response.

### **Architecture**

```plaintext
             Booking Service
                    |
                    v
                Kafka Topic
                    |
       +------------+------------+
       |            |            |
       v            v            v
   SMS Worker   Email Worker  Analytics
       |            |            |
       v            v            v
    SMS API      Email API    Dashboard
```

Example event:

```json
{
  "eventId": "evt-123",
  "eventType": "BookingConfirmed",
  "bookingId": "booking-456",
  "userId": "user-789",
  "timestamp": "2026-12-31T10:00:00Z"
}
```

Node.js Kafka producer using KafkaJS:

```typescript
import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "booking-service",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

await producer.connect();

async function publishBookingEvent(event: object) {
  await producer.send({
    topic: "booking-events",
    messages: [
      {
        key: "booking-456",
        value: JSON.stringify(event),
      },
    ],
  });
}
```

### **Important production problem: Database and Kafka consistency**

Consider:

```plaintext
1. Booking saved in PostgreSQL.
2. Node.js process crashes.
3. Kafka event never published.
```

The booking exists, but notification services never hear about it.

**Solution: Transactional Outbox Pattern.**

Save the booking and an outbox event in the same PostgreSQL transaction.

```sql
BEGIN;

UPDATE bookings
SET status = 'CONFIRMED'
WHERE id = $1;

INSERT INTO outbox_events (
  id,
  event_type,
  aggregate_id,
  payload
)
VALUES (
  gen_random_uuid(),
  'BookingConfirmed',
  $1,
  $2
);

COMMIT;
```

A separate publisher reads unpublished outbox records and publishes them to Kafka.

If it publishes an event twice after a crash, consumers must deduplicate it using the event ID.

This gives reliable, at-least-once event delivery—not automatic exactly-once processing across every service.

## **9. Redis – Where should we use caching?**

Redis is useful for fast-changing coordination data and frequently accessed information.

| Use case        | Redis usage              |
| --------------- | ------------------------ |
| Train search    | Cache search results     |
| Queue position  | Store queue metadata     |
| Admission token | Short-lived token state  |
| Rate limiting   | Request counters         |
| Session data    | Session metadata         |
| Booking status  | Short-lived status cache |

But be careful:

**Never treat a cached seat count as the final authority for selling a seat.**

For example:

```typescript
const cachedSeats = await redis.get("train:123:available");
```

This is useful for displaying an approximate availability result.

The actual reservation must still be checked atomically against authoritative inventory.

### **Cache invalidation**

When a booking succeeds:

```plaintext
PostgreSQL inventory updated
          |
          v
BookingConfirmed event
          |
          v
Cache invalidation worker
          |
          v
Redis availability key deleted
```

Use a short TTL as an additional safety measure.

## **10. Waitlist management**

What happens when all four seats are taken?

The platform may offer waitlist or other availability options according to its business rules.

A simplified model:

```plaintext
Seat inventory = 4

User A → Confirmed
User B → Confirmed
User C → Confirmed
User D → Confirmed
User E → Waitlist 1
User F → Waitlist 2
```

Example table:

```sql
CREATE TABLE waitlist (
  id UUID PRIMARY KEY,
  booking_request_id UUID NOT NULL,
  train_id BIGINT NOT NULL,
  journey_date DATE NOT NULL,
  queue_position INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL
);
```

When inventory becomes available, a worker can process eligible waitlist entries.

Important requirements:

- Define eligibility and priority rules.
- Process waitlist promotions transactionally.
- Prevent the same seat from being assigned twice.
- Handle cancellation and expiry.
- Notify users after successful promotion.

A waitlist position should not be confused with a guaranteed confirmed ticket.

## **11. Failure scenarios – What happens in production?**

| Failure                   | Expected handling                                          |
| ------------------------- | ---------------------------------------------------------- |
| Redis unavailable         | Fail safely or switch to controlled admission fallback     |
| Kafka unavailable         | Persist events in outbox; retry publishing                 |
| Payment API timeout       | Mark outcome pending; reconcile before releasing inventory |
| Node.js server crashes    | Load balancer routes to healthy instances                  |
| Database unavailable      | Stop new reservations; recover database safely             |
| Duplicate booking request | Return existing result using idempotency                   |
| Seat hold expires         | Release inventory transactionally                          |
| Duplicate Kafka event     | Consumer deduplicates by event ID                          |

### **Most important edge case: Payment succeeds but booking confirmation fails**

Imagine:

```plaintext
Seat held
   |
Payment successful
   |
Node.js crashes
   |
Booking not confirmed
```

This must not result in silently losing the user's payment.

A robust design uses:

- Durable payment records.
- Reservation state transitions.
- Payment webhooks.
- Idempotent confirmation.
- Reconciliation workers.
- Refund or compensation workflows when confirmation is impossible.

Do not release the seat just because a payment request timed out. The provider may have successfully processed it.

## **12. Database design**

A simplified relational model:

**Users**

```plaintext
id (PK)
name
email
```

**Trains**

```plaintext
id (PK)
train_number
source
destination
```

**Seats**

```plaintext
id (PK)
train_id (FK)
journey_date
coach
seat_number
status
```

**Reservations**

```plaintext
id (PK)
user_id (FK)
seat_id (FK)
status
expires_at
```

**Payments**

```plaintext
id (PK)
reservation_id (FK)
provider_reference
amount
status
```

**Bookings**

```plaintext
id (PK)
reservation_id (FK)
user_id (FK)
status
```

**Outbox Events**

```plaintext
id (PK)
event_type
aggregate_id
payload
published_at
```

For production, add unique constraints to prevent duplicate seat assignments and duplicate booking operations. Index common lookup fields such as `train_id`, `journey_date`, `status`, and `expires_at`.

## **13. Booking state machine**

A booking should have clearly defined states.

**REQUESTED**

**SEAT_HELD**

**PAYMENT_PENDING**

**CONFIRMED**

**FAILED / EXPIRED**

A payment timeout may need a `PAYMENT_UNKNOWN` or reconciliation state rather than immediately moving to `FAILED`.

Never allow arbitrary status updates. Define permitted transitions and validate them transactionally.

## **14. Scaling the architecture**

How do we handle millions of requests?

| Layer          | Scaling strategy                               |
| -------------- | ---------------------------------------------- |
| React frontend | CDN and static asset caching                   |
| API Gateway    | Multiple instances                             |
| Node.js        | Horizontal scaling                             |
| Queue service  | Partitioned admission                          |
| Redis          | Replication and sharding                       |
| Kafka          | Topic partitions and consumer groups           |
| PostgreSQL     | Indexing, partitioning, read replicas          |
| Workers        | Horizontal scaling with controlled concurrency |
| Observability  | Centralized metrics and distributed traces     |

### **Why partition Kafka?**

For example:

```plaintext
booking-events
       |
  Kafka Partitions
       |
 +-----+-----+-----+
 |     |     |     |
 P0    P1    P2    P3
 |     |     |     |
Worker Worker Worker Worker
```

Events with the same booking ID can use the same partition key, helping preserve ordering for that booking.

However, a single extremely popular train or inventory record can still become a hot spot. Partitioning the event stream does not automatically solve contention on one seat inventory row.

## **15. Observability – How do we know the system is healthy?**

Monitor these metrics:

| Metric                     | What it tells us         |
| -------------------------- | ------------------------ |
| Request rate               | Incoming traffic         |
| p95/p99 latency            | Slow requests            |
| HTTP 5xx rate              | Application failures     |
| Queue depth                | Waiting requests         |
| Oldest queue age           | How long users wait      |
| Seat reservation conflicts | Inventory contention     |
| Payment pending count      | Unresolved payments      |
| DB connection pool         | Database pressure        |
| Event loop delay           | Node.js responsiveness   |
| Kafka consumer lag         | Worker processing delays |

Suggested monitoring stack:

Node.js Services

OpenTelemetry + Prometheus

Grafana Dashboards

Alertmanager

Example alerts:

- Booking API p99 latency exceeds its SLO.
- Queue age rises continuously.
- Payment reconciliation backlog increases.
- Database connection pool is exhausted.
- Inventory reservation errors spike.

## **16. Complete technology mapping**

| Requirement        | Technology                |
| ------------------ | ------------------------- |
| Frontend           | React, TypeScript         |
| API                | Node.js, Express          |
| API Gateway        | Nginx / AWS API Gateway   |
| Load balancing     | Nginx / ALB               |
| Queue coordination | Redis                     |
| Event streaming    | Kafka                     |
| Database           | PostgreSQL                |
| Payment            | External payment provider |
| Background workers | Node.js                   |
| Containerization   | Docker                    |
| Orchestration      | Kubernetes                |
| Monitoring         | Prometheus + Grafana      |
| Tracing            | OpenTelemetry             |

## **17. Senior developer interview questions**

These are the questions I would expect after presenting this architecture.

**Interview revision**

8/8 revealed

**Q1. What happens if 10,000 users try to book the last seat?**

<details><summary>Show Answer</summary>


Use an atomic conditional database update or row-level transaction locking. Only one reservation succeeds.


</details>

**Q2. Why not use Redis alone for seat allocation?**

<details><summary>Show Answer</summary>


Redis is useful for fast coordination, but durable inventory correctness should be enforced by the authoritative transactional data store.


</details>

**Q3. What if payment succeeds but the response times out?**

<details><summary>Show Answer</summary>


Use a durable payment state, provider idempotency, webhook verification and reconciliation. Don't assume timeout means payment failure.


</details>

**Q4. Why use Kafka instead of calling notification APIs directly?**

<details><summary>Show Answer</summary>


Kafka decouples non-critical work, supports independent consumers, buffering and replay.


</details>

**Q5. What if Kafka publishes the same event twice?**

<details><summary>Show Answer</summary>


Use idempotent consumers and a durable event ID deduplication record.


</details>

**Q6. Why not hold a database transaction open during payment?**

<details><summary>Show Answer</summary>


External calls can take a long time or time out, holding locks and database connections. Commit a temporary reservation first.


</details>

**Q7. Does a load balancer guarantee FIFO booking?**

<details><summary>Show Answer</summary>


No. Fairness must be explicitly implemented in the admission or queue layer.


</details>

**Q8. How would you prevent one user from creating thousands of queue entries?**

<details><summary>Show Answer</summary>


Authenticate users, deduplicate requests, apply rate limits and enforce admission-token policies.

Hide all answers


</details>

## **18. The five most important architectural decisions**

1. **Traffic control:** Do not allow unlimited requests to reach the booking service simultaneously.
2. **Fairness:** Define exactly how queue order and admission priority work.
3. **Inventory correctness:** Use atomic database operations to prevent double booking.
4. **Payment reliability:** Use idempotency, durable state, webhooks, and reconciliation.
5. **Failure recovery:** Use an outbox, Kafka consumers, retries, and compensating actions.

The most important interview takeaway:

> A scalable booking system is not simply a collection of fast servers. It is a system that controls admission, protects scarce inventory, handles concurrent transactions correctly, and recovers safely from partial failures.

**Recommended implementation sequence:** Build this as a Node.js project in stages: first the PostgreSQL inventory and atomic reservation API, then Redis admission queue, payment lifecycle, Kafka outbox, and finally monitoring and load testing.
