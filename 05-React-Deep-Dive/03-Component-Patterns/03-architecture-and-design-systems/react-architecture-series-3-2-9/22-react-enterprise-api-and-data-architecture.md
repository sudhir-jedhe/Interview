# **React Enterprise API and Data Architecture**

**Topics:** Axios Interceptors, API Service Layers, TanStack Query Integration, Request Cancellation, Retries, Caching, Error Handling, Pagination, and Optimistic Updates.

In an enterprise React application, API integration is not simply about calling `fetch()` or Axios inside `useEffect()`.

A scalable API architecture should provide:

- Centralized HTTP communication.
- Authentication and authorization integration.
- Consistent request and response handling.
- Standardized error handling.
- Request cancellation.
- Retry and timeout strategies.
- Server-state caching.
- Pagination and filtering.
- Optimistic updates.
- Logging, monitoring and testing.

Consider a banking application with Accounts, Payments, Investments, Insurance and Transactions modules.

Each module communicates with different backend APIs, but the application should follow consistent API integration standards.

## **1. Enterprise API architecture overview**

A common architecture separates the UI, data-fetching logic, API services and HTTP infrastructure.

## **React enterprise API architecture**

**React UI Components**

Accounts · Payments · Investments · Dashboard

**Custom Hooks**

useAccounts · usePayments · useTransactions

**TanStack Query**

Caching · Queries · Mutations · Retry · Invalidation

**API Service Layer**

accountService · paymentService · transactionService

**HTTP Client**

Axios · Interceptors · Timeout · Headers · Error normalization

**Backend APIs**

REST · Gateway · Authentication · Microservices

### **Responsibilities of each layer**

| Layer          | Responsibility                                     |
| -------------- | -------------------------------------------------- |
| UI components  | Display data and handle user interaction           |
| Custom hooks   | Connect components to application data operations  |
| TanStack Query | Manage server state and cache                      |
| API services   | Define business-oriented API operations            |
| HTTP client    | Handle network communication                       |
| Interceptors   | Centralize cross-cutting request/response behavior |
| Backend        | Authoritative business logic and data              |

**Important:** TanStack Query and Axios have different responsibilities. Axios performs HTTP communication; TanStack Query manages the lifecycle and caching of server data.

## **2. Why do we need an API service layer?**

### **A. Direct API calls inside components**

Consider this implementation:

```jsx
import { useEffect, useState } from "react";
import axios from "axios";

function AccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAccounts() {
      try {
        setLoading(true);

        const response = await axios.get(
          "/api/accounts"
        );

        setAccounts(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAccounts();
  }, []);

  return <div>{/* Render accounts */}</div>;
}
```

This approach works for a small application.

However, imagine 30 different components independently implementing:

- API URLs.
- Authentication headers.
- Request timeouts.
- Error handling.
- Loading states.
- Response transformations.

The same logic becomes duplicated throughout the application.

### **B. Problems with direct API calls**

1. Components become tightly coupled to Axios.
2. API URLs are scattered across the codebase.
3. Error handling becomes inconsistent.
4. Testing components becomes harder.
5. API changes require modifications in multiple places.
6. Request and response transformations get duplicated.
7. Authentication logic becomes difficult to maintain.

### **C. Solution: API service layer**

Separate API communication from UI components.

```text
src/
├── app/
│   ├── queryClient.js
│   └── providers.jsx
│
├── infrastructure/
│   └── api/
│       ├── httpClient.js
│       ├── apiError.js
│       └── interceptors.js
│
├── features/
│   ├── accounts/
│   │   ├── services/
│   │   │   └── accountService.js
│   │   ├── hooks/
│   │   │   └── useAccounts.js
│   │   └── components/
│   │
│   ├── payments/
│   │   ├── services/
│   │   │   └── paymentService.js
│   │   └── hooks/
│   │
│   └── transactions/
│       ├── services/
│       └── hooks/
│
└── shared/
    ├── types/
    └── utils/
```

### **D. Create a centralized Axios instance**

Install Axios:

```bash
npm install axios
```

`infrastructure/api/httpClient.js`

```js
import axios from "axios";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  timeout: 15000,

  headers: {
    "Content-Type": "application/json"
  }
});

export default httpClient;
```

For a Create React App project, environment variable naming differs. For example, CRA traditionally uses `REACT_APP_` prefixes rather than Vite's `VITE_`.

### **E. Create an account API service**

`features/accounts/services/accountService.js`

```js
import httpClient from
  "../../../infrastructure/api/httpClient";

export const accountService = {
  getAccounts: async (config = {}) => {
    const response = await httpClient.get(
      "/accounts",
      config
    );

    return response.data;
  },

  getAccountById: async (accountId, config = {}) => {
    const response = await httpClient.get(
      `/accounts/${encodeURIComponent(accountId)}`,
      config
    );

    return response.data;
  },

  updateAccount: async (accountId, payload) => {
    const response = await httpClient.patch(
      `/accounts/${encodeURIComponent(accountId)}`,
      payload
    );

    return response.data;
  }
};
```

Now the service owns the endpoint definitions.

The component does not need to know the HTTP method, base URL or Axios configuration.

### **F. Benefits of the service layer**

- Centralized endpoint management.
- Reusable API functions.
- Easier unit testing.
- Separation of UI and network logic.
- Easier migration from Axios to Fetch.
- Consistent response transformation.
- Better maintainability.

## **3. Axios interceptors**

Axios interceptors allow us to execute common logic before a request is sent or after a response is received.

There are two main types:

1. Request interceptors.
2. Response interceptors.

### **A. Request interceptor**

A request interceptor executes before an HTTP request is sent.

Common use cases:

- Attach authentication headers.
- Add correlation IDs.
- Set tenant information.
- Add language headers.
- Log outgoing requests.
- Apply common request metadata.

Example:

```js
import httpClient from "./httpClient";

httpClient.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers["X-Request-Source"] = "react-web";

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);
```

Now every request made through `httpClient` uses this interceptor.

Instead of writing this repeatedly:

```text
axios.get("/api/accounts", {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

You can simply write:

```text
httpClient.get("/accounts");
```

The interceptor adds the header automatically.

**Security note:** This example demonstrates bearer-token attachment, not a recommendation to store sensitive tokens in session storage. For sensitive applications, a backend-managed session using secure HttpOnly cookies is often preferable.

### **B. Response interceptor**

A response interceptor executes after the server responds.

Common use cases:

- Standardize API responses.
- Handle HTTP errors.
- Handle expired sessions.
- Log server errors.
- Redirect to a session-expired page.
- Transform error information.

Example:

```js
import httpClient from "./httpClient";

httpClient.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    if (error.response?.status === 401) {
      console.error("Authentication required");
    }

    if (error.response?.status === 403) {
      console.error("Access denied");
    }

    if (error.response?.status >= 500) {
      console.error("Server error");
    }

    return Promise.reject(error);
  }
);
```

### **C. Understanding common HTTP status codes**

| Status | Meaning               | Typical handling                   |
| ------ | --------------------- | ---------------------------------- |
| 200    | OK                    | Process response                   |
| 201    | Created               | Handle successful creation         |
| 204    | No Content            | Handle empty success response      |
| 400    | Bad Request           | Display validation/request error   |
| 401    | Unauthorized          | Authentication flow                |
| 403    | Forbidden             | Show access-denied UI              |
| 404    | Not Found             | Show missing-resource UI           |
| 409    | Conflict              | Handle conflicting operation       |
| 422    | Unprocessable Content | Display business validation errors |
| 429    | Too Many Requests     | Respect rate-limit instructions    |
| 500    | Internal Server Error | Show generic server error          |
| 502    | Bad Gateway           | Consider controlled retry          |
| 503    | Service Unavailable   | Consider retry according to policy |
| 504    | Gateway Timeout       | Handle timeout/retry policy        |

A `401` generally means valid authentication credentials are missing or unacceptable. A `403` generally means the server understood the request but refuses access.

### **D. Handling expired access tokens**

A common enterprise scenario:

1. User logs in.
2. Application receives an access token.
3. User performs API operations.
4. Access token expires.
5. Backend returns `401`.
6. Application attempts to refresh the session.
7. If refresh succeeds, the original request is retried.
8. If refresh fails, the user is redirected to login.

This is commonly called a token refresh flow.

A production implementation needs to prevent multiple simultaneous refresh requests.

### **E. Token refresh with concurrent requests**

Suppose five API requests receive `401` at almost the same time.

Without coordination:

```text
Request 1 → 401 → Refresh token
Request 2 → 401 → Refresh token
Request 3 → 401 → Refresh token
Request 4 → 401 → Refresh token
Request 5 → 401 → Refresh token
```

This can create refresh-token rotation conflicts or unnecessary traffic.

A single-flight strategy coordinates requests around one refresh operation.

Illustrative bearer-token implementation:

```js
import axios from "axios";

import httpClient from "./httpClient";

let refreshPromise = null;

httpClient.interceptors.response.use(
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
      if (!refreshPromise) {
        refreshPromise = httpClient
          .post("/auth/refresh")
          .then((response) => {
            const newToken = response.data.accessToken;

            sessionStorage.setItem(
              "accessToken",
              newToken
            );

            return newToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return httpClient(originalRequest);
    } catch (refreshError) {
      sessionStorage.removeItem("accessToken");

      window.location.assign("/login");

      return Promise.reject(refreshError);
    }
  }
);
```

This is an illustrative pattern, not a complete authentication implementation. Production code should also consider refresh-token rotation, cross-tab coordination, refresh endpoint recursion, request cancellation, logout behavior and idempotency.

For a cookie-based BFF/session architecture, the browser can send the session cookie automatically using an appropriately configured `withCredentials` setup. The refresh and session lifecycle should then be handled according to the backend's authentication contract rather than manually copying tokens into JavaScript storage.

### **F. Important interceptor best practices**

- Register interceptors once, not during every component render.
- Eject interceptors when dynamically registering them in a lifecycle-managed module.
- Do not swallow errors.
- Prevent infinite retry loops.
- Do not log passwords, tokens or sensitive customer data.
- Handle cancellation separately from ordinary API failures.
- Avoid automatically retrying non-idempotent operations.
- Keep authentication logic separate from business services.

## **4. TanStack Query integration with Axios**

Now combine the service layer, Axios and TanStack Query.

The responsibilities are:

- Axios: HTTP communication.
- API service: endpoint definitions.
- TanStack Query: fetching, caching, synchronization and mutations.
- Custom hooks: reusable feature-level access to query operations.
- Components: display data.

### **A. Install dependencies**

```bash
npm install axios @tanstack/react-query
```

### **B. Configure QueryClient**

`app/queryClient.js`

```js
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,

      gcTime: 5 * 60 * 1000,

      retry: 1,

      refetchOnWindowFocus: true
    },

    mutations: {
      retry: 0
    }
  }
});
```

Why set mutation retries to zero?

Because automatically repeating a financial operation can be dangerous if the backend processed the first request but the response was lost.

For operations such as payments, transfers or order creation, use backend-supported idempotency keys and an explicit transaction-status strategy.

### **C. Configure QueryClientProvider**

`main.jsx`

```jsx
import React from "react";
import ReactDOM from "react-dom/client";

import {
  QueryClientProvider
} from "@tanstack/react-query";

import { queryClient } from "./app/queryClient";

import App from "./App";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
```

### **D. Create reusable query keys**

`features/accounts/accountKeys.js`

```js
export const accountKeys = {
  all: ["accounts"],

  lists: () => [
    ...accountKeys.all,
    "list"
  ],

  list: (filters) => [
    ...accountKeys.lists(),
    filters
  ],

  details: () => [
    ...accountKeys.all,
    "detail"
  ],

  detail: (accountId) => [
    ...accountKeys.details(),
    accountId
  ]
};
```

This prevents inconsistent query keys across components.

For example:

```text
["accounts", "list"]

["accounts", "list", { status: "active" }]

["accounts", "detail", "ACC-101"]
```

### **E. Create a custom query hook**

`features/accounts/hooks/useAccounts.js`

```js
import { useQuery } from "@tanstack/react-query";

import { accountService } from
  "../services/accountService";

import { accountKeys } from "../accountKeys";

export function useAccounts(filters = {}) {
  return useQuery({
    queryKey: accountKeys.list(filters),

    queryFn: ({ signal }) =>
      accountService.getAccounts({
        params: filters,
        signal
      })
  });
}
```

### **F. Consume the hook**

```jsx
import { useAccounts } from
  "../hooks/useAccounts";

function AccountsPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch
  } = useAccounts();

  if (isLoading) {
    return <p>Loading accounts...</p>;
  }

  if (isError) {
    return (
      <div>
        <p>{error.message}</p>
        <button onClick={() => refetch()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      {data.map((account) => (
        <p key={account.id}>
          {account.accountName}
        </p>
      ))}
    </div>
  );
}
```

The component does not need to know how the API is implemented.

### **G. Why use custom hooks?**

Without custom hooks, each component may repeat:

- Query keys.
- Query functions.
- Error handling.
- Cache configuration.
- API service imports.

A feature-level custom hook creates a consistent interface.

For example:

```text
useAccounts();

useAccountById(accountId);

useUpdateAccount();

useTransactions(filters);

useCreatePayment();
```

This also makes it easier to change implementation details without rewriting every component.

## **5. Request cancellation**

Request cancellation means stopping an API request that is no longer needed.

Consider this scenario:

A user opens the Accounts page, which starts an API request. Before the request completes, the user navigates to the Payments page.

The old request may no longer be useful.

Request cancellation helps avoid unnecessary network work and prevents outdated operations from updating the UI.

### **A. AbortController with Fetch**

```js
useEffect(() => {
  const controller = new AbortController();

  async function fetchAccounts() {
    try {
      const response = await fetch(
        "/api/accounts",
        {
          signal: controller.signal
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch accounts");
      }

      const data = await response.json();

      setAccounts(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  fetchAccounts();

  return () => {
    controller.abort();
  };
}, []);
```

### **B. Request cancellation with Axios**

Axios supports the standard `AbortController` signal.

```js
const controller = new AbortController();

try {
  const response = await httpClient.get(
    "/accounts",
    {
      signal: controller.signal
    }
  );

  console.log(response.data);
} catch (error) {
  if (axios.isCancel(error)) {
    console.log("Request cancelled");
  } else {
    console.error(error);
  }
}

// Cancel the request
controller.abort();
```

Axios cancellation can also be identified through `error.code === "ERR_CANCELED"`.

### **C. Request cancellation with TanStack Query**

TanStack Query supplies an `AbortSignal` to the query function.

Pass that signal to Axios:

```js
export const accountService = {
  getAccounts: async ({ signal }) => {
    const response = await httpClient.get(
      "/accounts",
      { signal }
    );

    return response.data;
  }
};
```

Custom hook:

```js
export function useAccounts() {
  return useQuery({
    queryKey: ["accounts"],

    queryFn: ({ signal }) =>
      accountService.getAccounts({ signal })
  });
}
```

When the query is cancelled, the signal can abort the underlying Axios request.

### **D. Common cancellation scenarios**

| Scenario                         | Why cancel?                        |
| -------------------------------- | ---------------------------------- |
| User navigates away              | API result may no longer be needed |
| Search term changes              | Old search becomes irrelevant      |
| Component unmounts               | Prevent unnecessary work           |
| New request replaces old request | Avoid stale results                |
| User manually cancels export     | Stop expensive operation           |

**Interview point:** Cancellation is not the same as undoing a backend operation. Aborting a payment request, for example, does not guarantee that the backend did not process the payment. Always reconcile the transaction with the backend.

## **6. Retry strategies**

Retry means automatically attempting a failed API request again.

For example:

```text
React Application
       |
       v
GET /api/accounts
       |
       v
Network failure
       |
       v
Retry request
       |
       v
Success or final failure
```

Retries are useful for temporary failures, but retrying every error is not a good strategy.

### **A. Which errors should be retried?**

| Error                     | Retry recommendation        |
| ------------------------- | --------------------------- |
| Network failure           | Usually yes, with limits    |
| Timeout                   | Sometimes                   |
| 400 Bad Request           | No                          |
| 401 Unauthorized          | Handle authentication first |
| 403 Forbidden             | No                          |
| 404 Not Found             | Usually no                  |
| 409 Conflict              | Usually no                  |
| 429 Too Many Requests     | Respect `Retry-After`       |
| 500 Internal Server Error | Sometimes                   |
| 502 Bad Gateway           | Often reasonable            |
| 503 Service Unavailable   | Often reasonable            |
| 504 Gateway Timeout       | Sometimes                   |

### **B. TanStack Query retry configuration**

```js
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,

      retryDelay: (attemptIndex) =>
        Math.min(
          1000 * 2 ** attemptIndex,
          30000
        )
    }
  }
});
```

This implements exponential backoff:

| Attempt       | Approximate delay    |
| ------------- | -------------------- |
| First retry   | 1 second             |
| Second retry  | 2 seconds            |
| Third retry   | 4 seconds            |
| Further retry | Capped at 30 seconds |

The retry count is limited, preventing endless retries.

### **C. Conditional retry**

For enterprise applications, we should avoid retrying errors that cannot succeed without changing the request.

```js
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const status = error.response?.status;

        if (
          status === 400 ||
          status === 401 ||
          status === 403 ||
          status === 404 ||
          status === 409 ||
          status === 422
        ) {
          return false;
        }

        if (status === 429) {
          return failureCount < 2;
        }

        return failureCount < 3;
      }
    }
  }
});
```

This is an example policy. A production retry strategy should also inspect network errors, server-provided retry instructions and the application's business requirements.

### **D. Respecting Retry-After**

Some servers respond with:

```text
HTTP/1.1 429 Too Many Requests
Retry-After: 10
```

This means the client should wait before trying again.

A robust client should respect this server instruction rather than immediately retrying.

### **E. Retry vs timeout**

These are different concepts.

- **Timeout:** Stop waiting for a request after a configured duration.
- **Retry:** Attempt the request again after a failure.

Example:

```js
const httpClient = axios.create({
  baseURL: "/api",
  timeout: 10000
});
```

This configures a 10-second timeout.

If the request times out, a retry policy may attempt it again if the operation is safe to repeat.

### **F. Should payment APIs be retried automatically?**

Suppose the user clicks Pay Now.

The request reaches the backend, the payment succeeds, but the network fails before the browser receives the response.

If the client blindly retries, it could create a duplicate payment.

A safer architecture:

1. Generate a unique idempotency key for the payment attempt.
2. Send it with the request.
3. Backend stores and enforces that key.
4. Repeated requests with the same key return the original transaction result rather than creating a second payment.
5. Client retrieves the transaction status if the outcome is uncertain.

Example:

```text
await httpClient.post(
  "/payments",
  paymentPayload,
  {
    headers: {
      "Idempotency-Key": paymentAttemptId
    }
  }
);
```

The backend must implement idempotency for this to work. A frontend-generated key alone does not prevent duplicate processing.

## **7. Centralized error handling**

In enterprise applications, API errors should follow a consistent format.

Consider these possible backend responses.

**Validation error:**

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Invalid payment amount",
  "details": {
    "amount": "Amount must be greater than zero"
  }
}
```

**Authentication error:**

```json
{
  "code": "UNAUTHORIZED",
  "message": "Session expired"
}
```

**Server error:**

```json
{
  "code": "INTERNAL_SERVER_ERROR",
  "message": "Something went wrong"
}
```

The frontend should not display raw backend stack traces or technical details to users.

### **A. Create a normalized API error**

`infrastructure/api/apiError.js`

```js
export class ApiError extends Error {
  constructor({
    message,
    status,
    code,
    details,
    requestId,
    isNetworkError = false
  }) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.requestId = requestId;
    this.isNetworkError = isNetworkError;
  }
}
```

### **B. Normalize Axios errors**

```js
import axios from "axios";

import { ApiError } from "./apiError";

export function normalizeApiError(error) {
  if (axios.isCancel(error)) {
    return error;
  }

  if (error.response) {
    const response = error.response;

    return new ApiError({
      message:
        response.data?.message ||
        "Request failed",

      status: response.status,

      code: response.data?.code,

      details: response.data?.details,

      requestId:
        response.headers["x-request-id"]
    });
  }

  if (error.request) {
    return new ApiError({
      message: "Unable to connect to the server",

      isNetworkError: true
    });
  }

  return new ApiError({
    message: error.message || "Unexpected error"
  });
}
```

### **C. Integrate normalization into the response interceptor**

```js
import { normalizeApiError } from "./apiError";

httpClient.interceptors.response.use(
  (response) => response,

  (error) => {
    if (
      error.code === "ERR_CANCELED" ||
      error.name === "CanceledError"
    ) {
      return Promise.reject(error);
    }

    return Promise.reject(
      normalizeApiError(error)
    );
  }
);
```

Now components and query hooks can handle consistent errors.

### **D. Display user-friendly errors**

```js
function AccountsPage() {
  const { data, isError, error } = useAccounts();

  if (isError) {
    return (
      <div role="alert">
        <h3>Unable to load accounts</h3>

        <p>
          {error.message ===
          "Unable to connect to the server"
            ? "Please check your internet connection."
            : "Please try again later."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {data?.map((account) => (
        <p key={account.id}>
          {account.accountName}
        </p>
      ))}
    </div>
  );
}
```

### **E. Global vs local error handling**

Not every error should be handled globally.

| Error type              | Recommended handling                          |
| ----------------------- | --------------------------------------------- |
| Network failure         | Shared notification or local fallback         |
| Session expiration      | Authentication layer                          |
| Permission denied       | Access-denied UI                              |
| Form validation         | Field-level validation                        |
| Payment failure         | Payment workflow                              |
| Missing resource        | Feature-specific not-found UI                 |
| Unexpected server error | Global monitoring and safe fallback           |
| Request cancellation    | Usually ignore as an expected lifecycle event |

For example, a payment validation error should appear next to the payment form rather than simply displaying a generic application-wide error toast.

### **F. Error Boundary vs API error handling**

These solve different problems.

**React Error Boundary:**

- Handles errors thrown during descendant rendering and certain React lifecycle processing.
- Provides fallback UI.
- Does not automatically catch ordinary asynchronous errors, event-handler errors or errors in query promises.

**API error handling:**

- Handles failed HTTP requests.
- Handles backend validation responses.
- Handles network errors and timeouts.
- Manages retry and recovery.

A robust application uses both.

## **8. API caching strategies**

Caching reduces unnecessary API calls and improves application responsiveness.

Consider an application where the Dashboard and Accounts page both require account information.

Without caching:

```text
Dashboard → GET /accounts
Accounts  → GET /accounts
Payments  → GET /accounts
```

With TanStack Query:

```text
Dashboard ─────┐
Accounts ──────┼──> Query Cache ──> Backend
Payments ──────┘
```

Components using the same query key can share the same cached query data.

### **A. Define query keys consistently**

```js
export const queryKeys = {
  accounts: {
    all: ["accounts"],

    list: (filters) => [
      "accounts",
      "list",
      filters
    ],

    detail: (id) => [
      "accounts",
      "detail",
      id
    ]
  },

  transactions: {
    all: ["transactions"],

    list: (filters) => [
      "transactions",
      "list",
      filters
    ]
  }
};
```

### **B. Configure cache freshness**

```js
const { data } = useQuery({
  queryKey: queryKeys.accounts.list({}),

  queryFn: ({ signal }) =>
    accountService.getAccounts({ signal }),

  staleTime: 60 * 1000
});
```

The query result is considered fresh for one minute after it is successfully updated.

### **C. Manually update cached data**

Sometimes you do not need to refetch the entire list.

```js
queryClient.setQueryData(
  ["accounts", "detail", "ACC-101"],

  (oldData) => ({
    ...oldData,
    nickname: "Primary Savings"
  })
);
```

This updates the cached account details directly.

Use this when the new data is known and its structure is consistent with the query response.

### **D. Invalidate related queries**

Suppose an account is updated.

```text
queryClient.invalidateQueries({
  queryKey: ["accounts"]
});
```

This marks matching account queries stale.

For a more targeted approach:

```text
queryClient.invalidateQueries({
  queryKey: ["accounts", "detail", "ACC-101"]
});
```

### **E. Cache invalidation after a payment**

A successful payment may affect multiple features.

```js
async function handlePaymentSuccess(queryClient) {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: ["accounts"]
    }),

    queryClient.invalidateQueries({
      queryKey: ["transactions"]
    }),

    queryClient.invalidateQueries({
      queryKey: ["dashboard"]
    })
  ]);
}
```

The invalidation strategy should follow the backend's data dependencies. Do not invalidate every query indiscriminately.

### **F. Browser cache vs TanStack Query cache**

These are different caching layers.

| Browser / HTTP cache                                           | TanStack Query cache                            |
| -------------------------------------------------------------- | ----------------------------------------------- |
| Managed by browser and HTTP cache rules                        | Managed by application query client             |
| Uses HTTP caching headers and directives                       | Uses query keys, staleTime and gcTime           |
| Can be shared across browser requests according to cache rules | Shared among query observers in the QueryClient |
| Controlled by server and browser behavior                      | Controlled by application configuration         |

A production application may use both.

For sensitive account data, the backend should also configure appropriate HTTP cache-control headers. TanStack Query freshness settings do not replace server-side caching and privacy policies.

## **9. Pagination architecture**

Pagination is necessary when the backend returns large datasets.

For example, a customer may have thousands of transactions.

Instead of downloading all transactions at once, retrieve a limited number per request.

### **A. Offset-based pagination**

Example API:

```text
GET /api/transactions?page=1&limit=10
```

Possible response:

```json
{
  "data": [
    {
      "id": "TXN-101",
      "description": "Electricity Bill",
      "amount": 2500
    },
    {
      "id": "TXN-102",
      "description": "Salary Credit",
      "amount": 75000
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 120,
    "totalPages": 12
  }
}
```

### **B. Create pagination service**

```js
export const transactionService = {
  getTransactions: async (params, signal) => {
    const response = await httpClient.get(
      "/transactions",
      {
        params,
        signal
      }
    );

    return response.data;
  }
};
```

### **C. Create a pagination hook**

```js
import { useQuery } from "@tanstack/react-query";

export function useTransactions(page, limit) {
  return useQuery({
    queryKey: [
      "transactions",
      { page, limit }
    ],

    queryFn: ({ signal }) =>
      transactionService.getTransactions(
        { page, limit },
        signal
      ),

    placeholderData: (previousData) =>
      previousData
  });
}
```

`placeholderData: (previousData) => previousData` allows the previous page's data to remain visible while the next page loads.

This avoids an empty UI between page transitions.

### **D. Pagination component**

```jsx
import { useState } from "react";

function TransactionsPage() {
  const [page, setPage] = useState(1);

  const limit = 10;

  const {
    data,
    isFetching,
    isError
  } = useTransactions(page, limit);

  if (isError) {
    return <p>Unable to load transactions.</p>;
  }

  return (
    <div>
      {isFetching && <p>Loading...</p>}

      {data?.data.map((transaction) => (
        <div key={transaction.id}>
          {transaction.description}
        </div>
      ))}

      <button
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
      >
        Previous
      </button>

      <span>
        Page {page} of {data?.pagination.totalPages}
      </span>

      <button
        disabled={
          page >= data?.pagination.totalPages
        }
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
  );
}
```

In production, ensure the UI distinguishes placeholder data from the currently requested page and handles the initial loading state correctly.

### **E. Cursor-based pagination**

Offset pagination can become inefficient for large, frequently changing datasets.

Cursor pagination uses a cursor representing a position in the dataset.

Example:

```text
GET /api/transactions?limit=10

GET /api/transactions?limit=10&cursor=TXN-110
```

Example response:

```json
{
  "data": [
    {
      "id": "TXN-111",
      "description": "Online Transfer"
    }
  ],
  "nextCursor": "TXN-111"
}
```

Advantages:

- Suitable for large datasets.
- Often more stable when records are inserted during navigation.
- Avoids large offset scans in some backend implementations.

The backend must define a stable ordering and cursor contract.

### **F. Infinite scrolling with useInfiniteQuery**

For transaction feeds or activity timelines, infinite scrolling may be preferable.

```js
import { useInfiniteQuery } from "@tanstack/react-query";

export function useInfiniteTransactions() {
  return useInfiniteQuery({
    queryKey: ["transactions", "infinite"],

    queryFn: async ({ pageParam, signal }) => {
      return transactionService.getTransactions(
        {
          cursor: pageParam,
          limit: 20
        },
        signal
      );
    },

    initialPageParam: null,

    getNextPageParam: (lastPage) =>
      lastPage.nextCursor ?? undefined
  });
}
```

Consume it:

```jsx
function TransactionFeed() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading
  } = useInfiniteTransactions();

  if (isLoading) {
    return <p>Loading transactions...</p>;
  }

  return (
    <div>
      {data.pages.flatMap((page) =>
        page.data.map((transaction) => (
          <p key={transaction.id}>
            {transaction.description}
          </p>
        ))
      )}

      <button
        disabled={!hasNextPage || isFetchingNextPage}
        onClick={() => fetchNextPage()}
      >
        {isFetchingNextPage
          ? "Loading..."
          : "Load More"}
      </button>
    </div>
  );
}
```

### **Pagination comparison**

| Offset pagination                     | Cursor pagination                              |
| ------------------------------------- | ---------------------------------------------- |
| Uses page and limit                   | Uses cursor and limit                          |
| Easy to implement                     | Requires cursor contract                       |
| Can become expensive at large offsets | Often more efficient for large feeds           |
| Can shift when records are inserted   | More stable with deterministic ordering        |
| Good for many admin tables            | Good for feeds and large transaction histories |

## **10. Optimistic updates**

An optimistic update means updating the UI before receiving confirmation from the backend.

It improves perceived performance because the user sees an immediate response.

### **A. Without optimistic updates**

```text
User clicks Add Beneficiary
          |
          v
API request starts
          |
          v
Waiting for backend
          |
          v
API succeeds
          |
          v
UI updates
```

### **B. With optimistic updates**

```text
User clicks Add Beneficiary
          |
          v
UI updates immediately
          |
          v
API request starts
          |
       ┌──┴──┐
       |     |
    Success Failure
       |     |
    Confirm Rollback
```

### **C. Implement optimistic updates using TanStack Query**

Suppose the user adds a beneficiary.

First, create the service:

```js
export const beneficiaryService = {
  createBeneficiary: async (payload) => {
    const response = await httpClient.post(
      "/beneficiaries",
      payload
    );

    return response.data;
  }
};
```

Create the mutation hook:

```js
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

export function useCreateBeneficiary() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: beneficiaryService.createBeneficiary,

    onMutate: async (newBeneficiary) => {
      await queryClient.cancelQueries({
        queryKey: ["beneficiaries"]
      });

      const previousBeneficiaries =
        queryClient.getQueryData([
          "beneficiaries"
        ]);

      queryClient.setQueryData(
        ["beneficiaries"],
        (old = []) => [
          ...old,
          {
            ...newBeneficiary,
            id: `temporary-${Date.now()}`,
            optimistic: true
          }
        ]
      );

      return {
        previousBeneficiaries
      };
    },

    onError: (
      error,
      newBeneficiary,
      context
    ) => {
      queryClient.setQueryData(
        ["beneficiaries"],
        context?.previousBeneficiaries
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["beneficiaries"]
      });
    }
  });
}
```

Consume it:

```jsx
function AddBeneficiary() {
  const mutation = useCreateBeneficiary();

  const handleAdd = () => {
    mutation.mutate({
      name: "John",
      accountNumber: "123456789"
    });
  };

  return (
    <button
      onClick={handleAdd}
      disabled={mutation.isPending}
    >
      Add Beneficiary
    </button>
  );
}
```

### **D. Important considerations**

Optimistic updates require special care:

- Preserve the previous cache for rollback.
- Handle concurrent mutations.
- Avoid duplicate temporary records.
- Replace temporary IDs with backend-generated IDs.
- Invalidate or reconcile the cache after the request.
- Do not treat the optimistic state as confirmed business data.

For concurrent operations, a simple snapshot rollback can overwrite another successful update. More advanced approaches include mutation-specific rollback, cache reconciliation or rendering pending mutation variables separately.

### **E. When should optimistic updates be used?**

| Operation                      | Optimistic update suitability                           |
| ------------------------------ | ------------------------------------------------------- |
| Add a favorite                 | Very suitable                                           |
| Like/unlike a post             | Very suitable                                           |
| Update display preference      | Suitable                                                |
| Add a beneficiary              | Depends on validation and business rules                |
| Update account nickname        | Usually suitable                                        |
| Transfer money                 | Avoid treating it as confirmed                          |
| Make payment                   | Avoid showing final success before backend confirmation |
| Delete a financial transaction | Generally avoid                                         |

For financial workflows, distinguish between:

- Pending.
- Submitted.
- Processing.
- Successful.
- Failed.

The backend must determine the final transaction status.

## **11. Debouncing and throttling API requests**

Enterprise applications frequently have search fields, filters and autocomplete components.

Suppose a user types:

```text
A
AB
ABC
ABCD
```

Calling the API on every keystroke may generate four requests.

### **A. Debouncing**

Debouncing waits until the user stops typing for a specified duration before triggering the operation.

Example:

```js
import { useEffect, useState } from "react";

export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] =
    useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

Use it with TanStack Query:

```jsx
function TransactionSearch() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { data, isFetching } = useQuery({
    queryKey: [
      "transactions",
      { search: debouncedSearch }
    ],

    queryFn: ({ signal }) =>
      transactionService.getTransactions(
        { search: debouncedSearch },
        signal
      ),

    enabled: debouncedSearch.trim().length >= 2
  });

  return (
    <div>
      <input
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
        placeholder="Search transactions"
      />

      {isFetching && <p>Searching...</p>}

      {data?.map((transaction) => (
        <p key={transaction.id}>
          {transaction.description}
        </p>
      ))}
    </div>
  );
}
```

### **B. Debounce vs throttle**

| Debounce                      | Throttle                           |
| ----------------------------- | ---------------------------------- |
| Waits until activity stops    | Limits execution frequency         |
| Good for search               | Good for scroll/resize events      |
| Executes after a quiet period | Executes at most once per interval |

Debouncing reduces the number of search requests, while query caching and request cancellation provide additional optimization.

## **12. API response transformation and TypeScript**

Enterprise APIs may return a backend response structure that is not ideal for the UI.

Example backend response:

```json
{
  "status": "SUCCESS",
  "result": {
    "account_id": "ACC-101",
    "account_name": "Savings Account",
    "available_balance": 125000
  }
}
```

The frontend may prefer:

```text
{
  id: "ACC-101",
  accountName: "Savings Account",
  availableBalance: 125000
}
```

Perform transformations in the API service or a dedicated mapper, rather than spreading them across components.

### **A. Create a mapper**

```js
export function mapAccount(apiAccount) {
  return {
    id: apiAccount.account_id,

    accountName: apiAccount.account_name,

    availableBalance:
      apiAccount.available_balance
  };
}
```

### **B. Apply it in the service**

```js
export const accountService = {
  getAccounts: async (config = {}) => {
    const response = await httpClient.get(
      "/accounts",
      config
    );

    return response.data.result.map(mapAccount);
  }
};
```

### **C. TypeScript interfaces**

```ts
export interface AccountApiResponse {
  account_id: string;
  account_name: string;
  available_balance: number;
}

export interface Account {
  id: string;
  accountName: string;
  availableBalance: number;
}
```

Service:

```js
export async function getAccounts(
  signal?: AbortSignal
): Promise<Account[]> {
  const response = await httpClient.get<{
    result: AccountApiResponse[];
  }>("/accounts", { signal });

  return response.data.result.map((account) => ({
    id: account.account_id,
    accountName: account.account_name,
    availableBalance: account.available_balance
  }));
}
```

**Important:** TypeScript interfaces do not validate actual runtime API responses. Use runtime validation with Zod or another schema-validation library when API contract validation is important.

For monetary amounts, also define currency and precision explicitly. Do not assume every currency has two decimal places.

## **13. Environment configuration**

Enterprise applications usually have different environments:

- Development.
- QA.
- UAT.
- Staging.
- Production.

API URLs should not be hardcoded in individual services.

### **Vite environment files**

`.env.development`

```text
VITE_API_BASE_URL=https://dev-api.example.com
```

`.env.production`

```text
VITE_API_BASE_URL=https://api.example.com
```

HTTP client:

```js
import axios from "axios";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  timeout: 15000
});

export default httpClient;
```

Remember:

- Frontend environment variables are generally included in the built application.
- Never put passwords, API secrets or private keys in frontend environment variables.
- Backend authorization must not depend on hidden frontend configuration.
- Validate environment configuration during application startup.

## **14. Testing API architecture**

Testing should cover different layers independently.

| Test type           | What to test                       |
| ------------------- | ---------------------------------- |
| Unit testing        | API service and data mapping       |
| Interceptor testing | Headers, error normalization       |
| Hook testing        | Query and mutation behavior        |
| Component testing   | Loading, error and success UI      |
| Integration testing | Full feature API flow              |
| E2E testing         | Real user workflow                 |
| Contract testing    | Frontend/backend API compatibility |

### **A. Mock API responses with MSW**

Mock Service Worker (MSW) allows you to intercept requests and return controlled responses.

Install:

```bash
npm install -D msw
```

Example handler:

```js
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/accounts", () => {
    return HttpResponse.json([
      {
        id: "ACC-101",
        accountName: "Savings Account",
        balance: 125000
      }
    ]);
  })
];
```

You can test:

- Successful API response.
- Empty response.
- Network failure.
- HTTP 500.
- Authentication failure.
- Slow response.
- Pagination.
- Mutation rollback.

### **B. Component testing example**

```jsx
import {
  render,
  screen
} from "@testing-library/react";

import { QueryClient, QueryClientProvider } from
  "@tanstack/react-query";

import AccountsPage from "./AccountsPage";

test("displays account information", async () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false
      }
    }
  });

  render(
    <QueryClientProvider client={queryClient}>
      <AccountsPage />
    </QueryClientProvider>
  );

  expect(
    await screen.findByText("Savings Account")
  ).toBeInTheDocument();
});
```

For this test, configure an MSW handler for the account endpoint and start the test server before rendering the component.

Disabling retries in tests avoids waiting through retry delays when a mocked request fails.

## **15. Production monitoring and observability**

A production API architecture should provide visibility into failures and performance.

Useful metrics include:

| Metric                   | Purpose                         |
| ------------------------ | ------------------------------- |
| API response time        | Identify slow endpoints         |
| Error rate               | Identify failing APIs           |
| Request count            | Monitor traffic                 |
| Timeout count            | Identify network/backend issues |
| Retry count              | Detect unstable services        |
| Cache hit behavior       | Evaluate caching effectiveness  |
| Cancellation count       | Understand request lifecycle    |
| HTTP status distribution | Identify common failures        |
| Correlation ID           | Trace requests across services  |

### **Example request correlation ID**

```js
import { randomUUID } from "crypto";

httpClient.interceptors.request.use((config) => {
  config.headers["X-Correlation-ID"] =
    randomUUID();

  return config;
});
```

This example is appropriate in environments where the UUID implementation is available. In browser applications, use `crypto.randomUUID()` in supported secure contexts or inject an ID generator.

The backend should propagate the correlation ID through its services so a request can be traced across the application.

Never log sensitive payloads, authorization headers, account numbers or other confidential customer data.

## **16. Common enterprise API architecture mistakes**

| Mistake                                       | Recommended solution                           |
| --------------------------------------------- | ---------------------------------------------- |
| API calls directly inside every component     | Create feature-level services and hooks        |
| Repeated Axios configuration                  | Use a shared HTTP client                       |
| Repeated authentication headers               | Centralize session integration                 |
| Interceptors registered on every render       | Register them once                             |
| No request timeout                            | Define sensible timeout policies               |
| Retrying every failure                        | Use status-aware retry policies                |
| Retrying payment POST blindly                 | Use idempotency and transaction reconciliation |
| No request cancellation                       | Pass AbortSignal                               |
| Duplicate query keys                          | Centralize query key factories                 |
| Refetching all APIs after every mutation      | Invalidate only affected queries               |
| Displaying raw backend errors                 | Normalize and map errors                       |
| Downloading thousands of records              | Use server-side pagination                     |
| Calling search API on every keystroke         | Debounce and cancel outdated requests          |
| Storing duplicate API data in Redux and Query | Establish one server-state owner               |
| Treating optimistic updates as confirmed      | Reconcile with backend results                 |
| Exposing tokens in logs                       | Redact sensitive headers and payloads          |

## **17. Recommended enterprise folder structure**

A scalable structure separates infrastructure from feature-specific API operations.

```text
src/
│
├── app/
│   ├── App.jsx
│   ├── providers.jsx
│   ├── queryClient.js
│   └── router.jsx
│
├── infrastructure/
│   └── api/
│       ├── httpClient.js
│       ├── interceptors.js
│       ├── apiError.js
│       ├── errorNormalizer.js
│       └── constants.js
│
├── features/
│   │
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   │   ├── useAccounts.js
│   │   │   └── useAccountById.js
│   │   ├── services/
│   │   │   └── accountService.js
│   │   ├── accountKeys.js
│   │   ├── accountMapper.js
│   │   └── types.ts
│   │
│   ├── payments/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── paymentKeys.js
│   │   └── types.ts
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── transactionKeys.js
│   │
│   └── investments/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── investmentKeys.js
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   ├── types/
│   └── constants/
│
└── tests/
    ├── handlers/
    ├── mocks/
    └── setup.js
```

### **Example architecture flow**

For an account API request:

```text
AccountsPage.jsx
       |
       v
useAccounts.js
       |
       v
TanStack Query
       |
       v
accountService.js
       |
       v
httpClient.js
       |
       v
Axios Request Interceptor
       |
       v
Backend API
       |
       v
Axios Response Interceptor
       |
       v
TanStack Query Cache
       |
       v
AccountsPage.jsx
```

This provides clear responsibilities and makes the application easier to test and maintain.

## **18. Senior React developer interview questions**

| Question                                      | Expected answer                                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| What is an API service layer?                 | A layer that centralizes endpoint operations and separates HTTP logic from UI.                          |
| What are Axios interceptors?                  | Functions that process requests before sending and responses before returning them.                     |
| Request vs response interceptor?              | Request interceptor modifies outgoing requests; response interceptor handles returned responses/errors. |
| Why create an Axios instance?                 | Centralized base URL, headers, timeout and interceptors.                                                |
| How do you handle token expiration?           | Coordinate refresh/session recovery and retry eligible requests safely.                                 |
| How do you prevent multiple refresh requests? | Use a single-flight promise or equivalent refresh coordination.                                         |
| What is a request cancellation?               | Aborting a request that is no longer needed.                                                            |
| How do you cancel Axios requests?             | Use AbortController and pass its signal.                                                                |
| What is TanStack Query?                       | A server-state management and data-fetching library.                                                    |
| Axios vs TanStack Query?                      | Axios handles HTTP; TanStack Query manages server-state lifecycle and cache.                            |
| What is a query key?                          | An identifier used to organize and retrieve cached query data.                                          |
| What is `staleTime`?                          | Duration for which query data is considered fresh.                                                      |
| What is `gcTime`?                             | Duration inactive query data remains cached before garbage collection.                                  |
| What is cache invalidation?                   | Marking cached data stale so it can be refreshed.                                                       |
| What is optimistic updating?                  | Updating the UI before server confirmation, with rollback/reconciliation.                               |
| What is exponential backoff?                  | Increasing retry delays after consecutive failures.                                                     |
| Why shouldn't all APIs be retried?            | Some failures are permanent, and repeated mutations can cause duplicate operations.                     |
| What is an idempotency key?                   | A unique identifier allowing the backend to recognize repeated attempts as the same operation.          |
| What is cursor pagination?                    | Pagination based on a position token rather than a numeric page offset.                                 |
| What is `useInfiniteQuery`?                   | A TanStack Query hook for loading multiple pages into an accumulated result.                            |
| How do you handle API errors globally?        | Normalize errors centrally and handle them according to error type.                                     |
| How do you avoid duplicate API calls?         | Use consistent query keys and shared query caching.                                                     |
| How do you manage search requests?            | Debounce, use query keys and support cancellation.                                                      |
| What is MSW?                                  | A tool that intercepts network requests for testing.                                                    |
| How do you monitor production API issues?     | Track latency, failures, correlation IDs and structured logs.                                           |

## **19. Real-world senior interview scenarios**

### **Scenario 1: Multiple APIs return 401 simultaneously**

**Question:** Five APIs return 401 because the access token has expired. How do you prevent five refresh requests?

Expected answer:

- Use a centralized response interceptor.
- Maintain one shared refresh operation.
- Queue or await requests using that operation.
- Retry eligible original requests after successful refresh.
- Prevent refresh endpoint recursion.
- Redirect to login if refresh fails.
- Handle token rotation and cross-tab session behavior.

### **Scenario 2: Payment API times out**

**Question:** The user initiates a payment, but the request times out. Should you retry automatically?

Expected answer:

- Do not assume the payment failed.
- Use a backend-supported idempotency key.
- Query transaction status.
- Distinguish pending, successful and failed states.
- Avoid creating duplicate payments.
- Reconcile the UI with the backend.

### **Scenario 3: Search produces duplicate requests**

**Question:** The user types quickly, and the API gets called repeatedly.

Expected answer:

- Implement debouncing.
- Include the search term in the query key.
- Use AbortSignal.
- Add a minimum search length if appropriate.
- Reuse cached results where suitable.

### **Scenario 4: Dashboard displays stale account data**

**Question:** After updating an account, the Dashboard continues displaying old data.

Expected answer:

- Identify the relevant query keys.
- Update the cache or invalidate the relevant queries.
- Refetch active queries when necessary.
- Keep the server as the source of truth.
- Avoid maintaining independent copies of the same account data.

### **Scenario 5: API response structure changes**

**Question:** Backend changes `account_name` to `name`. How do you avoid modifying 20 React components?

Expected answer:

- Keep response mapping in the service or mapper layer.
- Define API response types separately from UI domain types.
- Update the mapper and contract tests.
- Keep component-facing models stable where possible.

### **Scenario 6: One API fails but other dashboard widgets work**

**Question:** Dashboard has five independent API requests. One fails. Should the entire dashboard display an error?

Expected answer:

- Handle each widget independently.
- Use separate query hooks and query keys.
- Show an error fallback for only the failed widget.
- Allow independent retry.
- Use a shared page-level error only for critical dependencies.

### **Scenario 7: API returns 10,000 transactions**

**Question:** How would you optimize the page?

Expected answer:

- Implement server-side pagination or cursor pagination.
- Add filters and sorting to the API request.
- Use TanStack Query caching.
- Use `useInfiniteQuery` for feeds.
- Consider list virtualization for large rendered lists.
- Avoid downloading unnecessary records.

### **Scenario 8: How do you handle API cancellation when navigating?**

**Expected answer:**

- Pass the AbortSignal from TanStack Query into Axios.
- Cancel requests when their query is cancelled.
- Treat cancellation as an expected lifecycle event.
- Avoid displaying cancellation as a normal error.

## **20. Practical implementation checklist**

**Enterprise API architecture**

0/27 completed

Centralized Axios instance

Environment-specific API URLs

Request interceptors

Response interceptors

Authentication and session handling

Concurrent token refresh coordination

Consistent API error normalization

Feature-based API service layer

Custom API hooks

TanStack Query provider

Centralized query key factories

Request cancellation with AbortSignal

Timeout configuration

Conditional retries

Exponential backoff

Idempotency for financial mutations

Cache freshness and garbage collection

Targeted cache invalidation

Optimistic updates and rollback

Offset pagination

Cursor pagination

Infinite scrolling

Debounced search

API response mapping

TypeScript API contracts

MSW integration testing

Production monitoring and correlation IDs

Reset checklist

## **21. Final senior-level takeaway**

A scalable React API architecture should follow these principles:

1. **Centralize HTTP communication:** Use an Axios instance with consistent configuration.
2. **Use interceptors carefully:** Handle authentication, headers and normalized errors.
3. **Separate API services:** Keep endpoint definitions outside React components.
4. **Use TanStack Query:** Manage server data, caching, synchronization and mutations.
5. **Cancel unnecessary requests:** Pass AbortSignal through the complete API layer.
6. **Retry intelligently:** Use bounded retries, exponential backoff and idempotency.
7. **Manage cache deliberately:** Use query keys, invalidation and targeted updates.
8. **Handle pagination efficiently:** Use offset or cursor pagination depending on the API.
9. **Use optimistic updates selectively:** Never confuse optimistic UI with confirmed business success.
10. **Monitor production:** Track API latency, error rates and request correlation IDs.

**Senior interview answer:**

"In my enterprise React architecture, I separate API communication into multiple layers. Axios provides a centralized HTTP client with request and response interceptors. Feature-specific service modules define the API operations, and custom hooks integrate those services with TanStack Query. TanStack Query manages server-state caching, request deduplication, retries, cancellation, pagination and mutations. I also implement standardized error handling, targeted cache invalidation, optimistic updates where appropriate, and request correlation for production monitoring. For financial operations, I pay particular attention to idempotency and backend transaction confirmation."

**Next recommended topic:** React Enterprise Authentication and Authorization Architecture — JWT, OAuth 2.0, OpenID Connect, refresh tokens, HttpOnly cookies, BFF pattern, role-based access control (RBAC), permissions, protected routes and secure session management.
