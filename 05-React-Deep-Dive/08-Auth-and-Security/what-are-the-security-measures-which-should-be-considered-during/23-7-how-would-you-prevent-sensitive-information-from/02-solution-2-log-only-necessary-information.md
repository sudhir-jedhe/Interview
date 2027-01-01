# Solution 2: Log only necessary information

## **Solution 2: Log only necessary information**

Avoid logging:

- Passwords.
- Access tokens.
- Refresh tokens.
- Session IDs.
- Full card numbers.
- OTP values.
- Private keys.
- Sensitive personal information.

Instead log:

```javascript
logger.info({
  event: "PAYMENT_INITIATED",
  userId: req.user.id,
  paymentId: payment.id,
  status: payment.status,
  correlationId: req.id,
});
```

