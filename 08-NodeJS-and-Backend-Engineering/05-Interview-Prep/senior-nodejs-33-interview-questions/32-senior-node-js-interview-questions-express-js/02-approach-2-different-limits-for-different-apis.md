# Approach 2: Different limits for different APIs

### **Approach 2: Different limits for different APIs**

Not every endpoint should have the same rate limit.

```javascript
const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100
});

const paymentLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10
});

app.use("/api", generalLimiter);

app.use("/api/payments", paymentLimiter);
```

The order and scope of middleware matter. Here, payment requests are subject to both limits.

