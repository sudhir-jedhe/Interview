# Solution 1: Idempotency key

## **Solution 1: Idempotency key**

The frontend generates one unique key for each logical payment attempt.

```javascript
const paymentAttempt = {
  idempotencyKey: crypto.randomUUID(),
  amount: 10000,
};
```

If the request times out and is retried, reuse the same key.

Do not generate a new key for every retry.

