# **Senior-level solution: Reliable microservice synchronization using Saga + Transactional Outbox + Kafka**

I would solve this using an **event-driven Saga architecture with the Transactional Outbox pattern**.

The key principle is:

**The customer email update should not be lost just because Notification or CRM is temporarily unavailable.**

The Profile Service owns the email address and is the source of truth. Other services consume events and eventually synchronize their data.

We should avoid a distributed database transaction because these services have independent databases and availability requirements.

## **1. Understand the architecture**

Suppose the customer changes their email:

`old@example.com` → `new@example.com`

The following services need to synchronize:

| Service              | Responsibility                  |
| -------------------- | ------------------------------- |
| Profile Service      | Store the new email             |
| Notification Service | Send email-change notifications |
| CRM Service          | Update customer contact details |
| Audit Service        | Record the change               |

**Customer updates email**

React / API Gateway

**Profile Service**

Database transaction: update email + insert outbox event

**Transactional Outbox → Kafka**

Reliable event publication

**Notification**

Consumer

**CRM**

Consumer

**Audit**

Consumer

Each service processes the event independently.

A CRM failure must not prevent the Notification or Audit Service from processing the event.

## **2. Step 1: Profile Service – Transactional Outbox**

The most important part is ensuring that the profile update and event creation happen in the same database transaction.

Imagine this incorrect implementation:

```javascript
await customerRepository.updateEmail(customerId, newEmail);

await kafka.publish({
  type: 'CUSTOMER_EMAIL_UPDATED',
  customerId,
  newEmail,
});
```

What if the database update succeeds but Kafka is unavailable?

The customer profile changes, but no event is published. The other services never learn about the update.

This is the **dual-write problem**.

### **Correct approach**

Use one local database transaction:

```sql
BEGIN;

UPDATE customers
SET email = 'new@example.com'
WHERE customer_id = 101;

INSERT INTO outbox_events (
    event_id,
    aggregate_id,
    event_type,
    payload,
    status
)
VALUES (
    'evt-1001',
    '101',
    'CUSTOMER_EMAIL_UPDATED',
    '{"customerId":101,"newEmail":"new@example.com"}',
    'PENDING'
);

COMMIT;
```

Now either both operations succeed or neither succeeds.

The outbox event is persisted even if Kafka is unavailable.

### **Outbox publisher**

A separate background worker reads pending events and publishes them to Kafka.

```javascript
async function publishOutboxEvents() {
  const events = await outboxRepository.getPendingEvents();

  for (const event of events) {
    try {
      await kafka.publish({
        topic: 'customer-events',
        key: event.aggregateId,
        value: event.payload,
      });

      await outboxRepository.markPublished(event.eventId);

    } catch (error) {
      console.error('Event publishing failed', event.eventId);
      // Keep event pending for retry.
    }
  }
}
```

This is conceptual code. In production, multiple publisher instances should claim events safely using row locking or leases, and publication must tolerate duplicates.

## **3. Step 2: Publish the event to Kafka**

Once the outbox event is committed, the publisher sends it to Kafka.

Example event:

```json
{
  "eventId": "evt-1001",
  "eventType": "CUSTOMER_EMAIL_UPDATED",
  "customerId": 101,
  "newEmail": "new@example.com",
  "version": 2,
  "occurredAt": "2026-12-27T10:00:00Z"
}
```

I would partition Kafka messages using `customerId` as the key:

```javascript
await kafka.publish({
  topic: 'customer-events',
  key: String(event.customerId),
  value: JSON.stringify(event),
});
```

This helps maintain event ordering for a particular customer within a Kafka partition.

It does not guarantee ordering across different topics or independently processed services.

## **4. Step 3: Each service consumes the event independently**

The Notification, CRM and Audit services have separate consumer groups.

**Kafka: customer-events**

**Notification**

Consumer group A

**CRM**

Consumer group B

**Audit**

Consumer group C

Temporarily unavailable

Retries later

Temporary failure

Retries later

Processed

Audit saved

The important point is that each consumer progresses independently.

For example:

- Audit successfully records the email change.
- Notification temporarily fails.
- CRM temporarily fails.
- Notification and CRM retry without requiring the Profile Service to repeat its database update.

## **5. Step 4: Implement idempotent consumers**

Kafka generally provides at-least-once delivery in this architecture.

This means a consumer might receive the same event more than once.

For example:

1. CRM processes event `evt-1001`.
2. CRM updates its database successfully.
3. CRM crashes before acknowledging the Kafka message.
4. Kafka delivers `evt-1001` again.

Without protection, CRM could process the same event twice.

Use an inbox or processed-events table.

Example:

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    processed_at TIMESTAMP
);
```

Consumer logic:

```javascript
async function handleCustomerEmailUpdated(event) {
  await database.transaction(async (tx) => {
    const alreadyProcessed = await tx.processedEvents.find(
      event.eventId
    );

    if (alreadyProcessed) {
      return;
    }

    await tx.crmCustomers.updateEmail(
      event.customerId,
      event.newEmail
    );

    await tx.processedEvents.insert({
      eventId: event.eventId,
      processedAt: new Date(),
    });
  });
}
```

The CRM update and processed-event insertion must be in the same local database transaction.

Only acknowledge the Kafka message after that transaction commits.

**Senior-level point:** Idempotency is essential because retries and duplicate delivery are normal distributed-system behavior, not exceptional cases.

## **6. Step 5: Retry failed services**

Suppose Notification and CRM are temporarily unavailable.

I would implement bounded retries with exponential backoff and jitter.

Example retry schedule:

| Attempt | Approximate delay |
| ------- | ----------------- |
| 1       | 1 second          |
| 2       | 2 seconds         |
| 3       | 4 seconds         |
| 4       | 8 seconds         |
| 5       | 16 seconds        |

These are illustrative delays; actual values depend on service limits and recovery objectives.

Conceptual implementation:

```javascript
async function processWithRetry(event) {
  const maxRetries = 5;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await handleCustomerEmailUpdated(event);
      return;
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      const baseDelay = 1000 * 2 ** (attempt - 1);
      const jitter = Math.random() * 500;

      await new Promise((resolve) =>
        setTimeout(resolve, baseDelay + jitter)
      );
    }
  }
}
```

After the retry limit, route the event to a Dead Letter Queue (DLQ) or a durable retry workflow.

The event should not be silently discarded.

### **Important Kafka consideration**

Do not block an entire partition indefinitely because one event repeatedly fails.

Possible approaches include:

- Retry topics with delayed delivery.
- A durable retry scheduler.
- DLQ handling with controlled replay.
- Per-customer ordering controls when later events depend on earlier events.

For example, if customer version 3 cannot be processed, blindly applying version 4 first could leave a consumer with inconsistent state.

## **7. Step 6: Do we need Saga compensation?**

This is an important senior-level distinction.

A Saga coordinates a business process across independent services using local transactions and, where appropriate, compensating actions.

In this scenario, I would use **choreography-based Saga** because each service independently reacts to the `CUSTOMER_EMAIL_UPDATED` event.

However, I would not automatically roll back the Profile Service just because Notification or CRM is unavailable.

Why?

- The email update is already committed.
- Notification failure does not mean the email update was invalid.
- CRM failure does not mean the profile update should be reversed.
- Both services can recover through retries.

### **When would compensation be necessary?**

Suppose the business requires email verification before the new email becomes the customer's active contact address.

Then I would design a more explicit workflow:

```plaintext
EMAIL_CHANGE_REQUESTED
          |
          v
Profile: mark change as PENDING
          |
          v
Notification: send verification email
          |
          v
Customer verifies email
          |
          v
Profile: activate new email
          |
          v
CRM: synchronize active email
          |
          v
Audit: record completion
```

If verification expires or is rejected, the Profile Service can cancel the pending change.

This is a business compensation or cancellation, not a rollback merely because another service is temporarily unavailable.

## **8. Choreography vs orchestration**

An interviewer may ask why you chose choreography.

| Choreography                         | Orchestration                           |
| ------------------------------------ | --------------------------------------- |
| Services react to events             | Central coordinator controls workflow   |
| Loosely coupled                      | More centralized control                |
| Suitable for independent consumers   | Suitable for complex business workflows |
| Harder to visualize overall progress | Easier to track workflow state          |
| No central orchestrator              | Saga orchestrator manages transitions   |

For this scenario:

- **Choreography:** Good when Notification, CRM and Audit independently consume the email-change event.
- **Orchestration:** Better when the business requires explicit sequencing, approvals, verification, deadlines or compensation.

## **9. Complete failure and recovery walkthrough**

Let's simulate the actual scenario.

## **Email change execution**

1. **Profile Service succeeds**

   Email updated and outbox event committed.

   Database committed
2. **Kafka publication succeeds**

   `CUSTOMER_EMAIL_UPDATED` is published.
3. **Audit Service succeeds**

   Audit event saved and acknowledged.

   Completed
4. **Notification Service fails**

   Event remains eligible for retry.

   Retry pending
5. **CRM Service fails**

   Its consumer independently retries.

   Retry pending
6. **Services recover**

   Notification sends the required notification; CRM updates its customer record.

   Eventually synchronized

The final state is:

| Service      | Final state            |
| ------------ | ---------------------- |
| Profile      | New email saved        |
| Notification | Notification delivered |
| CRM          | New email synchronized |
| Audit        | Change recorded        |

This is called **eventual consistency**.

The services do not need to become consistent at exactly the same moment. They must reliably converge to the correct state.

## **10. Additional production considerations**

For a senior banking architecture discussion, I would mention these:

**1. Event ordering**

Include an aggregate version in every event:

```json
{
  "eventId": "evt-1001",
  "customerId": 101,
  "version": 2,
  "eventType": "CUSTOMER_EMAIL_UPDATED"
}
```

Consumers can reject duplicates and detect stale or out-of-order updates.

**2. Transactional inbox**

Use a processed-event table and update the consumer's database in the same transaction. This provides idempotent processing.

**3. Transactional outbox**

Never rely on a database write followed by an independent Kafka publish without durable recovery.

**4. Observability**

Monitor:

- Outbox backlog.
- Kafka consumer lag.
- Retry counts.
- DLQ event counts.
- Time taken for all services to synchronize.
- Events that remain pending beyond the business SLA.

**5. Security**

Avoid putting unnecessary personal information in Kafka events. Use appropriate access controls, encryption, retention policies and audit protections.

**6. Frontend behavior**

The React application should distinguish between:

- Email update accepted by Profile Service.
- Downstream synchronization pending.
- All downstream services synchronized.

A successful profile update does not necessarily mean every downstream service has completed its work.

## **11. Interview-ready answer**

Here is how I would explain the design in a senior interview:

> I would use an event-driven architecture with the Saga pattern, Kafka and the Transactional Outbox pattern.
>
> First, the Profile Service updates the customer's email and inserts an outbox event in the same local database transaction. This prevents the dual-write problem.
>
> A background publisher reads the outbox and publishes the event to Kafka.
>
> Notification, CRM and Audit services consume the event independently using separate consumer groups.
>
> Each consumer implements idempotency using an inbox or processed-events table, ensuring duplicate Kafka deliveries do not cause duplicate processing.
>
> If Notification or CRM is unavailable, I use bounded retries with exponential backoff and jitter. Events that exceed the retry limit go to a DLQ for investigation and controlled replay.
>
> Since the profile update is already committed, I would not compensate by reverting the email merely because a downstream service is temporarily unavailable.
>
> I would track event versions, monitor consumer lag and retry backlogs, and expose synchronization status where required.
>
> This architecture provides reliable asynchronous processing and eventual consistency without requiring a distributed database transaction.

Key senior-level takeaway

**Transactional Outbox prevents lost events. Kafka distributes events. Idempotent consumers prevent duplicate effects. Retries handle temporary failures. Saga coordinates business consistency.**

## **12. Next senior-level scenario**

**Scenario: Kafka processes customer events out of order.**

A customer changes their email three times:

```plaintext
Version 1 → old@example.com
Version 2 → savings@example.com
Version 3 → primary@example.com
```

Due to retries and multiple consumers, the CRM Service receives:

```plaintext
Version 3
Version 2
Version 1
```

The CRM database ends up storing the oldest email address.

**Question:** How would you guarantee that the CRM Service always maintains the latest customer information despite duplicate events, out-of-order delivery, retries and multiple Kafka consumers?

This tests Kafka partitioning, event versioning, idempotency, conditional database updates, event ordering and reconciliation.

