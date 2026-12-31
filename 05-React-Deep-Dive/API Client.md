***API Client.md***

# Build an API Client (Senior React / JavaScript Interview)

As a React Project Lead, you'll often be expected to design an API client that centralises:

- Authentication
- Error handling
- Retry logic
- Request cancellation
- Timeout handling
- Logging
- Response transformation

Enterprise API engineering discussions frequently emphasise API gateways, retries, throttling, and API-first architectures. [06-API-Gateway-Design.md](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2023/Propeller%20group%204/Propeller_Team4/L-D/cloud-native-design/06-API-Gateway-Design.md?web=1&EntityRepresentationId=1ac0b9c6-1695-470a-bb07-481fc3ddee67) describes JWT validation, rate limiting and gateway patterns, while [Cloud_Architecture_Design_Patterns_Session.md](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2024/Documents/Cloud_Architecture_Design_Patterns_Session.md?web=1&EntityRepresentationId=fa554f0b-34fb-4d58-a0b6-442320be70a8) lists retry and throttling patterns commonly used in scalable systems. citeturn54search74turn54search84

---

# Architecture

```text
React Component
      │
      ▼
API Service Layer
      │
      ▼
API Client
      │
      ▼
Interceptors
      │
      ▼
Fetch / Axios
      │
      ▼
Backend API
```

---

# Folder Structure

```text
src/
 ├── api/
 │   ├── apiClient.ts
 │   ├── interceptors.ts
 │   ├── auth.ts
 │   └── endpoints.ts
 │
 ├── services/
 │   └── userService.ts
 │
 └── pages/
```

---

# API Client Using Fetch

## apiClient.ts

```ts
type RequestOptions = RequestInit & {
  timeout?: number;
};

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { timeout = 5000, ...fetchOptions } = options;

    const controller = new AbortController();

    const timer = setTimeout(() => {
      controller.abort();
    }, timeout);

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...fetchOptions,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...fetchOptions.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  get<T>(url: string) {
    return this.request<T>(url);
  }

  post<T>(url: string, body: unknown) {
    return this.request<T>(url, {
      method: "POST",
      body: JSON.stringify(body),
    });
  }

  put<T>(url: string, body: unknown) {
    return this.request<T>(url, {
      method: "PUT",
      body: JSON.stringify(body),
    });
  }

  delete<T>(url: string) {
    return this.request<T>(url, {
      method: "DELETE",
    });
  }
}

export const api = new ApiClient("https://api.example.com");
```

Reusable API wrappers and centralised client structures are widely used to keep network logic in one place. citeturn54search62turn54search63

---

# Authentication Interceptor

```ts
function getAuthToken() {
  return localStorage.getItem("token");
}
```

```ts
headers: {
  Authorization:
    `Bearer ${getAuthToken()}`,
  "Content-Type":
    "application/json"
}
```

API gateway and API-first patterns commonly rely on JWT-based authentication. [06-API-Gateway-Design.md](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2023/Propeller%20group%204/Propeller_Team4/L-D/cloud-native-design/06-API-Gateway-Design.md?web=1&EntityRepresentationId=1ac0b9c6-1695-470a-bb07-481fc3ddee67) references JWT validation at the gateway layer. citeturn54search74

---

# Retry Logic

```ts
async function retryRequest(fn, retries = 3) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries) {
        throw error;
      }
    }
  }
}
```

Retry is a recognised cloud design pattern and commonly appears in production API clients. [Cloud_Architecture_Design_Patterns_Session.md](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2024/Documents/Cloud_Architecture_Design_Patterns_Session.md?web=1&EntityRepresentationId=fa554f0b-34fb-4d58-a0b6-442320be70a8) explicitly lists a Retry Pattern. citeturn54search84

---

# Service Layer

## userService.ts

```ts
import { api } from "./apiClient";

export const userService = {
  getUsers() {
    return api.get("/users");
  },

  getUser(id) {
    return api.get(`/users/${id}`);
  },

  createUser(data) {
    return api.post("/users", data);
  },
};
```

---

# React Usage

```tsx
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userService.getUsers().then(setUsers);
  }, []);

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

---

# Type-Safe Version

```ts
interface User {
  id: number;
  name: string;
  email: string;
}

const users = await api.get<User[]>("/users");
```

Type-safe API clients are commonly recommended for large React applications to improve maintainability and catch errors earlier. citeturn54search67turn54search64

---

# Production Features

### Request Cancellation

```ts
const controller = new AbortController();

api.get("/users", {
  signal: controller.signal,
});

controller.abort();
```

### Request Queue

```text
Limit concurrent requests
```

### Response Cache

```text
Cache GET calls
```

### Token Refresh

```text
401
 ↓
refresh token
 ↓
retry request
```

### Rate Limiting

```text
Retry-After Header
```

API testing discussions within the organisation also mention validation of authentication, response codes, and rate-limit handling. API Testing With SASVA highlights these validation areas. citeturn54search78

---

# Senior Interview Answer

> I would build a centralised API client that wraps Fetch/Axios and provides a consistent interface for GET, POST, PUT and DELETE operations. The client should support authentication, timeout handling, retries, cancellation, error normalisation, logging, and response transformation. Business services would consume the API client rather than calling Fetch directly, keeping components clean and making the architecture scalable and testable. [\[react.wiki\]](https://react.wiki/api/production-api-client/), [\[dev.to\]](https://dev.to/ajmal_hasan/api-wrappers-using-axios-fetch-55dl)

This is the approach typically expected in a **Senior React / Frontend Architect machine coding interview**.

# **API Client – Senior React / JavaScript Interview Review**

Your notes have a good structure and cover the right production concerns. However, **the current implementation is a starting point, not yet production-ready**. A senior developer should be able to explain the failure cases and design trade-offs behind each feature.

## **1. Important issues to correct**

| Area                 | Current issue                                                                        | Recommended improvement                                                           |
| -------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Request cancellation | Your internal `AbortController` overrides the caller's `signal`.                     | Support both caller cancellation and timeout cancellation.                        |
| Timeout              | Timeout currently appears as a generic abort error.                                  | Distinguish timeout from user cancellation.                                       |
| Headers              | Spreading `fetchOptions.headers` may not correctly merge every `HeadersInit` format. | Use the `Headers` API.                                                            |
| Authentication       | `localStorage` token storage can expose tokens to JavaScript.                        | Prefer secure, HttpOnly cookies where the backend supports cookie-based sessions. |
| Retry                | Retries every error without checking its type.                                       | Retry only appropriate transient failures and safe operations.                    |
| Response parsing     | `response.json()` fails for empty responses such as HTTP 204.                        | Handle empty responses and content types.                                         |
| Error handling       | `new Error("HTTP 500")` loses useful response information.                           | Create a structured API error.                                                    |
| Type safety          | `api.get<User[]>()` does not validate actual JSON.                                   | Use runtime validation when the data boundary requires it.                        |

### **Most important bug: cancellation**

Your implementation does this:

```typescript
const controller = new AbortController();

const response = await fetch(url, {
  ...fetchOptions,
  signal: controller.signal,
});
```

Even if the caller supplies:

```typescript
api.get("/users", {
  signal: externalController.signal,
});
```

the internal signal replaces it. Therefore, the caller cannot cancel the request.

A good API client must support both:

- **Caller cancellation:** The user navigates away or changes the search.
- **Timeout cancellation:** The request takes longer than the allowed duration.

## **2. Improved API client implementation**

Here is a stronger TypeScript foundation. It includes caller cancellation, timeout handling, normalized errors, HTTP status handling, and response parsing.

```typescript

// apiClient.ts

type ApiRequestOptions = Omit<RequestInit, "signal"> & {
  timeout?: number;
  signal?: AbortSignal;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

class ApiClient {
  constructor(private readonly baseUrl: string) {}

  async request<T>(
    endpoint: string,
    options: ApiRequestOptions = {}
  ): Promise<T> {
    const {
      timeout = 10_000,
      signal: callerSignal,
      headers: requestHeaders,
      ...fetchOptions
    } = options;

    const timeoutController = new AbortController();
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      timeoutController.abort();
    }, timeout);

    // Combines caller cancellation and timeout cancellation.
    const signal = callerSignal
      ? AbortSignal.any([callerSignal, timeoutController.signal])
      : timeoutController.signal;

    const headers = new Headers(requestHeaders);

    if (fetchOptions.body && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    try {
      const response = await fetch(
        `${this.baseUrl.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`,
        {
          ...fetchOptions,
          headers,
          signal,
          credentials: "include",
        }
      );

      const contentType = response.headers.get("content-type") ?? "";

      let data: unknown = null;

      if (response.status !== 204) {
        if (contentType.includes("application/json")) {
          data = await response.json();
        } else {
          data = await response.text();
        }
      }

      if (!response.ok) {
        throw new ApiError(
          `Request failed with status ${response.status}`,
          response.status,
          data
        );
      }

      return data as T;
    } catch (error) {
      if (timedOut) {
        throw new Error("Request timed out");
      }

      if (callerSignal?.aborted) {
        throw error;
      }

      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  get<T>(url: string, options: ApiRequestOptions = {}) {
    return this.request<T>(url, {
      ...options,
      method: "GET",
    });
  }

  post<T>(
    url: string,
    body: unknown,
    options: ApiRequestOptions = {}
  ) {
    return this.request<T>(url, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
    });
  }

  put<T>(
    url: string,
    body: unknown,
    options: ApiRequestOptions = {}
  ) {
    return this.request<T>(url, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
    });
  }

  delete<T>(url: string, options: ApiRequestOptions = {}) {
    return this.request<T>(url, {
      ...options,
      method: "DELETE",
    });
  }
}

export const api = new ApiClient("/api");

```

**Important implementation notes:**

- `AbortSignal.any()` is supported in modern browsers. If your application supports older browsers, provide a compatible signal-combining utility.
- `credentials: "include"` is appropriate for cookie-based authentication when the backend and CORS configuration support it. It is not mandatory for every API.
- This example is a foundation. A production client should also normalize network errors, validate response schemas where appropriate, and handle authentication failures consistently.
- The `as T` assertion is compile-time only. It does not prove that the server returned a valid `T`.

## **3. Retry logic: a common senior-level interview trap**

Your original retry function retries every error:

```typescript
async function retryRequest(fn, retries = 3) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries) throw error;
    }
  }
}
```

This can be dangerous.

For example, suppose a user submits a payment request. The backend processes it successfully, but the network connection drops before the browser receives the response. Retrying blindly could execute the operation twice.

A safer retry policy considers:

- Network failures and temporary server errors.
- HTTP `429` and its `Retry-After` header.
- HTTP `503` and other transient failures.
- Exponential backoff with jitter.
- A maximum retry count.
- Whether the operation is safe to retry.

Example backoff calculation:

```typescript
function getRetryDelay(attempt: number) {
  const baseDelay = 500;
  const maxDelay = 10_000;

  const exponentialDelay = Math.min(
    baseDelay * 2 ** attempt,
    maxDelay
  );

  const jitter = Math.random() * 300;

  return exponentialDelay + jitter;
}
```

**Senior-level rule:** Do not automatically retry non-idempotent operations such as payment creation unless the backend supports an idempotency key and guarantees duplicate protection.

## **4. Authentication and token refresh**

Your current example reads a token from `localStorage`:

```typescript
function getAuthToken() {
  return localStorage.getItem("token");
}
```

This is easy to demonstrate, but JavaScript-accessible storage means an XSS vulnerability could expose the token.

For browser applications, consider a backend-managed session using a cookie configured with:

- `HttpOnly`
- `Secure`
- An appropriate `SameSite` policy

The backend must still validate the session and authorize every protected operation.

For token-based authentication, a robust refresh flow looks like this:

```plaintext

API request
    |
    v
401 Unauthorized
    |
    v
Refresh token/session
    |
    v
Refresh successful?
    |
   / \
 Yes  No
  |    |
Retry  Clear session
once   and redirect

```

A production implementation should also prevent multiple simultaneous requests from triggering multiple refresh operations. This is often called **single-flight token refresh**.

## **5. Service layer**

Keep endpoint-specific business operations outside the API client.

```typescript

// userService.ts

import { api } from "./apiClient";

export interface User {
  id: number;
  name: string;
  email: string;
}

export const userService = {
  getUsers(signal?: AbortSignal) {
    return api.get<User[]>("/users", { signal });
  },

  getUser(id: number, signal?: AbortSignal) {
    return api.get<User>(`/users/${id}`, { signal });
  },

  createUser(user: Omit<User, "id">) {
    return api.post<User>("/users", user);
  },
};

```

This gives you three clear responsibilities:

| Layer           | Responsibility                                      |
| --------------- | --------------------------------------------------- |
| React component | UI, loading state, user interactions                |
| Service layer   | Business-specific API operations                    |
| API client      | HTTP, authentication, timeout, errors, cancellation |

## **6. React component usage**

The component can pass an `AbortSignal` to the service:

```typescript

import { useEffect, useState } from "react";
import { userService, User } from "./userService";

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        setLoading(true);
        setError(null);

        const result = await userService.getUsers(
          controller.signal
        );

        setUsers(result);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load users"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

```

Remember: React Strict Mode may run an extra effect setup and cleanup cycle in development. Do not assume an empty dependency array guarantees exactly one network request.

For larger applications, consider **TanStack Query** or **RTK Query** for server-state caching, deduplication, background refetching and mutation management. You do not need to build all those features into your own API client.

## **7. Production features to understand**

| Feature                 | What a senior developer should explain                                                 |
| ----------------------- | -------------------------------------------------------------------------------------- |
| Request cancellation    | Abort requests when a component unmounts or a newer search replaces an older one.      |
| Timeout                 | Prevent requests from waiting indefinitely.                                            |
| Retry                   | Retry transient failures, not every failure.                                           |
| Request queue           | Limit concurrency when the application needs controlled request throughput.            |
| Response cache          | Cache GET responses with clear expiry and invalidation rules.                          |
| Token refresh           | Refresh credentials safely and coordinate concurrent 401 responses.                    |
| Rate limiting           | Respect server throttling and `Retry-After`.                                           |
| Logging                 | Capture request IDs, duration and status without logging tokens or sensitive payloads. |
| Response transformation | Normalize server responses at a defined boundary.                                      |

## **8. Senior-level scenario questions**

These are more revealing than asking only how to write `fetch()`.

**Interview practice**

8/8 revealed

**Q1. Two search requests are sent. The older request finishes last. What should happen?**

**EXPECTED ANSWER**

The UI should show the latest search result, not the stale response. Abort the previous request where possible and/or use a request sequence ID to ignore stale results.

Hide answer

**Q2. The user clicks Submit twice. How do you prevent duplicate backend operations?**

**EXPECTED ANSWER**

Disable or guard duplicate UI submissions, but also enforce idempotency on the backend. Use an idempotency key for operations such as creating an order.

Hide answer

**Q3. The server processes a POST request, but the browser receives a network error. Should the client retry?**

**EXPECTED ANSWER**

Not blindly. The operation may already have succeeded. Use a backend-supported idempotency key and an operation-status lookup where appropriate.

Hide answer

**Q4. Five API calls return 401 simultaneously. How do you refresh the token?**

**EXPECTED ANSWER**

Use a shared in-flight refresh promise so all requests await one refresh operation. Retry each eligible request once, and handle refresh failure centrally.

Hide answer

**Q5. The component unmounts while an API request is running. What happens?**

**EXPECTED ANSWER**

Abort the request using AbortController and avoid updating state after cancellation.

Hide answer

**Q6. The API returns HTTP 204. Why might response.json() fail?**

**EXPECTED ANSWER**

A 204 response has no response body. The client must handle empty responses instead of always parsing JSON.

Hide answer

**Q7. The API returns HTTP 429. What should the client do?**

**EXPECTED ANSWER**

Respect Retry-After when supplied, apply a bounded retry policy, and avoid overwhelming the server.

Hide answer

**Q8. TypeScript says the API response is User[]. Is the response guaranteed to be valid?**

**EXPECTED ANSWER**

No. TypeScript types are erased at runtime. Validate untrusted API data with a runtime schema validator when necessary.

Hide answer

Hide all

## **9. Improved senior interview answer**

You can use this as your final interview response:

> I would design a centralized API client that separates HTTP communication from business services and React components.
>
> The API client would provide common functionality such as authentication, request and response handling, timeout management, cancellation, normalized errors, logging and controlled retry policies.
>
> I would keep endpoint-specific operations in service modules and let React components consume those services through custom hooks or a server-state library such as TanStack Query.
>
> For production, I would also consider token refresh coordination, request deduplication, caching, rate limiting and runtime response validation.
>
> Most importantly, I would ensure that retries are safe, duplicate operations are protected through backend idempotency, and authorization is always enforced by the backend.

**My recommendation:** Keep your original notes, but replace the API client implementation and retry section with the improved versions. The most important senior-level distinction is that a centralized API client is not just a wrapper around `fetch`; it is a carefully designed boundary for handling unreliable networks, security, concurrency and backend failures.
