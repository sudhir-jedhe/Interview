# **10. How would you design a secure audit trail that cannot be silently modified?**

## **Problem**

Imagine a financial application where an administrator approves a transaction.

We need to record:

- Who performed the action?
- What action was performed?
- Which transaction was affected?
- When did it happen?
- What was the previous state?
- What was the new state?

An administrator or attacker must not be able to silently modify or delete historical audit records.

## **Recommended architecture**

**User Action**

Approve transaction

**Business Service**

Validate permissions and execute operation

**Transactional Outbox**

Persist business change and audit event atomically

**Audit Event Processor**

Hash chaining and validation

**Immutable Audit Storage**

Restricted access + retention lock

## **Step 1: Design audit event structure**

```json
{
  "eventId": "evt-123",
  "actorId": "user-456",
  "action": "TRANSACTION_APPROVED",
  "resourceId": "txn-789",
  "timestamp": "2026-12-31T10:00:00Z",
  "previousStatus": "PENDING",
  "newStatus": "APPROVED",
  "correlationId": "req-123"
}
```

Avoid including passwords, tokens, or unnecessary sensitive information.

## **Step 2: Make audit records append-only**

Example SQL:

```sql
CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  event_id UUID UNIQUE NOT NULL,
  actor_id UUID NOT NULL,
  action VARCHAR(100) NOT NULL,
  resource_id UUID NOT NULL,
  event_data JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

The application should use an insert-only database role for audit records.

Also:

- Restrict UPDATE permissions.
- Restrict DELETE permissions.
- Restrict direct database access.
- Monitor privileged access.
- Keep independent backups.

Database permissions alone are insufficient against a privileged database administrator.

## **Step 3: Implement hash chaining**

Each audit record contains the hash of the previous record.

Concept:

```javascript
const currentHash = hash(previousHash + JSON.stringify(event));
```

Example:

**Event 1**

Hash: H1

**Event 2**

Previous hash: H1 · Current hash: H2

**Event 3**

Previous hash: H2 · Current hash: H3

If an attacker changes Event 2, its hash changes, and Event 3's previous-hash reference no longer matches.

However, hash chaining alone is not enough: someone with sufficient privileges could rewrite the entire chain.

## **Step 4: Use immutable storage**

For stronger protection, periodically anchor audit-chain hashes in independently controlled storage.

Examples:

- Amazon S3 Object Lock
- AWS CloudTrail
- Independently controlled archival storage.
- Signed audit checkpoints.

For example, S3 Object Lock in Compliance mode can protect objects from deletion or overwrite during the configured retention period, subject to its configuration.

## **Step 5: Ensure business operations and audit events are consistent**

A critical problem:

What if the payment succeeds but the audit event fails?

Use the transactional outbox pattern.

```javascript
await db.transaction(async (trx) => {
  const payment = await createPayment(trx);

  await updatePaymentStatus(trx, payment.id, "APPROVED");

  await trx("outbox").insert({
    eventType: "PAYMENT_APPROVED",
    aggregateId: payment.id,
    payload: JSON.stringify(payment),
  });
});
```

A background worker publishes the outbox event to the audit pipeline.

This ensures the business change and event record are committed together.

**Senior-level takeaway:** A robust audit trail combines append-only permissions, transactional event recording, cryptographic integrity checks, independent storage, and monitoring.

