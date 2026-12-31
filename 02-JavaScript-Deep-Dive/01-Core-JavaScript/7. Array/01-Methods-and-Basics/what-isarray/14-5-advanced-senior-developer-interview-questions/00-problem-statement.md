# **5 Advanced Senior Developer Interview Questions – System Design & Distributed Systems**

These questions focus on production reliability, concurrency, security, and distributed architecture.

## **1. How would you implement a retry mechanism with exponential backoff and a maximum retry count?**

### **Real-world scenario**

Imagine a React application calls a backend API.

Sometimes the request fails because of:

- Temporary network interruption.
- HTTP 503 Service Unavailable.
- HTTP 429 Too Many Requests.
- Temporary server overload.

Instead of immediately failing, the application retries the request with increasing delays.

### **What is exponential backoff?**

The delay increases after every failed attempt.

Formula:

\\[ Delay = \min(MaxDelay,\ BaseDelay \times 2^{attempt}) \\]

Add random jitter to prevent many clients from retrying simultaneously.

**Example retry schedule**

**Initial request**

Immediately

**Retry 1**

1 second

**Retry 2**

2 seconds

**Retry 3**

4 seconds

**Retry 4**

8 seconds

**Retry 5**

16 seconds

Illustrative schedule before jitter and maximum-delay limits.

### **Implementation**

```javascript
function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new DOMException('Aborted', 'AbortError'));
            return;
        }

        const timer = setTimeout(() => {
            cleanup();
            resolve();
        }, ms);

        function onAbort() {
            clearTimeout(timer);
            cleanup();
            reject(new DOMException('Aborted', 'AbortError'));
        }

        function cleanup() {
            signal?.removeEventListener('abort', onAbort);
        }

        signal?.addEventListener('abort', onAbort, {
            once: true
        });
    });
}
```

Retry implementation:

```javascript
async function retry(fn, options = {}) {
    const {
        maxRetries = 5,
        baseDelay = 1000,
        maxDelay = 30000,
        signal,
        shouldRetry = () => true
    } = options;

    let lastError;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        if (signal?.aborted) {
            throw new DOMException('Aborted', 'AbortError');
        }

        try {
            return await fn({ attempt, signal });
        } catch (error) {
            lastError = error;

            if (
                attempt === maxRetries ||
                !shouldRetry(error)
            ) {
                throw error;
            }

            const exponentialDelay = Math.min(
                maxDelay,
                baseDelay * (2 ** attempt)
            );

            const jitter = Math.random() * 1000;

            await sleep(
                exponentialDelay + jitter,
                signal
            );
        }
    }

    throw lastError;
}
```

### **Usage with fetch**

```javascript
async function fetchUsers({ signal }) {
    const response = await fetch('/api/users', {
        signal
    });

    if (!response.ok) {
        const error = new Error(`HTTP ${response.status}`);
        error.status = response.status;
        throw error;
    }

    return response.json();
}

retry(fetchUsers, {
    maxRetries: 4,
    baseDelay: 1000,
    maxDelay: 10000,

    shouldRetry: error => {
        return (
            error.name === 'TypeError' ||
            error.status === 429 ||
            error.status >= 500
        );
    }
})
.then(console.log)
.catch(console.error);
```

### **Important: Which errors should be retried?**

| Error                | Retry?                                     |
| -------------------- | ------------------------------------------ |
| Network interruption | Usually yes                                |
| HTTP 429             | Yes, respect `Retry-After`                 |
| HTTP 500             | Often yes                                  |
| HTTP 502             | Usually yes                                |
| HTTP 503             | Usually yes                                |
| HTTP 400             | Usually no                                 |
| HTTP 401             | Refresh authentication first, if supported |
| HTTP 403             | Usually no                                 |
| HTTP 404             | Usually no                                 |

**Important production considerations:**

1. Respect the server's `Retry-After` header.
2. Retry only operations that are safe to repeat.
3. Use idempotency keys for retryable operations such as payment creation.
4. Set an overall timeout, not just a retry count.
5. Use jitter to avoid synchronized retries.
6. Avoid retry storms by using circuit breakers.

### **Alternative: Circuit breaker**

A circuit breaker temporarily stops requests when a service repeatedly fails.

**Closed**

Requests allowed

**Open**

Requests rejected

**Half-open**

Test request allowed

Closed → failures exceed threshold → Open → wait → Half-open → success returns to Closed.

**Interview takeaway:** Exponential backoff controls retry frequency; a circuit breaker prevents repeatedly calling an unhealthy service.

## **2. How would you design a distributed rate limiter using Redis?**

### **Real-world scenario**

Suppose an API supports thousands of users.

Requirements:

- Each user can make at most 100 requests per minute.
- The limit must apply across multiple backend instances.
- All instances must share the same request counter.
- Requests exceeding the limit should receive HTTP 429.

### **Why Redis?**

Consider three API servers:

```plaintext
             Load Balancer
                   |
          -------------------
          |        |        |
        API 1    API 2    API 3
          |        |        |
          -------------------
                   |
                 Redis
```

If each API server stores its own counter in memory, a user can exceed the limit by distributing requests across servers.

Redis provides shared state.

