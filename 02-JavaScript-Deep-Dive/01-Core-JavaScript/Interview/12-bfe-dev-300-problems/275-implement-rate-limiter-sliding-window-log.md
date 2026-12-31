# Implement Rate Limiter (Sliding Window Log)

### 275. Implement Rate Limiter (Sliding Window Log)

Restricts function invocations based on a rolling timestamp window of allowed calls.

```javascript
function createRateLimiter(limit, windowMs) {
  const timestamps = [];

  return function rateLimited(fn, ...args) {
    const now = Date.now();

    // Expire timestamps outside current sliding window
    while (timestamps.length > 0 && timestamps[0] <= now - windowMs) {
      timestamps.shift();
    }

    if (timestamps.length < limit) {
      timestamps.push(now);
      return fn(...args);
    }

    return null; // Limit reached for current rolling window
  };
}

```

---

