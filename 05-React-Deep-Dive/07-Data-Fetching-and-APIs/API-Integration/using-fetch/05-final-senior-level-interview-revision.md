# **Final senior-level interview revision**

These are the most important concepts to remember from all 30 questions.

| Topic                     | Key concept                        |
| ------------------------- | ---------------------------------- |
| Fetch fundamentals        | `response.ok`, `response.json()`   |
| React effects             | `useEffect`, dependencies, cleanup |
| Request cancellation      | `AbortController`                  |
| Stale responses           | Request ID, cancellation           |
| Duplicate requests        | Promise caching, deduplication     |
| Shared requests           | Reference counting                 |
| Timeout                   | `AbortSignal.timeout()`            |
| Retry                     | Exponential backoff + jitter       |
| Partial responses         | `Promise.allSettled()`             |
| Pagination                | Functional state updates, cursors  |
| API architecture          | Centralized API client             |
| Authentication            | Single-flight token refresh        |
| Optimistic updates        | Immediate update + rollback        |
| Payment reliability       | Idempotency keys, reconciliation   |
| Security                  | CSRF, HttpOnly, sanitization       |
| Advanced state management | TanStack Query, RTK Query          |

## **Which questions should you prioritize for a senior React interview?**

High priority

1. **Q11:** Preventing stale API responses.
2. **Q12:** Sharing one API request across multiple components.
3. **Q15:** Retry with exponential backoff.
4. **Q21:** Centralized Fetch architecture.
5. **Q22:** Handling simultaneous 401 responses.
6. **Q24:** Shared API cancellation.
7. **Q25:** Optimistic updates and rollback.
8. **Q27:** Preventing duplicate payment requests.
9. **Q28:** CSRF protection.
10. **Q30:** TanStack Query vs RTK Query.

**My recommendation:** Don't just memorize the answers. Practice explaining the architecture, writing the code, discussing edge cases, and identifying production risks.

The strongest senior-level answers explain not only *how to implement something*, but also *why that approach is safe and scalable in a real application*.

**Scenario: Multiple components request the same API simultaneously.**

Your React application has three components:

* `Header` requests customer details.
* `Profile` requests customer details.
* `AccountSummary` requests customer details.

All three components call:

```javascript
fetch("/api/customers/101");
```

All components mount simultaneously.

Your backend receives three identical API requests, increasing server load and causing unnecessary database queries.

**How would you design a centralized Fetch-based solution to ensure that only one API request is made and all three components receive the same response?**

Consider:

1. In-flight request deduplication.
2. Promise caching.
3. Error cleanup.
4. Component unmounting.
5. Cache expiration and stale data.

## **Solution: Centralized Fetch with Promise Caching**

I would implement a **centralized API service with in-flight request deduplication and response caching**.

Instead of allowing every component to call `fetch()` independently, all components call the same API service. The service maintains a shared Promise so simultaneous requests for the same customer reuse one network request.

### **1. Centralized API service**

Create a file named `customerService.js`.

```javascript

const cache = new Map();
const inFlightRequests = new Map();

const CACHE_TTL = 30 * 1000; // 30 seconds

export function getCustomer(customerId) {
  const cacheKey = `customer:${customerId}`;

  // 1. Return fresh cached response
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return Promise.resolve(cached.data);
  }

  // 2. Reuse an existing in-flight request
  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  // 3. Create a new request
  const request = fetch(`/api/customers/${customerId}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      // 4. Cache successful response
      cache.set(cacheKey, {
        data,
        timestamp: Date.now(),
      });

      return data;
    })
    .finally(() => {
      // 5. Always clean up the in-flight request
      inFlightRequests.delete(cacheKey);
    });

  // Store the Promise immediately
  inFlightRequests.set(cacheKey, request);

  return request;
}

```

### **2. Reusable custom hook**

All components can use the same custom hook.

```javascript

import { useEffect, useState } from "react";
import { getCustomer } from "./customerService";

export function useCustomer(customerId) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    setError(null);

    getCustomer(customerId)
      .then((data) => {
        if (isMounted) {
          setCustomer(data);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [customerId]);

  return { customer, loading, error };
}

```

### **3. Use the hook in three components**

```javascript

function Header() {
  const { customer, loading } = useCustomer(101);

  if (loading) return <p>Loading...</p>;

  return <h2>{customer?.name}</h2>;
}

function Profile() {
  const { customer, loading } = useCustomer(101);

  if (loading) return <p>Loading...</p>;

  return <p>{customer?.email}</p>;
}

function AccountSummary() {
  const { customer, loading } = useCustomer(101);

  if (loading) return <p>Loading...</p>;

  return <p>Balance: {customer?.balance}</p>;
}

```

### **4. How does it work?**

**Three components mount simultaneously**

Header · Profile · AccountSummary

**getCustomer(101)**

Checks cache and in-flight request Map

**First component**

Creates request

**Other components**

Reuse Promise

**One Fetch API request**

GET /api/customers/101

**Same Promise resolves for all three components**

Each component updates its own state

### **5. Important production considerations**

| Scenario                    | Solution                                                            |
| --------------------------- | ------------------------------------------------------------------- |
| Three simultaneous requests | Share the same in-flight Promise                                    |
| API request fails           | `finally()` removes the Promise; next call can retry                |
| Component unmounts          | Ignore its result using `isMounted`; don't abort the shared request |
| Cache expires               | TTL determines when a new request is needed                         |
| Data becomes stale          | Use stale-while-revalidate if appropriate                           |
| Customer data changes       | Invalidate or update the cache after mutations                      |
| User logs out               | Clear user-specific cached data                                     |

**Important:** Do not let one component abort a shared request because the other two components may still need it. If cancellation is required, implement subscriber reference counting and abort only when all consumers have unsubscribed.

Also, production cache keys should include relevant identity and request context, such as tenant/user, so data is never shared across different users accidentally.

### **6. What happens if the API fails?**

Suppose all three components request customer `101`, and the backend returns HTTP 500.

1. All three receive the same rejected Promise.
2. All three can display an error state.
3. The `finally()` block removes the in-flight Promise.
4. The failed response is not stored in the success cache.
5. A later request can make a fresh API call.

This prevents a failed Promise from remaining cached indefinitely.

### **7. Interview-level conclusion**

I would explain it this way:

> I would create a centralized Fetch service using an in-flight Promise Map and a response cache. When multiple components request the same resource simultaneously, the first request creates and stores a Promise, while subsequent components reuse that Promise instead of triggering additional network calls. Once the request succeeds, I cache the response with a TTL. On failure, I remove the in-flight Promise so future requests can retry. For component unmounting, I avoid aborting a shared request while other consumers still need it. For production applications, I would also consider stale-while-revalidate, cache invalidation, and user-specific cache keys.

**Senior-level point:** This is essentially a simplified version of request deduplication and caching provided by libraries such as TanStack Query and RTK Query.

## **Next interview scenario**

**Scenario: Shared request cancellation**

Three components share the same customer API request:

* `Header` needs customer data.
* `Profile` needs customer data.
* `AccountSummary` needs customer data.

The API request is still running when `Profile` unmounts.

**How would you implement cancellation so that the request is aborted only when all three components have stopped needing the data?**

This tests:

* `AbortController`
* Subscriber reference counting
* Shared request lifecycle management
* Cleanup during component unmounting

## **Solution: AbortController with Subscriber Reference Counting**

I would maintain a centralized request manager that tracks how many components are currently subscribed to a particular API request.

**The key rule is: abort the request only when the subscriber count reaches zero.**

For example:

| Component      | Subscription |
| -------------- | ------------ |
| Header         | Active       |
| Profile        | Active       |
| AccountSummary | Active       |

When `Profile` unmounts, the count decreases from 3 to 2. The API request continues because two components still need the data.

When all three unmount, the count reaches zero and the request is aborted.

## **1. Centralized request manager**

Create `customerService.js`.

We need two Maps:

* `inFlightRequests`: stores active requests by customer ID.
* Each request entry stores its `AbortController`, shared Promise, and subscriber count.

```javascript

const inFlightRequests = new Map();

export function subscribeToCustomer(customerId) {
  const key = `customer:${customerId}`;

  let entry = inFlightRequests.get(key);

  // Create a request only if one doesn't already exist
  if (!entry) {
    const controller = new AbortController();

    entry = {
      controller,
      subscribers: 0,
      settled: false,
      promise: null,
    };

    const request = fetch(`/api/customers/${customerId}`, {
      signal: controller.signal,
    }).then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    });

    entry.promise = request;

    inFlightRequests.set(key, entry);

    // Clean up after either success or failure.
    // Both handlers resolve, avoiding an unhandled rejection
    // from a separate finally() Promise.
    request.then(
      () => cleanup(),
      () => cleanup()
    );

    function cleanup() {
      entry.settled = true;

      // Don't delete a newer request for the same key
      if (inFlightRequests.get(key) === entry) {
        inFlightRequests.delete(key);
      }
    }
  }

  // Register this component as a subscriber
  entry.subscribers += 1;

  let released = false;

  return {
    promise: entry.promise,

    release() {
      // Prevent duplicate cleanup
      if (released) return;
      released = true;

      entry.subscribers -= 1;

      // Abort only when nobody needs this request
      if (entry.subscribers === 0 && !entry.settled) {
        // Remove immediately so a new subscriber can start
        // a fresh request rather than reuse an aborted one.
        if (inFlightRequests.get(key) === entry) {
          inFlightRequests.delete(key);
        }

        entry.controller.abort();
      }
    },
  };
}

```

## **2. Reusable React hook**

Each component subscribes when it mounts and releases its subscription when it unmounts.

```javascript

import { useEffect, useState } from "react";
import { subscribeToCustomer } from "./customerService";

export function useCustomer(customerId) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    const subscription = subscribeToCustomer(customerId);

    subscription.promise
      .then((data) => {
        if (active) {
          setCustomer(data);
        }
      })
      .catch((err) => {
        if (active && err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
      subscription.release();
    };
  }, [customerId]);

  return { customer, loading, error };
}

```

The `active` flag prevents an unmounted component from updating its state. The `release()` method manages the shared request's lifecycle.

## **3. How reference counting works**

**Initial state**

Active subscribers

# **3**

Header

Profile

AccountSummary

**Profile unmounts**

Active subscribers

# **2**

Header

AccountSummary

Profile

Request continues

**Header and AccountSummary unmount**

Active subscribers

