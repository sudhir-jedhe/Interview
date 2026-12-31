# **React API Integration Architecture**

**Topics:** Axios vs Fetch, API Service Layers, Interceptors, Authentication and Token Refresh, Request Cancellation, Retry Strategies, Error Handling, Caching, Concurrent API Requests, and Enterprise React Architecture.

API integration is one of the most important responsibilities of a senior React developer.

In a small application, calling `fetch()` directly inside a component may be sufficient. But in an enterprise application, such as a banking or insurance platform, hundreds of components may communicate with multiple backend services.

The challenge is not simply making HTTP requests. It is designing a consistent, secure, reusable, testable, and maintainable API integration architecture.

Consider a banking application:

- Login and authentication APIs.
- Customer profile APIs.
- Account balance APIs.
- Transaction history APIs.
- Payment and fund transfer APIs.
- Investment portfolio APIs.
- Insurance policy APIs.
- Notifications APIs.

A good architecture should handle authentication, errors, retries, cancellation, caching, concurrency, and API response consistency centrally.

## **1. Understanding the API integration architecture**

A recommended architecture separates UI components from API communication.

**Enterprise API integration flow**

**React Components**

Pages, forms, tables, dashboards

**Custom Hooks**

useAccounts, useTransactions, usePayment

**API Service Layer**

Business-oriented API functions

**HTTP Client**

Axios or Fetch wrapper, headers, timeout, interceptors

**Backend APIs**

Authentication, accounts, payments, transactions

### **Responsibility of each layer**

| Layer                   | Responsibility                                            |
| ----------------------- | --------------------------------------------------------- |
| React component         | Display UI and handle user interaction                    |
| Custom Hook             | Connect UI with data and async state                      |
| API service             | Define business-oriented API operations                   |
| HTTP client             | Handle common HTTP configuration                          |
| Interceptors/middleware | Cross-cutting request and response behavior               |
| Backend                 | Authentication, authorization, validation, business rules |

**Important principle:** A React component should not need to know the backend URL, token refresh mechanism, or common HTTP error-handling implementation.

## **2. Axios vs Fetch API**

Both Axios and Fetch can make HTTP requests.

### **A. Fetch API**

Fetch is a browser-provided API for making network requests.

Example:

```js
async function getAccounts() {
  const response = await fetch("/api/accounts");

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}
```

Important: Fetch does not automatically reject its promise for HTTP errors such as 400, 401, or 500. You must check `response.ok`.

### **B. Axios**

[Cos'è Axios e a cosa serve](https://images.openai.com/static-rsc-4/oMxJaTX8qv8TcCCOJu2YXq03_NKVM-gAuVz2rO0enWD8uS3y7FSyHv5O4tbdhhLrO3XtI52bjQSVynHU0JdvIdxfJZYCCXvb-mbC6XtuofYmhTQCJO0XaDfUVmVVEplWVgP_jCkfkBgBxdA4BTFbQY5Tjv-PjQkaG8si6BaUhIs?purpose=inline)

**Axios**

A popular HTTP client library for browser and Node.js applications.

Install:

```bash
npm install axios
```

Example:

```js
import axios from "axios";

async function getAccounts() {
  const response = await axios.get("/api/accounts");

  return response.data;
}
```

Axios automatically rejects promises for non-2xx HTTP responses by default.

### **Axios vs Fetch comparison**

| Feature                  | Fetch                               | Axios                          |
| ------------------------ | ----------------------------------- | ------------------------------ |
| Availability             | Built into modern browsers          | External dependency            |
| Installation             | Not required                        | npm package                    |
| JSON response            | Call `response.json()`              | `response.data`                |
| HTTP error handling      | Check `response.ok`                 | Rejects non-2xx by default     |
| Request interceptors     | No built-in interceptor API         | Yes                            |
| Response interceptors    | No built-in interceptor API         | Yes                            |
| Request cancellation     | AbortController                     | AbortController support        |
| Timeout                  | AbortSignal timeout or custom logic | Built-in timeout configuration |
| Upload/download progress | More limited browser support        | Progress callbacks             |
| Request transformation   | Manual                              | Built-in configuration         |
| Default CSRF protection  | No                                  | No                             |

### **Which one should you choose?**

Use Fetch when:

- You want a lightweight native HTTP solution.
- Your API requirements are relatively simple.
- You are comfortable implementing shared request utilities.

Use Axios when:

- You need centralized request and response interceptors.
- You want a consistent HTTP client across many services.
- Your application needs common request configuration and transformation.

**Senior interview answer:** Axios is not inherently more secure or faster than Fetch. Both can be used in enterprise applications. The choice depends on project requirements, shared HTTP infrastructure, and developer preferences.

## **3. Creating a reusable Axios HTTP client**

In enterprise applications, avoid creating a separate Axios configuration inside every component.

Instead, create a centralized HTTP client.

### **Suggested folder structure**

```text
src/
├── app/
│   └── providers/
│
├── api/
│   ├── httpClient.js
│   ├── apiError.js
│   └── endpoints.js
│
├── features/
│   ├── accounts/
│   │   ├── accountService.js
│   │   ├── useAccounts.js
│   │   └── AccountList.jsx
│   │
│   ├── transactions/
│   │   ├── transactionService.js
│   │   └── useTransactions.js
│   │
│   └── payments/
│       ├── paymentService.js
│       └── usePayment.js
│
└── shared/
    ├── utils/
    └── components/
```

### **Step 1: Create a centralized Axios instance**

```js
// api/httpClient.js

import axios from "axios";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true
});

export default httpClient;
```

Explanation:

| Configuration     | Purpose                                                  |
| ----------------- | -------------------------------------------------------- |
| `baseURL`         | Common API base URL                                      |
| `timeout`         | Maximum request duration                                 |
| `headers`         | Default request headers                                  |
| `withCredentials` | Allows cross-origin credential handling where applicable |

`withCredentials: true` is relevant when using cross-origin cookies. The backend must also configure CORS to allow the specific frontend origin and credentials.

For same-origin requests, Fetch's default credential behavior is `same-origin`; Axios's default is `false`, so configure credentials according to your authentication design.

### **Step 2: Create API endpoint constants**

```js
// api/endpoints.js

export const API_ENDPOINTS = {
  LOGIN: "/auth/login",
  REFRESH: "/auth/refresh",
  LOGOUT: "/auth/logout",

  ACCOUNTS: "/accounts",
  TRANSACTIONS: "/transactions",
  PAYMENTS: "/payments",
  PROFILE: "/profile"
};
```

This avoids scattering endpoint strings throughout the application.

### **Step 3: Create an account service**

```js
// features/accounts/accountService.js

import httpClient from "../../api/httpClient";
import { API_ENDPOINTS } from "../../api/endpoints";

export const accountService = {
  getAccounts(signal) {
    return httpClient.get(API_ENDPOINTS.ACCOUNTS, {
      signal
    });
  },

  getAccountById(accountId, signal) {
    return httpClient.get(
      `${API_ENDPOINTS.ACCOUNTS}/${accountId}`,
      { signal }
    );
  }
};
```

The service exposes business-oriented functions instead of making components construct HTTP requests.

### **Step 4: Use the service inside a custom Hook**

```js
// features/accounts/useAccounts.js

import { useQuery } from "@tanstack/react-query";
import { accountService } from "./accountService";

export function useAccounts() {
  return useQuery({
    queryKey: ["accounts"],

    queryFn: async ({ signal }) => {
      const response = await accountService.getAccounts(signal);

      return response.data;
    }
  });
}
```

### **Step 5: Use the Hook in a component**

```js
// features/accounts/AccountList.jsx

import { useAccounts } from "./useAccounts";

function AccountList() {
  const {
    data: accounts,
    isPending,
    isError,
    error
  } = useAccounts();

  if (isPending) return <p>Loading accounts...</p>;

  if (isError) return <p>{error.message}</p>;

  return (
    <ul>
      {accounts.map((account) => (
        <li key={account.id}>
          {account.accountNumber}
        </li>
      ))}
    </ul>
  );
}

export default AccountList;
```

The component does not know about Axios, API URLs, headers, or caching implementation.

## **4. What are Axios interceptors?**

Interceptors allow you to execute common logic before a request is sent or after a response is received.

Axios provides two main types:

1. Request interceptors.
2. Response interceptors.

### **A. Request interceptor**

A request interceptor runs before Axios sends the request.

Common use cases:

- Attach access tokens.
- Add correlation IDs.
- Add locale headers.
- Add common metadata.
- Record request timing.

Example:

```js
import httpClient from "./httpClient";

httpClient.interceptors.request.use(
  (config) => {
    const accessToken = authTokenStore.getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    config.headers["X-Request-Source"] = "web-app";

    return config;
  },

  (error) => Promise.reject(error)
);
```

Here, `authTokenStore` represents an application-provided token store. It is not a built-in Axios object.

For a security-conscious browser architecture, an access token may be kept in memory while a refresh token is stored in a Secure, HttpOnly cookie.

Do not assume localStorage is a safe place for long-lived authentication tokens.

### **B. Response interceptor**

A response interceptor runs after the server responds.

Common use cases:

- Handle HTTP errors.
- Normalize response behavior.
- Detect expired access tokens.
- Initiate token refresh.
- Log failures.
- Handle common unauthorized responses.

Example:

```js
httpClient.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      console.log("Authentication required");
    }

    return Promise.reject(error);
  }
);
```

### **Request and response flow**

**React component calls API service**

**Request interceptor**

Attach token and common headers

**Backend API**

**Response interceptor**

Handle response and common errors

**API service returns data or error**

**Custom Hook updates UI**

**Important:** Interceptors should handle cross-cutting concerns. Keep feature-specific business logic in feature services or application logic, not in a giant global interceptor.

## **5. Authentication architecture: Access token and refresh token**

This is a very common senior React interview question.

Consider a banking application:

1. User logs in.
2. Backend validates credentials.
3. Backend issues an access token and a refresh token.
4. Frontend uses the access token for protected API calls.
5. The access token expires.
6. Backend returns an unauthorized response.
7. Frontend requests a new access token using the refresh mechanism.
8. Frontend retries the original request.

### **Access token vs refresh token**

| Access token                  | Refresh token                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------- |
| Used to access protected APIs | Used to obtain a new access token                                               |
| Usually short-lived           | Usually longer-lived, with server-controlled expiry                             |
| Sent to resource APIs         | Sent only to the refresh/authentication endpoint                                |
| Can be kept in memory         | Prefer secure HttpOnly cookie storage for browser applications when appropriate |

A typical browser authentication architecture:

**Authentication flow**

**User logs in**

**Backend validates credentials**

**Access token**

Held in application memory

**Refresh token**

Secure HttpOnly cookie

**Protected API requests**

**Access token expires → refresh request**

**Receive new access token and retry eligible request**

This is one possible design. The backend must implement refresh-token rotation, revocation, expiry, and appropriate replay protections. Cookie-based refresh authentication also needs CSRF protection appropriate to the deployment.

### **What is the difference between 401 and 403?**

| Status           | Meaning                                    | Typical handling                                           |
| ---------------- | ------------------------------------------ | ---------------------------------------------------------- |
| 401 Unauthorized | Authentication is missing or invalid       | Attempt refresh when appropriate, otherwise reauthenticate |
| 403 Forbidden    | User is authenticated but lacks permission | Show access denied; do not automatically refresh           |

A 403 should not normally trigger token refresh.

## **6. How to handle token refresh with Axios**

This is one of the most important practical interview scenarios.

### **Problem: Access token expires**

Suppose five API requests are running simultaneously:

```text
Request 1 → 401
Request 2 → 401
Request 3 → 401
Request 4 → 401
Request 5 → 401
```

A naive interceptor might send five refresh requests.

This can cause:

- Multiple refresh operations.
- Refresh-token rotation conflicts.
- Race conditions.
- Unnecessary network traffic.
- Failed requests if one refresh invalidates another.

### **Solution: Single-flight refresh**

Use one shared refresh operation. Other requests wait for the same promise.

```js
// api/authInterceptor.js

import axios from "axios";
import httpClient from "./httpClient";
import { authTokenStore } from "./authTokenStore";

let refreshPromise = null;

const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  timeout: 15000
});

httpClient.interceptors.request.use((config) => {
  const token = authTokenStore.getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401 || !originalRequest) {
      return Promise.reject(error);
    }

    // Do not retry the same request indefinitely.
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    // Never refresh in response to a refresh endpoint failure.
    if (originalRequest.url?.includes("/auth/refresh")) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshClient
          .post("/auth/refresh")
          .then((response) => {
            const newAccessToken = response.data.accessToken;

            authTokenStore.setAccessToken(newAccessToken);

            return newAccessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return httpClient(originalRequest);
    } catch (refreshError) {
      authTokenStore.clearAccessToken();

      // Trigger the application's centralized logout/session-expiry flow.
      authSession.expire();

      return Promise.reject(refreshError);
    }
  }
);
```

`authTokenStore` and `authSession` are application-specific abstractions that you must implement.

### **How does this work?**

Suppose five requests receive 401 simultaneously.

```text
Request 1 ──┐
Request 2 ──┤
Request 3 ──┼── Shared refreshPromise
Request 4 ──┤
Request 5 ──┘
                  |
                  v
           One refresh request
                  |
                  v
          New access token
                  |
       ┌──────────┼──────────┐
       v          v          v
    Retry 1    Retry 2    Retry 3 ...
```

### **Important production considerations**

The example illustrates the single-flight pattern, but a production implementation should also:

1. Use a separate refresh client so the refresh request cannot recursively trigger its own interceptor.
2. Ensure refresh and login endpoints are excluded from normal refresh handling.
3. Retry each original request at most once.
4. Respect request cancellation while waiting for refresh.
5. Handle refresh failure by clearing session state.
6. Avoid logging tokens.
7. Coordinate refresh behavior across browser tabs if necessary.
8. Ensure the backend supports the selected refresh-token rotation strategy.

**Advanced interview point:** A shared promise prevents duplicate refresh requests within one JavaScript runtime. It does not coordinate multiple tabs. Cross-tab coordination may require `BroadcastChannel`, another coordination mechanism, or backend session design.

## **7. Request cancellation using AbortController**

In React applications, users may navigate away from a page while an API request is still running.

For example:

1. User opens transaction history.
2. Frontend starts fetching transactions.
3. User navigates to the account page.
4. The transaction request is no longer needed.

Without cancellation, the request may continue unnecessarily.

`AbortController` allows you to cancel supported asynchronous operations.

### **Fetch example**

```js
const controller = new AbortController();

async function fetchTransactions() {
  try {
    const response = await fetch("/api/transactions", {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error("Unable to load transactions");
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Request cancelled");
      return;
    }

    throw error;
  }
}

// Cancel the request
controller.abort();
```

### **Axios example**

Axios also supports `AbortController`.

```js
import axios from "axios";

const controller = new AbortController();

async function getTransactions() {
  try {
    const response = await axios.get(
      "/api/transactions",
      {
        signal: controller.signal
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      console.log("Request cancelled");
      return;
    }

    throw error;
  }
}

controller.abort();
```

Axios versions supporting AbortController can also expose the cancellation through `error.code === "ERR_CANCELED"`.

### **Cancellation inside useEffect**

```jsx
import { useEffect, useState } from "react";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTransactions() {
      try {
        const response = await fetch("/api/transactions", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to load transactions");
        }

        const data = await response.json();

        setTransactions(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      }
    }

    loadTransactions();

    return () => {
      controller.abort();
    };
  }, []);

  if (error) return <p>{error}</p>;

  return (
    <ul>
      {transactions.map((item) => (
        <li key={item.id}>{item.description}</li>
      ))}
    </ul>
  );
}
```

### **Request cancellation vs ignoring a response**

These are different:

| Cancellation                            | Ignore stale response                          |
| --------------------------------------- | ---------------------------------------------- |
| Attempts to stop supported ongoing work | Prevents outdated results from updating the UI |
| Saves some network/client resources     | Protects UI consistency                        |
| Uses AbortController                    | Uses request IDs, flags, or version checks     |

Cancellation does not guarantee that the server never received or processed the request.

For important operations such as payments, never assume aborting the browser request cancels the server-side transaction.

## **8. Retry strategies for failed API requests**

In enterprise applications, network failures can happen because of:

- Temporary network disconnection.
- Server overload.
- Gateway timeout.
- Rate limiting.
- Temporary service unavailability.

Instead of failing immediately, some requests can be retried.

### **Which HTTP errors should be retried?**

| Status / error            | Retry?                   | Reason                      |
| ------------------------- | ------------------------ | --------------------------- |
| Network failure           | Often                    | May be temporary            |
| 408 Request Timeout       | Usually, with safeguards | Request timed out           |
| 429 Too Many Requests     | Often                    | Respect `Retry-After`       |
| 500 Internal Server Error | Sometimes                | Depends on backend behavior |
| 502 Bad Gateway           | Often                    | May be temporary            |
| 503 Service Unavailable   | Often                    | Service may recover         |
| 504 Gateway Timeout       | Often                    | Upstream timeout            |
| 400 Bad Request           | No                       | Request is invalid          |
| 401 Unauthorized          | Not as a generic retry   | Use authentication recovery |
| 403 Forbidden             | No                       | Permission denied           |
| 404 Not Found             | Usually no               | Resource may not exist      |

### **What is exponential backoff?**

Instead of retrying immediately, increase the waiting time after each failure.

Example:

```text
Attempt 1 → Immediate
Attempt 2 → Wait 1 second
Attempt 3 → Wait 2 seconds
Attempt 4 → Wait 4 seconds
Attempt 5 → Wait 8 seconds
```

Add random jitter to avoid many clients retrying simultaneously.

### **Example: Retry utility**

```js
function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      cleanup();

      reject(new DOMException("Aborted", "AbortError"));
    }

    function cleanup() {
      signal?.removeEventListener("abort", onAbort);
    }

    signal?.addEventListener("abort", onAbort, {
      once: true
    });
  });
}

async function retryRequest(
  request,
  {
    retries = 3,
    baseDelay = 1000,
    signal
  } = {}
) {
  for (let attempt = 0; ; attempt++) {
    if (signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }

    try {
      return await request({ signal });
    } catch (error) {
      if (signal?.aborted || attempt >= retries) {
        throw error;
      }

      const status = error.response?.status;

      const retryable =
        !error.response ||
        [408, 429, 500, 502, 503, 504].includes(status);

      if (!retryable) {
        throw error;
      }

      const retryAfter = Number(
        error.response?.headers?.["retry-after"]
      );

      const exponentialDelay =
        baseDelay * 2 ** attempt;

      const jitter = Math.random() * 300;

      const delay =
        Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : exponentialDelay + jitter;

      await sleep(delay, signal);
    }
  }
}
```

Usage:

```js
const controller = new AbortController();

const accounts = await retryRequest(
  ({ signal }) =>
    httpClient.get("/accounts", { signal }),
  {
    retries: 3,
    baseDelay: 1000,
    signal: controller.signal
  }
);
```

This is a simplified retry utility. Production implementations should also enforce a maximum delay, account for HTTP-date `Retry-After` values, and distinguish retryable network errors from permanent configuration or certificate errors.

### **Important: Should POST requests be retried?**

Not automatically.

Consider:

```text
User submits payment of ₹10,000
          |
          v
Backend processes payment
          |
          v
Network connection fails before response arrives
```

The frontend does not know whether the payment succeeded.

If it retries the POST blindly, the user may be charged twice.

### **Solution: Idempotency keys**

An idempotency key allows the backend to recognize repeated submissions of the same logical operation.

```js
import { v4 as uuidv4 } from "uuid";

async function submitPayment(payload) {
  const idempotencyKey = uuidv4();

  return httpClient.post(
    "/payments",
    payload,
    {
      headers: {
        "Idempotency-Key": idempotencyKey
      }
    }
  );
}
```

The key must be generated once per logical payment operation and reused for retries of that operation. The backend must store and enforce idempotency semantics.

**Senior interview answer:** Retry transient failures using bounded exponential backoff and jitter. Retry non-idempotent operations only when the backend supports idempotency or another safe deduplication mechanism.

## **9. Centralized API error handling**

In a large React application, different components should not implement their own interpretation of every HTTP status code.

Create a common error structure.

### **Common HTTP error categories**

| Error         | Meaning                 | Frontend behavior                   |
| ------------- | ----------------------- | ----------------------------------- |
| 400           | Invalid request         | Show validation feedback            |
| 401           | Authentication required | Refresh or request login            |
| 403           | Access denied           | Show permission message             |
| 404           | Resource not found      | Show not-found state                |
| 409           | Conflict                | Explain conflicting operation       |
| 422           | Validation error        | Display field errors                |
| 429           | Rate limited            | Respect retry policy                |
| 500           | Internal server error   | Show generic failure                |
| Network error | No usable response      | Show connectivity feedback          |
| Timeout       | Request took too long   | Show retry option where appropriate |

### **Create a normalized API error**

```js
// api/apiError.js

export class ApiError extends Error {
  constructor({
    message,
    status,
    code,
    details,
    originalError
  }) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.originalError = originalError;
  }
}
```

### **Create an error normalization function**

```js
import axios from "axios";
import { ApiError } from "./apiError";

export function normalizeApiError(error) {
  if (axios.isCancel(error)) {
    return error;
  }

  if (!error.response) {
    return new ApiError({
      message: error.code === "ECONNABORTED"
        ? "The request timed out."
        : "Unable to connect to the server.",
      code: error.code || "NETWORK_ERROR",
      originalError: error
    });
  }

  const { status, data } = error.response;

  return new ApiError({
    message: data?.message || "Something went wrong.",
    status,
    code: data?.code || `HTTP_${status}`,
    details: data?.errors || null,
    originalError: error
  });
}
```

### **Use error normalization in an API service**

```js
import httpClient from "./httpClient";
import { normalizeApiError } from "./normalizeApiError";

export async function getAccounts() {
  try {
    const response = await httpClient.get("/accounts");

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}
```

### **Display errors in React**

```jsx
function AccountList() {
  const {
    data,
    isPending,
    error
  } = useAccounts();

  if (isPending) {
    return <p>Loading accounts...</p>;
  }

  if (error) {
    return (
      <div>
        <p>{error.message}</p>
        <button onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <ul>
      {data.map((account) => (
        <li key={account.id}>
          {account.accountNumber}
        </li>
      ))}
    </ul>
  );
}
```

For a real application, prefer exposing a query's `refetch` function or using an appropriate retry button rather than reloading the entire page.

### **Important distinction: HTTP errors vs JavaScript errors**

A backend can return:

```json
{
  "message": "Insufficient balance",
  "code": "INSUFFICIENT_FUNDS"
}
```

This is an application-level error communicated through an HTTP response.

The frontend should distinguish:

- Transport errors.
- HTTP status errors.
- Business validation errors.
- Unexpected programming errors.
- Request cancellation.

**Senior interview point:** Normalize errors centrally, but preserve meaningful backend error codes and field-level validation details. Never expose stack traces, internal infrastructure details, or sensitive server messages directly to end users.

## **10. API caching architecture**

Caching reduces repeated API requests and improves application responsiveness.

Consider a banking dashboard where the user navigates between:

- Account summary.
- Transaction history.
- Dashboard overview.

If all three screens repeatedly fetch the same account data, unnecessary network requests may occur.

### **What is API caching?**

Caching stores previously fetched data so it can be reused.

Common caching approaches:

1. Browser HTTP cache.
2. Service Worker cache.
3. In-memory query cache.
4. Persistent application cache.
5. Backend/CDN cache.

### **TanStack Query caching**

```js
import { useQuery } from "@tanstack/react-query";

function useAccount(accountId) {
  return useQuery({
    queryKey: ["account", accountId],

    queryFn: async () => {
      const response = await httpClient.get(
        `/accounts/${accountId}`
      );

      return response.data;
    },

    staleTime: 60000
  });
}
```

The same query key allows multiple components using the same QueryClient to share cached server data.

### **Cache invalidation after payment**

Suppose the user completes a transfer.

The account balance and transaction history may change.

```js
const queryClient = useQueryClient();

const paymentMutation = useMutation({
  mutationFn: submitPayment,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["accounts"]
    });

    queryClient.invalidateQueries({
      queryKey: ["transactions"]
    });
  }
});
```

### **What is optimistic updating?**

Optimistic updating means changing the UI before the backend confirms the operation.

Example: User marks a notification as read.

```js
const mutation = useMutation({
  mutationFn: markNotificationRead,

  onMutate: async (notificationId) => {
    await queryClient.cancelQueries({
      queryKey: ["notifications"]
    });

    const previousNotifications =
      queryClient.getQueryData(["notifications"]);

    queryClient.setQueryData(
      ["notifications"],
      (old = []) =>
        old.map((notification) =>
          notification.id === notificationId
            ? { ...notification, read: true }
            : notification
        )
    );

    return { previousNotifications };
  },

  onError: (_error, _notificationId, context) => {
    queryClient.setQueryData(
      ["notifications"],
      context.previousNotifications
    );
  },

  onSettled: () => {
    queryClient.invalidateQueries({
      queryKey: ["notifications"]
    });
  }
});
```

### **When should you use optimistic updates?**

Good candidates:

- Mark notification as read.
- Like/unlike.
- Update a simple preference.
- Add or remove a non-critical item.

Use caution with:

- Bank transfers.
- Payments.
- Loan disbursements.
- Financial transactions.
- Irreversible operations.

For financial operations, wait for authoritative backend confirmation before showing a final success state.

## **11. Handling concurrent API requests**

Concurrent API requests are common in enterprise applications.

Consider loading a banking dashboard.

You need:

- Account details.
- Recent transactions.
- Investment portfolio.
- Notifications.

These requests can often execute simultaneously.

### **Approach 1: Promise.all()**

`Promise.all()` runs multiple promises concurrently and resolves when all succeed.

```js
async function loadDashboard() {
  const [
    accounts,
    transactions,
    investments,
    notifications
  ] = await Promise.all([
    httpClient.get("/accounts"),
    httpClient.get("/transactions"),
    httpClient.get("/investments"),
    httpClient.get("/notifications")
  ]);

  return {
    accounts: accounts.data,
    transactions: transactions.data,
    investments: investments.data,
    notifications: notifications.data
  };
}
```

### **How Promise.all works**

**Concurrent dashboard requests**

**loadDashboard()**

**Accounts API**

**Transactions API**

**Investments API**

**Notifications API**

**Promise.all() waits for all to succeed**

**Dashboard receives combined result**

Important: If one promise rejects, `Promise.all()` rejects immediately. Other operations are not automatically cancelled.

### **Approach 2: Promise.allSettled()**

Use it when individual API failures should not prevent displaying other successful results.

```js
async function loadDashboard() {
  const results = await Promise.allSettled([
    httpClient.get("/accounts"),
    httpClient.get("/transactions"),
    httpClient.get("/investments"),
    httpClient.get("/notifications")
  ]);

  return {
    accounts:
      results[0].status === "fulfilled"
        ? results[0].value.data
        : [],

    transactions:
      results[1].status === "fulfilled"
        ? results[1].value.data
        : [],

    investments:
      results[2].status === "fulfilled"
        ? results[2].value.data
        : [],

    notifications:
      results[3].status === "fulfilled"
        ? results[3].value.data
        : []
  };
}
```

In a production dashboard, also expose per-section loading and error states instead of silently replacing every failed result with an empty array.

### **Promise.all vs Promise.allSettled**

| Promise.all                                      | Promise.allSettled                               |
| ------------------------------------------------ | ------------------------------------------------ |
| Rejects if any promise rejects                   | Waits for all promises to settle                 |
| Good for all-or-nothing operations               | Good for independent dashboard sections          |
| Returns fulfilled values in input order          | Returns status and value/reason for each         |
| Does not automatically cancel remaining requests | Does not automatically cancel remaining requests |

### **Approach 3: Promise.race()**

Returns the first promise that settles, whether it fulfills or rejects.

```js
const result = await Promise.race([
  httpClient.get("/accounts"),
  timeoutPromise(5000)
]);
```

`Promise.race()` does not cancel the losing request. Use an AbortController if you need cancellation.

### **Approach 4: Promise.any()**

Returns the first fulfilled promise.

```js
const result = await Promise.any([
  fetchFromPrimaryServer(),
  fetchFromBackupServer()
]);
```

If all promises reject, it throws an `AggregateError`.

Useful for redundant service endpoints, provided duplicate calls are safe and the backend architecture supports this pattern.

## **12. Handling multiple API requests with concurrency limits**

Sometimes you need to call hundreds of APIs.

For example:

- Load 500 customer account records.
- Fetch details for each account.
- Process a batch of reports.
- Retrieve documents for multiple policies.

Launching every request simultaneously can overload the browser, backend, or network.

A concurrency limit controls how many requests run at once.

### **Example using p-limit**

Install:

```bash
npm install p-limit
```

Implementation:

```js
import pLimit from "p-limit";

const limit = pLimit(5);

async function fetchAccountDetails(accountIds) {
  const promises = accountIds.map((id) =>
    limit(async () => {
      const response = await httpClient.get(
        `/accounts/${id}`
      );

      return response.data;
    })
  );

  return Promise.all(promises);
}
```

Here, a maximum of five operations run concurrently.

### **Why use concurrency limits?**

- Avoid backend overload.
- Control request bursts.
- Improve resource management.
- Reduce the risk of rate limiting.
- Provide more predictable performance.

For large datasets, consider whether the backend supports bulk endpoints or pagination. One bulk API is often better than hundreds of individual requests.

## **13. Handling race conditions in API requests**

This is a very common real-world React scenario.

### **Scenario: Search transactions**

Suppose a user searches:

```text
First search:  "pay"
Second search: "payment"
Third search:  "payment received"
```

Three API requests are started.

But responses may arrive in a different order:

```text
Request 1: "pay"               → 3 seconds
Request 2: "payment"           → 2 seconds
Request 3: "payment received"  → 1 second
```

If the first request finishes last, it may overwrite the latest search results.

This is called a race condition.

### **Solution 1: AbortController**

```jsx
import { useEffect, useState } from "react";

function TransactionSearch({ search }) {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function searchTransactions() {
      try {
        const response = await fetch(
          `/api/transactions?search=${encodeURIComponent(search)}`,
          {
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setTransactions(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    searchTransactions();

    return () => controller.abort();
  }, [search]);

  return (
    <ul>
      {transactions.map((transaction) => (
        <li key={transaction.id}>
          {transaction.description}
        </li>
      ))}
    </ul>
  );
}
```

When `search` changes, React cleans up the previous effect and aborts its request.

### **Solution 2: Request ID**

Sometimes an operation cannot be cancelled. In that case, only accept the latest response.

```jsx
import { useEffect, useRef, useState } from "react";

function TransactionSearch({ search }) {
  const requestIdRef = useRef(0);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const requestId = ++requestIdRef.current;

    async function loadTransactions() {
      try {
        const response = await fetch(
          `/api/transactions?search=${encodeURIComponent(search)}`
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        if (requestId === requestIdRef.current) {
          setTransactions(data);
        }
      } catch (error) {
        if (requestId === requestIdRef.current) {
          console.error(error);
        }
      }
    }

    loadTransactions();
  }, [search]);

  return (
    <ul>
      {transactions.map((transaction) => (
        <li key={transaction.id}>
          {transaction.description}
        </li>
      ))}
    </ul>
  );
}
```

### **Solution 3: TanStack Query**

```js
function useTransactions(search) {
  return useQuery({
    queryKey: ["transactions", search],

    queryFn: async ({ signal }) => {
      const response = await httpClient.get(
        "/transactions",
        {
          params: { search },
          signal
        }
      );

      return response.data;
    }
  });
}
```

The query key separates cached results for different searches. TanStack Query also supplies an AbortSignal to the query function.

**Interview answer:** Race conditions occur when multiple asynchronous requests complete in an unexpected order. Use cancellation, request identifiers, or a query library with appropriate query keys to prevent stale results from overwriting current data.

## **14. Debouncing and throttling API requests**

These are common techniques for improving API performance.

### **What is debouncing?**

Debouncing waits until the user stops triggering an event for a specified period before executing a function.

Example:

User types:

```text
p
pa
pay
paym
payme
payment
```

Instead of making six API requests, wait until the user stops typing.

### **Custom useDebounce Hook**

```js
import { useEffect, useState } from "react";

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

Usage:

```jsx
function TransactionSearch() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { data, isPending } = useQuery({
    queryKey: ["transactions", debouncedSearch],

    queryFn: async ({ signal }) => {
      const response = await httpClient.get(
        "/transactions",
        {
          params: { search: debouncedSearch },
          signal
        }
      );

      return response.data;
    },

    enabled: debouncedSearch.length > 0
  });

  return (
    <div>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search transactions"
      />

      {isPending && <p>Searching...</p>}

      {data?.map((item) => (
        <p key={item.id}>{item.description}</p>
      ))}
    </div>
  );
}
```

### **What is throttling?**

Throttling limits how frequently a function can execute.

For example:

- Scroll events.
- Window resize.
- Frequent dashboard refresh triggers.
- Repeated user actions.

### **Debounce vs Throttle**

| Debounce                      | Throttle                         |
| ----------------------------- | -------------------------------- |
| Waits until activity stops    | Executes at controlled intervals |
| Useful for search input       | Useful for scroll and resize     |
| Reduces requests after typing | Limits request frequency         |
| Delays execution              | Allows periodic execution        |

**Senior interview point:** Debouncing controls how frequently requests are initiated. Request cancellation controls obsolete work. They can be used together.

## **15. Handling API request deduplication**

Suppose three components request the same account information:

```text
AccountSummary → GET /accounts/A1
PaymentForm    → GET /accounts/A1
Dashboard      → GET /accounts/A1
```

Without caching or deduplication, three network requests may be sent.

With TanStack Query:

```js
function AccountSummary() {
  const { data } = useQuery({
    queryKey: ["account", "A1"],
    queryFn: fetchAccount
  });

  return <p>{data?.balance}</p>;
}

function PaymentForm() {
  const { data } = useQuery({
    queryKey: ["account", "A1"],
    queryFn: fetchAccount
  });

  return <p>Available: {data?.balance}</p>;
}
```

Both components use the same QueryClient and query key.

TanStack Query can share the same cached query and coordinate an in-flight request instead of independently fetching identical data.

### **Important: Query keys must be correct**

Incorrect:

```text
["account"]
```

This may accidentally identify multiple different accounts as the same query.

Better:

```text
["account", accountId]
```

Also include other inputs that affect the returned data, such as filters, pagination, or tenant identifiers when relevant.

For authenticated applications, ensure cached data cannot leak between users or tenants. Clear or isolate user-specific query caches when the authentication session changes.

## **16. API security best practices**

In banking, insurance, and financial applications, API security is critical.

### **Important security practices**

| Security practice         | Purpose                                                      |
| ------------------------- | ------------------------------------------------------------ |
| HTTPS                     | Encrypt data in transit                                      |
| Secure HttpOnly cookies   | Protect refresh-token confidentiality from JavaScript access |
| SameSite cookie policy    | Helps mitigate cross-site request forgery                    |
| CSRF protection           | Protect cookie-authenticated state-changing requests         |
| CORS configuration        | Controls permitted browser origins                           |
| Input validation          | Reject malformed or unexpected input                         |
| Backend authorization     | Prevent unauthorized resource access                         |
| Rate limiting             | Reduce abuse and excessive traffic                           |
| Idempotency keys          | Prevent duplicate logical operations                         |
| Request correlation IDs   | Trace requests across services                               |
| Token expiry and rotation | Limit exposure from compromised credentials                  |

### **Important interview question: Can frontend authorization be trusted?**

No.

Consider:

```html
{user.role === "admin" && (
  <button>Delete Customer</button>
)}
```

This only controls what the UI displays.

A user can manipulate frontend state or call an API directly.

The backend must validate the user's permission before performing the operation.

### **Should we store tokens in localStorage?**

Long-lived authentication tokens in localStorage are accessible to JavaScript. A successful XSS attack may expose them.

For browser applications, consider an architecture where:

- Access tokens are kept in memory when bearer tokens are required.
- Refresh tokens are held in Secure, HttpOnly cookies.
- Cookies have appropriate SameSite settings.
- CSRF defenses are implemented.
- The backend validates token expiry, revocation, and authorization.

The exact design depends on your identity provider and deployment architecture.

## **17. API integration testing**

A senior React developer should understand how to test API integration.

Important tools:

- Jest or Vitest.
- React Testing Library.
- MSW (Mock Service Worker).
- Playwright or Cypress for end-to-end testing.

### **Example: Mock an API using MSW**

Install:

```bash
npm install -D msw
```

Define a mock handler:

```js
// mocks/handlers.js

import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/accounts", () => {
    return HttpResponse.json([
      {
        id: "A1",
        accountNumber: "XXXX1234",
        balance: 50000
      }
    ]);
  })
];
```

Set up the test server:

```js
// mocks/server.js

import { setupServer } from "msw/node";
import { handlers } from "./handlers";

export const server = setupServer(...handlers);
```

Test setup:

```js
// setupTests.js

import { beforeAll, afterEach, afterAll } from "vitest";
import { server } from "./mocks/server";

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
```

Example component test:

```jsx
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect } from "vitest";
import AccountList from "./AccountList";

describe("AccountList", () => {
  it("displays accounts returned by the API", async () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false
        }
      }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <AccountList />
      </QueryClientProvider>
    );

    expect(await screen.findByText("XXXX1234")).toBeInTheDocument();
  });
});
```

### **What should we test?**

1. Successful API response.
2. Empty API response.
3. Network failure.
4. 401 authentication failure.
5. 403 authorization failure.
6. 500 server error.
7. Request cancellation.
8. Retry behavior.
9. Token refresh.
10. Concurrent requests.
11. Duplicate request handling.
12. Form validation errors.

**Senior interview point:** Mock network boundaries rather than mocking every internal function. MSW lets tests exercise realistic request and response behavior without calling the real backend.

## **18. Complete enterprise API integration architecture**

Here is how the pieces fit together.

## **Enterprise API architecture**

**React Pages and Components**

Dashboard, accounts, payments, transactions

**Custom Hooks / TanStack Query**

Loading, error, cache, query state, mutations

**Feature API Services**

accountService, paymentService, transactionService

**Central HTTP Client**

Axios / Fetch, base URL, headers, timeout

**Request handling**

Access token, correlation ID, request metadata

**Response handling**

401 recovery, errors, retry policy

**Request lifecycle**

Cancellation, timeout, deduplication

**Observability**

Logging, tracing, metrics

**Backend API Gateway / Services**

Authentication, authorization, validation, business logic

### **Recommended responsibilities**

| Concern                 | Recommended location                               |
| ----------------------- | -------------------------------------------------- |
| Base URL and timeout    | HTTP client                                        |
| Common headers          | Request interceptor                                |
| Access token attachment | Authentication layer                               |
| Token refresh           | Authentication/HTTP integration                    |
| Common HTTP errors      | Error normalization layer                          |
| Business API methods    | Feature service                                    |
| Loading and cache       | TanStack Query or RTK Query                        |
| Form validation         | Form layer                                         |
| Request cancellation    | Query function / HTTP client                       |
| Retry policy            | Query configuration or controlled HTTP retry layer |
| Business validation     | Backend and feature UI                             |
| Logging and tracing     | Observability layer                                |

## **19. Common senior React API interview questions**

| Question                                   | Interview-ready answer                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Axios vs Fetch?                            | Axios offers a richer HTTP-client API and built-in interceptors; Fetch is native and lightweight.      |
| What are interceptors?                     | Middleware-like handlers for common request and response processing.                                   |
| How do you handle expired access tokens?   | Attempt a controlled refresh and retry eligible requests once.                                         |
| How do you prevent multiple refresh calls? | Use a shared in-flight refresh promise or request queue.                                               |
| What is request cancellation?              | Stopping supported ongoing asynchronous work using AbortController.                                    |
| How do you prevent stale API results?      | Cancellation, request IDs, or query-key-based data management.                                         |
| What is exponential backoff?               | Increasing delays between retry attempts.                                                              |
| Should every API request be retried?       | No. Consider status, idempotency, and whether the operation is safe to repeat.                         |
| What is an idempotency key?                | A unique identifier that allows the backend to deduplicate repeated logical operations.                |
| What is API caching?                       | Reusing previously fetched data to reduce network requests and improve responsiveness.                 |
| What is cache invalidation?                | Marking cached data as stale after a relevant mutation so it can be refreshed.                         |
| Promise.all vs allSettled?                 | Promise.all rejects on the first rejection; allSettled waits for every operation to settle.            |
| What is a race condition?                  | Multiple asynchronous operations complete in an order that can produce outdated or incorrect UI state. |
| How do you manage 500 concurrent requests? | Prefer bulk/paginated APIs; otherwise use bounded concurrency.                                         |
| How do you test APIs?                      | Use MSW for realistic network mocking and integration tests.                                           |

## **20. Real-world senior developer scenario**

**Interviewer question:**

You are working on an enterprise banking dashboard. Users report the following issues:

1. Sometimes the dashboard shows old account balances.
2. Multiple API requests are made when the access token expires.
3. Search results occasionally show outdated transactions.
4. The application sends too many requests while users type.
5. A payment request sometimes times out, and users click Submit again.
6. The transaction API fails temporarily.

How would you solve these problems?

### **Suggested senior-level solution**

| Problem                      | Solution                                                                  |
| ---------------------------- | ------------------------------------------------------------------------- |
| Old account balances         | Query cache invalidation/refetch after confirmed mutations                |
| Multiple token refresh calls | Shared refresh promise and one-time retry                                 |
| Outdated search results      | AbortController, request IDs, or query keys                               |
| Too many search requests     | Debouncing and caching                                                    |
| Duplicate payment submission | Backend-enforced idempotency keys and payment status reconciliation       |
| Temporary API failure        | Bounded retry with exponential backoff and jitter for eligible operations |

### **How I would explain this in an interview**

"I would first introduce a centralized HTTP client and feature-based API service layer so that common request configuration, authentication, and error handling are implemented consistently.

For server state, I would use TanStack Query or RTK Query to manage caching, loading states, background refetching, and invalidation.

For authentication, I would implement controlled token refresh with a shared in-flight promise to prevent duplicate refresh requests.

For search, I would combine debouncing with request cancellation and query keys to avoid unnecessary requests and stale results.

For payment operations, I would never blindly retry an uncertain POST request. I would use backend-supported idempotency keys and reconcile the transaction status.

Finally, I would add API integration tests with MSW, centralized observability, and appropriate logging to make the architecture reliable and maintainable."

## **21. Final revision checklist**

**Your preparation checklist**

0/17 completed

Understand Axios vs Fetch and HTTP status handling

Create a centralized HTTP client

Build feature-based API service modules

Understand request and response interceptors

Implement controlled token refresh

Prevent duplicate refresh requests

Handle request cancellation using AbortController

Understand exponential backoff and jitter

Use idempotency keys for payment operations

Normalize API errors

Manage API caching and invalidation

Understand Promise.all and Promise.allSettled

Control concurrent request volume

Prevent stale responses and race conditions

Use debouncing and request deduplication

Apply backend authorization and API security

Test API behavior using MSW

Reset checklist

## **22. Key takeaways**

For senior React developer interviews, remember these principles:

1. **Separation of concerns:** Components should not directly manage all HTTP infrastructure.
2. **Centralized HTTP client:** Configure common headers, timeout, authentication, and error behavior once.
3. **Token refresh:** Prevent multiple refresh requests using a shared promise.
4. **Cancellation:** Use AbortController to stop obsolete requests where supported.
5. **Retry:** Use exponential backoff, jitter, and idempotency safeguards.
6. **Caching:** Use TanStack Query or RTK Query for server-state management.
7. **Concurrency:** Use Promise combinators and bounded concurrency appropriately.
8. **Race conditions:** Ensure old API responses cannot overwrite newer results.
9. **Security:** Frontend checks are not a substitute for backend authorization.
10. **Testing:** Test network behavior, failures, cancellation, authentication, and concurrency.

**Next recommended topic:** React Forms Architecture — Controlled vs Uncontrolled Components, React Hook Form, Formik, Yup, Zod, dynamic forms, field arrays, validation strategies, dependent dropdowns, multi-step forms, and enterprise form performance.

