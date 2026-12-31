# **5**

Maximum active Axios requests

**Axios API**

## **1. Maintain a centralized scheduler**

I would maintain these data structures:

```javascript
const MAX_CONCURRENT = 5;

const activeRequests = new Map();
const pendingQueue = [];

const requestRegistry = new Map();
```

* `activeRequests`: requests currently using one of the five slots.
* `pendingQueue`: requests waiting for a slot.
* `requestRegistry`: shared requests indexed by customer ID, for deduplication.

## **2. Priority-based queue**

Each request contains:

```javascript
{
  customerId: 101,
  priority: 1, // 1 = visible, 2 = background
  subscribers: new Set(),
  controller: new AbortController(),
  status: 'queued'
}
```

When a customer card becomes visible, it receives higher priority.

The scheduler always selects the highest-priority queued request first.

For requests with equal priority, use FIFO ordering so older requests are not unnecessarily delayed.

## **3. Scheduler execution**

A simplified implementation:

```javascript
function processQueue() {
  while (
    activeRequests.size < MAX_CONCURRENT &&
    pendingQueue.length > 0
  ) {
    // Highest priority first; FIFO for equal priority.
    pendingQueue.sort(
      (a, b) =>
        a.priority - b.priority ||
        a.createdAt - b.createdAt
    );

    const request = pendingQueue.shift();

    if (request.subscribers.size === 0) {
      continue;
    }

    executeRequest(request);
  }
}

async function executeRequest(request) {
  const { customerId, controller } = request;

  request.status = 'running';
  activeRequests.set(customerId, request);

  try {
    const response = await api.get(
      `/customers/${customerId}`,
      { signal: controller.signal }
    );

    notifySubscribers(request, {
      type: 'success',
      data: response.data
    });

  } catch (error) {
    if (!controller.signal.aborted) {
      notifySubscribers(request, {
        type: 'error',
        error
      });
    }
  } finally {
    activeRequests.delete(customerId);
    requestRegistry.delete(customerId);

    processQueue();
  }
}
```

The important rule is that a slot is released in `finally`, whether the request succeeds, fails, or is aborted.

This is a simplified scheduler; a production implementation must also handle request identity checks, retry lifecycle, queue updates, and race conditions.

## **4. Deduplicate requests**

Before creating a new request, check whether that customer already exists in the registry.

```javascript
function subscribeCustomer(customerId, subscriptionId, priority) {
  let request = requestRegistry.get(customerId);

  if (!request) {
    request = {
      customerId,
      priority,
      subscribers: new Set(),
      controller: new AbortController(),
      status: 'queued',
      createdAt: Date.now(),
    };

    requestRegistry.set(customerId, request);
    pendingQueue.push(request);
  } else {
    // Upgrade priority if a visible card joins.
    request.priority = Math.min(
      request.priority,
      priority
    );
  }

  request.subscribers.add(subscriptionId);

  processQueue();

  return () => unsubscribeCustomer(
    customerId,
    subscriptionId
  );
}
```

For example:

* Card A requests customer 101.
* Card B requests customer 101.
* Card C requests customer 102.

Only two API requests are created. Customer 101 has two subscribers sharing the same request.

## **5. Cancel requests when cards unmount**

The unsubscribe function handles both queued and running requests.

```javascript
function unsubscribeCustomer(customerId, subscriptionId) {
  const request = requestRegistry.get(customerId);

  if (!request) return;

  request.subscribers.delete(subscriptionId);

  // Other components still need this customer.
  if (request.subscribers.size > 0) return;

  if (request.status === 'queued') {
    const index = pendingQueue.indexOf(request);

    if (index !== -1) {
      pendingQueue.splice(index, 1);
    }

    requestRegistry.delete(customerId);
  }

  if (request.status === 'running') {
    request.controller.abort();
  }

  processQueue();
}
```

This gives us the required behavior:

| Situation                               | Action                 |
| --------------------------------------- | ---------------------- |
| Queued request loses all subscribers    | Remove from queue      |
| Running request loses all subscribers   | Abort Axios            |
| One of multiple subscribers leaves      | Continue request       |
| Another card requests the same customer | Reuse existing request |

## **6. Prioritize visible cards**

I would use the browser's `IntersectionObserver` to identify visible cards.

```javascript
useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => {
    dispatch({
      type: entry.isIntersecting
        ? 'CUSTOMER_VISIBLE'
        : 'CUSTOMER_NOT_VISIBLE',
      payload: { customerId }
    });
  });

  observer.observe(cardRef.current);

  return () => observer.disconnect();
}, [customerId, dispatch]);
```

When a card becomes visible:

* Increase its request priority.
* If already queued, update its position.
* If already running, leave it running.

When it becomes invisible, lower its priority if it is still queued.

I would also use queue aging to prevent background requests from starving indefinitely.

## **7. Redux Saga integration**

React components should communicate with Saga through actions, rather than calling Axios directly.

```javascript
function* customerWorker(action) {
  const {
    customerId,
    subscriptionId,
    priority
  } = action.payload;

  const unsubscribe = yield call(
    subscribeCustomer,
    customerId,
    subscriptionId,
    priority
  );

  try {
    // The scheduler owns the request lifecycle
    // and publishes the result to Redux.
    yield take(
      event =>
        event.type === 'CUSTOMER_RESULT' &&
        event.payload.subscriptionId === subscriptionId
    );
  } finally {
    yield call(unsubscribe);
  }
}
```

This is illustrative: the scheduler needs a reliable event-delivery mechanism, such as an `eventChannel`, and must publish results to all active subscribers. Cancellation actions should cancel only the matching subscription's Saga task.

For a production implementation, I would also ensure:

* Each request has a unique request ID.
* Results are stored under `customers.byId[customerId]`.
* Old requests cannot delete newer registry entries.
* Retry attempts retain their concurrency slot, or explicitly release and reacquire it according to the scheduler's policy.
* A cancelled request never publishes a successful result after cancellation.

## **8. Final architecture**

**Request lifecycle**

1. **Subscribe**

   Card dispatches a customer request.
2. **Deduplicate**

   Reuse an existing request if the customer ID is already registered.
3. **Prioritize**

   Visible cards get higher priority in the queue.
4. **Schedule**

   Start requests only when fewer than five are active.
5. **Execute**

   Axios request runs with an AbortController.
6. **Release**

   On completion or cancellation, release the slot and process the next queued request.

**Senior-level interview answer:**

"I would implement a centralized request scheduler with a maximum concurrency of five. All customer requests would pass through this scheduler. I would maintain a priority queue for visible and background cards, and a request registry keyed by customer ID for deduplication.

Each request would maintain a subscriber set. When a component unmounts, it removes its subscription. If no subscribers remain, a queued request is removed or a running Axios request is aborted.

When a request completes, the scheduler releases its concurrency slot and starts the next eligible request. I would use request IDs and normalized Redux state to prevent stale responses, and queue aging to avoid starvation of background requests."

## **Next interview question – Retry and concurrency interaction**

**Scenario:** Five API requests are running. One request fails with HTTP 503 and needs to retry after two seconds. Meanwhile, 20 more requests are waiting in the queue.

Would you:

1. Keep the failed request's concurrency slot while waiting for retry?
2. Release the slot and re-enter the queue after two seconds?
3. Give the retry its original priority or lower priority?
4. Ensure the same customer does not have duplicate retry sequences?

Explain your design and the trade-offs.

I would choose **Option 2: Release the concurrency slot and re-enter the queue after the retry delay.**

This is generally better for a banking dashboard because a request waiting for two seconds should not block another customer request from using an available API slot.

## **1. Should we keep the concurrency slot?**

Recommended: Release the slot

Suppose five requests are running:

| Request      | Status          |
| ------------ | --------------- |
| Customer 101 | Failed with 503 |
| Customer 102 | Running         |
| Customer 103 | Running         |
| Customer 104 | Running         |
| Customer 105 | Running         |

Customer 101 needs to wait two seconds before retrying.

If we hold its slot, only four requests are actively using the API during that delay.

Instead:

1. Release customer 101's slot.
2. Schedule its retry for two seconds later.
3. Allow the next queued request to start immediately.
4. When the delay expires, put customer 101 back into the priority queue.

This improves throughput and resource utilization.

## **2. Retry queue architecture**

I would maintain three separate structures:

```javascript
const activeRequests = new Map();
const pendingQueue = [];
const retryTimers = new Map();

const MAX_CONCURRENT = 5;
```

* `activeRequests`: currently executing HTTP requests.
* `pendingQueue`: requests waiting for an available slot.
* `retryTimers`: requests waiting for their retry delay.

The request lifecycle becomes:

**API request**

**HTTP 503**

**Release concurrency slot**

**Wait 2 seconds**

Retry timer; no concurrency slot held

**Re-enter priority queue**

**Retry when a slot is available**

## **3. Retry implementation**

The scheduler should own the retry lifecycle rather than allowing each Saga worker to independently retry.

Here is a simplified example:

```javascript
async function executeRequest(request) {
  request.status = 'running';
  activeRequests.set(request.customerId, request);

  try {
    const response = await api.get(
      `/customers/${request.customerId}`,
      { signal: request.controller.signal }
    );

    publishSuccess(request, response.data);

  } catch (error) {
    if (request.controller.signal.aborted) {
      return;
    }

    if (isRetryable(error) && request.attempt < 3) {
      scheduleRetry(request, error);
    } else {
      publishFailure(request, error);
    }

  } finally {
    if (activeRequests.get(request.customerId) === request) {
      activeRequests.delete(request.customerId);
    }

    processQueue();
  }
}
```

Retry scheduling:

```javascript
function scheduleRetry(request) {
  request.attempt++;

  request.status = 'retry-waiting';

  const delay = 1000 * (2 ** (request.attempt - 1));

  const timer = setTimeout(() => {
    retryTimers.delete(request.customerId);

    if (request.subscribers.size === 0) {
      cleanupRequest(request);
      return;
    }

    request.status = 'queued';
    pendingQueue.push(request);

    processQueue();
  }, delay);

  retryTimers.set(request.customerId, timer);
}
```

For production, I would add jitter and respect the server's `Retry-After` header when present.

## **4. Should retry priority remain the same?**

My recommendation is to preserve the original priority, but add fairness.

For example:

| Request                       | Priority |
| ----------------------------- | -------- |
| Visible customer 101 retry    | High     |
| Visible customer 102          | High     |
| Background customer 103       | Normal   |
| Background customer 104 retry | Normal   |

A retry should not automatically become higher priority just because it failed.

I would use:

* Original priority as the baseline.
* FIFO ordering among equal priorities.
* Queue aging to prevent background requests from starving.
* Optional retry penalty if an endpoint is repeatedly failing.

For example, a visible card should generally remain more important than an off-screen card, even when the latter is retrying.

## **5. Prevent duplicate retry sequences**

This is particularly important.

Suppose three components request customer 101.

Without deduplication, all three could independently receive 503 and schedule three retries.

Instead, I would maintain one request entry:

```javascript
{
  customerId: 101,
  subscribers: new Set([
    'header',
    'profile',
    'account-summary'
  ]),
  attempt: 1,
  status: 'retry-waiting',
  retryTimer: null,
  controller: new AbortController()
}
```

All three components share this request entry and its retry lifecycle.

The scheduler must check the registry before creating another request:

```javascript
function getOrCreateRequest(customerId) {
  const existing = requestRegistry.get(customerId);

  if (existing) {
    return existing;
  }

  const request = createRequest(customerId);

  requestRegistry.set(customerId, request);

  return request;
}
```

When all subscribers unsubscribe:

```javascript
function cancelRequest(request) {
  if (request.subscribers.size > 0) return;

  clearTimeout(request.retryTimer);

  request.controller.abort();

  removeFromQueue(request);

  if (
    requestRegistry.get(request.customerId) === request
  ) {
    requestRegistry.delete(request.customerId);
  }
}
```

The same request entry must be reused throughout the retry lifecycle. A new subscription arriving during retry waiting should join that entry, not create another retry sequence.

## **6. Important production considerations**

| Concern                             | Solution                                   |
| ----------------------------------- | ------------------------------------------ |
| HTTP 503                            | Retry with exponential backoff             |
| HTTP 401                            | Handle authentication; don't blindly retry |
| HTTP 400                            | Normally don't retry                       |
| HTTP 429                            | Respect `Retry-After`                      |
| Network failure                     | Retry within a bounded policy              |
| All subscribers leave               | Cancel retry timer and request             |
| New subscriber arrives during retry | Join existing request                      |
| Old retry timer fires late          | Validate request identity and status       |
| Dashboard overload                  | Maximum five active requests               |

One important trade-off: releasing the slot during backoff improves throughput, but retries can compete with fresh requests. Priority and queue aging help balance this.

## **7. Ideal senior-level interview answer**

> I would release the concurrency slot immediately when an API request fails with a retryable error. I would schedule the retry using an exponential backoff timer and put the request back into the priority queue after the delay.
>
> I would not hold an active concurrency slot during the waiting period because that slot should be available for another customer request.
>
> I would preserve the original request priority, use FIFO ordering and queue aging for fairness, and maintain a centralized request registry keyed by customer ID.
>
> This ensures that multiple components requesting the same customer share one retry sequence. If all subscribers unsubscribe, I cancel the retry timer and abort any active HTTP request.
>
> This design gives us concurrency control, deduplication, cancellation, and fair scheduling.

## **Next interview question – Advanced scenario**

**Scenario: API rate limiting**

Your banking dashboard allows five concurrent requests. The backend starts returning HTTP 429 because its rate limit is 10 requests per second.

Even though your concurrency limit is five, you are still exceeding the backend's rate limit.

How would you implement:

1. Maximum five concurrent requests.
2. Maximum ten requests per second.
3. Respect `Retry-After` returned by the server.
4. Prevent all five workers from retrying simultaneously.
5. Ensure high-priority visible customer requests are handled fairly?

This tests the difference between **concurrency limiting and rate limiting**, a common senior-level architecture question.

I would implement **two independent controls in a centralized API scheduler**:

1. **Concurrency limiter:** Maximum 5 requests executing simultaneously.
2. **Rate limiter:** Maximum 10 requests starting within one second.

These solve different problems. A concurrency limit controls how many requests are in progress; a rate limit controls how frequently new requests are started.

## **1. Proposed architecture**

**Customer components**

Dispatch requests to Redux Saga

**Central request scheduler**

Deduplication + priority queue

**Concurrency limiter**

# **5**

Active requests

**Rate limiter**

