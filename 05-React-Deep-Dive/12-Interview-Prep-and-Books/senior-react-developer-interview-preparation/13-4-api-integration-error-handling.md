# **4. API Integration & Error Handling**

## **13. How do you execute and manage multiple API requests simultaneously?**

It depends on whether requests are independent or dependent.

### **Case A: Independent requests**

Use `Promise.all` when every result is required.

```javascript
const [users, products, orders] = await Promise.all([
  getUsers(),
  getProducts(),
  getOrders(),
]);
```

All requests start without waiting for one another.

If one rejects, `Promise.all` rejects, although the other operations are not automatically cancelled.

### **Case B: Independent requests with partial success**

Use `Promise.allSettled` when you want every result, including failures.

```javascript
const results = await Promise.allSettled([
  getUsers(),
  getProducts(),
  getOrders(),
]);

results.forEach((result, index) => {
  if (result.status === "fulfilled") {
    console.log("Success:", result.value);
  } else {
    console.error("Failed request:", index, result.reason);
  }
});
```

### **Case C: Dependent requests**

Use sequential execution.

```javascript
const user = await getUser(userId);

const orders = await getOrders(user.id);

const details = await getOrderDetails(orders[0].id);
```

### **Senior-level considerations**

- Avoid launching thousands of requests simultaneously.
- Use concurrency limits for bulk operations.
- Cancel obsolete requests.
- Avoid duplicate requests.
- Handle partial failures.
- Track request identity to prevent stale responses.

## **14. How can you abort an ongoing API request when a component unmounts?**

Use `AbortController`.

```javascript
function UserDetails({ userId }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      try {
        const response = await fetch(`/api/users/${userId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch user");
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      }
    }

    loadUser();

    return () => {
      controller.abort();
    };
  }, [userId]);

  if (error) return <p role="alert">{error}</p>;

  return <div>{user?.name ?? "Loading..."}</div>;
}
```

The effect cleanup runs when the component unmounts and before the effect reruns with changed dependencies.

Here, changing `userId` cancels the previous request before starting the next one.

**Important:** Aborting a frontend request doesn't guarantee that the backend stopped processing it. For operations such as payments or order creation, use server-side idempotency and transaction handling too.

## **15. How would you design retry logic for unsuccessful API calls?**

Not every error should be retried.

| Error           | Retry?                          |
| --------------- | ------------------------------- |
| Network failure | Usually                         |
| 408             | Often                           |
| 429             | Respect `Retry-After`           |
| 500             | Depends on operation and policy |
| 502 / 503 / 504 | Often                           |
| 400             | Usually not                     |
| 401             | Use authentication refresh flow |
| 403             | Usually not                     |

### **Exponential backoff**

A typical delay formula:

\\[ delay = \min(maxDelay,\ baseDelay \times 2^{attempt}) \\]

Add random jitter to prevent many clients from retrying simultaneously.

```javascript
async function retryRequest(request, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await request();
    } catch (error) {
      if (attempt >= maxRetries || !isRetryable(error)) {
        throw error;
      }

      const baseDelay = 500;
      const maxDelay = 10000;

      const exponential = Math.min(maxDelay, baseDelay * 2 ** attempt);

      const jitter = Math.random() * exponential * 0.2;

      await new Promise((resolve) => setTimeout(resolve, exponential + jitter));
    }
  }
}
```

`isRetryable` should be defined according to your API's error model.

**Critical senior-level consideration:**

A failed POST might already have succeeded on the server. Never blindly retry a non-idempotent operation. Use idempotency keys and a backend that safely handles repeated requests.

Also consider an overall request deadline, cancellation and a maximum retry budget.

## **16. How do you handle loading, error, and empty states across an application?**

I define a consistent state model and reusable UI components.

Typical states:

```plaintext
IDLE
  |
  v
LOADING
  |
  +------> SUCCESS
  |           |
  |           +----> DATA
  |           |
  |           +----> EMPTY
  |
  +------> ERROR
```

Example:

```javascript
function DataView({ loading, error, data }) {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message="Unable to load data" />;
  }

  if (!data || data.length === 0) {
    return <EmptyState />;
  }

  return <DataList data={data} />;
}
```

For more complex applications, distinguish:

- Initial loading.
- Background refetching.
- Empty results.
- Partial data.
- Recoverable errors.
- Authentication errors.
- Offline state.

Avoid replacing existing useful data with a full-page spinner every time a background refetch occurs.

