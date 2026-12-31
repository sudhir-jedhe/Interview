# **10**

Starts per second

**Axios API**

A request can start only when both limits allow it.

## **2. Implement concurrency and rate limiting**

I would use a token-bucket or sliding-window rate limiter.

For this scenario, a sliding-window implementation is easy to explain:

```javascript
const MAX_CONCURRENT = 5;
const MAX_REQUESTS_PER_SECOND = 10;

let activeRequests = 0;
const requestStartTimes = [];

function canStartRequest() {
  const now = Date.now();

  // Keep only timestamps from the last second.
  while (
    requestStartTimes.length > 0 &&
    now - requestStartTimes[0] >= 1000
  ) {
    requestStartTimes.shift();
  }

  return (
    activeRequests < MAX_CONCURRENT &&
    requestStartTimes.length < MAX_REQUESTS_PER_SECOND
  );
}
```

Before starting Axios:

```javascript
async function executeRequest(request) {
  if (!canStartRequest()) return;

  activeRequests++;
  requestStartTimes.push(Date.now());

  try {
    const response = await api.get(
      `/customers/${request.customerId}`,
      { signal: request.controller.signal }
    );

    publishSuccess(request, response.data);

  } catch (error) {
    handleRequestError(request, error);

  } finally {
    activeRequests--;
    processQueue();
  }
}
```

The scheduler must reserve the concurrency slot and record the start timestamp synchronously before starting the request. That prevents multiple workers from passing the checks simultaneously.

In production, I would also use a single scheduler timer for the next eligible request rather than repeatedly polling.

## **3. Respect Retry-After for HTTP 429**

When the backend returns HTTP 429, it may provide:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 3
```

This means the client should wait three seconds before retrying that request.

`Retry-After` can contain either:

* Delay in seconds.
* An HTTP date.

I would parse both:

```javascript
function getRetryAfterMs(error) {
  const value = error.response?.headers?.['retry-after'];

  if (!value) return null;

  const seconds = Number(value);

  if (Number.isFinite(seconds)) {
    return Math.max(0, seconds * 1000);
  }

  const date = Date.parse(value);

  if (!Number.isNaN(date)) {
    return Math.max(0, date - Date.now());
  }

  return null;
}
```

If the server returns a valid retry delay, I would use it rather than blindly applying my own backoff.

## **4. Prevent all five workers from retrying simultaneously**

This is where I would introduce a shared cooldown.

Suppose all five active requests receive 429 with a three-second retry delay.

I would not allow five independent timers to restart all five requests at exactly the same moment.

Instead, maintain:

```javascript
let rateLimitUntil = 0;
```

When receiving 429:

```javascript
function handleRateLimit(error) {
  const retryAfter = getRetryAfterMs(error);

  if (retryAfter !== null) {
    rateLimitUntil = Math.max(
      rateLimitUntil,
      Date.now() + retryAfter
    );
  }
}
```

The scheduler checks this shared cooldown before starting any request:

```javascript
function canStartRequest() {
  const now = Date.now();

  if (now < rateLimitUntil) {
    return false;
  }

  // Apply concurrency and sliding-window checks here.
  return (
    activeRequests < MAX_CONCURRENT &&
    getRecentRequestCount(now) < MAX_REQUESTS_PER_SECOND
  );
}
```

After the cooldown expires, the scheduler releases requests gradually according to the rate limiter, rather than restarting all five simultaneously.

I would also add randomized jitter to retry scheduling where appropriate, while never retrying earlier than the server's required `Retry-After` delay.

## **5. Prioritize visible customer cards fairly**

I would maintain two priority levels:

| Priority | Request type                |
| -------- | --------------------------- |
| High     | Visible customer cards      |
| Normal   | Background/off-screen cards |

The scheduler should:

1. Select visible requests first.
2. Use FIFO ordering within the same priority.
3. Apply queue aging to increase the priority of requests waiting too long.
4. Avoid allowing retries to jump ahead of every fresh request.
5. Preserve deduplication by customer ID.

For example:

```javascript
pendingQueue.sort((a, b) => {
  const priorityA =
    a.priority - getAgingBonus(a);

  const priorityB =
    b.priority - getAgingBonus(b);

  return (
    priorityA - priorityB ||
    a.createdAt - b.createdAt
  );
});
```

This is illustrative; in production, I would use a stable priority queue rather than sorting the entire queue on every scheduling cycle.

## **6. Complete scheduler decision**

Before executing any request, the scheduler checks:

```javascript
function shouldStartRequest() {
  return (
    activeRequests.size < 5 &&
    getRecentRequestCount(Date.now()) < 10 &&
    Date.now() >= rateLimitUntil
  );
}
```

Conceptual eligibility check; the actual scheduler must reserve the slot and rate-limit token atomically.

| Condition                              | Scheduler action            |
| -------------------------------------- | --------------------------- |
| 5 requests already active              | Wait for a slot             |
| 10 requests started in the last second | Wait for rate capacity      |
| Server cooldown active                 | Pause all new starts        |
| HTTP 429 received                      | Update shared cooldown      |
| Retry delay expires                    | Re-enter priority queue     |
| Subscriber count becomes zero          | Cancel queued/retry request |

## **7. Important senior-level consideration**

The rate limit may apply to:

* One API endpoint.
* One authenticated user.
* One API key.
* An entire organization.
* The backend globally.

Therefore, the limiter's scope must match the backend's actual rate-limit policy.

For example, if the backend allows 10 requests per second per API key, having a separate limiter in every browser tab can still exceed the limit.

In that case, coordination or rate limiting at a shared backend/API gateway is necessary. A browser-only scheduler cannot guarantee a global limit across multiple users or devices.

Also, five concurrent requests do not necessarily mean ten requests per second. If each request completes very quickly, the client can start many more than ten requests in one second without a rate limiter.

## **Ideal senior-level interview answer**

> I would implement a centralized scheduler with two independent mechanisms: a concurrency limiter and a rate limiter.
>
> The concurrency limiter allows a maximum of five active HTTP requests, while a sliding-window or token-bucket rate limiter allows a maximum of ten request starts per second.
>
> Whenever the backend returns HTTP 429, I would parse the Retry-After header and update a shared cooldown so all workers respect the server's rate limit.
>
> After the cooldown, requests would re-enter the priority queue instead of retrying simultaneously. I would use jitter, FIFO ordering, and queue aging to prevent retry storms and starvation.
>
> Finally, I would maintain a request registry keyed by customer ID so multiple components share one request and one retry lifecycle.

## **Next interview question – Distributed rate limiting**

**Scenario: Multiple browser tabs**

The banking dashboard is open in three browser tabs.

Each tab has its own scheduler configured for:

* Maximum 5 concurrent requests.
* Maximum 10 requests per second.

The backend rate limit is 10 requests per second per API key.

All three tabs are now sending requests, resulting in approximately 30 requests per second.

**How would you solve this?**

Consider:

1. Should each tab maintain its own rate limiter?
2. Would you use `BroadcastChannel` or `SharedWorker`?
3. How would you coordinate request tokens across tabs?
4. What happens if one tab closes unexpectedly?
5. Would you move rate limiting to the backend?

This is a strong senior-level question about distributed coordination and browser architecture.

I would solve this using **centralized rate limiting across browser tabs**, rather than allowing each tab to maintain an independent rate limiter.

Since the backend limit is **10 requests per second per API key**, all three tabs must share the same rate-limit budget.

My preferred production solution would be **backend/API gateway rate limiting**, with browser-side coordination as an optimization.

## **1. Why independent rate limiters fail**

Currently:

| Browser tab | Concurrent limit | Rate limit |
| ----------- | ---------------- | ---------- |
| Tab 1       | 5                | 10/sec     |
| Tab 2       | 5                | 10/sec     |
| Tab 3       | 5                | 10/sec     |
| **Total**   | **15**           | **30/sec** |

Problem

 The backend allows only 10 requests per second per API key.

The browser tabs do not know that they are sharing the same API key and rate-limit budget.

## **2. Proposed architecture**

I would introduce a shared coordinator.

**Tab 1**

Redux Saga

Local queue

**Tab 2**

Redux Saga

Local queue

**Tab 3**

Redux Saga

Local queue

**Shared rate-limit coordinator**

Shared request tokens · Coordination · Ownership

**Backend API Gateway**

