# **3. How would you design a rate-limiting system for an API?**

### **Scenario**

Suppose a banking API allows a customer to make only 100 account inquiries per minute.

If a user sends 10,000 requests within a short time, we need to protect the API and downstream database.

### **Architecture**

For a distributed Node.js application, use a shared Redis store instead of in-memory counters.

**Client requests**

**API Gateway / Load Balancer**

**Node API 1**

**Node API 2**

**Redis**

Shared request counters and expiration

**Allow request or return HTTP 429**

### **Common algorithms**

| Algorithm      | How it works                                      | Best suited for    |
| -------------- | ------------------------------------------------- | ------------------ |
| Fixed window   | Counts requests in a fixed time window.           | Simple API limits. |
| Sliding window | Counts requests over a rolling window.            | Smoother limits.   |
| Token bucket   | Tokens refill over time; requests consume tokens. | Controlled bursts. |
| Leaky bucket   | Processes requests at a controlled rate.          | Traffic smoothing. |

### **Example: Express rate limiter**

```javascript
const rateLimit = require("express-rate-limit");
const RedisStore = require("rate-limit-redis");
const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL
});

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,

  store: new RedisStore({
    sendCommand: (...args) =>
      redisClient.sendCommand(args)
  }),

  message: {
    message: "Too many requests. Try again later."
  }
});

app.use("/api/accounts", limiter);
```

This illustrates a Redis-backed fixed-window limiter. Check package compatibility and initialize the Redis connection before accepting traffic.

### **Senior-level considerations**

- Use different limits for login, search, account inquiry and payment APIs.
- Identify clients using authenticated user IDs as well as IP addresses.
- Configure trusted proxies correctly; never blindly trust a client-supplied IP header.
- Return `429 Too Many Requests` and an appropriate retry hint.
- Use atomic Redis operations to avoid race conditions.
- Decide what should happen if Redis becomes unavailable.
- Use a WAF or API gateway for edge-level protection.

**Interview answer:**

I would implement rate limiting at the API gateway or middleware level. In a distributed deployment, I would use Redis as a shared store so all Node.js instances enforce the same limit.

I would choose an appropriate algorithm, such as a sliding window or token bucket, based on the API's traffic requirements. I would apply different limits to sensitive endpoints like login and payment, identify users using authenticated identities where possible, and return HTTP 429 when the limit is exceeded.

