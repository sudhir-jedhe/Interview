# Build a rate limiter in JavaScript

## **42. Build a rate limiter in JavaScript**

**Problem:** Allow a maximum of three calls within five seconds.

```javascript
function rateLimit(fn, limit, windowMs) {
  const timestamps = [];

  return function (...args) {
    const now = Date.now();

    while (timestamps.length && now - timestamps[0] >= windowMs) {
      timestamps.shift();
    }

    if (timestamps.length >= limit) {
      return {
        allowed: false,
        message: "Rate limit exceeded",
      };
    }

    timestamps.push(now);

    return {
      allowed: true,
      result: fn.apply(this, args),
    };
  };
}

const api = rateLimit(() => "Request successful", 3, 5000);

console.log(api());
console.log(api());
console.log(api());
console.log(api());
```

The fourth call is rejected while the first three timestamps remain within the window.

**Optimization:**

- Use a queue or deque for efficient timestamp removal.
- Use a token bucket for controlled bursts.
- Use Redis for shared server-side rate limits.
- Use atomic updates across multiple server instances.

This example is in-memory and only limits calls through this particular function instance.

