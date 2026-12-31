# **Level 3 – Senior architecture and security**

## **21. How would you build a centralized Fetch client with request and response interceptors?**

**Scenario:**

Your React application has 100 API endpoints.

Every request needs:

* Authorization token.
* Common headers.
* Request logging.
* HTTP error handling.
* Token refresh handling.
* Consistent response parsing.

You don't want to repeat this logic in every component.

<details><summary>Show Answer</summary>


Unlike Axios, Fetch does not provide built-in request and response interceptors.

We can build a centralized Fetch wrapper.

**Step 1: Create apiClient.js**

```javascript
const BASE_URL = "/api";

async function apiClient(endpoint, options = {}) {
  const token = localStorage.getItem("accessToken");

  // Request interceptor logic
  const requestOptions = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      ...(token && {
        Authorization: `Bearer ${token}`
      })
    }
  };

  try {
    const response = await fetch(
      `${BASE_URL}${endpoint}`,
      requestOptions
    );

    // Response interceptor logic
    if (!response.ok) {
      const error = new Error(
        `HTTP Error: ${response.status}`
      );

      error.status = response.status;

      throw error;
    }

    if (response.status === 204) {
      return null;
    }

    return await response.json();

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

export default apiClient;
```

**Step 2: Use it inside React components**

```javascript
const customer = await apiClient("/customers/101");

const transactions = await apiClient("/transactions");
```

**Step 3: POST request**

```javascript
const result = await apiClient("/customers", {
  method: "POST",
  body: JSON.stringify({
    name: "Sudhir",
    email: "user@example.com"
  })
});
```

**Senior-level improvements:**

* Support FormData without forcing JSON headers.
* Support AbortController.
* Implement refresh-token coordination.
* Normalize error responses.
* Add request correlation IDs.
* Never log authorization tokens.
* Handle different response content types.

**Important security note:** For production browser authentication, prefer secure HttpOnly cookies when the architecture supports them. Avoid storing sensitive authentication tokens in localStorage.


</details>

## **22. How would you handle simultaneous 401 responses using a single token-refresh request?**

**Scenario:**

Your dashboard makes five API requests simultaneously.

The access token expires.

All five requests receive HTTP 401.

If every request independently calls the refresh API, five refresh requests will execute.

This can cause race conditions and token rotation problems.

**Solution: Single shared refresh Promise.**

```javascript
let refreshPromise = null;

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include"
    })
      .then(async response => {
        if (!response.ok) {
          throw new Error("Token refresh failed");
        }

        return response.json();
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

Now create an API wrapper:

```javascript
async function apiFetch(url, options = {}) {
  let response = await fetch(url, {
    ...options,
    credentials: "include"
  });

  if (response.status === 401) {
    await refreshAccessToken();

    response = await fetch(url, {
      ...options,
      credentials: "include"
    });
  }

  return response;
}
```

**How it works:**

1. Five API calls receive 401.
2. First request starts token refresh.
3. Other four requests reuse the same Promise.
4. Refresh completes.
5. All five requests retry.

One refresh request

**Production considerations:**

* Prevent infinite retry loops.
* Retry only once.
* Do not retry failed refresh requests.
* Handle refresh-token expiration.
* Redirect to login when refresh fails.
* Coordinate refresh across browser tabs if necessary.
* Use the same idempotency strategy for retried mutations.

**Senior-level point:** This pattern is called a single-flight token refresh mechanism.

## **23. How would you implement request deduplication?**

**Scenario:**

Three components request:

```javascript
GET /api/customers/101
```

at almost the same time.

You want only one network request.

**Solution: Maintain a Map of pending Promises.**

```javascript
const pendingRequests = new Map();

function deduplicatedFetch(url, options = {}) {
  const key = `${options.method || "GET"}:${url}`;

  if (pendingRequests.has(key)) {
    return pendingRequests.get(key);
  }

  const promise = fetch(url, options)
    .then(async response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return response.json();
    })
    .finally(() => {
      pendingRequests.delete(key);
    });

  pendingRequests.set(key, promise);

  return promise;
}
```

Usage:

```javascript
const customer1 = deduplicatedFetch(
  "/api/customers/101"
);

const customer2 = deduplicatedFetch(
  "/api/customers/101"
);

const customer3 = deduplicatedFetch(
  "/api/customers/101"
);
```

All three receive the same result from one request.

**Important production considerations:**

The example is a simplified GET implementation.

A production implementation should:

* Deduplicate only safe, equivalent requests.
* Include relevant query parameters and authentication context in the cache key.
* Avoid deduplicating mutations by default.
* Clean up failed requests.
* Handle cancellation by individual consumers.
* Add caching separately if completed responses should be reused.

**Senior-level point:** Request deduplication and response caching are different concepts.

| Deduplication                            | Caching                                |
| ---------------------------------------- | -------------------------------------- |
| Prevents simultaneous duplicate requests | Prevents repeated requests over time   |
| Shares an in-flight Promise              | Reuses previously fetched data         |
| Ends when request completes              | Continues until invalidated or expired |

## **24. How would you handle API cancellation when multiple components share one request?**

**Scenario:**

Three components subscribe to customer ID 101.

One API request is shared.

The Profile component unmounts, but Header and Account Summary remain mounted.

You must not abort the request while other components still need it.

**Solution: Reference counting + AbortController.**

A simplified shared request manager:

```javascript
const requests = new Map();

function subscribeCustomer(customerId) {
  let request = requests.get(customerId);

  if (!request) {
    const controller = new AbortController();

    const promise = fetch(
      `/api/customers/${customerId}`,
      { signal: controller.signal }
    ).then(async response => {
      if (!response.ok) {
        throw new Error("Customer API failed");
      }

      return response.json();
    });

    request = {
      controller,
      promise,
      subscribers: 0
    };

    requests.set(customerId, request);

    promise.finally(() => {
      if (request.subscribers === 0) {
        requests.delete(customerId);
      }
    }).catch(() => {});
  }

  request.subscribers++;

  let released = false;

  return {
    promise: request.promise,

    unsubscribe() {
      if (released) return;

      released = true;
      request.subscribers--;

      if (request.subscribers === 0) {
        request.controller.abort();
        requests.delete(customerId);
      }
    }
  };
}
```

Usage:

```javascript
const subscription = subscribeCustomer(101);

subscription.promise.then(data => {
  console.log(data);
});

// When the component no longer needs the request:
subscription.unsubscribe();
```

**Important:** This is a simplified reference-counting example. A production implementation should also handle the race between an abort and a new subscription, prevent unhandled rejections, and manage completed-data caching separately.

**Senior-level point:** A shared network request should be cancelled only when its final active consumer unsubscribes.

## **25. How would you implement optimistic updates with rollback?**

**Scenario:**

A user updates their customer profile name.

The API takes three seconds to respond.

You don't want the user to wait three seconds before seeing the updated name.

<details><summary>Show Answer</summary>


Optimistic updates immediately update the UI before the server confirms the operation.

If the API fails, restore the previous state.

**Implementation:**

```javascript
import { useState } from "react";

function CustomerProfile() {
  const [name, setName] = useState("Sudhir");
  const [error, setError] = useState("");

  async function updateName(newName) {
    const previousName = name;

    // Optimistic update
    setName(newName);
    setError("");

    try {
      const response = await fetch("/api/customer/101", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: newName
        })
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      const result = await response.json();

      setName(result.name);

    } catch (error) {
      // Rollback
      setName(previousName);
      setError("Unable to update profile");
    }
  }

  return (
    <>
      <h2>{name}</h2>

      <button onClick={() => updateName("Sudhir Jedhe")}>
        Update Name
      </button>

      {error && <p>{error}</p>}
    </>
  );
}
```

**How it works:**

1. Save the previous value.
2. Update the UI immediately.
3. Send the API request.
4. If successful, accept the server response.
5. If unsuccessful, restore the previous value.

**Senior-level point:**

For concurrent optimistic updates, a simple rollback can overwrite newer changes.

Use mutation identifiers, version checks, or a query-cache rollback strategy.

TanStack Query provides `onMutate`, `onError`, `onSuccess`, and `onSettled` for implementing this pattern.


</details>

## **26. How would you handle browser refresh while a mutation is pending?**

**Scenario:**

A customer submits a ₹5,000 payment.

The API request is still processing.

The user accidentally refreshes the browser.

What happens?

The React component state disappears, and the client might lose track of the pending mutation.

<details><summary>Show Answer</summary>


Do not rely on React component state as the source of truth for financial transactions.

Use a server-side transaction lifecycle.

**Recommended architecture:**

**React application**

User submits ₹5,000

**Backend payment API**

Create transaction ID and idempotency key

**Database**

Save transaction as PROCESSING

**Payment provider**

Process payment

When the user refreshes:

1. React application loads again.
2. Retrieve the pending transaction ID from a safe client-side reference or authenticated server session.
3. Call the backend transaction-status API.
4. Display PROCESSING, SUCCESS, or FAILED.
5. Do not submit a new payment automatically.

Example:

```javascript
async function getPaymentStatus(transactionId) {
  const response = await fetch(
    `/api/payments/${transactionId}`,
    { credentials: "include" }
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve payment status");
  }

  return response.json();
}
```

**Senior-level point:**

For critical mutations, implement:

* Server-side transaction persistence.
* Idempotency keys.
* Payment-provider reconciliation.
* Webhooks.
* Transaction status polling.
* Durable background processing.

Browser refresh must never cause a second debit.


</details>

## **27. How would you prevent duplicate POST requests?**

**Scenario:**

The user clicks the Submit Payment button multiple times.

The browser sends multiple POST requests.

You must prevent duplicate transactions.

<details><summary>Show Answer</summary>


Use multiple layers of protection.

**Frontend protection:**

```javascript
import { useState } from "react";

function PaymentForm() {
  const [loading, setLoading] = useState(false);

  async function submitPayment() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: 5000
        })
      });

      if (!response.ok) {
        throw new Error("Payment failed");
      }

      const result = await response.json();

      console.log(result);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={submitPayment} disabled={loading}>
      {loading ? "Processing..." : "Pay ₹5,000"}
    </button>
  );
}
```

**Backend protection: Idempotency key**

```javascript
const idempotencyKey = crypto.randomUUID();

await fetch("/api/payments", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": idempotencyKey
  },
  body: JSON.stringify({
    amount: 5000
  })
});
```

The same logical payment attempt must reuse the same key for retries.

The backend should:

1. Store the idempotency key.
2. Associate it with the transaction and request payload.
3. Enforce uniqueness in persistent storage.
4. Return the original result for duplicate requests.
5. Reject reuse of the same key with a different payload.

**Senior-level point:**

Frontend button disabling is a UX improvement, not a guarantee.

True duplicate prevention must happen on the backend, ideally with database-level uniqueness and payment-provider idempotency.


</details>

## **28. How would you implement CSRF protection with cookie-based authentication?**

**Scenario:**

Your banking application uses cookies to authenticate users.

A malicious website attempts to submit a request to your banking API using the user's existing authentication cookie.

This is a Cross-Site Request Forgery (CSRF) attack.

<details><summary>Show Answer</summary>


Use multiple security mechanisms.


</details>

**1. Configure secure cookies**

```http
Set-Cookie: session=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

* `HttpOnly`: JavaScript cannot read the cookie.
* `Secure`: Cookie is sent over HTTPS.
* `SameSite`: Restricts cross-site cookie sending.

**2. Implement CSRF token validation**

The backend generates a CSRF token.

The frontend sends it with state-changing requests.

```javascript
async function updateCustomer(data, csrfToken) {
  const response = await fetch("/api/customer", {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Update failed");
  }

  return response.json();
}
```

**3. Backend validates the token**

The server checks whether the supplied token matches the expected token for that session.

**Additional protections:**

* Validate Origin and, where appropriate, Referer.
* Restrict CORS to trusted origins.
* Avoid state-changing GET requests.
* Use appropriate SameSite cookie settings.

**Senior-level point:**

HttpOnly prevents JavaScript from reading cookies, but it does not prevent CSRF by itself. CSRF protection and XSS protection address different security threats.

## **29. How would you prevent sensitive information from leaking through error logs?**

**Scenario:**

Your financial application sends API error objects to a centralized logging service.

The logs accidentally contain:

* Access tokens.
* Customer email addresses.
* Bank account numbers.
* Payment information.
* Passwords.

This creates a serious security risk.

<details><summary>Show Answer</summary>


Implement centralized error sanitization.

**Example:**

```javascript
const sensitiveFields = [
  "password",
  "token",
  "accessToken",
  "refreshToken",
  "accountNumber",
  "cardNumber",
  "authorization"
];

function sanitizeData(data) {
  if (Array.isArray(data)) {
    return data.map(sanitizeData);
  }

  if (data && typeof data === "object") {
    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => [
        key,
        sensitiveFields.includes(key)
          ? "[REDACTED]"
          : sanitizeData(value)
      ])
    );
  }

  return data;
}
```

Usage:

```javascript
try {
  await apiClient("/api/customer");
} catch (error) {
  const safeError = sanitizeData({
    message: error.message,
    status: error.status,
    requestId: error.requestId
  });

  console.error(safeError);
}
```

**Important:** Sanitizing only error objects is insufficient. Also sanitize request headers, request bodies, URLs, response bodies, and telemetry attributes.

**Senior-level security practices:**

1. Never log passwords or authentication tokens.
2. Mask personally identifiable information.
3. Avoid logging full payment payloads.
4. Use request correlation IDs.
5. Apply role-based access to logs.
6. Define log retention policies.
7. Encrypt logs in transit and at rest.
8. Sanitize data on the server as well as the frontend.

**Senior-level point:**

Prefer an allowlist of safe logging fields rather than attempting to identify every possible sensitive field using a denylist.


</details>

## **30. How would you migrate this implementation to TanStack Query or Redux Toolkit Query?**

**Scenario:**

Your React application has grown significantly.

You have implemented:

* API caching.
* Request deduplication.
* Loading states.
* Retry handling.
* Error handling.
* Request cancellation.
* Background refetching.
* Cache invalidation.

Maintaining all this custom logic has become difficult.

You want to migrate to a dedicated server-state management library.

<details><summary>Show Answer</summary>


I would evaluate TanStack Query and Redux Toolkit Query based on the existing application architecture.


</details>

### **Option A: TanStack Query**

Install:

```bash
npm install @tanstack/react-query
```

**Step 1: Configure QueryClient**

```javascript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60000,
      retry: 2,
      refetchOnWindowFocus: true
    }
  }
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
    </QueryClientProvider>
  );
}

export default App;
```

**Step 2: Create a customer API**

```javascript
export async function fetchCustomer({ signal }) {
  const response = await fetch("/api/customers/101", {
    signal
  });

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  return response.json();
}
```

**Step 3: Use useQuery**

```javascript
import { useQuery } from "@tanstack/react-query";
import { fetchCustomer } from "./api";

function CustomerProfile() {
  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["customer", 101],
    queryFn: fetchCustomer
  });

  if (isLoading) return <p>Loading...</p>;

  if (isError) {
    return <p>{error.message}</p>;
  }

  return <h2>{data.name}</h2>;
}
```

**Step 4: Implement mutation and cache invalidation**

```javascript
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

function UpdateCustomer() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async updatedCustomer => {
      const response = await fetch(
        "/api/customers/101",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updatedCustomer)
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      return response.json();
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customer", 101]
      });
    }
  });

  return (
    <button
      onClick={() => mutation.mutate({ name: "Sudhir" })}
      disabled={mutation.isPending}
    >
      Update Customer
    </button>
  );
}
```

### **Option B: Redux Toolkit Query**

RTK Query is particularly useful when your application already uses Redux Toolkit.

Install:

```bash
npm install @reduxjs/toolkit react-redux
```

**Step 1: Create API slice**

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const customerApi = createApi({
  reducerPath: "customerApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api"
  }),

  tagTypes: ["Customer"],

  endpoints: builder => ({
    getCustomer: builder.query({
      query: id => `/customers/${id}`,
      providesTags: ["Customer"]
    }),

    updateCustomer: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/customers/${id}`,
        method: "PATCH",
        body
      }),

      invalidatesTags: ["Customer"]
    })
  })
});

export const {
  useGetCustomerQuery,
  useUpdateCustomerMutation
} = customerApi;
```

**Step 2: Configure Redux store**

```javascript
import { configureStore } from "@reduxjs/toolkit";
import { customerApi } from "./customerApi";

export const store = configureStore({
  reducer: {
    [customerApi.reducerPath]: customerApi.reducer
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      customerApi.middleware
    )
});
```

**Step 3: Use inside React**

```javascript
function CustomerProfile() {
  const {
    data,
    isLoading,
    isError
  } = useGetCustomerQuery(101);

  if (isLoading) return <p>Loading...</p>;

  if (isError) return <p>Unable to load customer</p>;

  return <h2>{data.name}</h2>;
}
```

### **TanStack Query vs Redux Toolkit Query**

| Feature                  | TanStack Query          | RTK Query                |
| ------------------------ | ----------------------- | ------------------------ |
| API caching              | Yes                     | Yes                      |
| Request deduplication    | Yes                     | Yes                      |
| Automatic loading states | Yes                     | Yes                      |
| Cache invalidation       | Query keys              | Tags                     |
| Mutations                | useMutation             | Mutation endpoints       |
| Redux dependency         | No                      | Yes                      |
| Background refetching    | Yes                     | Yes                      |
| Request cancellation     | Supported               | Supported                |
| Best fit                 | Server-state management | Redux-based applications |

**My senior-level approach:**

* Use TanStack Query when the primary requirement is server-state management without needing Redux.
* Use RTK Query when Redux Toolkit is already the application's central state-management solution.
* Keep local UI state in `useState` or `useReducer`.
* Keep server data in the query library.
* Avoid duplicating the same server data in Redux and TanStack Query.

