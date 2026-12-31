# Create a retry mechanism for failed APIs

## **13. Create a retry mechanism for failed APIs**

**Problem:** Retry an API request a limited number of times.

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, retries = 3, delay = 500) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (attempt === retries) {
        break;
      }

      const backoff = delay * 2 ** attempt;
      const jitter = Math.random() * 200;

      await sleep(backoff + jitter);
    }
  }

  throw lastError;
}

retry(() => fetch("/api/users"))
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
  })
  .then(console.log)
  .catch(console.error);
```

**Important production optimization:**

- Retry only transient errors.
- Do not blindly retry validation errors or ordinary 4xx responses.
- Use exponential backoff and jitter.
- Add a timeout.
- Support cancellation.
- Avoid retrying non-idempotent POST requests unless an idempotency mechanism is in place.

A successful `fetch()` call does not mean the HTTP status is successful; check `response.ok`.

