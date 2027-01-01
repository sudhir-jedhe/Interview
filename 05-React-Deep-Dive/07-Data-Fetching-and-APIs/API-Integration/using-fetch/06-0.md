# **0**

AbortController.abort()

The shared network request is cancelled.

## **4. Important edge cases**

| Situation                        | Expected behavior                                   |
| -------------------------------- | --------------------------------------------------- |
| One component unmounts           | Decrease subscriber count                           |
| Two components unmount           | Keep request running for remaining subscriber       |
| All components unmount           | Abort request                                       |
| API returns HTTP 500             | Shared Promise rejects; request entry is cleaned up |
| API is aborted                   | Ignore `AbortError` in unmounted components         |
| New component mounts after abort | Create a fresh request                              |
| API succeeds                     | Existing subscribers receive the same response      |

## **5. Senior-level considerations**

**A. Avoid duplicate release**

The `released` flag ensures that one component cannot accidentally decrement the subscriber count twice.

**B. Avoid deleting a newer request**

The identity check:

```javascript
if (inFlightRequests.get(key) === entry) {
  inFlightRequests.delete(key);
}
```

prevents an older request's cleanup from deleting a newer request for the same customer.

**C. React Strict Mode**

In development, React Strict Mode can run an effect's setup-cleanup-setup cycle. Immediate cancellation during cleanup can therefore cause an additional request.

A production-grade request manager can use a short cancellation grace period or a query library that manages observer lifecycles.

**D. AbortController limitations**

Aborting Fetch cancels the client-side request, but it does not guarantee that the backend has stopped processing it. Server-side cancellation requires backend and infrastructure support.

**E. Cache completed responses separately**

This example shares only in-flight requests. To avoid another request after the first one completes, add a response cache with TTL and invalidation, as in the previous scenario.

## **6. Interview-ready conclusion**

> I would implement a centralized request manager using AbortController and reference counting. Every component subscribing to the same API request increments the subscriber count. When a component unmounts, it releases its subscription and decrements the count. The request continues as long as at least one subscriber remains. When the count reaches zero, the manager aborts the request. I would also handle AbortError, prevent duplicate cleanup, clean up failed requests, and ensure that a new subscriber never reuses an already-aborted request.

**The key distinction:** Request deduplication ensures only one API request is created; reference counting ensures that shared request is cancelled only when nobody needs it.

## **Next senior React scenario**

**Scenario: API request race condition**

A user opens customer `101`, and the application starts an API request.

Before it finishes, the user navigates to customer `202`.

The response for customer `202` arrives first, followed by the delayed response for customer `101`.

**How would you prevent the old response for customer **`101`** from overwriting the latest customer **`202`** data?**

This tests request cancellation, stale response prevention, `AbortController`, and race-condition handling.

## **Solution: AbortController + Stale Response Prevention**

I would handle this using **AbortController and request lifecycle validation**.

The main problem is that API responses can arrive in a different order from the requests.

We must ensure that only the latest request is allowed to update the component state.

There are two important protections:

1. Cancel the previous request when the customer ID changes.
2. Ignore responses from outdated requests, even if cancellation is unsuccessful or too late.

## **1. React implementation using AbortController**

```js
import { useEffect, useState } from "react";

function CustomerProfile({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCustomer() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/customers/${customerId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        // Prevent stale response from updating state
        if (!controller.signal.aborted) {
          setCustomer(data);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCustomer();

    // Cancel previous request when customerId changes
    return () => {
      controller.abort();
    };
  }, [customerId]);

  if (loading) return <p>Loading customer...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>{customer?.name}</h2>
      <p>{customer?.email}</p>
    </div>
  );
}

export default CustomerProfile;
```

## **2. How does it work?**

**Step 1: User opens customer 101**

Request A starts: GET /api/customers/101

Request A running

**Step 2: User navigates to customer 202**

Effect cleanup aborts Request A. Request B starts.

Request A aborted

Request B running

**Step 3: Customer 202 response arrives**

Latest response accepted

setCustomer(data) updates the UI.

**Step 4: Delayed customer 101 response**

Stale response rejected

An aborted request cannot update the UI through this effect.

## **3. Alternative: Request ID approach**

Sometimes cancellation is not sufficient. For example:

- An API abstraction does not support AbortController.
- A response has already arrived and its processing has started.
- Some asynchronous processing continues after Fetch completes.

In that situation, use a request ID to identify the latest request.

```js
import { useEffect, useRef, useState } from "react";

function CustomerProfile({ customerId }) {
  const requestIdRef = useRef(0);
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const currentRequestId = ++requestIdRef.current;

    async function fetchCustomer() {
      try {
        const response = await fetch(`/api/customers/${customerId}`);

        if (!response.ok) {
          throw new Error("Failed to fetch customer");
        }

        const data = await response.json();

        // Accept only the latest request
        if (currentRequestId === requestIdRef.current) {
          setCustomer(data);
        }
      } catch (error) {
        if (currentRequestId === requestIdRef.current) {
          console.error(error);
        }
      }
    }

    fetchCustomer();
  }, [customerId]);

  return <h2>{customer?.name}</h2>;
}
```

Here, `useRef` stores the latest request ID without triggering another render.

## **4. Comparison**

| Approach         | Purpose                                         |
| ---------------- | ----------------------------------------------- |
| AbortController  | Cancels unnecessary network work                |
| Request ID       | Prevents outdated responses from updating state |
| Cleanup function | Handles previous effect lifecycle               |
| `useRef`         | Stores request identity without rendering       |

**My recommendation:** Use AbortController plus a stale-response guard. They solve related but different problems. In complex applications, also consider how loading and error states are associated with the current request.

## **5. Interview-ready answer**

> I would use AbortController inside useEffect. Whenever the customer ID changes, React executes the previous effect's cleanup function, which aborts the previous API request. The new effect starts a request for the latest customer ID. I would also check whether the request was aborted before updating component state. If cancellation is not supported or asynchronous processing can continue after the response arrives, I would use a request ID with useRef to ensure that only the latest request updates the UI. This prevents stale API responses from overwriting current customer data.

## **Next senior React scenario**

**Scenario: Search API with rapid user input**

A user types `React`, one character at a time, into a search box.

Your application sends an API request for every keystroke:

- `R`
- `Re`
- `Rea`
- `Reac`
- `React`

The backend receives five requests, and responses may arrive out of order.

**How would you optimize this search functionality using debounce, AbortController, and stale response prevention?**

This tests real-world search optimization and asynchronous request management.

## **Solution: Debounce + AbortController + Stale Response Prevention**

I would combine three techniques to optimize the search functionality:

1. **Debounce:** Wait until the user stops typing before making an API request.
2. **AbortController:** Cancel the previous API request when a new search begins.
3. **Request ID:** Ensure only the latest request can update the UI.

This reduces unnecessary backend calls and prevents outdated search results from appearing.

## **1. Complete React implementation**

Create `SearchComponent.jsx`.

```js
import { useEffect, useRef, useState } from "react";

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestIdRef = useRef(0);

  useEffect(() => {
    const query = searchTerm.trim();

    // Clear results for empty search
    if (!query) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    // 1. Create debounce timer
    const timer = setTimeout(async () => {
      const controller = new AbortController();

      // 2. Generate unique request ID
      const currentRequestId = ++requestIdRef.current;

      try {
        setLoading(true);
        setError(null);

        // 3. Make API request
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Search API failed");
        }

        const data = await response.json();

        // 4. Prevent stale response updates
        if (currentRequestId === requestIdRef.current) {
          setResults(data);
        }
      } catch (err) {
        if (
          err.name !== "AbortError" &&
          currentRequestId === requestIdRef.current
        ) {
          setError(err.message);
        }
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }, 500);

    // 5. Cleanup previous timer and request
    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        placeholder="Search..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && <p>Searching...</p>}
      {error && <p>{error}</p>}

      {results.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

export default SearchComponent;
```

**Important correction:** The implementation above clears the debounce timer, but it does not abort an already-running request when the input changes. For complete cancellation, keep the controller outside the timer callback.

## **2. Improved production implementation**

This version handles all three requirements together.

```js
import { useEffect, useRef, useState } from "react";

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestIdRef = useRef(0);

  useEffect(() => {
    const query = searchTerm.trim();

    // Invalidate previous requests immediately
    const currentRequestId = ++requestIdRef.current;

    if (!query) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (currentRequestId === requestIdRef.current) {
          setResults(data);
        }
      } catch (err) {
        if (
          err.name !== "AbortError" &&
          currentRequestId === requestIdRef.current
        ) {
          setError(err.message);
        }
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      // Cancel pending debounce
      clearTimeout(timer);

      // Abort previous running request
      controller.abort();
    };
  }, [searchTerm]);

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search products..."
      />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {results.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

export default SearchComponent;
```

## **3. How does debounce work?**

Suppose the user types `React` with a 500 ms debounce.

## **User typing timeline**

R

0 ms

Timer resets

Re

100 ms

Timer resets

Rea

200 ms

Timer resets

Reac

300 ms

Timer resets

React

400 ms

Timer resets

**500 ms after final keystroke**

One API request

Only the final query, `React`, is sent after the user pauses.

Without debounce, five requests are sent. With debounce, typically only one request is sent for this typing sequence.

## **4. Why do we need all three techniques?**

| Technique       | Responsibility                              |
| --------------- | ------------------------------------------- |
| Debounce        | Prevent excessive API calls                 |
| AbortController | Cancel previous network requests            |
| Request ID      | Prevent stale responses from updating state |

Consider this situation:

- Request A: Search `Re`
- Request B: Search `React`
- Request B completes first.
- Request A completes later.

Even if cancellation is too late, the request ID check prevents Request A from overwriting Request B's results.

## **5. Senior-level considerations**

1. **Debounce duration:** 300–500 ms is a reasonable starting point; tune it based on user experience.
2. **Minimum search length:** Avoid sending requests for one-character queries if the business requirement allows it.
3. **Loading state:** Associate loading with the latest request, not an older request.
4. **Empty query:** Clear results and cancel pending work.
5. **Backend optimization:** Add pagination, server-side filtering, rate limiting and appropriate database indexes.
6. **Caching:** Cache frequently repeated search queries where appropriate.
7. **Accessibility:** Announce loading and result counts using an accessible live region.

## **6. Interview-ready answer**

> I would implement a 500 ms debounce so the API is called only after the user stops typing. I would use AbortController to cancel the previous request whenever the search term changes. Additionally, I would maintain a request ID using useRef to ensure that only the latest request updates the component state. This protects against race conditions where older API responses arrive after newer responses. I would also clean up pending timers and requests inside the useEffect cleanup function.

## **Next senior React scenario**

**Scenario: Search API caching**

A user searches for `React`, then `Angular`, and then searches for `React` again.

Your application currently sends another API request for `React`, even though the same search results were fetched a few seconds ago.

**How would you implement a centralized search cache using Map, TTL, Promise caching and stale-while-revalidate?**

This tests API caching, request deduplication, cache invalidation and frontend performance.

## **Solution: Centralized Search Cache with Map, TTL and Stale-While-Revalidate**

I would implement a centralized search service that maintains:

1. **Response cache:** Stores completed search results.
2. **TTL (Time to Live):** Defines how long cached data remains fresh.
3. **Promise cache:** Prevents duplicate API requests for the same query while a request is running.
4. **Stale-while-revalidate:** Immediately displays previously cached results while fetching fresh data in the background.

The goal is to avoid unnecessary API calls without showing outdated data indefinitely.

## **1. Architecture**

We can maintain two Maps:

| Map                | Responsibility                                            |
| ------------------ | --------------------------------------------------------- |
| `responseCache`    | Stores search results and timestamps                      |
| `inFlightRequests` | Stores ongoing API Promises to prevent duplicate requests |

Example:

```javascript
responseCache = {
  React: {
    data: [...],
    timestamp: 123456789
  }
};
```

If the user searches for `React` again within the TTL, we can return the cached result immediately.

## **2. Centralized Fetch service implementation**

Create `searchService.js`.

```javascript
const responseCache = new Map();
const inFlightRequests = new Map();

const CACHE_TTL = 30 * 1000; // 30 seconds
const MAX_STALE_TIME = 5 * 60 * 1000; // 5 minutes

// Fetch and cache search results
function fetchSearchResults(query) {
  const key = query.toLowerCase().trim();

  // Reuse an existing request
  if (inFlightRequests.has(key)) {
    return inFlightRequests.get(key);
  }

  const request = fetch(`/api/search?q=${encodeURIComponent(key)}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      // Cache only successful responses
      responseCache.set(key, {
        data,
        timestamp: Date.now(),
      });

      return data;
    })
    .finally(() => {
      // Remove completed or failed request
      if (inFlightRequests.get(key) === request) {
        inFlightRequests.delete(key);
      }
    });

  inFlightRequests.set(key, request);

  return request;
}

// Public centralized search method
export function getSearchResults(query) {
  const key = query.toLowerCase().trim();

  if (!key) {
    return {
      data: [],
      isStale: false,
      promise: Promise.resolve([]),
    };
  }

  const cached = responseCache.get(key);
  const age = cached ? Date.now() - cached.timestamp : Infinity;

  // 1. Fresh cache: no API request
  if (cached && age < CACHE_TTL) {
    return {
      data: cached.data,
      isStale: false,
      promise: Promise.resolve(cached.data),
    };
  }

  // 2. Stale but usable cache:
  // Return old data and refresh in background
  if (cached && age < MAX_STALE_TIME) {
    return {
      data: cached.data,
      isStale: true,
      promise: fetchSearchResults(key),
    };
  }

  // 3. No usable cache: wait for API response
  return {
    data: null,
    isStale: true,
    promise: fetchSearchResults(key),
  };
}

// Cache invalidation
export function invalidateSearchCache(query) {
  responseCache.delete(query.toLowerCase().trim());
}

// Clear all cached search results
export function clearSearchCache() {
  responseCache.clear();
}
```

Notice that the in-flight Promise is stored immediately. If two components search for `React` simultaneously, both receive the same Promise.

## **3. Reusable React custom hook**

Create `useSearch.js`.

```javascript
import { useEffect, useState } from "react";
import { getSearchResults } from "./searchService";

export function useSearch(searchTerm) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const query = searchTerm.trim();

    if (!query) {
      setResults([]);
      setLoading(false);
      setRefreshing(false);
      setError(null);
      return;
    }

    const { data, isStale, promise } = getSearchResults(query);

    // Display cached data immediately
    if (data !== null) {
      setResults(data);
    }

    setLoading(data === null);
    setRefreshing(data !== null && isStale);
    setError(null);

    promise
      .then((freshData) => {
        if (active) {
          setResults(freshData);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
          setRefreshing(false);
        }
      });

    return () => {
      active = false;
    };
  }, [searchTerm]);

  return {
    results,
    loading,
    refreshing,
    error,
  };
}
```

The `active` flag prevents an old query's response from updating the UI after the user has moved to another query.

## **4. Use it in the search component**

```js
import { useState } from "react";
import { useSearch } from "./useSearch";

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");

  const { results, loading, refreshing, error } = useSearch(searchTerm);

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />

      {loading && <p>Loading...</p>}
      {refreshing && <p>Updating results...</p>}
      {error && <p>{error}</p>}

      {results.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

export default SearchComponent;
```

For a real search box, I would combine this hook with the 500 ms debounce from the previous scenario. That way, caching and request deduplication work alongside reduced request frequency.

## **5. What happens in the React → Angular → React scenario?**

Assume the cache TTL is 30 seconds.

1. **User searches React**

   API request 1

   Backend returns React results. Results are stored in `responseCache`.

2. **User searches Angular**

   API request 2

   Angular results are stored separately using the Angular cache key.

3. **User searches React again within 30 seconds**

   Cache hit

   React results are returned immediately. No API request is made.

4. **User searches React after 30 seconds but within 5 minutes**

   Background refresh

   Old React results appear immediately while a new API request fetches updated results.

5. **User searches React after 5 minutes**

   Fresh API request

   The old cache entry is no longer considered usable.

## **6. How do the four caching techniques differ?**

| Technique              | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| Map                    | Stores cached responses                     |
| TTL                    | Defines how long data is fresh              |
| Promise caching        | Prevents duplicate simultaneous requests    |
| Stale-while-revalidate | Displays old data while fetching fresh data |

### **Important production considerations**

**1. Cache invalidation**

When search-related data changes, invalidate affected cache entries. For example:

```javascript
invalidateSearchCache("react");
```

For a large search system, use versioning or generation checks so an older in-flight request cannot repopulate a cache after it has been invalidated.

**2. Cache key design**

Don't use only the search text if results depend on other parameters.

A production cache key might include:

```javascript
const key = JSON.stringify({
  query: searchTerm.toLowerCase().trim(),
  page: 1,
  category: "technology",
  tenantId: currentTenantId,
});
```

Include the relevant user or tenant identity to avoid sharing private results across accounts.

**3. Memory management**

A Map can grow indefinitely. Add:

- Maximum cache entries.
- LRU eviction.
- TTL cleanup.
- Cache clearing on logout.

**4. Error handling**

If background refresh fails, keep showing the previously cached results and indicate that refreshing failed. If there is no cached data, display the error normally.

**5. Shared request cancellation**

Don't abort a shared Promise just because one component unmounts. Use subscriber reference counting if cancellation is required.

## **7. Senior-level interview answer**

> I would implement a centralized search service using two Maps: one for completed API responses and another for in-flight Promises. Each cache entry would have a timestamp, allowing me to implement TTL-based expiration.
>
> When the user searches for a query, I first check whether fresh cached data exists. If it does, I return it without making an API call. If the data is stale but still usable, I immediately return the cached response and trigger a background refresh using stale-while-revalidate.
>
> If multiple components request the same query simultaneously, I reuse the existing in-flight Promise so only one network request is made.
>
> I would also implement cache invalidation, error cleanup, maximum cache size, and user-specific cache keys to make the solution production-ready.

**Senior developer insight:** This is a simplified implementation of caching and request deduplication provided by libraries such as TanStack Query and RTK Query.

## **Next senior React scenario**

**Scenario: Multiple components share cached data, but one component updates it.**

Three components display the same customer information:

- `Header` displays the customer name.
- `Profile` displays customer details.
- `AccountSummary` displays account information.

The Profile component updates the customer's name successfully through a PUT API request.

However, Header still displays the old customer name because its cached data has not been updated.

**How would you design centralized cache invalidation or cache updates so all three components stay synchronized without unnecessarily refetching every API?**

This tests cache invalidation, optimistic updates, shared state management, and server-state synchronization.

## **Solution: Centralized Cache Updates with Optimistic Updates**

I would maintain a **single source of truth for customer data** instead of allowing each component to maintain independent copies of the same API response.

When the Profile component updates the customer's name, I would update the centralized cache. All subscribed components would receive the updated data automatically.

There are two main approaches:

1. **Cache update:** Update the existing cached customer object without making another GET request.
2. **Cache invalidation:** Mark the cached data as stale and refetch only the affected resource when necessary.

For this scenario, I prefer a direct cache update because the PUT response already confirms the updated customer information.

## **1. Architecture**

**Profile component**

Updates customer name

**PUT /api/customers/101**

Update successful

**Centralized customer cache**

customer:101 updated once

HeaderUpdated

ProfileUpdated

AccountSummaryUpdated

## **2. Centralized cache implementation**

We can use a Map to store customer data and a subscription mechanism to notify components when the cache changes.

Create `customerStore.js`.

```javascript
const cache = new Map();
const listeners = new Map();

export function getCustomer(customerId) {
  return cache.get(customerId) || null;
}

export function subscribeCustomer(customerId, callback) {
  if (!listeners.has(customerId)) {
    listeners.set(customerId, new Set());
  }

  listeners.get(customerId).add(callback);

  return () => {
    const subscribers = listeners.get(customerId);

    subscribers?.delete(callback);

    if (subscribers?.size === 0) {
      listeners.delete(customerId);
    }
  };
}

export function setCustomer(customerId, customer) {
  cache.set(customerId, customer);

  // Notify all subscribed components
  listeners.get(customerId)?.forEach((callback) => {
    callback(customer);
  });
}

export function updateCustomerCache(customerId, updates) {
  const existingCustomer = cache.get(customerId);

  if (!existingCustomer) return;

  const updatedCustomer = {
    ...existingCustomer,
    ...updates,
  };

  setCustomer(customerId, updatedCustomer);
}

export function invalidateCustomer(customerId) {
  cache.delete(customerId);

  listeners.get(customerId)?.forEach((callback) => {
    callback(null);
  });
}
```

This provides:

- Centralized customer data.
- Component subscriptions.
- Automatic notifications.
- Direct cache updates.
- Targeted cache invalidation.

## **3. Reusable custom hook**

Use `useSyncExternalStore` to subscribe React components to the centralized store.

This is preferable to manually managing subscriptions with `useEffect` because React provides consistent external-store subscription behavior.

Create `useCustomer.js`.

```javascript
import { useSyncExternalStore } from "react";
import { getCustomer, subscribeCustomer } from "./customerStore";

export function useCustomer(customerId) {
  const subscribe = (callback) => subscribeCustomer(customerId, callback);

  const getSnapshot = () => getCustomer(customerId);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
```

For server-side rendering, `getServerSnapshot` should return a suitable server snapshot rather than assuming the browser cache is populated.

## **4. Update customer from Profile component**

When the PUT API succeeds, update the centralized cache.

```js
import { updateCustomerCache } from "./customerStore";

function Profile({ customerId }) {
  async function updateName(newName) {
    try {
      const response = await fetch(`/api/customers/${customerId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newName,
        }),
      });

      if (!response.ok) {
        throw new Error("Customer update failed");
      }

      const updatedCustomer = await response.json();

      // Update centralized cache
      // All subscribed components receive the update
      updateCustomerCache(customerId, updatedCustomer);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <button onClick={() => updateName("John Smith")}>Update Customer</button>
  );
}
```

The backend response should contain the authoritative updated customer object. If it returns only a success status, merge the confirmed changes into the existing cache or refetch the customer.

## **5. Consume the same customer data in all components**

**Header component**

```javascript
function Header() {
  const customer = useCustomer("101");

  return <h2>{customer?.name}</h2>;
}
```

**Profile component**

```javascript
function CustomerProfile() {
  const customer = useCustomer("101");

  return (
    <div>
      <h2>{customer?.name}</h2>
      <p>{customer?.email}</p>
    </div>
  );
}
```

**AccountSummary component**

```javascript
function AccountSummary() {
  const customer = useCustomer("101");

  return (
    <div>
      <p>{customer?.name}</p>
      <p>Balance: {customer?.balance}</p>
    </div>
  );
}
```

When Profile updates the customer name, all three components receive the new snapshot and re-render.

**Important:** The initial customer fetch must populate this same store. In production, also handle loading, errors, cache freshness, and authentication changes.

## **6. Optimistic update vs cache invalidation**

| Approach            | Behavior                                  | When to use                                                    |
| ------------------- | ----------------------------------------- | -------------------------------------------------------------- |
| Direct cache update | Update cache using confirmed PUT response | Server returns updated object                                  |
| Optimistic update   | Update UI before API confirms success     | Fast user experience                                           |
| Cache invalidation  | Mark affected cache as stale and refetch  | Server response is incomplete or related data may have changed |

### **Example: Optimistic update**

Suppose the user changes the customer name from `John` to `John Smith`.

1. Immediately update the centralized cache to `John Smith`.
2. Send the PUT request.
3. If successful, replace the optimistic data with the server response.
4. If unsuccessful, restore the previous cached data and show an error.

```javascript
async function updateCustomerName(customerId, newName) {
  const previous = getCustomer(customerId);

  // Optimistic update
  updateCustomerCache(customerId, {
    name: newName,
  });

  try {
    const response = await fetch(`/api/customers/${customerId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: newName }),
    });

    if (!response.ok) {
      throw new Error("Update failed");
    }

    const updatedCustomer = await response.json();

    // Replace optimistic data with authoritative response
    setCustomer(customerId, updatedCustomer);
  } catch (error) {
    // Rollback optimistic update
    if (previous) {
      setCustomer(customerId, previous);
    }

    throw error;
  }
}
```

For concurrent mutations, a simple rollback can overwrite another successful update. A production implementation should track mutation versions or use a query library with mutation lifecycle handling.

## **7. How I would implement this using TanStack Query**

For a production React application, I would generally prefer TanStack Query rather than maintaining a custom cache and subscription system.

```javascript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],
    queryFn: async () => {
      const response = await fetch(`/api/customers/${customerId}`);

      if (!response.ok) {
        throw new Error("Failed to fetch customer");
      }

      return response.json();
    },
  });
}

function useUpdateCustomer(customerId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updates) => {
      const response = await fetch(`/api/customers/${customerId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      return response.json();
    },

    onSuccess: (updatedCustomer) => {
      queryClient.setQueryData(["customer", customerId], updatedCustomer);
    },
  });
}
```

All three components using the same query key automatically observe the updated cache.

If the PUT response doesn't contain the complete customer object, use:

```javascript
queryClient.invalidateQueries({
  queryKey: ["customer", customerId],
});
```

This triggers a targeted refetch rather than refetching every API.

## **8. Senior-level interview conclusion**

> I would maintain a centralized cache as the single source of truth for customer data. All components subscribe to the same customer query or store entry. When the Profile component successfully updates the customer, I update the cache using the authoritative API response. This automatically synchronizes Header, Profile, and AccountSummary without additional GET requests.
>
> If the API response is incomplete, I invalidate only the affected customer query and refetch it. For a better user experience, I can use optimistic updates with rollback on failure. In production, I would prefer TanStack Query or RTK Query because they provide cache synchronization, subscriptions, invalidation, and mutation lifecycle management.

## **Next senior React scenario**

**Scenario: Concurrent updates to the same customer**

Two components edit the same customer simultaneously:

- Profile updates the customer name to `John Smith`.
- AccountSettings updates the customer's phone number.
- Both components submit their PUT requests almost simultaneously.

One API response arrives before the other. The second response contains an older customer object and overwrites the first update in the frontend cache.

**How would you prevent lost updates and stale cache overwrites while maintaining synchronization across all components?**

This tests optimistic concurrency, versioning, ETags, cache update strategies, and concurrent mutation handling.

## **Solution: Optimistic Concurrency Control + Versioning + Cache Synchronization**

This scenario has two separate problems:

1. **Backend lost update:** One API request can overwrite another request's changes.
2. **Frontend stale cache overwrite:** An older API response can overwrite newer customer data in the React cache.

I would solve both using **optimistic concurrency control, entity versioning, and centralized cache updates**.

## **1. Understand the problem**

Assume the initial customer record is:

```javascript
{
  id: 101,
  name: "John",
  phone: "9876543210",
  version: 1
}
```

Two components submit updates simultaneously.

| Request   | Component       | Update             |
| --------- | --------------- | ------------------ |
| Request A | Profile         | Name = John Smith  |
| Request B | AccountSettings | Phone = 9999999999 |

Both requests initially read version `1`.

Suppose the backend processes them independently.

- Request A updates the name.
- Request B updates the phone using an older customer object.
- Request B overwrites the name with the old value.

The final record could become:

```javascript
{
  id: 101,
  name: "John",
  phone: "9999999999",
  version: 2
}
```

The name update is lost.

We need to prevent this.

## **2. Backend solution: Optimistic concurrency control**

I would introduce a version column in the customer database.

Example:

| Customer ID | Name | Phone      | Version |
| ----------- | ---- | ---------- | ------- |
| 101         | John | 9876543210 | 1       |

When updating a customer, the client sends the version it originally read.

Example request:

```http
PUT /api/customers/101
Content-Type: application/json
```

```json
{
  "name": "John Smith",
  "version": 1
}
```

The backend executes an atomic conditional update:

```sql
UPDATE customers
SET
    name = 'John Smith',
    version = version + 1
WHERE
    id = 101
    AND version = 1;
```

If one row is updated, the operation succeeds.

If zero rows are updated, another request has already modified the record.

The backend returns:

```http
409 Conflict
```

The frontend can then fetch the latest customer record and resolve the conflict.

**Important:** The backend must apply only the requested field changes. It should not replace the entire customer record with an old object received from the client.

## **3. Alternative: ETag and If-Match headers**

HTTP also provides a standard mechanism for optimistic concurrency.

The backend returns:

```http
ETag: "customer-101-v1"
```

The frontend sends that ETag with the update:

```http
PUT /api/customers/101
If-Match: "customer-101-v1"
Content-Type: application/json
```

If the record has changed, the server responds:

```http
412 Precondition Failed
```

The frontend knows that its version is outdated.

| Mechanism               | Conflict response       |
| ----------------------- | ----------------------- |
| Database version column | 409 Conflict            |
| ETag + If-Match         | 412 Precondition Failed |

Both approaches prevent stale writes when implemented correctly on the backend.

## **4. Frontend solution: Centralized cache with version checking**

Even if the backend protects the database, the frontend can still receive responses out of order.

For example:

- Request A returns version 2.
- Request B returns version 3.
- Request B updates the cache first.
- Request A arrives later with version 2.

We must prevent version 2 from overwriting version 3.

Create a centralized cache update function.

```javascript
const customerCache = new Map();

export function setCustomer(customerId, incomingCustomer) {
  const existing = customerCache.get(customerId);

  // Ignore an older response
  if (existing && incomingCustomer.version < existing.version) {
    return existing;
  }

  customerCache.set(customerId, incomingCustomer);

  return incomingCustomer;
}
```

This ensures that older server responses cannot overwrite newer cached records.

**Note:** This version comparison assumes the backend provides a monotonically increasing version for each customer and that all updates return the complete customer object.

## **5. Handle partial updates safely**

Another important improvement is to send only the changed fields instead of sending the entire customer object.

For example, Profile sends:

```javascript
{
  name: "John Smith";
}
```

AccountSettings sends:

```javascript
{
  phone: "9999999999";
}
```

The backend updates only the specified fields.

This reduces accidental overwrites of unrelated fields.

However, partial updates alone do not solve concurrent updates to the same field. Version checking is still necessary.

## **6. React implementation using TanStack Query**

For a production React application, I would use TanStack Query to maintain shared server state.

```javascript
import { useMutation, useQueryClient } from "@tanstack/react-query";

function useUpdateCustomer(customerId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ updates, version }) => {
      const response = await fetch(`/api/customers/${customerId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...updates,
          version,
        }),
      });

      if (response.status === 409) {
        throw new Error("CUSTOMER_VERSION_CONFLICT");
      }

      if (!response.ok) {
        throw new Error("Customer update failed");
      }

      return response.json();
    },

    onSuccess: (updatedCustomer) => {
      queryClient.setQueryData(["customer", customerId], (current) => {
        if (current && updatedCustomer.version < current.version) {
          return current;
        }

        return updatedCustomer;
      });
    },

    onError: async (error) => {
      if (error.message === "CUSTOMER_VERSION_CONFLICT") {
        await queryClient.invalidateQueries({
          queryKey: ["customer", customerId],
        });
      }
    },
  });
}
```

Both components use the same mutation hook:

```javascript
const updateCustomer = useUpdateCustomer(101);

// Profile
updateCustomer.mutate({
  updates: { name: "John Smith" },
  version: customer.version,
});

// AccountSettings
updateCustomer.mutate({
  updates: { phone: "9999999999" },
  version: customer.version,
});
```

If both requests use version 1, only one should succeed. The other receives a conflict and must reconcile with the latest server state.

## **7. How should the conflict be resolved?**

Suppose Profile's name update succeeds and increments the version to 2.

AccountSettings receives a conflict because it submitted version 1.

The correct flow is:

1. Fetch the latest customer record.
2. Preserve the latest name from the backend.
3. Reapply the user's intended phone update.
4. Submit the phone update using version 2.
5. Update the shared cache using the latest server response.

**Conflict resolution example**

Initial version

**1**

Profile updates name

Version 2

AccountSettings submits version 1

Conflict

Fetch latest customer

Version 2

Retry phone update with version 2

Version 3

**Final customer record**

```json
{
  "id": 101,
  "name": "John Smith",
  "phone": "9999999999",
  "version": 3
}
```

The retry should be bounded and only performed when the operation is safe to reapply. If the same field was changed by another user, the application may need to show a conflict-resolution UI instead of silently choosing a value.

## **8. Important senior-level considerations**

| Problem                       | Recommended solution                                             |
| ----------------------------- | ---------------------------------------------------------------- |
| Lost database updates         | Version column / ETag                                            |
| Old response overwrites cache | Compare server versions                                          |
| Unrelated fields overwritten  | PATCH with partial updates                                       |
| Simultaneous mutations        | Conflict detection and reconciliation                            |
| Failed optimistic update      | Rollback or refetch                                              |
| Multiple components           | Shared query cache                                               |
| Multiple browser tabs         | Server remains authoritative; optionally broadcast cache changes |
| Duplicate mutation submission | Idempotency key where appropriate                                |

**One important distinction:** A frontend request ID only protects the order of requests within a particular UI workflow. It cannot replace backend concurrency control because multiple users, browser tabs, and application servers can update the same customer.

## **9. Interview-ready conclusion**

> I would solve this at both the backend and frontend levels. On the backend, I would implement optimistic concurrency using a version column or ETag with If-Match, ensuring that stale updates cannot overwrite newer database records. I would use PATCH requests to update only the fields that changed.
>
> On the frontend, I would maintain a centralized customer cache using TanStack Query. Whenever an update succeeds, I would update the cache only if the incoming server version is newer than the cached version. If the backend returns a conflict, I would fetch the latest customer data and reconcile the user's intended changes before retrying.
>
> This prevents lost updates, stale cache overwrites, and unnecessary API requests while keeping all components synchronized.

## **Next senior React scenario**

**Scenario: Optimistic updates with multiple simultaneous mutations**

A customer changes their name and phone number almost simultaneously.

Your React application optimistically updates the cache for both operations. The name update succeeds, but the phone update fails.

A simple rollback restores the entire previous customer object, accidentally reverting the successfully updated name too.

**How would you implement safe optimistic updates and rollback without undoing another successful mutation?**

This tests mutation isolation, patch-based rollback, concurrent optimistic updates, and cache consistency.

## **Solution: Field-Level Optimistic Updates + Patch-Based Rollback**

The problem occurs because both mutations operate on the same customer object.

If we save the entire previous object and restore it when one mutation fails, we can accidentally undo another mutation that has already succeeded.

**My approach would be to use field-level optimistic updates, mutation-specific rollback, and server-version reconciliation.**

The key principle is:

> Roll back only the fields changed by the failed mutation. Never restore the entire previous customer object blindly.

## **1. Understand the problem**

Initial customer data:

```javascript
{
  id: 101,
  name: "John",
  phone: "9876543210"
}
```

Two mutations happen almost simultaneously.

| Mutation   | Operation                  | Result  |
| ---------- | -------------------------- | ------- |
| Mutation A | Update name to John Smith  | Success |
| Mutation B | Update phone to 9999999999 | Failed  |

Expected final cache:

```javascript
{
  id: 101,
  name: "John Smith",
  phone: "9876543210"
}
```

Incorrect rollback:

```javascript
// Restoring the entire old object
{
  id: 101,
  name: "John",
  phone: "9876543210"
}
```

This loses the successful name update.

## **2. Solution: Field-level optimistic updates**

Instead of storing the complete previous customer object, store only the previous value of the field being changed.

For example:

- Name mutation stores the old name.
- Phone mutation stores the old phone.

When the phone update fails, restore only the phone field.

```javascript
const customerCache = new Map();

function getCustomer(id) {
  return customerCache.get(id);
}

function setCustomer(id, customer) {
  customerCache.set(id, customer);
}

// Update only one field
function updateCustomerField(id, field, value) {
  const customer = getCustomer(id);

  if (!customer) return;

  customerCache.set(id, {
    ...customer,
    [field]: value,
  });
}

// Roll back only the failed field
function rollbackCustomerField(id, field, previousValue) {
  const customer = getCustomer(id);

  if (!customer) return;

  customerCache.set(id, {
    ...customer,
    [field]: previousValue,
  });
}
```

This prevents a failed phone mutation from reverting a successful name mutation.

However, this simple implementation assumes there is no newer mutation to the same field. We need additional protection for that case.

## **3. Mutation-specific optimistic update**

Create a reusable function that captures the previous field value and restores it only if the failed mutation still owns the current optimistic value.

```javascript
async function updateCustomerFieldAPI(customerId, field, newValue) {
  const previousCustomer = getCustomer(customerId);

  if (!previousCustomer) {
    throw new Error("Customer not found");
  }

  const previousValue = previousCustomer[field];

  // Optimistic update
  updateCustomerField(customerId, field, newValue);

  try {
    const response = await fetch(`/api/customers/${customerId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        [field]: newValue,
      }),
    });

    if (!response.ok) {
      throw new Error("Update failed");
    }

    const updatedField = await response.json();

    // Apply only the confirmed field value.
    updateCustomerField(customerId, field, updatedField[field]);
  } catch (error) {
    const currentCustomer = getCustomer(customerId);

    // Roll back only if this mutation's value
    // is still present in the cache.
    if (currentCustomer && currentCustomer[field] === newValue) {
      rollbackCustomerField(customerId, field, previousValue);
    }

    throw error;
  }
}
```

This handles independent fields reasonably well.

For production, I would improve this further using mutation IDs or per-field versions. Value comparison alone is insufficient when two mutations set the same field to the same value.

## **4. Better solution: Mutation IDs and patch tracking**

Consider another scenario:

- Mutation A changes phone to `9999999999`.
- Mutation B changes phone to `8888888888`.
- Mutation B succeeds.
- Mutation A fails later.

A simple rollback from A must not restore the old phone because B has already updated it.

We can track which mutation currently owns each optimistic field update.

```javascript
const customerCache = new Map();
const fieldMutationIds = new Map();

function getMutationKey(customerId, field) {
  return `${customerId}:${field}`;
}

function optimisticUpdate(customerId, field, value, mutationId) {
  const customer = customerCache.get(customerId);

  if (!customer) return;

  const key = getMutationKey(customerId, field);

  const previousValue = customer[field];

  customerCache.set(customerId, {
    ...customer,
    [field]: value,
  });

  fieldMutationIds.set(key, mutationId);

  return previousValue;
}

function rollbackUpdate(customerId, field, previousValue, mutationId) {
  const key = getMutationKey(customerId, field);

  // Only the latest mutation can roll back the field
  if (fieldMutationIds.get(key) !== mutationId) {
    return;
  }

  const customer = customerCache.get(customerId);

  if (!customer) return;

  customerCache.set(customerId, {
    ...customer,
    [field]: previousValue,
  });

  fieldMutationIds.delete(key);
}
```

This prevents an older failed mutation from rolling back a newer mutation on the same field.

A production implementation also needs to track successful mutations and remove their tracking entries without allowing an older completion to erase newer ownership.

## **5. Recommended production approach: TanStack Query**

For complex applications, I would use TanStack Query with mutation-specific cache updates.

For independent fields, the optimistic update can be implemented like this:

```javascript
function useUpdateCustomerField(customerId, field) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (value) => {
      const response = await fetch(`/api/customers/${customerId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          [field]: value,
        }),
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      return response.json();
    },

    onMutate: async (value) => {
      const key = ["customer", customerId];

      await queryClient.cancelQueries({
        queryKey: key,
      });

      const previousValue = queryClient.getQueryData(key);

      // Update only the requested field
      queryClient.setQueryData(key, (old) => ({
        ...old,
        [field]: value,
      }));

      return {
        previousValue,
        optimisticValue: value,
      };
    },

    onError: (error, value, context) => {
      const key = ["customer", customerId];

      queryClient.setQueryData(key, (current) => {
        if (!current || !context?.previousValue) {
          return current;
        }

        // Do not undo a newer update to this field
        if (current[field] !== context.optimisticValue) {
          return current;
        }

        return {
          ...current,
          [field]: context.previousValue[field],
        };
      });
    },

    onSuccess: (serverCustomer) => {
      const key = ["customer", customerId];

      queryClient.setQueryData(key, (current) => {
        if (!current) return serverCustomer;

        // Merge only the field this mutation owns.
        return {
          ...current,
          [field]: serverCustomer[field],
        };
      });
    },
  });
}
```

This is an illustrative field-level strategy, not a complete solution for arbitrary overlapping mutations. If two mutations update the same field, use mutation IDs or serialize those mutations. If the server returns a full object, don't blindly replace the cache with it because it may contain stale values for other fields.

## **6. How the final state is maintained**

**Initial customer cache**

```json
{
  "name": "John",
  "phone": "9876543210"
}
```

**Mutation A: Update name**

Success

```json
{
  "name": "John Smith",
  "phone": "9876543210"
}
```

**Mutation B: Update phone**

Failed

Restore only the phone field, not the complete customer object.

Correct final cache

```json
{
  "name": "John Smith",
  "phone": "9876543210"
}
```

## **7. Important senior-level considerations**

| Problem                                   | Solution                                              |
| ----------------------------------------- | ----------------------------------------------------- |
| Independent fields updated simultaneously | Field-level rollback                                  |
| Same field updated multiple times         | Mutation IDs or per-field sequencing                  |
| Old mutation fails after newer success    | Verify mutation ownership before rollback             |
| Server returns stale full object          | Merge only owned fields or compare server versions    |
| Backend concurrent writes                 | Version column / ETag                                 |
| Complex overlapping mutations             | Mutation queue or operation-based optimistic state    |
| Unknown server outcome                    | Refetch and reconcile instead of blindly rolling back |

**Important distinction:** Frontend mutation IDs protect the UI cache. They do not prevent backend lost updates. The backend must still enforce concurrency using versions or ETags.

For highly concurrent applications, an even stronger design is to keep confirmed server state separate from pending optimistic operations. Render the UI by applying pending patches over the confirmed state. When a mutation fails, remove only that operation and recompute the visible state. This avoids restoring an old whole-object snapshot.

## **8. Interview-ready conclusion**

> I would avoid restoring the entire previous customer object during optimistic rollback. Instead, I would track the fields changed by each mutation and capture their previous values. When a mutation fails, I would roll back only the affected field, provided that the failed mutation still owns the latest optimistic value. For overlapping mutations on the same field, I would use mutation IDs or per-field sequencing. I would also maintain backend optimistic concurrency using version numbers or ETags to prevent lost updates. This ensures that one failed mutation cannot undo another successful mutation.

## **Next senior React scenario**

**Scenario: Optimistic update succeeds in the UI, but the API times out.**

A customer changes their name from `John` to `John Smith`.

Your UI immediately displays `John Smith`, but the API request times out.

You don't know whether the backend:

- Never received the request.
- Updated the database successfully, but the response was lost.
- Is still processing the request.

**How would you reconcile the frontend cache with the backend without incorrectly rolling back a successful update or submitting the same operation twice?**

This tests idempotency keys, uncertain mutation outcomes, retry strategies, and reconciliation.

## **Solution: Idempotency Key + Mutation Status Tracking + Backend Reconciliation**

This is a classic distributed-systems problem: **a request timeout does not mean the operation failed.**

The backend might have successfully updated the customer, but the response may have been lost.

Therefore, I would not immediately roll back the optimistic UI or generate a new mutation request.

I would use:

1. Idempotency keys to prevent duplicate operations.
2. Mutation status tracking to represent uncertain outcomes.
3. Safe retries using the same idempotency key.
4. Backend reconciliation to confirm the actual result.
5. Cache updates only after authoritative confirmation.

## **1. Understand the three possible outcomes**

Customer changes the name from `John` to `John Smith`.

**Scenario A: Backend never received the request**

Outcome unknown to client

The database still contains John. A safe retry is needed.

**Scenario B: Backend updated successfully**

Database updated

Database contains John Smith, but the response was lost.

**Scenario C: Backend is still processing**

Processing / unknown

The operation may still complete. A duplicate request could cause problems.

The frontend cannot distinguish these outcomes from a timeout alone.

## **2. Generate an idempotency key**

Before sending the request, generate a unique operation ID.

```javascript
const idempotencyKey = crypto.randomUUID();
```

Send it with the API request:

```http
PATCH /api/customers/101
Idempotency-Key: 7d8f-1234-5678
Content-Type: application/json
```

```json
{
  "name": "John Smith"
}
```

The backend stores the idempotency key with the operation result.

If the same request is submitted again with the same key, the backend returns the existing operation result instead of applying the operation again.

**Important:** The same key must be reused for retries of the same logical operation. A new key represents a new operation.

## **3. Backend implementation**

I would maintain an idempotency table.

Example:

| Idempotency Key | Customer ID | Status     | Result     |
| --------------- | ----------- | ---------- | ---------- |
| key-123         | 101         | SUCCESS    | John Smith |
| key-456         | 102         | PROCESSING | Pending    |

A simplified database structure:

```sql
CREATE TABLE idempotency_records (
    idempotency_key VARCHAR(100) PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    request_hash VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL,
    response_body JSON,
    created_at TIMESTAMP
);
```

Backend processing:

1. Receive the request and idempotency key.
2. Check whether the key already exists.
3. If SUCCESS, return the previously stored result.
4. If PROCESSING, return the operation status or a retryable response.
5. If new, atomically register the operation.
6. Update customer data and record the result in the same database transaction.
7. Return the response.

Conceptual transaction:

```sql
BEGIN;

-- Register the operation with a unique key.
INSERT INTO idempotency_records (
    idempotency_key,
    customer_id,
    status
)
VALUES (
    'key-123',
    101,
    'PROCESSING'
);

-- Update the customer.
UPDATE customers
SET name = 'John Smith'
WHERE id = 101;

-- Store the completed operation result.
UPDATE idempotency_records
SET
    status = 'SUCCESS',
    response_body = '{"id":101,"name":"John Smith"}'
WHERE idempotency_key = 'key-123';

COMMIT;
```

In a real implementation, duplicate-key handling, request-hash validation, and transaction isolation are also required.

If the customer update and idempotency result are stored in the same database, they should commit atomically.

## **4. Frontend implementation**

I would track the mutation lifecycle using explicit statuses.

| Status    | Meaning                                     |
| --------- | ------------------------------------------- |
| `IDLE`    | No operation                                |
| `PENDING` | Request submitted                           |
| `UNKNOWN` | Request timed out; outcome uncertain        |
| `SUCCESS` | Backend confirmed success                   |
| `FAILED`  | Backend definitively rejected the operation |

Example implementation:

```javascript
async function updateCustomerName(customerId, newName) {
  const operation = {
    idempotencyKey: crypto.randomUUID(),
    customerId,
    newName,
    status: "PENDING",
  };

  const previousCustomer = getCustomer(customerId);

  // Optimistic UI update
  updateCustomerField(customerId, "name", newName);

  try {
    const response = await fetch(`/api/customers/${customerId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": operation.idempotencyKey,
      },
      body: JSON.stringify({
        name: newName,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP_${response.status}`);
    }

    const updatedCustomer = await response.json();

    // Authoritative confirmation
    setCustomer(customerId, updatedCustomer);

    operation.status = "SUCCESS";

    return updatedCustomer;
  } catch (error) {
    if (
      error.name === "TypeError" ||
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      // Do not roll back an uncertain operation
      operation.status = "UNKNOWN";

      console.log("Checking operation status...");

      return operation;
    }

    // Only roll back on a definitive failure
    setCustomer(customerId, previousCustomer);

    operation.status = "FAILED";

    throw error;
  }
}
```

This is a simplified example. In production, `AbortError` should be classified according to why cancellation happened; it does not automatically mean the backend operation failed. Also, retain the operation and idempotency key in durable client-side state if recovery after a page reload is required.

## **5. Reconcile the operation**

When the request times out, query the backend using the same operation ID.

For example:

```http
GET /api/operations/key-123
```

Possible responses:

**Case A: Operation succeeded**

```json
{
  "status": "SUCCESS",
  "customer": {
    "id": 101,
    "name": "John Smith"
  }
}
```

Update the cache with the authoritative customer response.

**Case B: Operation is processing**

```json
{
  "status": "PROCESSING"
}
```

Keep the optimistic value visible and check again with bounded backoff.

**Case C: Operation failed**

```json
{
  "status": "FAILED",
  "reason": "Validation failed"
}
```

Restore the appropriate previous value and display the error.

**Case D: Operation not found**

This does not always prove the original request never arrived. It might still be in transit, or the status lookup might be eventually consistent.

After the backend's contract establishes that it is safe to retry, submit the same operation with the same idempotency key.

## **6. Complete reconciliation flow**

**User changes John → John Smith**

Generate idempotency key and optimistically update UI

**Send PATCH request**

Idempotency-Key: key-123

**Request times out**

Outcome UNKNOWN

Do not immediately roll back or create a new operation.

**Check operation status**

GET /api/operations/key-123

SUCCESS

Update cache with confirmed server data.

PROCESSING

Poll again with bounded backoff.

FAILED

Roll back and display the error.

NOT FOUND

Retry safely using the same key when permitted.

## **7. Important senior-level considerations**

| Concern                                       | Solution                             |
| --------------------------------------------- | ------------------------------------ |
| Duplicate submission                          | Same idempotency key                 |
| Response lost after DB commit                 | Query operation status               |
| Backend still processing                      | Return PROCESSING and poll           |
| Network timeout                               | Keep outcome UNKNOWN                 |
| Definitive validation failure                 | Roll back optimistic change          |
| Browser refresh                               | Persist pending operation metadata   |
| Multiple retries                              | Exponential backoff with jitter      |
| Old response overwrites newer cache           | Compare customer versions            |
| Idempotency key reused with different payload | Reject using request-hash validation |

One more important point: idempotency does not replace concurrency control. If two different operations update the same customer simultaneously, the backend should still use version checking or ETags.

## **8. Interview-ready conclusion**

> I would never treat a timeout as a definitive failure because the backend may have committed the operation while the response was lost. I would generate an idempotency key for every logical mutation and maintain a mutation status such as PENDING, UNKNOWN, SUCCESS, or FAILED.
>
> After a timeout, I would preserve the optimistic UI state and query the backend for the operation status. If it succeeded, I would update the cache with the authoritative response. If it is still processing, I would poll with exponential backoff. If it definitively failed, I would roll back the optimistic update. If retry is safe, I would reuse the original idempotency key rather than generate a new one.
>
> This prevents duplicate operations and avoids incorrectly reverting a successful backend update.

## **Next senior React scenario**

**Scenario: Multiple browser tabs update the same customer**

A customer opens the same banking application in two browser tabs.

- Tab A changes the customer name to `John Smith`.
- Tab B changes the phone number to `9999999999`.
- Both tabs have their own React Query cache.
- Tab A updates successfully, but Tab B still displays the old customer information.

**How would you synchronize server-state changes across multiple browser tabs without unnecessarily refetching all APIs?**

This tests `BroadcastChannel`, cross-tab synchronization, cache invalidation, versioning, and multi-tab consistency.

## **Solution: BroadcastChannel + React Query Cache Synchronization + Versioning**

Each browser tab runs its own JavaScript environment, so each tab has a separate React Query cache.

Updating the cache in Tab A does **not automatically update Tab B**.

I would implement cross-tab communication using the browser's `BroadcastChannel` API and update only the affected customer query in the receiving tab.

The key principle is:

**Broadcast the changed entity and its version, not an instruction to refetch every API.**

## **1. Understand the problem**

Initially, both tabs have the same customer data:

```json
{
  "id": 101,
  "name": "John",
  "phone": "8888888888",
  "version": 1
}
```

Tab A changes the name:

```json
{
  "id": 101,
  "name": "John Smith",
  "phone": "8888888888",
  "version": 2
}
```

Tab B changes the phone:

```json
{
  "id": 101,
  "name": "John",
  "phone": "9999999999",
  "version": 3
}
```

Without synchronization, Tab B may continue displaying stale data.

There are two separate problems to solve:

1. Synchronize cache updates between browser tabs.
2. Prevent concurrent updates from overwriting each other's changes.

## **2. Use BroadcastChannel**

The `BroadcastChannel` API allows different tabs on the same origin to communicate.

[Broadcast Channel API: Simplifying Communication Between Tabs](https://images.openai.com/static-rsc-4/hKN8EJvIZQoeqYpxbVyRpvC_nGCU1rEKwRHKmMOzSkfCq6IqFPuPHy6SKy7jvQ5Mria_cMBj9vH9cD3FTPt0jRRz1bw-NcbUsHB056Qv-096WpduHiv-yo4OeUeW3efkV3dD7Gjd6LpUKgJYgJSBHOX-Hv6Em0hJZc2_FUW_YEM?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/broadcast-channel-api-simplifying-communication-tabs-priyashantha--whfrc?utm_source=chatgpt.com)

Create a shared channel:

```javascript
const channel = new BroadcastChannel("customer-updates");
```

After Tab A successfully updates the customer, broadcast the updated data:

```javascript
channel.postMessage({
  type: "CUSTOMER_UPDATED",
  customerId: 101,
  version: 2,
  customer: {
    id: 101,
    name: "John Smith",
    phone: "8888888888",
    version: 2,
  },
});
```

Tab B listens for the message and updates its React Query cache.

## **3. Implement a reusable cross-tab synchronization hook**

```javascript
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

const CHANNEL_NAME = "customer-updates";

export function useCustomerSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME);

    channel.onmessage = (event) => {
      const message = event.data;

      if (message.type !== "CUSTOMER_UPDATED") {
        return;
      }

      const queryKey = ["customer", message.customerId];

      queryClient.setQueryData(queryKey, (oldData) => {
        if (!oldData) {
          return oldData;
        }

        // Ignore older or duplicate updates
        if (oldData.version >= message.version) {
          return oldData;
        }

        return message.customer;
      });
    };

    return () => {
      channel.close();
    };
  }, [queryClient]);
}
```

Call this hook once in the authenticated application layout:

```javascript
function AppLayout() {
  useCustomerSync();

  return <Dashboard />;
}
```

Now every tab using this hook can receive customer updates.

**Why **`setQueryData`** instead of **`invalidateQueries`**?**

- `setQueryData` updates the cache directly.
- `invalidateQueries` marks data stale and can trigger a network request.
- When the broadcast contains a complete, authoritative customer response, a direct cache update avoids an unnecessary API call.

If the message contains only changed fields, use a safe merge or targeted invalidation instead.

## **4. Broadcast after a successful mutation**

In Tab A, broadcast only after the backend confirms the update.

```javascript
import { useMutation, useQueryClient } from "@tanstack/react-query";

function useUpdateCustomer() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: updateCustomerApi,

    onSuccess: (updatedCustomer) => {
      const queryKey = ["customer", updatedCustomer.id];

      // Update current tab
      queryClient.setQueryData(queryKey, updatedCustomer);

      // Notify other tabs
      const channel = new BroadcastChannel("customer-updates");

      channel.postMessage({
        type: "CUSTOMER_UPDATED",
        customerId: updatedCustomer.id,
        version: updatedCustomer.version,
        customer: updatedCustomer,
      });

      channel.close();
    },
  });

  return mutation;
}
```

In production, I would reuse a shared channel rather than create one for every mutation. The example keeps the mutation flow simple.

## **5. Handle concurrent updates using versioning**

This is the most important senior-level consideration.

Suppose both tabs initially have version `1`.

- Tab A updates the name and receives version `2`.
- Tab B updates the phone using its old version `1`.

If the backend accepts full-object updates, Tab B might overwrite Tab A's name with the old value.

I would use optimistic concurrency control on the backend.

For example:

```http
PATCH /api/customers/101
If-Match: "version-1"
```

```json
{
  "phone": "9999999999"
}
```

The backend performs a conditional update:

```sql
UPDATE customers
SET
    phone = '9999999999',
    version = version + 1
WHERE id = 101
AND version = 1;
```

If zero rows are updated, the version is outdated.

The backend returns:

```http
412 Precondition Failed
```

Tab B then:

1. Fetches the latest customer data.
2. Gets the updated version and name.
3. Reapplies its intended phone-number change.
4. Submits the PATCH with the latest version.
5. Updates its cache after success.

The final customer record should contain both changes:

```json
{
  "id": 101,
  "name": "John Smith",
  "phone": "9999999999",
  "version": 3
}
```

This avoids the lost-update problem.

## **6. Avoid overwriting local optimistic changes**

There is another subtle issue.

Suppose Tab B has an optimistic phone update in progress when it receives Tab A's broadcast.

Blindly replacing the entire cache with Tab A's customer object could remove Tab B's pending phone update.

I would maintain confirmed server data separately from pending optimistic mutations, or reapply pending local patches after receiving the broadcast.

Conceptually:

```javascript
const nextCustomer = {
  ...broadcastCustomer,
  ...pendingLocalChanges,
};
```

This is illustrative: in production, pending patches should be tracked by mutation ID and field, and reconciled when their server responses arrive. Do not blindly merge arbitrary stale data.

## **7. Production architecture**

**Tab A**

React Query cache

Update customer name

**PATCH API**

**Backend**

Validate version → update database → increment version

**Confirmed response**

**BroadcastChannel**

CUSTOMER_UPDATED + customer ID + version + authoritative data

**Tab A**

Cache updated

**Tab B**

Cache synchronized

### **Additional production considerations**

| Concern                      | Solution                                                 |
| ---------------------------- | -------------------------------------------------------- |
| Multiple tabs                | BroadcastChannel                                         |
| Old messages                 | Version comparison                                       |
| Concurrent updates           | ETag / If-Match                                          |
| Duplicate messages           | Ignore already-applied versions                          |
| Incomplete broadcast payload | Targeted query invalidation                              |
| Pending optimistic changes   | Preserve and reapply local patches                       |
| Logout                       | Close channel and clear user-specific cache              |
| Browser compatibility        | Consider a `localStorage` event fallback                 |
| Sensitive data               | Broadcast minimal necessary data; validate message scope |

**Security note:** BroadcastChannel is limited to the same origin, but messages should still be validated and scoped to the authenticated user or tenant. Do not treat a broadcast as authorization or as a trusted server response.

## **8. Interview-ready conclusion**

> Each browser tab has its own React Query cache, so I would use BroadcastChannel to synchronize updates between tabs.
>
> When a mutation succeeds, the originating tab updates its cache and broadcasts the updated entity, customer ID, and server version. Other tabs listen for the message and update only the corresponding React Query cache using `setQueryData`, avoiding unnecessary API calls.
>
> To prevent stale data and lost updates, I would implement backend optimistic concurrency using version numbers or ETags. If a tab submits an update using an outdated version, the backend returns a conflict, and that tab fetches the latest data and reapplies its intended field-level change.
>
> I would also preserve pending optimistic changes and ignore older broadcast messages.

## **Next scenario: Cross-tab logout and session expiration**

**Scenario:**

A user opens the banking application in three browser tabs.

- The user logs out from Tab A.
- Tab B still displays the account dashboard.
- Tab C has an API request in progress.
- The authentication token or session is no longer valid.

**How would you synchronize logout across all tabs, clear sensitive React Query cache data, cancel pending requests, and prevent a logged-out user from accessing protected screens?**

This tests BroadcastChannel, authentication lifecycle, cache cleanup, request cancellation, and route protection.

## **Solution: BroadcastChannel + Centralized Auth State + React Query Cleanup + Route Protection**

In a banking application, logout must be synchronized across every browser tab.

I would implement a centralized authentication lifecycle with four responsibilities:

1. Broadcast logout events to other tabs.
2. Clear sensitive React Query cache data.
3. Cancel pending API requests.
4. Redirect users away from protected routes.

**Important principle:** Logging out in one tab must immediately invalidate the user's session across all tabs. Hiding the dashboard alone is not sufficient.

## **1. Understand the architecture**

Suppose the user has three tabs:

- Tab A: User clicks Logout.
- Tab B: Dashboard is still visible.
- Tab C: Customer API request is running.

When Tab A logs out, it should:

1. Call the backend logout endpoint.
2. Invalidate the session.
3. Broadcast a logout event.
4. Clear its local authentication state and sensitive cache.
5. Redirect to the login page.

Tabs B and C receive the logout event and perform the same local cleanup.

**Tab A — User clicks Logout**

**Backend session invalidation**

**BroadcastChannel: AUTH_LOGOUT**

**Tab B**

- Clear cache
- Clear auth state
- Redirect to login

**Tab C**

- Abort requests
- Clear cache
- Redirect to login

## **2. Create a shared authentication channel**

Use the BroadcastChannel API.

```javascript
const authChannel = new BroadcastChannel("auth-channel");
```

When logout succeeds in Tab A:

```javascript
authChannel.postMessage({
  type: "AUTH_LOGOUT",
  reason: "USER_LOGOUT",
});
```

Other tabs listen for the event:

```javascript
authChannel.onmessage = (event) => {
  if (event.data?.type === "AUTH_LOGOUT") {
    handleCrossTabLogout();
  }
};
```

I would register this listener once in the application's authentication provider or root layout, rather than separately in every page.

## **3. Cancel pending API requests**

This is especially important for Tab C.

Suppose Tab C has an API request running:

```javascript
fetch("/api/customer/101");
```

After logout, that request should no longer be allowed to update sensitive UI state.

I would use `AbortController` and integrate it with React Query's cancellation mechanism.

Example API function:

```javascript
async function fetchCustomer({ signal }) {
  const response = await fetch("/api/customer/101", { signal });

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  return response.json();
}
```

React Query:

```javascript
const customerQuery = useQuery({
  queryKey: ["customer", 101],
  queryFn: ({ signal }) => fetchCustomer({ signal }),
});
```

On logout:

```javascript
await queryClient.cancelQueries();
```

React Query supplies an `AbortSignal` to the query function. Passing that signal to `fetch` allows the request to be aborted.

**Important:** Cancellation only stops client-side waiting or processing where supported. It does not guarantee the backend has stopped executing an operation.

## **4. Clear sensitive React Query cache**

After cancelling pending queries, clear the cache.

```javascript
queryClient.clear();
```

This removes cached queries and mutations from the current QueryClient.

For a banking application, I would clear all user-specific server state, not just the customer profile.

For example:

- Customer profile
- Account balances
- Transaction history
- Payment details
- Beneficiary information
- Investment portfolio
- User permissions

If the application has public queries that should remain cached, use a deliberate user-specific cache partitioning strategy instead of clearing indiscriminately.

## **5. Implement centralized logout handling**

I would create one reusable logout function.

```javascript
async function logout({ queryClient, authStore, navigate, broadcast = true }) {
  // Prevent repeated logout execution
  if (authStore.getState().isLoggingOut) {
    return;
  }

  authStore.setLoggingOut(true);

  try {
    // Invalidate server-side session
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
  } catch (error) {
    // Local logout must still happen if network fails.
    console.error("Logout request failed", error);
  } finally {
    // Notify other tabs
    if (broadcast) {
      const channel = new BroadcastChannel("auth-channel");

      channel.postMessage({
        type: "AUTH_LOGOUT",
        reason: "USER_LOGOUT",
      });

      channel.close();
    }

    // Stop pending queries
    await queryClient.cancelQueries();

    // Clear sensitive cache
    queryClient.clear();

    // Clear local authentication state
    authStore.clearAuth();

    // Redirect to login
    navigate("/login", { replace: true });
  }
}
```

This is a simplified example. `authStore` represents a centralized authentication state manager such as Context, Redux, or Zustand.

In production, logout should be idempotent, and cleanup should run even if the server is unavailable. Also, ensure the backend invalidates the server session and any refresh-token family where applicable.

## **6. Build a reusable cross-tab authentication listener**

Use an authentication provider to listen for logout events.

```javascript
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

function AuthSyncProvider({ children }) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = new BroadcastChannel("auth-channel");

    channel.onmessage = async (event) => {
      if (event.data?.type === "AUTH_LOGOUT") {
        // Cancel pending requests
        await queryClient.cancelQueries();

        // Clear all cached user data
        queryClient.clear();

        // Clear authentication state
        authStore.clearAuth();

        // Navigate to login
        window.location.replace("/login");
      }
    };

    return () => {
      channel.close();
    };
  }, [queryClient]);

  return children;
}
```

Mount it once near the application root:

```javascript
<QueryClientProvider client={queryClient}>
  <AuthSyncProvider>
    <App />
  </AuthSyncProvider>
</QueryClientProvider>
```

Notice that `window.location.replace()` performs a full-page navigation. Alternatively, use React Router's `useNavigate` through a component inside the router.

Also, centralize cleanup so that simultaneous logout events do not run the cleanup multiple times unnecessarily.

## **7. Protect routes after logout**

Even after clearing the cache, a user might try to navigate directly to:

```plaintext
/accounts
/transactions
/payments
```

I would implement a protected route.

```javascript
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

Usage:

```javascript
<Routes>
  <Route path="/login" element={<Login />} />

  <Route
    path="/accounts"
    element={
      <ProtectedRoute>
        <AccountDashboard />
      </ProtectedRoute>
    }
  />
</Routes>
```

The backend must independently validate authentication and authorization on every protected API request. Frontend route protection is not a security boundary.

## **8. Handle session expiration from the backend**

Now consider another situation.

The user does not click Logout. Instead, their session expires while all three tabs are open.

The backend returns:

```http
401 Unauthorized
```

I would handle this centrally through the Axios response interceptor.

```javascript
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    if (error.response?.status === 401) {
      await handleSessionExpiration();
    }

    return Promise.reject(error);
  },
);
```

The session-expiration handler should:

1. Mark authentication as invalid.
2. Broadcast the expiration event to other tabs.
3. Cancel pending queries.
4. Clear sensitive cache.
5. Redirect to login.

Avoid infinite redirect loops and repeated handling of multiple simultaneous 401 responses.

A `403 Forbidden` should not automatically trigger logout: it normally means the user is authenticated but lacks permission.

## **9. Production considerations**

| Problem                              | Solution                             |
| ------------------------------------ | ------------------------------------ |
| Logout in one tab                    | BroadcastChannel                     |
| Session expiration                   | Centralized 401 handling             |
| Pending API requests                 | AbortSignal + cancelQueries          |
| Sensitive cached data                | queryClient.clear()                  |
| Protected screens                    | ProtectedRoute                       |
| Network unavailable during logout    | Clear local state regardless         |
| Multiple simultaneous 401s           | Single-flight logout handler         |
| Browser tab does not receive event   | Revalidate session on focus          |
| Backend session remains active       | Server-side session/token revocation |
| User returns through browser history | Route guard and server authorization |

### **Important banking security consideration**

If authentication uses an HttpOnly cookie, JavaScript cannot directly remove that cookie. The backend should expire it using `Set-Cookie` and invalidate the associated server session or refresh token.

For stronger session-expiration detection, tabs can revalidate authentication when they regain focus. BroadcastChannel alone is not sufficient because a tab may be suspended or miss an event.

## **10. Interview-ready conclusion**

> I would implement centralized authentication lifecycle management using BroadcastChannel to synchronize logout events across browser tabs.
>
> When a user logs out, I would invalidate the backend session, broadcast the logout event, cancel pending React Query requests using AbortSignal, clear sensitive cached data using queryClient.clear(), reset the authentication state, and redirect the user to the login page.
>
> For session expiration, I would use a centralized Axios interceptor to detect 401 responses and trigger the same cleanup flow. I would also implement protected routes and ensure the backend validates every protected request.
>
> Finally, I would handle simultaneous logout events, browser tab suspension, and network failures so that sensitive data cannot remain accessible after logout.

## **Next senior React scenario: Token refresh across multiple tabs**

**Scenario:**

A banking application uses access tokens and refresh tokens.

Three browser tabs are open. The access token expires.

- Tab A receives a `401` and starts refreshing the token.
- Tab B also receives a `401` and starts refreshing.
- Tab C has multiple API requests waiting.
- The backend allows a refresh token to be used only once because refresh-token rotation is enabled.

**How would you prevent multiple tabs from refreshing simultaneously, avoid refresh-token reuse, queue pending API requests, and recover if the refresh operation fails?**

This tests cross-tab locking, refresh-token rotation, request queues, Axios interceptors, and authentication race conditions.

## **Solution: Cross-Tab Locking + Token Refresh Coordination + Axios Request Queue**

This is a critical authentication race condition, especially in banking applications using **refresh-token rotation**.

The main problem is that each browser tab has its own JavaScript runtime and Axios instance.

If all three tabs try to refresh simultaneously using the same refresh token:

- Tab A refreshes successfully and receives a new refresh token.
- Tab B tries to use the old refresh token, which may now be invalid.
- Tab C may also attempt refresh and cause another failure.
- The backend may detect refresh-token reuse and revoke the token family, depending on its security policy.

I would solve this using four mechanisms:

1. Cross-tab coordination using Web Locks API or another reliable lock.
2. BroadcastChannel to notify other tabs when a token is refreshed.
3. A single-flight refresh mechanism and request queue inside each tab.
4. Centralized logout and recovery when refresh fails.

**Important distinction:** A JavaScript Promise queue prevents duplicate refresh calls inside one tab. It does not coordinate different tabs. Cross-tab locking is required for that.

## **1. Understand the architecture**

**Tab A**

401 received

**Tab B**

401 received

**Tab C**

Requests waiting

**Cross-tab refresh coordination**

**One refresh operation**

Single refresh owner

Other tabs wait for the new token

**Broadcast new token version**

**All tabs resume pending API requests**

## **2. Use Web Locks API for cross-tab coordination**

The Web Locks API allows tabs from the same origin to coordinate access to a named lock.

```javascript
await navigator.locks.request("auth-refresh-lock", async () => {
  // Only one tab executes this block at a time.
  await refreshAccessToken();
});
```

If Tab A acquires the lock, Tabs B and C wait until it is released.

This prevents concurrent refresh operations, provided every tab uses the same lock name and origin.

However, a lock alone is not enough. When Tab B finally gets the lock, it must check whether Tab A already refreshed the token. Otherwise, Tab B could unnecessarily refresh again.

The sequence should be:

1. Receive 401.
2. Wait for the cross-tab lock.
3. Check whether a newer access token is available.
4. If yes, use that token.
5. Otherwise, perform the refresh.
6. Publish the new token version to other tabs.
7. Release the lock.

## **3. Share the refreshed access token between tabs**

I would use BroadcastChannel to notify the other tabs.

```javascript
const authChannel = new BroadcastChannel("auth-channel");

// After successful refresh
authChannel.postMessage({
  type: "TOKEN_REFRESHED",
  accessToken: newAccessToken,
  tokenVersion: newTokenVersion,
});
```

Other tabs listen:

```javascript
authChannel.onmessage = (event) => {
  if (event.data?.type === "TOKEN_REFRESHED") {
    setAccessToken(event.data.accessToken);
    setTokenVersion(event.data.tokenVersion);
  }
};
```

A security consideration: **never broadcast the refresh token.** It should remain in a Secure, HttpOnly, appropriately SameSite-configured cookie.

The access token can be kept in memory and shared through the same-origin channel if the architecture requires it. For stricter isolation, use a SharedWorker or service-worker-based token broker.

I would avoid storing long-lived credentials in `localStorage`.

## **4. Implement single-flight refresh inside each tab**

Even with cross-tab locking, multiple requests in Tab A can receive 401 responses at almost the same time.

Without protection, Tab A could start multiple refresh operations.

I would maintain one shared Promise:

```javascript
let refreshPromise = null;

function refreshOnce() {
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}
```

Now all requests in the same tab share the same refresh operation.

## **5. Combine Web Locks and single-flight refresh**

This is the central coordination logic.

```javascript
async function getValidAccessToken() {
  // Fast path: token already available in memory
  if (isAccessTokenValid()) {
    return getAccessToken();
  }

  // One refresh Promise per tab
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = navigator.locks
    .request("auth-refresh-lock", async () => {
      // Another tab might have refreshed while
      // this tab was waiting for the lock.
      if (isAccessTokenNewerThanLastAttempt()) {
        return getAccessToken();
      }

      // Only the lock owner refreshes.
      const result = await refreshAccessToken();

      setAccessToken(result.accessToken);
      setTokenVersion(result.tokenVersion);

      authChannel.postMessage({
        type: "TOKEN_REFRESHED",
        accessToken: result.accessToken,
        tokenVersion: result.tokenVersion,
      });

      return result.accessToken;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}
```

This is conceptual code. In production, I would also handle browsers without Web Locks, lock acquisition failures, and a refresh request that times out.

**Important:** The token freshness check must use a reliable shared version or generation marker. A tab should not simply assume its old in-memory token is still current after waiting for the lock.

## **6. Queue pending Axios requests**

Now consider Tab C.

It has three API requests waiting:

- Account balance
- Transaction history
- Customer profile

All receive 401 because the access token has expired.

I would queue them behind the same refresh Promise.

Once refresh succeeds, each original request is retried with the new access token.

Example Axios interceptor:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // All requests share one refresh operation.
      const newToken = await getValidAccessToken();

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      // Retry the original request once.
      return api(originalRequest);
    } catch (refreshError) {
      await handleAuthenticationFailure();

      return Promise.reject(refreshError);
    }
  },
);

export default api;
```

The important part is:

```javascript
const newToken = await getValidAccessToken();
```

All pending requests wait for the same refresh operation instead of independently calling the refresh endpoint.

The `_retry` flag prevents an infinite loop if the retried request also returns 401.

Also, only refresh when the 401 represents an expired or invalid access token. A 401 caused by a different authentication problem should not automatically trigger refresh.

## **7. What happens if refresh fails?**

There are several possible outcomes.

| Situation                  | Expected handling                        |
| -------------------------- | ---------------------------------------- |
| Refresh succeeds           | Retry queued requests                    |
| Refresh token expired      | Logout all tabs                          |
| Refresh token revoked      | Logout all tabs                          |
| Network unavailable        | Keep session state pending; retry safely |
| Refresh returns 401        | Clear authentication and redirect        |
| Refresh returns 500        | Apply bounded retry policy               |
| Refresh response times out | Reconcile before retrying                |

One particularly important case is a **refresh request timeout**.

The backend might have rotated the refresh token successfully, but the response containing the new token was lost.

Blindly retrying with the old refresh token could trigger refresh-token reuse detection.

I would handle this at the backend level using one or more of:

- An idempotent refresh-operation identifier.
- A short, carefully designed rotation grace/recovery mechanism.
- A session-status or refresh-operation reconciliation endpoint.

The client must not assume that a timeout means the refresh failed.

If refresh is definitively rejected, broadcast a logout event:

```javascript
authChannel.postMessage({
  type: "AUTH_LOGOUT",
  reason: "REFRESH_FAILED",
});
```

All tabs then:

1. Cancel pending API queries.
2. Clear React Query cache.
3. Clear in-memory access tokens.
4. Reset authentication state.
5. Redirect to login.

## **8. What if Web Locks API is unavailable?**

For browsers that do not support Web Locks, I would consider:

- A SharedWorker as a centralized token coordinator.
- A carefully implemented localStorage-based lease with expiration and ownership checks.
- A backend-supported refresh rotation strategy that safely handles concurrent refresh attempts.

A simple `localStorage` flag is not a reliable lock because two tabs can read and write it simultaneously.

For a banking application, I would prefer Web Locks where supported, with a robust fallback and backend protection.

## **9. Recommended production architecture**

**Multiple API requests receive 401**

Each tab queues requests behind its refresh Promise

**Cross-tab refresh lock**

One refresh owner

Other tabs wait and check the latest token version

**Refresh token rotation**

Backend validates old refresh token and issues new credentials

**Broadcast token update**

Notify other tabs; never broadcast refresh tokens

**Retry queued requests**

Authentication restored

## **10. Senior-level considerations**

| Technical concern                      | Recommended approach                     |
| -------------------------------------- | ---------------------------------------- |
| Multiple refresh requests in one tab   | Single-flight Promise                    |
| Multiple refresh requests across tabs  | Web Locks API                            |
| New token synchronization              | BroadcastChannel                         |
| Refresh-token security                 | HttpOnly Secure cookie                   |
| Infinite interceptor loop              | `_retry` flag                            |
| Refresh endpoint interceptor recursion | Exclude refresh endpoint                 |
| Refresh timeout                        | Backend reconciliation                   |
| Refresh token reuse                    | Server-side rotation and reuse detection |
| Pending requests                       | Promise-based request queue              |
| Logout after refresh failure           | Broadcast logout                         |
| Browser compatibility                  | SharedWorker or robust fallback          |

**One more important point:** Refresh-token rotation and cross-tab locking must work together. Frontend coordination reduces concurrent refreshes, but backend refresh-token reuse detection and recovery remain essential because tabs can crash, suspend, or lose network connectivity.

## **11. Interview-ready conclusion**

> I would implement a single-flight refresh mechanism within each tab and cross-tab coordination using the Web Locks API.
>
> When multiple requests receive 401 responses, I would queue them behind one shared refresh Promise. Before refreshing, the tab acquires a shared lock and checks whether another tab has already refreshed the token.
>
> If a new token is available, it uses that token. Otherwise, it performs the refresh operation, updates its in-memory access token, and broadcasts the new token version through BroadcastChannel.
>
> All waiting requests then retry with the new access token, with a retry flag to prevent infinite loops.
>
> If refresh fails permanently, I would invalidate authentication across all tabs, cancel pending requests, clear sensitive React Query cache data, and redirect to login.
>
> I would also handle refresh timeouts carefully because the backend may have rotated the refresh token even though the response was lost. Backend-side idempotency and refresh-token reuse protection are essential.

## **Next scenario: API requests during token refresh and partial failure**

**Scenario:**

A banking dashboard loads five APIs simultaneously:

- Customer profile
- Account balance
- Transaction history
- Beneficiary list
- Investment portfolio

The access token expires while these requests are running.

The refresh operation succeeds, but:

- Three APIs succeed after retry.
- One API returns 403 Forbidden.
- One API times out again.

**How would you manage partial API failures, avoid retrying successful requests, preserve successfully loaded data, and show appropriate error states without logging the user out unnecessarily?**

This tests advanced Axios interceptors, `Promise.allSettled`, React Query error boundaries, retry policies, and partial dashboard rendering.

## **Solution: Promise.allSettled + React Query + Selective Retry + Partial Dashboard Rendering**

I would design the dashboard so that **each API is independent**.

A failure in the beneficiary API should not prevent the customer profile, account balance, or transaction history from rendering.

In this scenario:

| API                  | Result        | Action                 |
| -------------------- | ------------- | ---------------------- |
| Customer profile     | Success       | Display data           |
| Account balance      | Success       | Display data           |
| Transaction history  | Success       | Display data           |
| Beneficiary list     | 403 Forbidden | Show permission error  |
| Investment portfolio | Timeout       | Allow controlled retry |

**Important principle:** A 403 is not an authentication failure, and a timeout is not a reason to log the user out.

## **1. Use Promise.allSettled instead of Promise.all**

Consider:

```javascript
const results = await Promise.all([
  fetchCustomer(),
  fetchBalance(),
  fetchTransactions(),
  fetchBeneficiaries(),
  fetchInvestments(),
]);
```

The problem is that `Promise.all()` rejects as soon as one Promise rejects.

That makes it unsuitable when independent dashboard sections should succeed or fail independently.

Instead:

```javascript
const results = await Promise.allSettled([
  fetchCustomer(),
  fetchBalance(),
  fetchTransactions(),
  fetchBeneficiaries(),
  fetchInvestments(),
]);
```

`Promise.allSettled()` waits for every operation and returns each result separately.

Example:

```javascript
[
  { status: "fulfilled", value: customer },
  { status: "fulfilled", value: balance },
  { status: "fulfilled", value: transactions },
  { status: "rejected", reason: forbiddenError },
  { status: "rejected", reason: timeoutError },
];
```

This allows the dashboard to preserve successful results.

## **2. Prefer independent React Query queries**

For a production dashboard, I would generally use separate React Query queries rather than one large `Promise.allSettled()` query.

Why?

- Each API has its own loading state.
- Each API has its own error state.
- Successful data remains cached.
- One failed API does not affect other sections.
- Retry policies can differ for each endpoint.

Example:

```javascript
function BankingDashboard() {
  const profile = useQuery({
    queryKey: ["customer-profile"],
    queryFn: fetchCustomer,
    retry: 1,
  });

  const balance = useQuery({
    queryKey: ["account-balance"],
    queryFn: fetchBalance,
    retry: 2,
  });

  const transactions = useQuery({
    queryKey: ["transactions"],
    queryFn: fetchTransactions,
    retry: 2,
  });

  const beneficiaries = useQuery({
    queryKey: ["beneficiaries"],
    queryFn: fetchBeneficiaries,
    retry: (failureCount, error) => {
      // Do not retry authorization failures.
      if (error.response?.status === 403) {
        return false;
      }

      return failureCount < 2;
    },
  });

  const investments = useQuery({
    queryKey: ["investment-portfolio"],
    queryFn: fetchInvestments,
    retry: (failureCount, error) => {
      // Retry temporary network failures only.
      if (error.response?.status === 403) {
        return false;
      }

      return failureCount < 2;
    },
  });

  return (
    <div>
      <ProfileSection query={profile} />
      <BalanceSection query={balance} />
      <TransactionSection query={transactions} />
      <BeneficiarySection query={beneficiaries} />
      <InvestmentSection query={investments} />
    </div>
  );
}
```

Here, each query owns its own lifecycle. React Query automatically retains successful query data while another query is failing.

## **3. Handle 401, 403 and timeout differently**

This distinction is essential.

| HTTP/network result | Meaning                           | Action                                 |
| ------------------- | --------------------------------- | -------------------------------------- |
| 401                 | Authentication missing or invalid | Attempt token refresh when appropriate |
| 403                 | Authenticated, but access denied  | Show permission error                  |
| 404                 | Resource not found                | Show not-found state                   |
| 429                 | Rate limit exceeded               | Retry according to `Retry-After`       |
| 500 / 503           | Server-side temporary failure     | Bounded retry                          |
| Network timeout     | Outcome uncertain                 | Retry safe reads with limits           |

For this scenario:

- Three APIs have succeeded: preserve their data.
- Beneficiaries return 403: show an authorization message.
- Investments time out: retry that query only.
- Do not trigger logout because of the 403 or timeout.

A 401 from an expired access token should be handled centrally by the authentication interceptor.

## **4. Make the Axios interceptor retry only the failed request**

Suppose all five APIs receive 401 because the token expires.

The interceptor should:

1. Start or join one shared refresh operation.
2. Wait for the new access token.
3. Retry only the original request that received 401.
4. Avoid retrying requests that have already succeeded.

Example:

```javascript
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const newToken = await getValidAccessToken();

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      await handleAuthenticationFailure();

      return Promise.reject(refreshError);
    }
  },
);
```

For example, if the account-balance request succeeds after refresh, it is not submitted again just because the investment API later times out.

The retry is attached to the individual failed request, not the entire dashboard.

## **5. Preserve successful data and show section-specific errors**

I would design each dashboard section to handle its own state.

**Customer profile**

Loaded

Customer information is displayed normally.

**Account balance**

Loaded
