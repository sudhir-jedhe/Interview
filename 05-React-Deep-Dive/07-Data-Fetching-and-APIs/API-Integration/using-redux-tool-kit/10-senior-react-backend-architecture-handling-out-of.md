# **Senior React / Backend Architecture: Handling out-of-order Kafka events**

I would solve this using **Kafka partitioning + event versioning + idempotent consumers + conditional database updates**.

The most important rule is:

**The CRM Service must never overwrite newer data with an older event.**

Kafka ordering alone is not sufficient. The consumer and database must also protect against stale events.

## **1. Understand the problem**

The customer changes their email three times.

**Events generated**

Version 1 → old\@example.com

Version 2 → savings\@example.com

Version 3 → primary\@example.com

**Events received by CRM**

Version 3

Latest

primary\@example.com

Version 2

Stale event

Version 1

Stale event

Without protection, CRM could overwrite version 3 with version 1.

## **2. Solution 1: Kafka partitioning using customerId**

When publishing events, use `customerId` as the Kafka message key.

```javascript
await producer.send({
  topic: 'customer-events',
  messages: [
    {
      key: String(event.customerId),
      value: JSON.stringify(event),
    },
  ],
});
```

Example:

```json
{
  "eventId": "evt-1003",
  "customerId": 101,
  "version": 3,
  "eventType": "CUSTOMER_EMAIL_UPDATED",
  "email": "primary@example.com"
}
```

Why use `customerId` as the key?

- All events for customer 101 go to the same partition.
- Kafka preserves record order within a partition.
- Different customers can be processed in parallel across partitions.

**Important limitation:** Kafka guarantees ordering within a partition, not across partitions. Also, multiple consumers in the same consumer group do not concurrently own the same partition.

Partitioning helps prevent reordering during normal processing, but it cannot alone solve every ordering issue, especially when events are republished, retried through separate topics, or produced out of order.

## **3. Solution 2: Maintain event version in the CRM database**

This is the most important protection.

CRM should maintain the latest processed customer version.

Example database record:

| customer_id | email                | version |
| ----------- | -------------------- | ------- |
| 101         | primary\@example.com | 3       |

When an event arrives, compare its version with the version already stored.

The rule is:

```plaintext
Incoming version > Stored version
    → Apply update

Incoming version <= Stored version
    → Ignore event
```

### **SQL implementation**

Use a conditional update:

```sql
UPDATE crm_customer
SET
    email = 'primary@example.com',
    version = 3
WHERE
    customer_id = 101
    AND version < 3;
```

Now suppose CRM receives version 2.

```sql
UPDATE crm_customer
SET
    email = 'savings@example.com',
    version = 2
WHERE
    customer_id = 101
    AND version < 2;
```

0 rows updated

Because the database already stores version 3, version 2 cannot overwrite it.

The same applies to version 1.

This is called **optimistic concurrency control using version numbers**.

## **4. Solution 3: Implement idempotent consumers**

Kafka may redeliver the same event.

For example:

```plaintext
Version 3 → received
Version 3 → received again
Version 3 → received again
```

We should ensure that processing the same event repeatedly does not cause duplicate side effects.

Create a processed-events table:

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    processed_at TIMESTAMP
);
```

Consumer implementation:

```javascript
async function processCustomerEvent(event) {
  await database.transaction(async (tx) => {

    // 1. Check duplicate event
    const existing = await tx.processedEvents.find(
      event.eventId
    );

    if (existing) {
      return;
    }

    // 2. Apply only newer versions
    await tx.execute(`
      UPDATE crm_customer
      SET email = ?, version = ?
      WHERE customer_id = ?
      AND version < ?
    `, [
      event.email,
      event.version,
      event.customerId,
      event.version
    ]);

    // 3. Record event as processed
    await tx.processedEvents.insert({
      eventId: event.eventId,
      processedAt: new Date()
    });

  });

  // 4. Acknowledge Kafka only after DB commit
}
```

The CRM update and processed-event insertion must happen in the same database transaction.

This ensures:

- Duplicate event IDs are ignored.
- Older versions cannot overwrite newer data.
- A database failure rolls back both operations.
- Kafka can safely redeliver unacknowledged events.

One subtle point: an old event with a new event ID is not necessarily a duplicate. That is why event-ID deduplication and version checks are both necessary.

## **5. Solution 4: Handle multiple Kafka consumers**

Suppose CRM has three consumer instances:

**CRM consumer group**

**Consumer 1**

Partition 0

**Consumer 2**

Partition 1

**Consumer 3**

Partition 2

Each partition is assigned to only one consumer in this consumer group at a time.

Kafka ensures that one partition is not actively assigned to multiple consumers in the same group at the same time.

However, a consumer can process records asynchronously and complete database writes in a different order.

For example:

```plaintext
Consumer receives Version 2
Consumer receives Version 3

Version 3 database update completes first
Version 2 database update completes later
```

Therefore:

- Preserve sequential processing within a partition when ordering matters.
- Avoid uncontrolled asynchronous processing of records from the same partition.
- Use database version checks even when processing is sequential.
- Ensure safe handling of rebalances and in-flight work.

The database version check remains the final protection.

## **6. Solution 5: Retry and Dead Letter Queue**

Suppose version 3 fails because the CRM database is temporarily unavailable.

I would use:

1. Retry transient failures with exponential backoff and jitter.
2. Keep failed events durable.
3. Move repeatedly failing events to a DLQ or retry workflow.
4. Alert the operations team.
5. Replay events after resolving the problem.

Be careful with retries through separate Kafka topics: a delayed version 2 could arrive after version 3. The database version check protects against this.

## **7. Solution 6: Reconciliation job**

Even with Kafka, retries and version checks, I would implement periodic reconciliation.

Why?

Events might remain in a DLQ, a consumer might have a configuration issue, or a bug might prevent synchronization.

A reconciliation job compares the source Profile Service version with the CRM version.

Example:

| Customer | Profile version | CRM version | Action       |
| -------- | --------------- | ----------- | ------------ |
| 101      | 3               | 3           | Synchronized |
| 102      | 5               | 3           | Reconcile    |
| 103      | 4               | 2           | Reconcile    |

If Profile has version 5 and CRM has version 3, fetch the latest authoritative profile and synchronize CRM.

For large systems, use incremental reconciliation, checkpoints and rate limits rather than repeatedly scanning every customer.

## **8. Complete architecture**

**Profile Service**

Authoritative customer data + version

Transactional Outbox

**Kafka**

Partition key = customerId

**CRM Consumer**

1. Check event ID for duplicates.
2. Compare incoming and stored versions.
3. Apply update only if incoming version is newer.
4. Save processed event in the same transaction.
5. Acknowledge Kafka after commit.

**CRM Database**

Latest version only

**Retry / DLQ**

Failed events

Periodic reconciliation compares CRM against the Profile Service source of truth.

## **9. Interview-ready answer**

You can explain it like this:

> I would use Kafka partitioning with customer ID as the message key to maintain ordering for events belonging to the same customer.
>
> However, I would not depend only on Kafka ordering. I would include a monotonically increasing version number in every customer event.
>
> The CRM database would maintain the latest processed version. When an event arrives, I would perform an atomic conditional update where the incoming version must be greater than the stored version.
>
> I would also implement idempotency using an event ID and a processed-events table. The CRM update and event record would be committed in the same local transaction, and Kafka would be acknowledged only after the database transaction succeeds.
>
> Transient failures would be retried with exponential backoff. Repeated failures would go to a DLQ for investigation and replay.
>
> Finally, I would implement periodic reconciliation against the Profile Service, which is the source of truth.
>
> This ensures that duplicate or out-of-order events cannot overwrite newer customer data, even with multiple consumers and retries.

**Remember these five concepts:**

| Problem                | Solution            |
| ---------------------- | ------------------- |
| Events out of order    | Version number      |
| Duplicate events       | Idempotency / Inbox |
| Parallel processing    | Kafka partitioning  |
| Temporary failures     | Retry + DLQ         |
| Missed synchronization | Reconciliation      |

## **10. Next senior-level challenge**

**Scenario: Two different events update different fields of the same customer.**

The Profile Service publishes:

```json
{
  "customerId": 101,
  "version": 5,
  "nickname": "Savings"
}
```

Then it publishes:

```json
{
  "customerId": 101,
  "version": 6,
  "email": "primary@example.com"
}
```

The CRM receives version 6 first and updates the email. Then version 5 arrives.

If CRM rejects every event with a version lower than its current version, it will ignore the nickname update—even though it changes a different field.

**Question:** How would you design versioning and conflict resolution so that CRM does not lose valid updates to different fields, while still preventing stale updates to the same field?

This is a deeper test of aggregate versioning versus field-level versioning, event payload design, partial updates and data consistency.
