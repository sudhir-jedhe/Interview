# **70 / 100**

Illustrative bucket state: 70 available tokens.

### **Comparison**

| Algorithm      | Advantage                | Disadvantage                      |
| -------------- | ------------------------ | --------------------------------- |
| Fixed window   | Simple, efficient        | Boundary bursts                   |
| Sliding window | More accurate            | More Redis operations and storage |
| Token bucket   | Allows controlled bursts | More complex state management     |
| Leaky bucket   | Smooth request flow      | Can introduce queueing latency    |

### **Senior-level considerations**

- Use user ID, API key, tenant ID, or IP address as appropriate.
- Use different limits for different API endpoints.
- Consider Redis Cluster key placement.
- Use atomic Lua scripts.
- Define behavior when Redis is unavailable.
- Return `Retry-After`, `X-RateLimit-Limit`, and `X-RateLimit-Remaining` headers where appropriate.
- Consider separate limits for expensive operations.

**Interview takeaway:** A distributed rate limiter requires shared state and atomic operations. A local JavaScript counter cannot reliably enforce a limit across multiple backend instances.

## **3. How would you prevent race conditions when multiple users update the same record?**

### **Real-world scenario**

Two users open the same customer record.

Initial database state:

```javascript
{
    id: 101,
    name: 'Alice',
    status: 'ACTIVE',
    version: 5
}
```

Both users see version 5.

- User A changes the status to `INACTIVE`.
- User B changes the status to `PENDING`.
- User A saves first.
- User B saves afterward.

Without concurrency protection, User B might overwrite User A's changes without knowing the record has changed.

This is called a **lost update problem**.

