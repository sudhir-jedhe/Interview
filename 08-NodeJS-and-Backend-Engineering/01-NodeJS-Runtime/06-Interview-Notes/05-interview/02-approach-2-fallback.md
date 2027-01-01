# Approach 2: Fallback

### **Approach 2: Fallback**

If notifications fail, the transaction should not necessarily fail.

```javascript
async function completeTransaction(transaction) {
  const savedTransaction = await saveTransaction(transaction);

  try {
    await callNotificationService({
      transactionId: savedTransaction.id,
    });
  } catch (error) {
    console.error("Notification failed", error);

    // Record for later processing.
  }

  return savedTransaction;
}
```

The transaction is saved independently of notification delivery.

**Important:** For reliable notifications, don't simply swallow the error. Persist a notification job using a transactional outbox or durable queue.

