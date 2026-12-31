# **Level 2 – Real-world API scenarios**

## **11. The user changes a search query rapidly. How do you prevent stale responses?**

**Scenario:**

A customer searches for `React`, then quickly changes the search to `React Developer`.

The first API request takes longer than the second. The older response arrives last and overwrites the latest search results.

**Solution: AbortController + useEffect cleanup**

```javascript
import { useEffect, useState } from "react";

function SearchUsers({ search }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!search.trim()) {
      setUsers([]);
      return;
    }

    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch(
          `/api/users?search=${encodeURIComponent(search)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, [search]);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**How it works:**

1. User enters a search query.
2. API request starts.
3. User changes the query.
4. React cleans up the previous effect.
5. Previous request is aborted.
6. New request starts.
7. Only the latest request can update the results.

**Senior-level point:** For search applications, combine cancellation with a debounce of approximately 300 ms to reduce unnecessary API calls.

## **12. Three components request the same customer data simultaneously. How do you make only one API request?**

**Scenario:**

Three components need customer ID 101.

* Header
* Customer Profile
* Account Summary

Without request sharing, three API requests might execute simultaneously.

**Solution: In-flight Promise caching**

```javascript
const requestCache = new Map();

function fetchCustomer(customerId) {
  if (requestCache.has(customerId)) {
    return requestCache.get(customerId);
  }

  const promise = fetch(`/api/customers/${customerId}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Customer API failed");
      }

      return response.json();
    })
    .catch(error => {
      requestCache.delete(customerId);
      throw error;
    });

  requestCache.set(customerId, promise);

  return promise;
}
```

Each component can call:

```javascript
const customer = await fetchCustomer(101);
```

All three components receive the same Promise result.

**Important production improvement:**

The example above only handles in-flight deduplication. Add cache expiration and remove completed Promises if you want subsequent calls to fetch fresh data.

**Senior-level point:** For a production application, prefer TanStack Query or RTK Query because they provide request deduplication, caching, subscriptions, retries, and lifecycle management.

## **13. A component unmounts while the request is running. Should the request always be cancelled?**

<details><summary>Show Answer</summary>


No. Cancellation depends on whether another consumer still needs the request.

**Scenario:**

Three components share customer information.

* Header needs customer data.
* Profile needs customer data.
* Account Summary needs customer data.

The Profile component unmounts.

Should the request be cancelled?

No, because the other two components still need the data.

**Solution:**

Use shared request management with reference counting.

Concept:

```javascript
{
  customerId: 101,
  subscribers: 3,
  controller: AbortController
}
```

When a component subscribes:

```javascript
subscribers += 1;
```

When a component unsubscribes:

```javascript
subscribers -= 1;
```

Only abort when:

```javascript
if (subscribers === 0) {
  controller.abort();
}
```

**Senior-level point:**

Cancellation should be based on the shared request lifecycle, not the lifecycle of an individual component.

Libraries such as TanStack Query can manage shared observers and query lifecycles.


</details>

## **14. The API takes 30 seconds to respond. How do you implement timeout handling?**

**Scenario:**

The dashboard API takes 30 seconds to respond. The user sees a loading indicator indefinitely.

**Solution: AbortSignal.timeout()**

```javascript
async function fetchUsers() {
  try {
    const response = await fetch("/api/users", {
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      throw new Error("API failed");
    }

    return await response.json();

  } catch (error) {
    if (error.name === "TimeoutError") {
      console.error("Request timed out");
    } else {
      console.error(error);
    }

    throw error;
  }
}
```

Here the request timeout is 10 seconds.

**Alternative:** Combine user cancellation and timeout using `AbortSignal.any()`:

```javascript
const controller = new AbortController();

const signal = AbortSignal.any([
  controller.signal,
  AbortSignal.timeout(10000)
]);

fetch("/api/users", { signal });
```

**Senior-level point:** Configure timeout values based on API criticality. A dashboard read API and a payment mutation should not necessarily have identical timeout policies.

Also, a client timeout does not prove that the backend stopped processing the request.

## **15. The API returns 503 intermittently. How do you implement retry with exponential backoff?**

**Scenario:**

A customer API sometimes returns HTTP 503 because the backend service is temporarily unavailable.

Instead of immediately showing an error, retry the request.

<details><summary>Show Solution</summary>


Exponential backoff increases the delay after every failed attempt.

Example:

* First retry: 1 second.
* Second retry: 2 seconds.
* Third retry: 4 seconds.

```javascript
const sleep = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithRetry(url, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);

      if (response.ok) {
        return await response.json();
      }

      if (
        response.status !== 503 &&
        response.status !== 429 &&
        response.status < 500
      ) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (attempt === retries) {
        throw new Error(`HTTP ${response.status}`);
      }

      const delay = Math.min(
        1000 * 2 ** attempt,
        10000
      );

      await sleep(delay);

    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      await sleep(Math.min(1000 * 2 ** attempt, 10000));
    }
  }
}
```

**Production considerations:**

* Add random jitter to avoid synchronized retries.
* Respect the `Retry-After` response header.
* Retry only appropriate failures.
* Avoid blindly retrying POST requests.
* Limit the total retry duration.

**Senior-level point:** Use exponential backoff with jitter to prevent retry storms when multiple clients experience the same backend outage.


</details>

## **16. The API returns partial data. How do you render available data without crashing?**

**Scenario:**

Your dashboard needs:

* Customer profile.
* Account balance.
* Transaction history.

The profile and balance APIs succeed, but transaction history fails.

Should the entire dashboard fail?

No.

**Solution: Promise.allSettled()**

```javascript
async function fetchDashboard() {
  const results = await Promise.allSettled([
    fetch("/api/profile").then(r => {
      if (!r.ok) throw new Error("Profile failed");
      return r.json();
    }),

    fetch("/api/balance").then(r => {
      if (!r.ok) throw new Error("Balance failed");
      return r.json();
    }),

    fetch("/api/transactions").then(r => {
      if (!r.ok) throw new Error("Transactions failed");
      return r.json();
    })
  ]);

  return {
    profile:
      results[0].status === "fulfilled"
        ? results[0].value
        : null,

    balance:
      results[1].status === "fulfilled"
        ? results[1].value
        : null,

    transactions:
      results[2].status === "fulfilled"
        ? results[2].value
        : null
  };
}
```

**Rendering:**

```javascript
function Dashboard({ data }) {
  return (
    <>
      {data.profile
        ? <Profile data={data.profile} />
        : <p>Profile unavailable</p>}

      {data.balance
        ? <Balance data={data.balance} />
        : <p>Balance unavailable</p>}

      {data.transactions
        ? <Transactions data={data.transactions} />
        : <p>Transactions unavailable</p>}
    </>
  );
}
```

**Senior-level point:** Design independent dashboard sections to fail independently. Also distinguish failed data from legitimate empty data.

## **17. The user clicks Refresh multiple times. How do you prevent overlapping requests?**

**Scenario:**

The user clicks Refresh five times while the previous request is still running.

You want only one active request.

**Solution: Loading state + request guard**

```javascript
import { useRef, useState } from "react";

function CustomerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const requestInProgress = useRef(false);

  async function refresh() {
    if (requestInProgress.current) return;

    requestInProgress.current = true;
    setLoading(true);

    try {
      const response = await fetch("/api/customer");

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const result = await response.json();

      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      requestInProgress.current = false;
      setLoading(false);
    }
  }

  return (
    <>
      <button onClick={refresh} disabled={loading}>
        {loading ? "Refreshing..." : "Refresh"}
      </button>

      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  );
}
```

**Why useRef?**

Updating a ref does not trigger a React render. It is useful for tracking an immediate request lock.

**Senior-level point:** Decide whether repeated refresh clicks should be ignored, queued, or cancel and replace the previous request. The correct strategy depends on the business requirement.

## **18. How do you implement pagination without losing previously loaded records?**

**Scenario:**

Your application displays 100,000 transactions.

You don't want to download all records at once.

Instead, load 10 records per API request.

**Solution: Append records to existing state.**

```javascript
import { useState } from "react";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  async function loadMore() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch(
        `/api/transactions?page=${page}&limit=10`
      );

      if (!response.ok) {
        throw new Error("Failed to load transactions");
      }

      const result = await response.json();

      setTransactions(previous => [
        ...previous,
        ...result.data
      ]);

      setPage(previous => previous + 1);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {transactions.map(transaction => (
        <div key={transaction.id}>
          {transaction.description}
        </div>
      ))}

      <button onClick={loadMore} disabled={loading}>
        {loading ? "Loading..." : "Load More"}
      </button>
    </>
  );
}
```

**Important considerations:**

* Use functional state updates.
* Prevent duplicate page requests.
* Handle the last page.
* Consider cursor-based pagination.
* Avoid appending duplicate records.

**Senior-level point:** Cursor-based pagination is often preferable for frequently changing transaction datasets because offset pagination can skip or duplicate records when new data arrives.

## **19. How do you prevent an older response from overwriting newer data?**

**Scenario:**

The user selects customer 101, then quickly selects customer 102.

Request 102 completes first.

Request 101 completes later.

You must ensure that customer 101's response does not overwrite customer 102's data.

**Solution: Request ID tracking**

```javascript
import { useEffect, useRef, useState } from "react";

function Customer({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequest = ++requestId.current;

    async function fetchCustomer() {
      try {
        const response = await fetch(
          `/api/customers/${customerId}`
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();

        if (currentRequest === requestId.current) {
          setCustomer(data);
        }
      } catch (error) {
        console.error(error);
      }
    }

    fetchCustomer();
  }, [customerId]);

  return <pre>{JSON.stringify(customer, null, 2)}</pre>;
}
```

**How it works:**

Every request receives a unique ID.

Only the latest request is allowed to update the state.

**Alternative:** AbortController can cancel previous requests.

**Senior-level point:** Request identity checks protect the UI even when cancellation cannot prevent an older response from completing.

## **20. How would you implement API caching across multiple components?**

**Scenario:**

Your banking application has three components that need customer information.

You don't want each component to call the same API repeatedly.

**Solution: Cache API responses with expiration.**

```javascript
const cache = new Map();

async function getCustomer(customerId) {
  const key = `customer-${customerId}`;

  const cached = cache.get(key);

  if (cached && cached.expiry > Date.now()) {
    return cached.data;
  }

  const response = await fetch(
    `/api/customers/${customerId}`
  );

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  const data = await response.json();

  cache.set(key, {
    data,
    expiry: Date.now() + 60000
  });

  return data;
}
```

Here, the cache expiration is 60 seconds.

**Different caching strategies:**

| Strategy               | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| In-memory cache        | Share data between components                 |
| Promise cache          | Prevent simultaneous duplicate requests       |
| TTL cache              | Expire data after a specific duration         |
| Stale-while-revalidate | Display cached data while fetching fresh data |
| Persistent cache       | Retain selected data across page refreshes    |

**Senior-level point:** Caching needs invalidation rules. When a customer updates their profile, invalidate or update the corresponding cached customer data.

For production, consider TanStack Query or Redux Toolkit Query.

