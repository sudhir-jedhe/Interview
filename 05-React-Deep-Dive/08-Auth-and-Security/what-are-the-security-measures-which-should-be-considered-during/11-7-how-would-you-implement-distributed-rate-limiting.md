# **7. How would you implement distributed rate limiting using Redis?**

## **Problem**

Suppose an application runs three Node.js instances:

```plaintext
          Load Balancer
                |
       -------------------
       |        |        |
     Node 1   Node 2   Node 3
       |        |        |
       -------- Redis ----
```

If each Node.js instance maintains its own in-memory rate limit, an attacker may get separate request allowances on each instance.

We need a shared counter.

## **Approach: Redis fixed-window rate limiter**

Example policy:

- Maximum 100 requests.
- Per user.
- Per 60-second window.

### **Implementation**

```javascript
import { createClient } from "redis";

const redis = createClient({
  url: process.env.REDIS_URL,
});

await redis.connect();

const RATE_LIMIT = 100;
const WINDOW_SECONDS = 60;

async function rateLimiter(req, res, next) {
  try {
    const userId = req.user.id;

    const window = Math.floor(Date.now() / 1000 / WINDOW_SECONDS);

    const key = `rate:${userId}:${window}`;

    const count = await redis.eval(
      `
        local count = redis.call("INCR", KEYS[1])

        if count == 1 then
          redis.call("EXPIRE", KEYS[1], ARGV[1])
        end

        return count
      `,
      {
        keys: [key],
        arguments: [String(WINDOW_SECONDS + 1)],
      },
    );

    res.setHeader("X-RateLimit-Limit", RATE_LIMIT);
    res.setHeader("X-RateLimit-Remaining", Math.max(0, RATE_LIMIT - count));

    if (count > RATE_LIMIT) {
      return res.status(429).json({
        message: "Too many requests",
      });
    }

    next();
  } catch (error) {
    // Fail closed for sensitive endpoints.
    return res.status(503).json({
      message: "Service temporarily unavailable",
    });
  }
}
```

The Redis script makes incrementing and setting expiration atomic.

## **Types of rate limiting**

| Algorithm      | Description                             |
| -------------- | --------------------------------------- |
| Fixed Window   | Counter resets after a fixed interval   |
| Sliding Window | Tracks requests over a rolling interval |
| Token Bucket   | Allows controlled bursts                |
| Leaky Bucket   | Processes requests at a controlled rate |

### **Which should we use?**

For a production financial application, a token bucket or sliding-window approach may provide smoother control than a basic fixed window.

### **Senior-level edge cases**

- Redis outage.
- Multiple application instances.
- Distributed users behind NAT.
- IP spoofing through untrusted proxy headers.
- Different limits for different API endpoints.
- High-volume concurrent requests.
- Legitimate bursts.

**Important:** Configure Express `trust proxy` carefully. Do not blindly trust client-provided `X-Forwarded-For` headers.

