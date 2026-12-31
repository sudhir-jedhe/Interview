# **Advanced System Design Follow-up Questions**

These five questions focus on production migration, distributed consistency, failure recovery, and backward compatibility. These are common areas where senior-level interviews go deeper.

## **1. Multi-tenancy: Migrate a tenant from shared tables to a dedicated database without downtime**

### **Real-world scenario**

Initially, all tenants share one PostgreSQL database:

```plaintext
Shared Database
  ├── Tenant A
  ├── Tenant B
  ├── Tenant C
  └── Tenant D
```

Tenant A grows significantly and requires a dedicated database.

Target architecture:

```plaintext
Tenant A → Dedicated Database A

Tenant B ─┐
Tenant C ─┼── Shared Database
Tenant D ─┘
```

The challenge is migrating Tenant A while users continue reading and writing data.

### **1.1 Recommended migration strategy: Expand, migrate, switch, contract**

1. **Prepare dedicated database**

   Provision schema, indexes, permissions, and migration version.
2. **Backfill existing data**

   Copy Tenant A records from shared tables to dedicated tables.
3. **Synchronize ongoing writes**

   Capture changes made during the backfill and apply them to the new database.
4. **Validate consistency**

   Compare row counts, checksums, relationships, and important business totals.
5. **Switch tenant routing**

   Route new Tenant A requests to the dedicated database.
6. **Monitor and retire old data**

   Keep a rollback window before removing Tenant A's old records.

### **1.2 Introduce a tenant database registry**

Do not hardcode database selection throughout your application.

```sql
CREATE TABLE tenant_database_registry (
    tenant_id UUID PRIMARY KEY,
    database_key VARCHAR(100) NOT NULL,
    migration_status VARCHAR(30) NOT NULL
);
```

Example:

| Tenant | Database key | Status    |
| ------ | ------------ | --------- |
| A      | dedicated_a  | DEDICATED |
| B      | shared_main  | SHARED    |
| C      | shared_main  | SHARED    |

Node.js routing:

```javascript
async function getTenantDatabase(tenantId) {
  const tenant = await registry.findByTenantId(tenantId);

  if (!tenant) {
    throw new Error("Unknown tenant");
  }

  return databaseConnections.get(tenant.databaseKey);
}
```

### **1.3 Backfill data in batches**

```sql
SELECT *
FROM projects
WHERE tenant_id = $1
  AND id > $2
ORDER BY id
LIMIT 1000;
```

Copy each batch into the dedicated database using idempotent upserts.

```sql
INSERT INTO projects (
    id,
    tenant_id,
    project_name
)
VALUES ($1, $2, $3)
ON CONFLICT (id)
DO UPDATE SET
    project_name = EXCLUDED.project_name;
```

Use a stable checkpoint so the migration can resume after failure.

### **1.4 Capture writes during migration**

The difficult part is that users may continue changing records while the backfill is running.

There are two common approaches:

**Approach A: Change Data Capture (CDC)**

Use PostgreSQL logical replication or a CDC tool such as Debezium.

```plaintext
Shared Database
      |
      | Initial snapshot
      ↓
Dedicated Database

Shared DB changes
      |
      | CDC stream
      ↓
Dedicated Database
```

CDC captures inserts, updates, and deletes that occur during the migration.

**Approach B: Transactional dual-write**

Write changes to both databases through a controlled migration service.

However, two independent database writes are not atomic. One may succeed while the other fails. Therefore, naive dual-write is unsafe.

If using dual-write, maintain a durable migration log/outbox, retries, idempotent application, and reconciliation.

### **1.5 Cutover strategy**

Before switching:

- Verify CDC lag is zero or within an agreed threshold.
- Confirm data counts and checksums.
- Verify tenant-specific foreign keys and indexes.
- Test read and write operations against the new database.

Then update the routing registry:

```sql
UPDATE tenant_database_registry
SET database_key = 'dedicated_a',
    migration_status = 'DEDICATED'
WHERE tenant_id = 'tenant-a';
```

Use atomic configuration updates and cache invalidation so all application instances eventually route consistently.

### **1.6 Rollback strategy**

Keep the old database available during a defined rollback window.

A rollback is not simply changing the routing entry if the new database has accepted writes.

You must first reconcile or replicate post-cutover writes back to the old database, or otherwise have a tested recovery mechanism.

**Interview takeaway:** Use batch backfill + CDC + validation + controlled cutover. Avoid uncontrolled dual writes. The migration must have a tested rollback plan and a clear source of truth at every stage.

## **2. OpenTelemetry: Propagate trace context across Kafka consumers and asynchronous background jobs**

### **Real-world scenario**

An API receives an order request and publishes an event to Kafka.

A background consumer processes it later.

```plaintext
API Gateway
    ↓
Order Service
    ↓
Kafka
    ↓
Inventory Consumer
    ↓
Payment Consumer
    ↓
Notification Worker
```

The challenge: these operations may execute on different machines and at different times, but should remain traceable.

### **2.1 Understand context propagation**

OpenTelemetry uses the W3C Trace Context standard.

The most important HTTP-style header is:

```plaintext
traceparent:
00-<trace-id>-<span-id>-01
```

Kafka doesn't automatically behave like HTTP. The producer must inject trace context into message headers, and the consumer must extract it.

### **2.2 Producer implementation**

Install:

```bash
npm install \
  @opentelemetry/api \
  @opentelemetry/core
```

Example using the OpenTelemetry API:

```javascript
const {
  context,
  propagation,
  trace
} = require("@opentelemetry/api");

const tracer = trace.getTracer("order-service");

async function publishOrderEvent(kafka, order) {
  return tracer.startActiveSpan(
    "publish-order-event",
    async (span) => {
      try {
        const headers = {};

        propagation.inject(
          context.active(),
          headers
        );

        await kafka.send({
          topic: "orders",
          messages: [{
            key: order.id,
            value: JSON.stringify(order),
            headers
          }]
        });
      } catch (error) {
        span.recordException(error);
        throw error;
      } finally {
        span.end();
      }
    }
  );
}
```

The Kafka message carries the trace context in its headers.

### **2.3 Consumer implementation**

The consumer extracts the context and creates a processing span.

```javascript
const {
  context,
  propagation,
  trace,
  SpanKind
} = require("@opentelemetry/api");

const tracer = trace.getTracer("inventory-service");

async function processOrderMessage(message) {
  const extractedContext = propagation.extract(
    context.active(),
    message.headers
  );

  return context.with(
    extractedContext,
    async () => {
      return tracer.startActiveSpan(
        "process-order",
        {
          kind: SpanKind.CONSUMER
        },
        async (span) => {
          try {
            const order = JSON.parse(
              message.value.toString()
            );

            span.setAttribute(
              "order.id",
              order.id
            );

            await updateInventory(order);
          } catch (error) {
            span.recordException(error);
            throw error;
          } finally {
            span.end();
          }
        }
      );
    }
  );
}
```

This assumes the Kafka client returns headers in a form supported by the propagator. Some clients return header values as buffers; normalize them to strings before extraction if necessary.

### **2.4 Asynchronous background jobs**

Consider a BullMQ job:

```plaintext
Order API
   ↓
BullMQ Queue
   ↓
Worker
   ↓
Generate Invoice
```

Trace context must be stored in the job payload or job metadata.

Producer:

```javascript
const headers = {};

propagation.inject(
  context.active(),
  headers
);

await queue.add("generate-invoice", {
  orderId: "order-101",
  traceContext: headers
});
```

Worker:

```javascript
async function invoiceWorker(job) {
  const parentContext = propagation.extract(
    context.active(),
    job.data.traceContext
  );

  return context.with(
    parentContext,
    async () => {
      return tracer.startActiveSpan(
        "generate-invoice",
        async (span) => {
          try {
            await generateInvoice(
              job.data.orderId
            );
          } finally {
            span.end();
          }
        }
      );
    }
  );
}
```

### **2.5 Parent-child relationships versus span links**

There is an important senior-level distinction.

- Use a parent-child relationship when a single message represents continuation of one request.
- Use span links when processing is detached, batched, fan-in/fan-out, or associated with multiple originating traces.

For example, one batch job that consumes 100 messages may need links to the 100 originating spans rather than pretending it has 100 parents.

### **2.6 Production considerations**

- Propagate trace context through every asynchronous boundary.
- Do not place sensitive information in baggage.
- Avoid creating new root traces unnecessarily.
- Use consistent instrumentation across services.
- Add retry attempt attributes.
- For delayed jobs, record queue wait time separately from processing time.
- Avoid making trace export a dependency for business processing.

**Interview takeaway:** Context propagation connects traces across asynchronous boundaries. Kafka headers and job metadata carry the context, while OpenTelemetry creates spans around producer and consumer operations.

## **3. High availability: What happens when Redis acknowledges a write but the primary fails before replication?**

### **Real-world scenario**

You have:

```plaintext
Application
    |
    v
Redis Primary
    |
    | Asynchronous replication
    v
Redis Replica
```

The application executes:

```redis
SET payment:101 SUCCESS
```

Redis Primary acknowledges the write.

However, before the write reaches the replica, the primary crashes.

The replica gets promoted, but it does not contain the latest write.

Potential data loss

The application was told that the write succeeded, but the new primary has lost that update.

### **3.1 Why does this happen?**

Redis replication is asynchronous by default.

```plaintext
1. Application sends SET
2. Primary writes to memory
3. Primary sends success response
4. Replica has not received the write yet
5. Primary crashes
6. Replica is promoted
7. Latest write is missing
```

This means Redis replication does not provide strict zero-data-loss guarantees.

### **3.2 Mitigation strategies**

**Approach 1: WAIT command**

Redis supports `WAIT`, which waits for a specified number of replicas to acknowledge previous writes from the current connection.

```javascript
await redis.set("payment:101", "SUCCESS");

const replicasAcknowledged = await redis.wait(1, 1000);

if (replicasAcknowledged < 1) {
  throw new Error(
    "Replica acknowledgment not received"
  );
}
```

This reduces the risk of losing an acknowledged write.

However, `WAIT` does not make Redis strongly consistent or guarantee that an acknowledged replica will always be promoted.

Use the same Redis connection for the write and `WAIT`, and account for the possibility of a timeout after the primary has already applied the write.

**Approach 2: AOF persistence**

Enable Append Only File persistence:

```conf
appendonly yes
appendfsync everysec
```

Common policies:

| Policy     | Behavior                                                  |
| ---------- | --------------------------------------------------------- |
| `always`   | Sync after every write; higher durability, higher latency |
| `everysec` | Sync approximately every second                           |
| `no`       | Let the operating system decide when to flush             |

AOF improves local durability but does not solve asynchronous replication loss on its own.

**Approach 3: Keep critical transactions in a durable database**

For payments, orders, and financial records:

```plaintext
Payment Request
      |
      v
PostgreSQL Transaction
      |
      ├── Payment Record
      └── Outbox Event
               |
               v
             Kafka
               |
               v
          Redis Cache
```

The database is the source of truth.

Redis is used for caching, rate limiting, sessions, or other use cases where its consistency guarantees are appropriate.

### **3.3 Recovery after failover**

Suppose the application reads:

```plaintext
payment:101 = PENDING
```

even though it previously received a successful Redis write.

Recovery should:

1. Detect Redis failover.
2. Reconnect through the Redis Cluster client.
3. Treat potentially lost cache entries as stale or missing.
4. Reload authoritative data from the database.
5. Rebuild the cache.
6. Reconcile any important operations using durable records.

### **3.4 Important distinction**

| Mechanism              | What it provides                                                   |
| ---------------------- | ------------------------------------------------------------------ |
| Redis replication      | Replica copies of primary data                                     |
| `WAIT`                 | Acknowledgment from replicas                                       |
| AOF                    | Local persistence                                                  |
| Redis Cluster          | Sharding and failover                                              |
| PostgreSQL transaction | Durable business transaction, subject to its configured durability |
| Kafka replication      | Replicated event log with configurable acknowledgment guarantees   |

**Interview takeaway:** Redis high availability does not automatically mean strong consistency. For critical business operations, commit to a durable database first and use Redis as a secondary system.

## **4. Event sourcing: Change an event schema without breaking historical event replay**

### **Real-world scenario**

Initially, your application publishes:

```json
{
  "eventType": "MoneyDeposited",
  "amount": 1000
}
```

Later, the business requires currency information:

```json
{
  "eventType": "MoneyDeposited",
  "amount": 1000,
  "currency": "INR"
}
```

The event store already contains millions of older events without `currency`.

You cannot simply change the old event records and assume replay will work.

### **4.1 Recommended strategy: Version events**

Add an explicit schema version.

Version 1:

```json
{
  "eventType": "MoneyDeposited",
  "eventVersion": 1,
  "payload": {
    "amount": 1000
  }
}
```

Version 2:

```json
{
  "eventType": "MoneyDeposited",
  "eventVersion": 2,
  "payload": {
    "amount": 1000,
    "currency": "INR"
  }
}
```

### **4.2 Use an upcaster**

An upcaster converts an older event representation into the latest internal representation during replay.

```javascript
function upcastEvent(event) {
  if (
    event.eventType === "MoneyDeposited" &&
    event.eventVersion === 1
  ) {
    return {
      ...event,
      eventVersion: 2,
      payload: {
        ...event.payload,
        currency: "INR"
      }
    };
  }

  return event;
}
```

Then replay using the normalized event:

```javascript
function replayEvents(events) {
  return events.reduce((state, rawEvent) => {
    const event = upcastEvent(rawEvent);

    return applyEvent(state, event);
  }, initialState);
}
```

Important: The example assumes that all historical version-1 amounts are INR. If that assumption is not guaranteed, the currency must be recovered from reliable historical context or the event must be treated as ambiguous. Never invent missing financial data.

### **4.3 Alternative: Version-specific event handlers**

Instead of converting old events, maintain separate handlers.

```javascript
function applyEvent(state, event) {
  switch (event.eventType) {
    case "MoneyDeposited":
      if (event.eventVersion === 1) {
        return applyDepositV1(state, event);
      }

      if (event.eventVersion === 2) {
        return applyDepositV2(state, event);
      }

      throw new Error("Unsupported event version");

    default:
      return state;
  }
}
```

This is useful when old and new event semantics differ significantly.

### **4.4 Three migration strategies**

| Strategy                  | How it works                       | Trade-off                          |
| ------------------------- | ---------------------------------- | ---------------------------------- |
| Upcasting                 | Convert old events during reads    | Simple replay interface            |
| Version-specific handlers | Preserve and handle each version   | More handler complexity            |
| Event migration           | Transform stored historical events | Riskier; requires careful auditing |

For financial or audit-sensitive systems, preserving the original event and using upcasters or version-specific handlers is often preferable.

### **4.5 Important: Event schema changes versus business meaning**

Adding an optional field is usually easier than changing the meaning of an existing field.

Example:

Old meaning:

```json
{
  "amount": 1000
}
```

New meaning:

```json
{
  "amount": 1000,
  "amountType": "NET"
}
```

If the new application interprets old amounts as net amounts when they were actually gross amounts, replay can produce incorrect financial state.

For a genuine semantic change, consider introducing a new event type:

```plaintext
MoneyDepositedV1
MoneyDepositedV2
```

Or use an explicit versioned event contract with clearly defined semantics.

### **4.6 Safe deployment strategy**

1. Deploy consumers that understand both old and new versions.
2. Confirm all application instances support the new schema.
3. Start producing version-2 events.
4. Monitor unsupported-version errors.
5. Replay historical events in a test environment.
6. Rebuild projections and compare results.
7. Retain the original event data and migration history.

### **4.7 Snapshot compatibility**

Snapshots also need schema versioning.

```json
{
  "snapshotVersion": 2,
  "accountId": "account-101",
  "aggregateVersion": 1000,
  "state": {
    "balance": 5000,
    "currency": "INR"
  }
}
```

When a snapshot is incompatible, migrate it using a snapshot upcaster or discard and rebuild it from the event stream.

**Interview takeaway:** Never assume historical events will match the latest schema. Use explicit versions, upcasters, backward-compatible handlers, and replay tests.

## **5. Payment reconciliation: Resolve a payment marked successful internally but failed in the provider's settlement report**

### **Real-world scenario**

Your application shows:

```plaintext
Payment ID: PAY-101
Order ID: ORD-501
Amount: ₹5,000
Internal Status: SUCCESS
Provider Settlement Status: FAILED
```

This is a financial discrepancy.

The application must determine whether:

- The customer was charged.
- The payment was captured.
- The provider failed to settle the amount.
- The provider report is delayed or incorrect.
- The transaction needs a refund, retry, or manual investigation.

**Important:** A settlement failure does not automatically mean the original payment failed.

### **5.1 Reconciliation architecture**

**Internal database**

Payments and ledger

**Payment provider**

Transactions and settlement files

**Reconciliation engine**

Compare transaction ID, amount, currency, status

Matched

No action required

Mismatch

Investigation required

**Exception management**

Provider verification · Ledger correction · Audit trail

### **5.2 Step 1: Verify the provider's authoritative status**

First, fetch the payment directly from the provider using its transaction identifier.

```javascript
async function verifyPayment(payment) {
  return provider.getPayment(
    payment.providerPaymentId
  );
}
```

Compare:

```javascript
function comparePayment(internal, provider) {
  return {
    sameAmount:
      internal.amount === provider.amount,

    sameCurrency:
      internal.currency === provider.currency,

    sameTransaction:
      internal.providerPaymentId === provider.id,

    sameStatus:
      internal.status === provider.status
  };
}
```

Also verify the transaction lifecycle:

```plaintext
CREATED
   ↓
AUTHORIZED
   ↓
CAPTURED
   ↓
SETTLED
```

Refunds, reversals, and chargebacks have separate lifecycle events.

A payment can be captured successfully but fail during settlement. These are different business outcomes.

### **5.3 Step 2: Classify the discrepancy**

| Scenario                                                | Investigation / action                               |
| ------------------------------------------------------- | ---------------------------------------------------- |
| Internal SUCCESS, provider CAPTURED, settlement pending | Wait for settlement                                  |
| Internal SUCCESS, provider settlement FAILED            | Investigate settlement failure                       |
| Internal SUCCESS, provider payment FAILED               | Verify provider transaction and investigate mismatch |
| Internal PENDING, provider CAPTURED                     | Update internal state after verification             |
| Internal SUCCESS, provider REFUNDED                     | Verify refund and record compensating ledger entries |
| Amount mismatch                                         | Create financial exception                           |

Never automatically change a payment to FAILED merely because a settlement report contains a failure status.

### **5.4 Step 3: Create an exception record**

```sql
CREATE TABLE reconciliation_exceptions (
    exception_id UUID PRIMARY KEY,
    payment_id UUID NOT NULL,
    exception_type VARCHAR(100) NOT NULL,
    internal_status VARCHAR(50),
    provider_status VARCHAR(50),
    resolution_status VARCHAR(50) DEFAULT 'OPEN',
    created_at TIMESTAMP DEFAULT NOW(),
    resolved_at TIMESTAMP
);
```

Example:

```json
{
  "paymentId": "PAY-101",
  "exceptionType": "SETTLEMENT_STATUS_MISMATCH",
  "internalStatus": "SUCCESS",
  "providerStatus": "FAILED",
  "resolutionStatus": "OPEN"
}
```

This allows operations teams to investigate without losing the original discrepancy.

### **5.5 Step 4: Use a financial ledger**

Never overwrite historical financial entries.

Suppose ₹5,000 was originally recorded as captured.

Your ledger might contain:

```plaintext
Payment Captured       +5000
Settlement Failed      Pending investigation
```

If the provider confirms that the payment was reversed, record a compensating entry:

```plaintext
Payment Reversal       -5000
```

If the provider later settles it successfully, record the corresponding settlement entry.

The exact debit and credit accounts depend on your accounting model. A production ledger should use double-entry bookkeeping, where each transaction balances.

### **5.6 Step 5: Resolve based on provider confirmation**

Example resolution workflow:

```plaintext
Internal SUCCESS
       |
       v
Settlement report FAILED
       |
       v
Fetch provider transaction
       |
       v
Provider confirms status?
       |
       ├── No → Keep exception OPEN
       |
       └── Yes
             |
             v
       Determine failure reason
             |
       ┌─────┴─────────┐
       |               |
  Temporary issue   Permanent failure
       |               |
  Follow provider    Follow refund /
  retry procedure   reversal procedure
       |               |
       └──────┬────────┘
              |
              v
       Update ledger
              |
              v
       Close exception
```

Do not retry a financial operation blindly. Use provider-supported idempotency keys and confirm the existing transaction's status before initiating another operation.

### **5.7 Step 6: Automate reconciliation**

A scheduled reconciliation job can process discrepancies periodically.

```javascript
async function reconcilePayments() {
  const payments =
    await getUnreconciledPayments();

  for (const payment of payments) {
    try {
      const providerPayment =
        await verifyPayment(payment);

      const result = comparePayment(
        payment,
        providerPayment
      );

      if (!result.sameTransaction ||
          !result.sameAmount ||
          !result.sameCurrency) {
        await createException(
          payment,
          providerPayment,
          "TRANSACTION_MISMATCH"
        );

        continue;
      }

      if (!result.sameStatus) {
        await createException(
          payment,
          providerPayment,
          "STATUS_MISMATCH"
        );
      }
    } catch (error) {
      await recordReconciliationFailure(
        payment.payment_id,
        error.message
      );
    }
  }
}
```

This is illustrative. In production, process payments in bounded batches, use provider pagination, rate limits, retry policies, and idempotent exception creation.

### **5.8 Step 7: Monitor financial discrepancies**

Track:

- Total captured amount.
- Total settled amount.
- Total refunded amount.
- Settlement failures.
- Unmatched transactions.
- Amount mismatches.
- Pending reconciliation exceptions.
- Average time to resolve exceptions.

For example:

**Illustrative reconciliation dashboard**

# **98.5%**

Matched transactions

# **1.5%**

Exceptions

# **125**

Pending investigations

