# Security Headers (helmet), CORS, and Distributed Rate Limiting

### 79. Security Headers (`helmet`), CORS, and Distributed Rate Limiting

**Deep Dive:**

* **Security Headers:**
* `Strict-Transport-Security: max-age=31536000; includeSubDomains` (HSTS) forces HTTPS.
* `X-Content-Type-Options: nosniff` prevents MIME-sniffing XSS.
* `Content-Security-Policy` restricts script/frame origins.
* Disable `X-Powered-By` so attackers cannot fingerprint framework versions easily.

* **Sliding-Window Rate Limiting (Redis Lua Script):** In multi-instance deployments, in-memory rate limiters fail because load balancers split requests across replicas. Executing a Redis sorted-set (`ZSET`) sliding-window check atomically via Lua prevents race conditions under concurrent bursts.

```javascript
// redis-sliding-window-limiter.mjs
const SLIDING_WINDOW_LUA = `
  local key = KEYS[1]
  local now = tonumber(ARGV[1])
  local window = tonumber(ARGV[2])
  local limit = tonumber(ARGV[3])
  local member = ARGV[4]

  redis.call('ZREMRANGEBYSCORE', key, 0, now - window)
  local count = redis.call('ZCARD', key)
  if count < limit then
    redis.call('ZADD', key, now, member)
    redis.call('PEXPIRE', key, window)
    return {1, limit - count - 1}
  end
  return {0, 0}
`;

export async function checkRateLimit(redis, identifier, { limit = 60, windowMs = 60_000 } = {}) {
  const now = Date.now();
  const [allowed, remaining] = await redis.eval(
    SLIDING_WINDOW_LUA,
    1,
    `rl:${identifier}`,
    now,
    windowMs,
    limit,
    `${now}:${crypto.randomUUID()}`
  );
  return { allowed: allowed === 1, remaining };
}

```

---

