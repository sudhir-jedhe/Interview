# Approach 2: Sliding window

### **Approach 2: Sliding window**

A sliding window considers requests during the previous 60 seconds rather than resetting at a fixed clock boundary.

One Redis implementation uses a sorted set:

- Score: request timestamp.
- Member: unique request ID.
- Remove entries older than 60 seconds.
- Count remaining entries.
- Allow only if below the limit.

Lua script:

```lua
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local requestId = ARGV[4]

redis.call(
    'ZREMRANGEBYSCORE',
    KEYS[1],
    '-inf',
    now - window
)

local count = redis.call('ZCARD', KEYS[1])

if count >= limit then
    return {0, count}
end

redis.call('ZADD', KEYS[1], now, requestId)
redis.call('EXPIRE', KEYS[1], window)

return {1, count + 1}
```

Because the entire script executes atomically, concurrent requests cannot all pass based on the same old count.

