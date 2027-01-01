# Scenario: Proxy-Aware Multi-Tier Rate Limiting (trust proxy & Fail-Open)

### 98. Scenario: Proxy-Aware Multi-Tier Rate Limiting (`trust proxy` & Fail-Open)

**Architecture Breakdown:**
When deploying behind Cloudflare, Caddy, or an AWS ALB:

1. **Reverse Proxy IP Spoofing Trap:** Setting `app.set('trust proxy', true)` unconditionally lets any direct client spoof `X-Forwarded-For: 1.2.3.4` to bypass IP rate limits! Set `trust proxy` to the exact hop count (`app.set('trust proxy', 1)`) or trusted proxy CIDR subnets.
2. **Fail-Open Strategy:** If the Redis rate-limit store experiences a transient network blip on non-critical read endpoints, catch the Redis timeout and allow traffic (`passOnStoreError: true`) rather than taking down your entire API due to rate-limiter unavailability.

```javascript
// proxy-aware-rate-limit.mjs
import rateLimit from "express-rate-limit";

export function configureRateLimiters(app, redisStore) {
  // Trust only the single reverse proxy hop (e.g., Caddy/Nginx) in front of Node
  app.set("trust proxy", 1);

  const globalLimiter = rateLimit({
    windowMs: 60_000,
    max: 120,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    store: redisStore,
    passOnStoreError: true, // Fail-open for general read routes if Redis blips
    keyGenerator: (req) => req.user?.id ?? req.ip,
  });

  const authLimiter = rateLimit({
    windowMs: 15 * 60_000,
    max: 10,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    store: redisStore,
    passOnStoreError: false, // Fail-closed for credential/login brute-force protection
  });

  app.use("/api", globalLimiter);
  app.use("/api/auth/login", authLimiter);
}

```

---

