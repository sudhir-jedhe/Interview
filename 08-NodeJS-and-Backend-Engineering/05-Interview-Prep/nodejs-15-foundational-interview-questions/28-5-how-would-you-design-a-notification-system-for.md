# **5. How would you design a notification system for millions of users?**

### **Scenario**

A banking application needs to send notifications when:

- A payment is completed.
- Money is credited.
- Money is debited.
- A statement is generated.
- A security event occurs.

The application may need to send millions of notifications per day through push notifications, email, SMS and in-app messages.

### **Architecture**

**Business services**

**Event bus / Durable message queue**

**Notification Service**

**Email Worker**

**SMS Worker**

**Push Worker**

**In-app Worker**

**External providers / Notification database**

### **Processing flow**

Suppose a payment is completed.

1. Payment service completes the transaction.
2. It publishes a `payment.completed` event.
3. Notification service consumes the event.
4. It checks the customer's notification preferences.
5. It creates the required notification jobs.
6. Email, SMS and push workers process their jobs independently.
7. Delivery status is updated.
8. Failed jobs are retried or moved to a dead-letter queue.

### **Example event**

```javascript
{
  eventId: "evt-101",
  eventType: "payment.completed",
  userId: "user-101",
  transactionId: "txn-500",
  channels: ["email", "push"],
  createdAt: "2026-12-26T10:00:00Z"
}
```

### **Example notification consumer**

```javascript
async function handlePaymentCompleted(event) {
  const preferences =
    await preferenceService.get(event.userId);

  if (preferences.emailEnabled) {
    await emailQueue.add("payment-email", {
      eventId: event.eventId,
      userId: event.userId,
      transactionId: event.transactionId
    });
  }

  if (preferences.pushEnabled) {
    await pushQueue.add("payment-push", {
      eventId: event.eventId,
      userId: event.userId,
      transactionId: event.transactionId
    });
  }
}
```

### **How do you handle millions of notifications?**

- Partition messages by a suitable key, such as user ID.
- Run multiple workers in parallel.
- Batch provider requests where supported.
- Apply provider-specific rate limits.
- Retry temporary failures with backoff.
- Use dead-letter queues for repeatedly failing jobs.
- Deduplicate events using event IDs.
- Respect user preferences and regulatory requirements.
- Track delivery status and provider failures.

**Senior-level consideration:** The notification system should not make the payment API wait for email or SMS delivery. Use a transactional Outbox to ensure the payment event is reliably published after the business transaction commits.

For security notifications, define which events are mandatory and cannot be disabled through ordinary marketing preferences.

**Interview answer:**

I would build the notification system using an event-driven architecture. Business services publish events to a durable message broker, and a separate notification service consumes those events.

I would separate email, SMS, push and in-app processing into independent workers so each channel can scale independently. I would implement user preferences, batching, rate limiting, retries, idempotency and dead-letter queues.

I would also track delivery status and use a transactional Outbox to avoid losing important business events between a database commit and event publishing.

