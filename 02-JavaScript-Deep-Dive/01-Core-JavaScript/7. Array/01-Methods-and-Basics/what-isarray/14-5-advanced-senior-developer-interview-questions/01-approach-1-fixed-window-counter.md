# Approach 1: Fixed window counter

### **Approach 1: Fixed window counter**

The simplest approach uses:

- `INCR` to increment the counter.
- `EXPIRE` to set the expiration.
- Redis key based on user ID and time window.

Example key:

```plaintext
rate-limit:user-101:minute-12345
```

Redis Lua script:

```lua
local count = redis.call('INCR', KEYS[1])

if count == 1 then
    redis.call('EXPIRE', KEYS[1], ARGV[1])
end

if count > tonumber(ARGV[2]) then
    return {0, count}
end

return {1, count}
```

Arguments:

```plaintext
KEYS[1] = rate-limit:user-101:minute-12345
ARGV[1] = 60
ARGV[2] = 100
```

The script runs atomically, preventing concurrent requests from interleaving the increment and expiration logic.

### **Node.js implementation**

```javascript
async function checkRateLimit(redis, userId) {
    const windowSeconds = 60;
    const limit = 100;

    const window = Math.floor(Date.now() / 1000 / windowSeconds);

    const key = `rate-limit:${userId}:${window}`;

    const script = `
        local count = redis.call('INCR', KEYS[1])

        if count == 1 then
            redis.call('EXPIRE', KEYS[1], ARGV[1])
        end

        if count > tonumber(ARGV[2]) then
            return {0, count}
        end

        return {1, count}
    `;

    const result = await redis.eval(
        script,
        1,
        key,
        windowSeconds,
        limit
    );

    return {
        allowed: result[0] === 1,
        currentCount: result[1]
    };
}
```

Middleware:

```javascript
async function rateLimitMiddleware(req, res, next) {
    const userId = req.user.id;

    try {
        const result = await checkRateLimit(
            redis,
            userId
        );

        if (!result.allowed) {
            return res.status(429).json({
                message: 'Too many requests',
                retryAfter: 60
            });
        }

        next();
    } catch (error) {
        next(error);
    }
}
```

The middleware's behavior during Redis failure must be an explicit policy decision: fail closed for sensitive operations, or use a controlled fallback for less critical endpoints.

### **Problem with fixed window**

Suppose:

```plaintext
12:00:59 → 100 requests
12:01:00 → 100 requests
```

The user can make 200 requests in a very short period across the window boundary.

This is the fixed-window boundary problem.

