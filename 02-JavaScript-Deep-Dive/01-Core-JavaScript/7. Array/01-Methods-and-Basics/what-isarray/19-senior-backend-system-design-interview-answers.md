# **Senior Backend & System Design Interview Answers**

These five scenarios test distributed-system architecture, reliability, data consistency, scalability, and failure recovery. I'll cover the architecture, implementation strategy, important trade-offs, and interview points for each.

## **1. Design a multi-tenant SaaS application with tenant-level data isolation**

### **Real-world scenario**

Imagine building a SaaS project-management platform used by multiple companies.

- Company A has 500 employees.
- Company B has 2,000 employees.
- Company C has 100 employees.

All companies use the same application, but one tenant must never access another tenant's data.

### **1.1 Architecture**

**Client applications**

Tenant A · Tenant B · Tenant C

**API Gateway / Authentication**

Validate identity and resolve tenant context

**Node.js application services**

Tenant-aware authorization and data access

**Tenant A**

Data partition

**Tenant B**

Data partition

**Tenant C**

Data partition

### **1.2 Three database isolation strategies**

| Strategy                          | Description               | Best suited for               |
| --------------------------------- | ------------------------- | ----------------------------- |
| Shared database, shared tables    | Every row has `tenant_id` | Most SaaS applications        |
| Shared database, separate schemas | Each tenant has a schema  | Moderate isolation            |
| Separate database per tenant      | Independent database      | Strong isolation / enterprise |

**Approach 1: Shared tables**

```sql
CREATE TABLE projects (
    id BIGINT PRIMARY KEY,
    tenant_id UUID NOT NULL,
    project_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_projects_tenant
ON projects(tenant_id);
```

Every tenant-owned query must include the tenant identifier:

```sql
SELECT *
FROM projects
WHERE tenant_id = $1
AND id = $2;
```

**Approach 2: Separate schemas**

```plaintext
database
  ├── tenant_a
  │     ├── users
  │     └── projects
  ├── tenant_b
  │     ├── users
  │     └── projects
  └── tenant_c
        ├── users
        └── projects
```

**Approach 3: Separate databases**

```plaintext
Tenant A → Database A
Tenant B → Database B
Tenant C → Database C
```

This provides stronger infrastructure-level isolation, but increases operational cost, migrations, backups, and connection management complexity.

### **1.3 Resolve tenant context in Node.js**

Tenant identity should come from a trusted, validated authentication context, not from an arbitrary request header.

```javascript
function tenantMiddleware(req, res, next) {
  const user = req.user;

  if (!user?.tenantId) {
    return res.status(403).json({
      message: "Tenant context missing"
    });
  }

  req.tenantId = user.tenantId;

  next();
}
```

Then create a tenant-aware repository:

```javascript
class ProjectRepository {
  constructor(db, tenantId) {
    this.db = db;
    this.tenantId = tenantId;
  }

  async findAll() {
    return this.db.query(
      `SELECT * FROM projects
       WHERE tenant_id = $1`,
      [this.tenantId]
    );
  }

  async findById(id) {
    return this.db.query(
      `SELECT * FROM projects
       WHERE tenant_id = $1 AND id = $2`,
      [this.tenantId, id]
    );
  }
}
```

### **1.4 Add PostgreSQL Row-Level Security**

For defense in depth, PostgreSQL supports Row-Level Security (RLS).

```sql
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation
ON projects
USING (
  tenant_id =
  current_setting('app.tenant_id')::uuid
)
WITH CHECK (
  tenant_id =
  current_setting('app.tenant_id')::uuid
);
```

Set the tenant context within each transaction:

```sql
BEGIN;

SELECT set_config(
  'app.tenant_id',
  'tenant-uuid',
  true
);

SELECT * FROM projects;

COMMIT;
```

The third argument to `set_config` makes the setting transaction-local. Use transaction-scoped connections and ensure tenant context cannot leak through a connection pool.

### **1.5 Additional isolation considerations**

- Redis keys: `tenant:{tenantId}:projects`.
- Kafka events: include `tenantId` and validate it at consumers.
- Object storage: tenant-specific prefixes and access policies.
- Background jobs: carry tenant context explicitly.
- Audit logs: record tenant, user, action, and resource.
- Database constraints: use tenant-aware unique keys and foreign keys.
- Admin access: require explicit privileged authorization and audit it.

**Interview takeaway:** Tenant isolation must be enforced at every layer, especially the database. Filtering data only in React or relying on a frontend-supplied `tenantId` is not security.

## **2. Implement distributed tracing across Node.js microservices using OpenTelemetry**

### **Real-world scenario**

An order API calls:

1. User service
2. Inventory service
3. Payment service
4. Notification service

The order request takes 5 seconds, but you don't know which service is slow.

Distributed tracing lets you follow one request across all services.

### **2.1 Architecture**

**API Gateway**

Trace ID: abc-123

**Order Service**

Span 1

**User Service**

Span 2

**Inventory Service**

Span 3

**Payment Service**

Span 4

**OpenTelemetry Collector**

Collect, process, export telemetry

**Trace backend**

Jaeger / Grafana Tempo / compatible backend

### **2.2 Important concepts**

| Concept             | Meaning                                    |
| ------------------- | ------------------------------------------ |
| Trace               | Complete end-to-end request                |
| Span                | Individual operation within a trace        |
| Trace ID            | Unique identifier for the trace            |
| Span ID             | Unique identifier for an operation         |
| Parent Span         | Relationship between operations            |
| Context propagation | Passing trace information between services |
| Baggage             | Additional contextual key-value data       |

Example:

```plaintext
Trace ID: abc-123

Order Service       0ms ───────────── 500ms
  User Service      20ms ── 80ms
  Inventory         100ms ───── 250ms
  Payment           260ms ─────── 450ms
```

### **2.3 Install packages**

```bash
npm install \
  @opentelemetry/api \
  @opentelemetry/sdk-node \
  @opentelemetry/auto-instrumentations-node \
  @opentelemetry/exporter-trace-otlp-http
```

### **2.4 Configure OpenTelemetry**

Create `tracing.js`:

```javascript
const { NodeSDK } =
  require("@opentelemetry/sdk-node");

const {
  getNodeAutoInstrumentations
} = require(
  "@opentelemetry/auto-instrumentations-node"
);

const {
  OTLPTraceExporter
} = require(
  "@opentelemetry/exporter-trace-otlp-http"
);

const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({
    url: "http://localhost:4318/v1/traces"
  }),

  instrumentations: [
    getNodeAutoInstrumentations()
  ]
});

sdk.start();

process.on("SIGTERM", async () => {
  await sdk.shutdown();
  process.exit(0);
});
```

Load tracing before importing application modules:

```javascript
// First import
require("./tracing");

// Then load application
require("./server");
```

This allows supported libraries to be instrumented before they are initialized.

### **2.5 Create custom spans**

```javascript
const {
  trace,
  SpanStatusCode
} = require("@opentelemetry/api");

const tracer = trace.getTracer("order-service");

async function createOrder(order) {
  return tracer.startActiveSpan(
    "create-order",
    async (span) => {
      try {
        span.setAttribute(
          "order.type",
          order.type
        );

        const result = await saveOrder(order);

        span.setStatus({
          code: SpanStatusCode.OK
        });

        return result;
      } catch (error) {
        span.recordException(error);

        span.setStatus({
          code: SpanStatusCode.ERROR
        });

        throw error;
      } finally {
        span.end();
      }
    }
  );
}
```

### **2.6 Propagate context between services**

For HTTP requests, OpenTelemetry instrumentation can automatically propagate W3C Trace Context headers:

```plaintext
traceparent: 00-<trace-id>-<parent-span-id>-01
```

For Kafka, inject trace context into message headers when producing and extract it when consuming. For asynchronous workflows, use the appropriate parent or span-link relationship rather than assuming every message is a synchronous child call.

**Important:** Do not manually create a new unrelated trace for every microservice request.

### **2.7 Production considerations**

- Use sampling to control telemetry volume.
- Avoid recording passwords, tokens, payment details, or personal data.
- Add service name, environment, and version attributes.
- Monitor trace export failures and collector availability.
- Use traces together with metrics and structured logs.
- Propagate context through HTTP, Kafka, and background jobs.

**Interview takeaway:** OpenTelemetry provides vendor-neutral instrumentation and context propagation. A trace explains where time is spent; metrics show how often a problem occurs; logs provide detailed event context.

## **3. Design a high-availability system with Redis Cluster and Kafka replication**

### **Real-world scenario**

An e-commerce application must continue operating when:

- A Redis node fails.
- A Kafka broker becomes unavailable.
- A machine or availability zone goes down.
- Network interruptions occur.

### **3.1 High-level architecture**

**Node.js application instances**

Multiple instances across availability zones

**Redis Cluster**

Primary A

Replica A

Primary B

Replica B

Primary C

Replica C

**Kafka Cluster**

Broker 1

Partition leaders

Broker 2

Replicas

Broker 3

Replicas

### **3.2 Redis Cluster high availability**

Redis Cluster provides:

- Data sharding across multiple primary nodes.
- Replication for each primary.
- Automatic failover when a primary becomes unavailable, provided an eligible replica can be promoted.
- Distributed key slots.

Example:

```plaintext
Redis Cluster

Primary 1 → Replica 1
Primary 2 → Replica 2
Primary 3 → Replica 3
```

If Primary 1 fails, an eligible replica can be promoted.

Node.js example using `ioredis`:

```javascript
const Redis = require("ioredis");

const redis = new Redis.Cluster([
  { host: "redis-1", port: 6379 },
  { host: "redis-2", port: 6379 },
  { host: "redis-3", port: 6379 }
], {
  redisOptions: {
    password: process.env.REDIS_PASSWORD
  },

  clusterRetryStrategy(times) {
    return Math.min(times * 100, 2000);
  }
});

redis.on("error", (error) => {
  console.error("Redis error:", error);
});
```

### **3.3 Kafka replication**

Kafka replicates partitions across brokers.

Example:

```plaintext
Topic: orders
Replication Factor: 3

Partition 0:
Broker 1 → Leader
Broker 2 → Follower
Broker 3 → Follower
```

If Broker 1 fails, Kafka can elect an eligible in-sync replica as the new leader.

Important producer configuration:

```javascript
const producer = kafka.producer({
  idempotent: true,
  maxInFlightRequests: 5
});
```

Recommended topic/broker settings for a three-replica deployment:

```properties
replication.factor=3
min.insync.replicas=2
```

Use producer acknowledgments:

```javascript
await producer.send({
  topic: "orders",
  acks: -1,
  messages: [
    {
      key: order.id,
      value: JSON.stringify(order)
    }
  ]
});
```

`acks: -1` requests acknowledgment from all current in-sync replicas, subject to the topic's replication and ISR configuration.

### **3.4 Failure handling**

| Failure                      | Expected behavior                                         |
| ---------------------------- | --------------------------------------------------------- |
| Redis primary failure        | Replica promotion                                         |
| Redis replica failure        | Primary remains available, redundancy reduced             |
| Kafka leader failure         | New leader elected from eligible ISR                      |
| Kafka broker failure         | Replicas serve affected partitions                        |
| Application instance failure | Load balancer routes to healthy instances                 |
| Network partition            | Retry, timeout, and consistency policy determine behavior |

### **3.5 Important production configurations**

**Redis**

- Distribute primaries and replicas across availability zones.
- Configure `maxmemory` and eviction policies deliberately.
- Use timeouts, bounded retries, and connection pooling.
- Monitor replication lag and failover events.
- Understand that asynchronous replication can lose recently acknowledged writes during some failures.
- Avoid treating Redis as the only durable source of critical business data.

**Kafka**

- Replication factor of 3 across failure domains.
- `min.insync.replicas=2`.
- Producer `acks=-1`.
- Idempotent producer.
- Monitor under-replicated partitions and ISR shrinkage.
- Use consumer groups and safe offset management.
- Test broker and zone failures.

**Important distinction:** Redis Cluster and Kafka replication solve different problems. Redis is typically used for low-latency state/cache access; Kafka is a durable replicated event log. Replication does not automatically guarantee zero data loss or zero downtime.

**Interview takeaway:** High availability requires redundancy, health checks, failover, bounded retries, data consistency decisions, and regular failure testing—not simply adding replicas.

## **4. Implement event sourcing with snapshots and replay**

### **Real-world scenario**

Imagine a banking application maintaining customer account balances.

Instead of storing only the current balance, store every business event that changes the account.

For example:

```plaintext
Account Created       +0
Money Deposited      +5000
Money Withdrawn      -1000
Money Deposited      +2000

Current Balance       6000
```

The event history becomes the source of truth, and the current account balance is calculated by replaying events.

### **4.1 Event sourcing architecture**

**Client / Command API**

Deposit · Withdraw · Transfer

**Command Handler**

Validate business rules

**Append-only Event Store**

AccountCreated · MoneyDeposited · MoneyWithdrawn

**Projection**

Current balance

**Snapshot**

Saved account state

### **4.2 Event store database design**

Example PostgreSQL table:

```sql
CREATE TABLE account_events (
    event_id UUID PRIMARY KEY,
    account_id UUID NOT NULL,
    version BIGINT NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),

    UNIQUE(account_id, version)
);
```

Example event records:

```json
{
  "eventId": "event-001",
  "accountId": "account-101",
  "version": 1,
  "eventType": "AccountCreated",
  "payload": {
    "initialBalance": 0
  }
}
```

```json
{
  "eventId": "event-002",
  "accountId": "account-101",
  "version": 2,
  "eventType": "MoneyDeposited",
  "payload": {
    "amount": 5000
  }
}
```

```json
{
  "eventId": "event-003",
  "accountId": "account-101",
  "version": 3,
  "eventType": "MoneyWithdrawn",
  "payload": {
    "amount": 1000
  }
}
```

The `version` provides an ordering mechanism and supports optimistic concurrency.

### **4.3 Implement event replay in JavaScript**

First define the state:

```javascript
const initialState = {
  balance: 0
};
```

Create an event reducer:

```javascript
function applyEvent(state, event) {
  switch (event.eventType) {
    case "AccountCreated":
      return {
        ...state,
        balance: event.payload.initialBalance
      };

    case "MoneyDeposited":
      return {
        ...state,
        balance:
          state.balance + event.payload.amount
      };

    case "MoneyWithdrawn":
      return {
        ...state,
        balance:
          state.balance - event.payload.amount
      };

    default:
      return state;
  }
}
```

Replay all events:

```javascript
function replayEvents(events) {
  return events.reduce(
    (state, event) => applyEvent(state, event),
    initialState
  );
}
```

Usage:

```javascript
const events = [
  {
    eventType: "AccountCreated",
    payload: { initialBalance: 0 }
  },
  {
    eventType: "MoneyDeposited",
    payload: { amount: 5000 }
  },
  {
    eventType: "MoneyWithdrawn",
    payload: { amount: 1000 }
  }
];

const account = replayEvents(events);

console.log(account.balance); // 4000
```

In production, load events in account-version order and validate that no versions are missing.

### **4.4 Why do we need snapshots?**

Suppose an account has 1 million events.

Replaying every event whenever the account is requested is expensive.

Instead, save a snapshot after a defined number of events.

Example:

```plaintext
Events 1–1000
      ↓
Snapshot at version 1000
      ↓
Events 1001–1100
      ↓
Replay only 100 events
      ↓
Current state at version 1100
```

Snapshot table:

```sql
CREATE TABLE account_snapshots (
    account_id UUID PRIMARY KEY,
    version BIGINT NOT NULL,
    state JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

Snapshot example:

```json
{
  "accountId": "account-101",
  "version": 1000,
  "state": {
    "balance": 250000
  }
}
```

Load snapshot and replay remaining events:

```javascript
async function loadAccount(accountId) {
  const snapshot = await getLatestSnapshot(accountId);

  const startVersion = snapshot?.version ?? 0;

  let state = snapshot?.state ?? initialState;

  const events = await getEventsAfterVersion(
    accountId,
    startVersion
  );

  for (const event of events) {
    state = applyEvent(state, event);
  }

  return state;
}
```

### **4.5 Snapshot creation**

A snapshot can be created periodically or after a certain number of new events.

```javascript
async function createSnapshot(accountId) {
  const snapshot = await loadAccount(accountId);

  await saveSnapshot({
    accountId,
    version: snapshot.version,
    state: snapshot.state
  });
}
```

This is illustrative: the production implementation should capture the state and version consistently. If new events arrive while the snapshot is being created, the saved version must identify exactly which events are represented.

### **4.6 Replay use cases**

| Use case                  | Benefit                            |
| ------------------------- | ---------------------------------- |
| Rebuild account balance   | Reconstruct state                  |
| Audit history             | Know how state changed             |
| Bug correction            | Rebuild projections                |
| New reporting requirement | Create a new projection            |
| Data migration            | Replay into a new model            |
| Debugging                 | Inspect historical business events |

### **4.7 Important production challenges**

**Event versioning**

Events are permanent, so schemas evolve.

For example, an older event may contain:

```json
{
  "amount": 1000
}
```

A newer version may contain:

```json
{
  "amount": 1000,
  "currency": "INR"
}
```

Use explicit event schema versions and upcasters or compatible event handlers.

**Concurrency**

Two commands may attempt to append events to the same account simultaneously.

Use optimistic concurrency:

```sql
INSERT INTO account_events (
    event_id,
    account_id,
    version,
    event_type,
    payload
)
VALUES ($1, $2, $3, $4, $5);
```

The unique constraint on `(account_id, version)` prevents two events from claiming the same version. On conflict, reload state and revalidate the command.

**Other considerations**

- Never silently edit or delete historical events.
- Store event IDs for deduplication.
- Keep event handlers deterministic.
- Rebuild projections without publishing duplicate external side effects.
- Protect sensitive event data and define retention policies.
- Use an outbox when publishing committed events to Kafka.

**Interview takeaway:** Event sourcing stores business events instead of only the latest state. Snapshots optimize reconstruction, while replay enables auditing, rebuilding projections, and historical analysis.

## **5. Design a payment reconciliation system that handles duplicate, delayed, and out-of-order events**

### **Real-world scenario**

An e-commerce application processes payments through an external payment provider.

Your application records a payment as pending, but the provider sends asynchronous webhook events.

Possible problems:

1. The same webhook is delivered multiple times.
2. A successful payment event arrives late.
3. A refund event arrives before an older payment-success event.
4. Your application crashes after receiving an event but before processing it.
5. The provider's records don't match your internal payment records.

You need a reliable reconciliation system.

### **5.1 Architecture**

**Payment Provider**

Payment events · Refund events · Settlement files

**Webhook API**

Verify signature · Validate · Store event

**Kafka Event Topic**

Durable asynchronous processing

**Reconciliation Service**

Deduplication · Ordering · Validation · State transitions

**Payment Ledger**

Internal financial records

**Reconciliation Reports**

Matched / unmatched / exceptions

### **5.2 Database design**

Use separate tables for provider events, payment state, and financial ledger entries.

**Payment table**

```sql
CREATE TABLE payments (
    payment_id UUID PRIMARY KEY,
    order_id UUID NOT NULL,
    provider_payment_id VARCHAR(255) UNIQUE,
    amount BIGINT NOT NULL,
    currency VARCHAR(3) NOT NULL,
    status VARCHAR(50) NOT NULL,
    version BIGINT NOT NULL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT NOW()
);
```

Store amounts in the smallest currency unit, such as paise for INR, rather than floating-point values.

**Provider event inbox**

```sql
CREATE TABLE payment_events (
    event_id VARCHAR(255) PRIMARY KEY,
    provider_payment_id VARCHAR(255) NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    provider_sequence BIGINT,
    provider_created_at TIMESTAMP,
    payload JSONB NOT NULL,
    processing_status VARCHAR(30) DEFAULT 'RECEIVED',
    received_at TIMESTAMP DEFAULT NOW()
);
```

**Financial ledger**

```sql
CREATE TABLE payment_ledger (
    ledger_id UUID PRIMARY KEY,
    payment_id UUID NOT NULL,
    entry_type VARCHAR(50) NOT NULL,
    amount BIGINT NOT NULL,
    currency VARCHAR(3) NOT NULL,
    reference_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

The ledger should be append-only. Corrections should generally be represented by additional compensating entries, not by rewriting historical entries.

### **5.3 Handle duplicate events**

Suppose the provider sends this event three times:

```json
{
  "eventId": "evt-101",
  "paymentId": "pay-101",
  "eventType": "PAYMENT_SUCCESS",
  "amount": 50000
}
```

The provider's event ID is the deduplication key.

```sql
INSERT INTO payment_events (
    event_id,
    provider_payment_id,
    event_type,
    payload
)
VALUES ($1, $2, $3, $4)
ON CONFLICT (event_id) DO NOTHING;
```

For financial processing, also enforce a unique business reference on the ledger entry.

Why both?

- Event ID prevents processing the same provider event twice.
- Ledger reference prevents duplicate financial effects if different events refer to the same business operation.

The event insert, payment update, and ledger insert should be coordinated in a database transaction.

### **5.4 Handle delayed and out-of-order events**

Consider these events:

```plaintext
10:00 → PAYMENT_CREATED
10:05 → PAYMENT_SUCCESS
10:10 → REFUND_COMPLETED
```

But they arrive in this order:

```plaintext
1. REFUND_COMPLETED
2. PAYMENT_CREATED
3. PAYMENT_SUCCESS
```

Do not blindly update payment status based on whichever event arrives last.

Use a state machine and explicit transition rules.

**CREATED**

**SUCCESS**

**REFUNDED**

**FAILED**

Terminal outcome, subject to provider-specific rules

A refund event received before a payment-success event should not necessarily be discarded. It may be stored as pending until the underlying payment is verified.

Use these rules:

- Store every valid provider event.
- Preserve provider timestamps and sequence/version information.
- Apply events according to provider-defined ordering guarantees.
- Keep events that cannot yet be applied in a pending state.
- Query the provider's authoritative payment status when event ordering is ambiguous.
- Do not infer that an event with a later timestamp is always the correct state without considering provider semantics.

### **5.5 Implement a safe state transition**

Example:

```javascript
const transitions = {
  CREATED: ["SUCCESS", "FAILED"],
  SUCCESS: ["REFUNDED", "PARTIALLY_REFUNDED"],
  FAILED: [],
  REFUNDED: [],
  PARTIALLY_REFUNDED: ["REFUNDED"]
};

function canTransition(current, next) {
  return transitions[current]?.includes(next) ?? false;
}
```

Apply a transition:

```javascript
async function updatePaymentStatus(
  payment,
  nextStatus
) {
  if (!canTransition(payment.status, nextStatus)) {
    throw new Error(
      `Invalid transition: ${payment.status} -> ${nextStatus}`
    );
  }

  return updatePaymentInDatabase(
    payment.payment_id,
    payment.version,
    nextStatus
  );
}
```

In production, `updatePaymentInDatabase` should use a conditional update:

```sql
UPDATE payments
SET status = $1,
    version = version + 1,
    updated_at = NOW()
WHERE payment_id = $2
  AND version = $3;
```

If no row is updated, another worker may have changed the payment. Reload and re-evaluate.

### **5.6 Reconciliation against provider settlement files**

Webhooks alone are not enough.

Run a scheduled reconciliation job that compares:

- Internal payment records.
- Provider transaction records.
- Provider settlement reports.
- Refund and chargeback records.

Example:

| Payment | Internal status | Provider status | Result        |
| ------- | --------------- | --------------- | ------------- |
| PAY-101 | SUCCESS         | SUCCESS         | Matched       |
| PAY-102 | PENDING         | SUCCESS         | Missing event |
| PAY-103 | SUCCESS         | FAILED          | Mismatch      |
| PAY-104 | REFUNDED        | REFUNDED        | Matched       |

The reconciliation service should create exception records for mismatches rather than silently changing financial records.

Possible exception categories:

- Missing provider event.
- Missing internal payment.
- Amount mismatch.
- Currency mismatch.
- Duplicate settlement.
- Unexpected refund.
- Delayed settlement.
- Chargeback.

### **5.7 Processing flow with database transactions**

A reliable worker follows this pattern:

```plaintext
Receive Kafka event
       ↓
Begin database transaction
       ↓
Check event ID in inbox
       ↓
Already processed?
    Yes → Skip
    No  → Continue
       ↓
Lock or version-check payment
       ↓
Validate event and state transition
       ↓
Write payment update + ledger entry
       ↓
Mark event processed
       ↓
Commit database transaction
       ↓
Commit Kafka offset
```

If the worker crashes before the database transaction commits, the event can be retried.

If it crashes after the database commit but before the Kafka offset commit, Kafka may deliver the event again. The inbox and ledger uniqueness constraints make that retry safe.

### **5.8 Delayed event recovery and exception handling**

Implement scheduled jobs:

```plaintext
Every few minutes:
  Find events stuck in RECEIVED / PENDING

Every hour:
  Query provider for unresolved payment statuses

Daily:
  Download settlement report
  Compare provider and internal records
  Generate mismatch report
```

For repeated processing failures:

- Retry transient errors with exponential backoff.
- Move permanently failing events to a dead-letter queue.
- Alert operations teams.
- Preserve original event payloads and processing history.
- Provide a controlled manual review and correction workflow.

### **5.9 Important financial-system considerations**

1. Verify webhook signatures and prevent replay attacks.
2. Never trust the webhook amount alone; validate against the stored payment and provider.
3. Use integer minor currency units and verify currency.
4. Keep an immutable audit trail.
5. Use idempotency keys for provider API calls.
6. Distinguish authorization, capture, settlement, refund, and chargeback.
7. Never treat a timeout as proof that a payment failed; query the provider.
8. Reconcile against settlement records, not just webhook notifications.

**Interview takeaway:** A payment reconciliation system needs durable event ingestion, idempotent processing, explicit state transitions, an immutable ledger, provider-side verification, and scheduled reconciliation. Event delivery order must never be treated as financial truth.

## **Quick senior-level interview revision**

| Question               | Most important concept        | Key technology / pattern                  |
| ---------------------- | ----------------------------- | ----------------------------------------- |
| Multi-tenant SaaS      | Tenant isolation              | RLS, tenant-aware queries                 |
| Distributed tracing    | End-to-end request visibility | OpenTelemetry, trace context              |
| High availability      | Replication and failover      | Redis Cluster, Kafka ISR                  |
| Event sourcing         | State reconstruction          | Event store, snapshots, replay            |
| Payment reconciliation | Financial consistency         | Inbox, idempotency, ledger, state machine |

### **Five follow-up questions interviewers may ask**

1. **Multi-tenancy:** How would you migrate a tenant from shared tables to a dedicated database without downtime?
2. **OpenTelemetry:** How would you propagate trace context across Kafka consumers and asynchronous background jobs?
3. **High availability:** What happens when Redis acknowledges a write but the primary fails before replication?
4. **Event sourcing:** How would you change an event schema without breaking historical event replay?
5. **Payment reconciliation:** How would you resolve a payment that is marked successful internally but failed in the provider's settlement report?

These are particularly useful follow-ups because they test implementation decisions and failure recovery rather than just architectural definitions.


