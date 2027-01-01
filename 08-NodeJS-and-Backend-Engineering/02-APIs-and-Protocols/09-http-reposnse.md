Your notes cover the fundamentals of **HTTP responses, status codes, HTTP methods, and the JavaScript Fetch API** correctly. These are essential topics for senior React and Node.js interviews.

I would make a few technical corrections and add some important real-world scenarios.

# **1. Important corrections to your notes**

| Topic                     | Correction / clarification                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| HTTP response status line | HTTP/2 and HTTP/3 use different wire formats; the textual status line shown is HTTP/1.1.                      |
| `200 OK`                  | Can be used for GET, PUT, PATCH, and POST depending on the operation.                                         |
| `201 Created`             | Ideally include a `Location` header identifying the created resource.                                         |
| `204 No Content`          | Must not contain a response body.                                                                             |
| `304 Not Modified`        | Used for conditional requests; the client reuses its cached representation.                                   |
| `401 Unauthorized`        | Means authentication is required or has failed, not simply lack of permissions.                               |
| `403 Forbidden`           | The server refuses the request, commonly because permission is insufficient.                                  |
| `422`                     | Useful for semantic validation errors, although API conventions vary.                                         |
| `PUT`                     | Idempotent by intended effect; it does not necessarily mean every field must be replaced in every API design. |
| `PATCH`                   | Not inherently idempotent. It depends on the patch operation.                                                 |
| `DELETE`                  | Idempotent in intended effect, even if subsequent requests return different status codes.                     |
| `OPTIONS`                 | Used to discover communication options; browsers also use it for CORS preflight.                              |

One important distinction: HTTP status codes describe the HTTP-level result. A `200` response can still contain a business-level failure if the API uses an unsuitable response contract.

# **2. HTTP status codes you should additionally know**

These are especially useful in senior interviews.

| Status | Meaning                | Real-world scenario                   |
| ------ | ---------------------- | ------------------------------------- |
| 202    | Accepted               | Background export job submitted       |
| 206    | Partial Content        | Downloading a file in ranges          |
| 301    | Moved Permanently      | Permanent URL redirect                |
| 302    | Found                  | Temporary redirect                    |
| 307    | Temporary Redirect     | Preserves HTTP method                 |
| 308    | Permanent Redirect     | Preserves HTTP method                 |
| 304    | Not Modified           | Cached resource remains valid         |
| 400    | Bad Request            | Invalid request structure             |
| 401    | Unauthorized           | Invalid or expired authentication     |
| 403    | Forbidden              | Insufficient permissions              |
| 404    | Not Found              | Resource unavailable                  |
| 405    | Method Not Allowed     | POST not supported on endpoint        |
| 409    | Conflict               | Duplicate operation or state conflict |
| 412    | Precondition Failed    | ETag / If-Match mismatch              |
| 413    | Content Too Large      | Upload exceeds limit                  |
| 415    | Unsupported Media Type | Unsupported request content type      |
| 416    | Range Not Satisfiable  | Invalid byte range                    |
| 422    | Unprocessable Content  | Business validation failure           |
| 429    | Too Many Requests      | Rate limit exceeded                   |
| 500    | Internal Server Error  | Unexpected backend failure            |
| 502    | Bad Gateway            | Invalid upstream response             |
| 503    | Service Unavailable    | Temporarily unavailable               |
| 504    | Gateway Timeout        | Upstream service timeout              |

# **3. Important Fetch API behavior**

This is one of the most frequently tested React interview topics.

`fetch()`**&#x20;does not reject its Promise just because the server returns HTTP 400 or 500.**

Example:

```javascript
const response = await fetch("/api/users");

console.log(response.status); // 500
console.log(response.ok); // false
```

The Promise normally resolves with a `Response` object.

It rejects for network-level failures, aborts, and certain request errors.

### **Common interview trap: response.json()**

Consider:

```javascript
const response = await fetch("/api/users");

const data = await response.json();
```

What happens if the server returns:

```http
HTTP/1.1 204 No Content
```

`response.json()` rejects because there is no JSON body to parse.

A safer helper:

```javascript
async function parseResponse(response) {
  if (response.status === 204 || response.status === 205) {
    return null;
  }

  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}
```

# **4. Improve your practical Fetch implementation**

Your example has one important issue: it consumes the error response body and then throws an error, which is fine for that path, but it loses useful status information and doesn't provide a consistent error contract.

A reusable API helper is better.

```javascript
class ApiError extends Error {
  constructor(message, status, data) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const contentType = response.headers.get("content-type") || "";

  let data = null;

  if (response.status !== 204 && response.status !== 205) {
    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      data = await response.text();
    }
  }

  if (!response.ok) {
    throw new ApiError(
      data?.message || `HTTP ${response.status}`,
      response.status,
      data,
    );
  }

  return data;
}
```

Usage:

```javascript
async function updateUserRole(userId, newRole) {
  try {
    return await apiRequest(`/api/v1/users/${userId}`, {
      method: "PATCH",
      body: JSON.stringify({
        role: newRole,
      }),
    });
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) {
        console.log("Authentication required");
      } else if (error.status === 403) {
        console.log("Permission denied");
      } else if (error.status === 422) {
        console.log("Validation failed");
      }
    }

    throw error;
  }
}
```

Production considerations: handle malformed JSON, timeouts, cancellation, authentication refresh, and requests that should not have a JSON content type. Also avoid automatically retrying every failed request.

# **5. Important Response object concepts**

| Property / method        | What it does                           |
| ------------------------ | -------------------------------------- |
| `response.ok`            | True for status 200–299                |
| `response.status`        | Numeric HTTP status                    |
| `response.statusText`    | Status description, which may be empty |
| `response.headers`       | Response metadata                      |
| `response.body`          | ReadableStream                         |
| `response.bodyUsed`      | Whether body has been consumed         |
| `response.json()`        | Reads and parses JSON                  |
| `response.text()`        | Reads text                             |
| `response.blob()`        | Reads binary data                      |
| `response.arrayBuffer()` | Reads raw bytes                        |
| `response.formData()`    | Parses form data                       |

### **Can you read a response body twice?**

No, not normally.

```javascript
const response = await fetch("/api/users");

const data1 = await response.json();

const data2 = await response.json(); // Error
```

You can use `clone()` before consuming the body:

```javascript
const response = await fetch("/api/users");

const clonedResponse = response.clone();

const data = await response.json();
const text = await clonedResponse.text();
```

This is useful for logging and debugging, but cloning a large response can increase memory consumption.

# **6. Senior React interview scenarios**

Try answering these without looking at the explanations.

**Interview practice**

9/10 revealed

**1. API returns 204, but your React code calls response.json(). What happens?**

**ANSWER**

The JSON parsing operation rejects because the response has no body. Check for 204/205 before parsing.

Hide answer

**2. API returns 500. Does fetch() enter the catch block?**

**ANSWER**

Not simply because of HTTP 500. Fetch normally resolves with response.ok=false. Explicitly check response.ok.

Hide answer

**3. Two users update the same profile simultaneously. Which HTTP headers help?**

**ANSWER**

ETag and If-Match. The server rejects a stale update with 412 Precondition Failed.

Hide answer

**4. An API returns 401. Should every request automatically retry?**

**ANSWER**

No. Refresh authentication where appropriate, exclude the refresh endpoint itself, and retry the original request at most once.

Hide answer

**5. An API returns 429. What should the frontend do?**

**ANSWER**

Respect Retry-After, apply bounded retries where appropriate, and communicate the delay to the user.

Hide answer

**6. The response is 200 but contains HTML instead of JSON. What happens?**

**ANSWER**

response.json() rejects with a parsing error. Inspect Content-Type and handle unexpected response formats.

Hide answer

**7. The user changes search input from React to Redux. React receives the React response last. What is the solution?**

**ANSWER**

Use AbortController or a request identifier to prevent stale results from updating the current UI.

Hide answer

**8. A POST request times out. Can the client safely repeat it?**

**ANSWER**

Not automatically. The server may have processed it. Use the same idempotency key for retries of the same logical operation.

Hide answer

**9. Can response.body be consumed multiple times?**

**ANSWER**

No. It is a stream. Clone the Response before consuming it if a second independent read is needed.

Hide answer

**10. What is the difference between 401 and 403?**

Reveal answer

# **7. Final interview takeaway**

Remember these five distinctions:

1. **HTTP status vs Fetch error:** HTTP 500 does not automatically reject `fetch()`.
2. **Response body vs response stream:** A body is normally consumed only once.
3. **Authentication vs authorization:** 401 and 403 represent different problems.
4. **Idempotency vs retries:** A retry is safe only when the operation's semantics allow it.
5. **HTTP caching vs application caching:** ETag/Cache-Control and Redis solve related but different caching problems.

The next valuable exercise is to implement a reusable React API client with typed responses, centralized error handling, token refresh, AbortController, 204 handling, and safe retries.

# **Reusable React + TypeScript API Client**

We'll build a reusable API client suitable for a senior-level React application.

It will support:

1. Typed request and response data.
2. Centralized HTTP and network error handling.
3. Automatic access-token refresh.
4. `AbortController` cancellation.
5. Correct handling of `204 No Content` and `205 Reset Content`.
6. Safe retries with exponential backoff and jitter.
7. Protection against infinite refresh/retry loops.
8. Shared refresh requests to prevent multiple simultaneous refresh calls.
9. Request timeouts.
10. React integration using a custom hook.

## **1. Architecture**

**React Components**

Dashboard, Users, Orders, Transactions

**useApi / useQuery hooks**

Loading, data, error, cancellation

**Reusable API Client**

Authentication

Token refresh

Retry engine

Backoff + jitter

Timeout

AbortController

Error handler

Typed API errors

**Backend API**

Node.js / Express / REST

## **2. Project structure**

```plaintext
src/
├── api/
│   ├── api-client.ts
│   ├── api-error.ts
│   ├── auth-manager.ts
│   ├── retry.ts
│   ├── types.ts
│   └── endpoints/
│       └── user-api.ts
│
├── hooks/
│   └── use-api.ts
│
├── components/
│   └── UserProfile.tsx
│
└── App.tsx
```

We'll use an access token held in memory and a refresh token held in an `HttpOnly`, `Secure` cookie. The browser sends the cookie automatically using `credentials: "include"`.

For production, a Backend-for-Frontend (BFF) is a strong option because the browser does not need direct access to provider refresh tokens.

## **3. Define TypeScript types**

`api/types.ts`

```typescript
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiRequestOptions extends Omit<
  RequestInit,
  "method" | "body"
> {
  method?: HttpMethod;

  body?: unknown;

  timeout?: number;

  retries?: number;

  retryDelay?: number;

  // Override automatic retry behavior.
  retryable?: boolean;

  // Allow explicit idempotency for operations such as POST.
  idempotencyKey?: string;
}

export interface ApiErrorBody {
  code?: string;
  message?: string;
  details?: unknown;
}

export interface ApiSuccess<T> {
  data: T;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
```

Notice that `body` is `unknown`, not `any`. This encourages safe serialization and keeps the API client flexible.

## **4. Centralized API error class**

`api/api-error.ts`

```typescript
export type ApiErrorType =
  | "HTTP"
  | "NETWORK"
  | "TIMEOUT"
  | "ABORT"
  | "PARSE"
  | "AUTH";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly type: ApiErrorType,
    public readonly status?: number,
    public readonly code?: string,
    public readonly details?: unknown,
  ) {
    super(message);

    this.name = "ApiError";
  }
}
```

Why create a custom error?

Instead of checking different error shapes throughout React components:

```typescript
if (error.status === 401) {
  // ...
}
```

We can consistently inspect:

```typescript
error instanceof ApiError;
error.type;
error.status;
error.code;
```

This makes centralized error handling easier.

## **5. Authentication manager**

`api/auth-manager.ts`

The authentication manager handles:

- In-memory access token.
- Single-flight token refresh.
- Logout on refresh failure.
- Refresh request cancellation.
- Prevention of refresh loops.

```typescript
let accessToken: string | null = null;

let refreshPromise: Promise<string> | null = null;

export function getAccessToken() {
  return accessToken;
}

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function clearAuth() {
  accessToken = null;
}

interface RefreshResponse {
  accessToken: string;
}

export async function refreshAccessToken(): Promise<string> {
  // Reuse an existing refresh operation.
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const response = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Session refresh failed");
    }

    const result: RefreshResponse = await response.json();

    setAccessToken(result.accessToken);

    return result.accessToken;
  })();

  try {
    return await refreshPromise;
  } catch (error) {
    clearAuth();
    throw error;
  } finally {
    refreshPromise = null;
  }
}
```

**Why&#x20;**`refreshPromise`**?**

Imagine five API calls return 401 simultaneously.

Without single-flight:

```plaintext
Request A → Refresh
Request B → Refresh
Request C → Refresh
Request D → Refresh
Request E → Refresh
```

With single-flight:

```plaintext
Request A ─┐
Request B ─┤
Request C ─┼── One refresh operation
Request D ─┤
Request E ─┘
```

All requests wait for the same Promise.

Note: this coordinates refresh requests within one JavaScript runtime/tab. Multiple tabs require additional coordination, and the backend must enforce refresh-token rotation safely.

## **6. Build the reusable API client**

`api/api-client.ts`

This is the central implementation. It handles HTTP requests, response parsing, refresh, cancellation, timeout, and retries.

**Retry policy used here:**

- GET, HEAD, OPTIONS: retry eligible transient failures.
- POST: retry only when an idempotency key is supplied.
- PUT and DELETE: require explicit retry opt-in.
- PATCH: no automatic retry by default.
- Never retry an aborted request.
- Never retry a failed authentication refresh indefinitely.

```typescript
import { ApiError } from "./api-error";

import { getAccessToken, refreshAccessToken } from "./auth-manager";

import type { ApiRequestOptions, HttpMethod } from "./types";

const RETRYABLE_STATUSES = [408, 425, 429, 500, 502, 503, 504];

const NO_BODY_STATUSES = [204, 205, 304];

function canRetry(method: HttpMethod, options: ApiRequestOptions): boolean {
  if (options.retryable === false) {
    return false;
  }

  if (options.retryable === true) {
    return true;
  }

  if (["GET", "HEAD", "OPTIONS"].includes(method)) {
    return true;
  }

  if (method === "POST") {
    return Boolean(options.idempotencyKey);
  }

  // PUT and DELETE are opt-in because actual
  // application semantics must be verified.
  return false;
}

function getRetryDelay(
  attempt: number,
  baseDelay: number,
  response?: Response,
): number {
  const retryAfter = response?.headers.get("Retry-After");

  if (retryAfter) {
    const seconds = Number(retryAfter);

    if (Number.isFinite(seconds)) {
      return Math.min(seconds * 1000, 30000);
    }

    const date = Date.parse(retryAfter);

    if (!Number.isNaN(date)) {
      return Math.min(Math.max(date - Date.now(), 0), 30000);
    }
  }

  const exponential = Math.min(baseDelay * 2 ** attempt, 10000);

  // Equal random jitter between 0 and 300 ms.
  return exponential + Math.random() * 300;
}

function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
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
      once: true,
    });
  });
}

async function parseResponse(response: Response): Promise<unknown> {
  if (NO_BODY_STATUSES.includes(response.status)) {
    return null;
  }

  const contentType = response.headers.get("content-type") ?? "";

  try {
    if (contentType.includes("application/json")) {
      return await response.json();
    }

    return await response.text();
  } catch {
    throw new ApiError(
      "Unable to parse server response",
      "PARSE",
      response.status,
    );
  }
}

function createRequestBody(body: unknown): BodyInit | undefined {
  if (body === undefined || body === null) {
    return undefined;
  }

  if (
    body instanceof FormData ||
    body instanceof Blob ||
    body instanceof URLSearchParams ||
    typeof body === "string"
  ) {
    return body;
  }

  return JSON.stringify(body);
}

function createHeaders(options: ApiRequestOptions): Headers {
  const headers = new Headers(options.headers);

  if (
    options.body !== undefined &&
    options.body !== null &&
    !(options.body instanceof FormData) &&
    !(options.body instanceof Blob) &&
    !(options.body instanceof URLSearchParams) &&
    typeof options.body !== "string"
  ) {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
  }

  if (options.idempotencyKey) {
    headers.set("Idempotency-Key", options.idempotencyKey);
  }

  const token = getAccessToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
}

async function executeRequest(
  url: string,
  options: ApiRequestOptions,
  method: HttpMethod,
  body: BodyInit | undefined,
  headers: Headers,
  alreadyRefreshed: boolean,
): Promise<unknown> {
  const controller = new AbortController();

  let timedOut = false;

  const externalSignal = options.signal;

  const onExternalAbort = () => controller.abort();

  if (externalSignal?.aborted) {
    controller.abort();
  } else {
    externalSignal?.addEventListener("abort", onExternalAbort, { once: true });
  }

  const timeout = options.timeout ?? 15000;

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeout);

  try {
    const response = await fetch(url, {
      ...options,
      method,
      body,
      headers,
      credentials: options.credentials ?? "include",
      signal: controller.signal,
    });

    // Refresh authentication only once.
    if (
      response.status === 401 &&
      !alreadyRefreshed &&
      url !== "/api/auth/refresh"
    ) {
      await refreshAccessToken();

      return executeRequest(
        url,
        options,
        method,
        body,
        createHeaders(options),
        true,
      );
    }

    const data = await parseResponse(response);

    if (!response.ok) {
      const errorData =
        typeof data === "object" && data !== null
          ? (data as Record<string, unknown>)
          : {};

      throw new ApiError(
        String(errorData.message ?? `HTTP ${response.status}`),
        "HTTP",
        response.status,
        typeof errorData.code === "string" ? errorData.code : undefined,
        errorData.details,
      );
    }

    return data;
  } catch (error) {
    if (timedOut) {
      throw new ApiError("Request timed out", "TIMEOUT");
    }

    if (externalSignal?.aborted) {
      throw new ApiError("Request was cancelled", "ABORT");
    }

    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError("Request was aborted", "ABORT");
    }

    if (error instanceof TypeError) {
      throw new ApiError("Network error. Check your connection.", "NETWORK");
    }

    throw error;
  } finally {
    clearTimeout(timer);

    externalSignal?.removeEventListener("abort", onExternalAbort);
  }
}

export async function request<T>(
  url: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const method = options.method ?? "GET";
  const retries = Math.max(0, options.retries ?? 2);
  const retryDelay = options.retryDelay ?? 500;

  const body = createRequestBody(options.body);

  const headers = createHeaders(options);

  const shouldRetry = canRetry(method, options);

  let attempt = 0;

  while (true) {
    try {
      return (await executeRequest(
        url,
        options,
        method,
        body,
        headers,
        false,
      )) as T;
    } catch (error) {
      if (error instanceof ApiError && error.type === "ABORT") {
        throw error;
      }

      if (options.signal?.aborted || !shouldRetry || attempt >= retries) {
        throw error;
      }

      const retryable =
        error instanceof ApiError &&
        (error.type === "NETWORK" ||
          error.type === "TIMEOUT" ||
          (error.type === "HTTP" &&
            RETRYABLE_STATUSES.includes(error.status ?? 0)));

      if (!retryable) {
        throw error;
      }

      const delay = getRetryDelay(attempt, retryDelay);

      await sleep(delay, options.signal);

      attempt++;
    }
  }
}
```

A few deliberate choices in this implementation:

- The body is serialized once so it can be replayed on retries.
- A 401 refresh is separate from the ordinary retry counter.
- A request is retried only when its method and options allow it.
- A timeout is distinguished from an external cancellation.
- `Retry-After` is respected for rate limiting and temporary server failures.

**Production hardening note:** The code is a teaching implementation. For production, also consider refresh endpoint failure handling, auth-state notification, URL normalization, request-size limits, structured logging, and bounded total request deadlines. For streaming uploads or non-replayable request bodies, do not automatically retry.

## **7. Create typed API endpoint functions**

Instead of calling `request()` directly from every component, define API functions for each domain.

`api/endpoints/user-api.ts`

```typescript
import { request } from "../api-client";
import type { User } from "../types";

export const userApi = {
  getUser(userId: string, signal?: AbortSignal) {
    return request<User>(`/api/v1/users/${userId}`, {
      method: "GET",
      signal,
      retries: 2,
    });
  },

  updateUser(
    userId: string,
    payload: Partial<Pick<User, "name" | "email">>,
    signal?: AbortSignal,
  ) {
    return request<User>(`/api/v1/users/${userId}`, {
      method: "PATCH",
      body: payload,
      signal,
      retries: 0,
    });
  },

  deleteUser(userId: string) {
    return request<void>(`/api/v1/users/${userId}`, {
      method: "DELETE",
    });
  },

  createUser(payload: Pick<User, "name" | "email">, idempotencyKey: string) {
    return request<User>("/api/v1/users", {
      method: "POST",
      body: payload,
      idempotencyKey,
      retries: 2,
    });
  },
};
```

The `request<User>()` generic tells TypeScript what result the caller expects. It does not validate the server's actual JSON at runtime. For untrusted API data, add runtime schema validation using a library such as Zod.

## **8. Create a reusable React hook**

Now React components don't need to manage `fetch`, `AbortController`, or error parsing themselves.

`hooks/use-api.ts`

```typescript
import { useCallback, useEffect, useRef, useState } from "react";

import { ApiError } from "../api/api-error";

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
}

export function useApi<T>(
  apiFunction: (signal: AbortSignal) => Promise<T>,
  dependencies: React.DependencyList = [],
) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const controllerRef = useRef<AbortController | null>(null);

  const execute = useCallback(async () => {
    controllerRef.current?.abort();

    const controller = new AbortController();

    controllerRef.current = controller;

    setState((previous) => ({
      ...previous,
      loading: true,
      error: null,
    }));

    try {
      const data = await apiFunction(controller.signal);

      if (!controller.signal.aborted) {
        setState({
          data,
          loading: false,
          error: null,
        });
      }

      return data;
    } catch (error) {
      if (controller.signal.aborted) {
        return undefined;
      }

      const apiError =
        error instanceof ApiError
          ? error
          : new ApiError(
              error instanceof Error ? error.message : "Unexpected error",
              "NETWORK",
            );

      setState((previous) => ({
        ...previous,
        loading: false,
        error: apiError,
      }));

      throw apiError;
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null;
      }
    }
  }, dependencies);

  const cancel = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
  }, []);

  useEffect(() => {
    execute().catch(() => {
      // Error is already stored in hook state.
    });

    return () => {
      controllerRef.current?.abort();
    };
  }, [execute]);

  return {
    ...state,
    execute,
    cancel,
  };
}
```

**Important hook rule:** Include every reactive value used by `apiFunction` in the dependency list. In a production codebase, an ESLint exhaustive-deps-compliant design is important. Avoid suppressing dependency warnings to hide stale closures.

## **9. Use it in a React component**

`components/UserProfile.tsx`

```typescript

import { userApi } from "../api/endpoints/user-api";
import { useApi } from "../hooks/use-api";

interface Props {
  userId: string;
}

export function UserProfile({ userId }: Props) {
  const {
    data: user,
    loading,
    error,
    execute,
    cancel
  } = useApi(
    signal => userApi.getUser(userId, signal),
    [userId]
  );

  if (loading) {
    return (
      <div>
        Loading user...
        <button onClick={cancel}>
          Cancel
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <p>{error.message}</p>

        <button onClick={() => execute()}>
          Retry
        </button>
      </div>
    );
  }

  if (!user) {
    return <p>No user found.</p>;
  }

  return (
    <section>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </section>
  );
}

```

The effect automatically loads the user when `userId` changes. The cleanup aborts the previous request.

## **10. Handle the different HTTP responses**

Let's verify the behavior expected from our API client.

| Server response | Client behavior                             |
| --------------- | ------------------------------------------- |
| 200 JSON        | Parse and return data                       |
| 201 JSON        | Parse and return created resource           |
| 202 JSON        | Return accepted/job information             |
| 204             | Return `null`                               |
| 205             | Return `null`                               |
| 304             | Return `null` in this implementation        |
| 400             | Throw `ApiError`                            |
| 401             | Refresh token once, then retry request      |
| 403             | Throw `ApiError`                            |
| 404             | Throw `ApiError`                            |
| 422             | Throw `ApiError` with validation details    |
| 429             | Retry according to policy and `Retry-After` |
| 500             | Retry according to policy                   |
| Network failure | Retry according to policy                   |
| Timeout         | Retry according to policy                   |
| Manual abort    | Do not retry                                |

One nuance: `304` is normally handled as part of HTTP caching, with the cached representation reused by the browser or cache layer. Returning `null` is only a safe API-client fallback if your application handles conditional requests separately.

## **11. Important production fixes**

Before using this implementation in a real application, make three small improvements.

### **A. Prevent multiple refresh attempts across retries**

The `alreadyRefreshed` flag in the earlier implementation is passed recursively. However, a later retry could start with that flag reset.

Use a shared refresh state for the entire logical request.

In `request()`:

```typescript
const refreshState = {
  alreadyRefreshed: false,
};
```

Pass it into `executeRequest()` instead of a standalone boolean:

```typescript
interface RefreshState {
  alreadyRefreshed: boolean;
}
```

Change the 401 condition:

```typescript
if (
  response.status === 401 &&
  !refreshState.alreadyRefreshed &&
  url !== "/api/auth/refresh"
) {
  refreshState.alreadyRefreshed = true;

  try {
    await refreshAccessToken();
  } catch {
    throw new ApiError("Your session has expired", "AUTH", 401);
  }

  return executeRequest(
    url,
    options,
    method,
    body,
    createHeaders(options),
    refreshState,
  );
}
```

Pass the same `refreshState` object through every retry attempt.

This ensures that one logical request gets at most one refresh attempt.

### **B. Fix manual cancellation in the React hook**

The earlier hook should also reset its loading state when the user manually cancels.

Replace `cancel` with:

```typescript
const cancel = useCallback(() => {
  controllerRef.current?.abort();
  controllerRef.current = null;

  setState((previous) => ({
    ...previous,
    loading: false,
  }));
}, []);
```

This prevents the UI from remaining stuck in a loading state after cancellation.

### **C. Handle refresh failure globally**

When refresh fails:

- Clear the in-memory access token.
- Notify the authentication/session manager.
- Redirect to login or show a session-expired state.
- Do not repeatedly call the refresh endpoint.
- Do not expose sensitive token information in logs.

For multiple tabs, coordinate refresh at the backend and optionally use Web Locks/BroadcastChannel. Never broadcast access or refresh tokens through BroadcastChannel.

# **12. Test scenarios**

These are the tests I would expect in a senior React developer interview.

| Test case                    | Expected result                      |
| ---------------------------- | ------------------------------------ |
| Successful GET               | Returns typed data                   |
| Successful POST              | Returns created resource             |
| 204 DELETE                   | Returns `null`                       |
| 401 response                 | Refreshes once and retries           |
| Refresh returns 401          | Clears authentication                |
| Five simultaneous 401s       | One refresh per runtime              |
| GET returns 503              | Retries with backoff                 |
| POST without idempotency key | No automatic retry                   |
| POST with idempotency key    | Eligible for retry                   |
| User cancels request         | No retry                             |
| Request times out            | Timeout error                        |
| Component unmounts           | Request is aborted                   |
| Search query changes         | Old request cannot update current UI |
| 422 response                 | Validation details available         |
| Malformed JSON               | Parsing error                        |

## **13. Important architecture decisions**

For a production application, I would make these choices:

| Requirement               | Recommended approach                                             |
| ------------------------- | ---------------------------------------------------------------- |
| Authentication            | Access token in memory; refresh cookie HttpOnly/Secure           |
| Token refresh             | Single-flight per browser runtime; backend rotation coordination |
| API communication         | Centralized TypeScript client                                    |
| Runtime validation        | Zod or equivalent                                                |
| Cancellation              | AbortController                                                  |
| Retries                   | Bounded exponential backoff with jitter                          |
| Duplicate POST protection | Idempotency key + database uniqueness                            |
| Error handling            | Centralized typed `ApiError`                                     |
| Server state              | TanStack Query for complex caching and request lifecycle         |
| Monitoring                | Request IDs, latency metrics, error tracking                     |

**One important distinction:** A reusable API client handles HTTP communication. TanStack Query handles server-state concerns such as caching, deduplication, invalidation, and background refetching. They complement each other rather than replace each other.

## **14. Test your understanding**

**Knowledge check**

0/5 answered

**1. Five components receive 401 simultaneously. How many refresh requests should happen in one tab?**

Five

One shared refresh request

Zero

**2. A POST request times out without an idempotency key. Should it automatically retry?**

Yes

No

Only if status is 500

**3. A component unmounts while fetching data. What should happen?**

Continue updating component state

Abort the request

Retry the request

**4. The server returns 204. What should the API client return?**

An empty object

null

An empty array

**5. Should PATCH requests be automatically retried?**

Always

Never under any circumstances

Only with an explicit, safe retry policy

Check answers

**Recommended next implementation:** Integrate this API client with TanStack Query, including query invalidation, request deduplication, optimistic updates, and automatic cancellation when query keys change.

# **Integrating the API Client with TanStack Query**

We'll extend the existing React + TypeScript API client using **TanStack Query v5**.

The goal is to separate responsibilities:

- **API client:** HTTP requests, authentication, token refresh, response parsing, and centralized errors.
- **TanStack Query:** Server-state caching, request deduplication, retries, cancellation, and cache invalidation.
- **React components:** Display data and trigger user actions.

We'll implement a practical user-management example with GET, PATCH, POST, and DELETE operations.

## **1. Architecture**

**React components**

User list · User profile · Edit user

**TanStack Query**

**useQuery**

Fetch and cache

**useMutation**

Create/update/delete

**Query keys**

Cache identity

**QueryClient**

Cache management

**Reusable API client**

Refresh · AbortController · HTTP errors

**Node.js API + Database**

## **2. Install TanStack Query**

```bash
npm install @tanstack/react-query
```

Optional developer tools:

```bash
npm install @tanstack/react-query-devtools
```

Suggested structure:

```plaintext
src/
├── api/
│   ├── api-client.ts
│   ├── api-error.ts
│   └── endpoints/
│       └── user-api.ts
│
├── queries/
│   ├── query-client.ts
│   ├── user-keys.ts
│   └── user-queries.ts
│
├── mutations/
│   └── user-mutations.ts
│
├── hooks/
│   └── use-users.ts
│
├── components/
│   ├── UserList.tsx
│   ├── UserProfile.tsx
│   └── EditUser.tsx
│
└── App.tsx
```

## **3. Configure QueryClient**

`queries/query-client.ts`

```typescript
import { QueryClient } from "@tanstack/react-query";

import { ApiError } from "../api/api-error";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,

      gcTime: 5 * 60_000,

      refetchOnWindowFocus: true,

      refetchOnReconnect: true,

      retry: (failureCount, error) => {
        if (error instanceof ApiError) {
          // Never retry client errors automatically.
          if (error.status && error.status >= 400 && error.status < 500) {
            return false;
          }

          if (error.type === "ABORT") {
            return false;
          }

          return failureCount < 2;
        }

        return failureCount < 2;
      },

      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10_000),
    },

    mutations: {
      retry: false,
    },
  },
});
```

### **Important configuration decisions**

| Setting                | Purpose                                               |
| ---------------------- | ----------------------------------------------------- |
| `staleTime`            | How long data is considered fresh                     |
| `gcTime`               | How long inactive cached queries remain               |
| `retry`                | Controls failed query retries                         |
| `retryDelay`           | Controls retry delay                                  |
| `refetchOnWindowFocus` | Refreshes stale queries when the window regains focus |
| `refetchOnReconnect`   | Refetches stale queries after reconnect               |

**Important:** TanStack Query will manage query retries. Therefore, disable the API client's internal retries for requests made through TanStack Query. Otherwise, you can accidentally multiply retry attempts.

For example, two internal retries combined with two TanStack retries can result in more attempts than intended.

Token refresh remains the responsibility of the API client.

## **4. Connect QueryClient to React**

`App.tsx`

```typescript

import {
  QueryClientProvider
} from "@tanstack/react-query";

import {
  ReactQueryDevtools
} from "@tanstack/react-query-devtools";

import { queryClient } from "./queries/query-client";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserApplication />

      <ReactQueryDevtools
        initialIsOpen={false}
      />
    </QueryClientProvider>
  );
}

function UserApplication() {
  return <div>Application</div>;
}

```

## **5. Create centralized query keys**

Query keys uniquely identify cached server data.

`queries/user-keys.ts`

```typescript
export const userKeys = {
  all: ["users"] as const,

  lists: () => [...userKeys.all, "list"] as const,

  list: (filters: { page: number; search: string }) =>
    [...userKeys.lists(), filters] as const,

  details: () => [...userKeys.all, "detail"] as const,

  detail: (userId: string) => [...userKeys.details(), userId] as const,
};
```

This creates a predictable hierarchy:

```plaintext
["users"]
   |
   ├── ["users", "list"]
   |       |
   |       ├── ["users", "list", { page: 1 }]
   |       └── ["users", "list", { page: 2 }]
   |
   └── ["users", "detail"]
           |
           ├── ["users", "detail", "101"]
           └── ["users", "detail", "102"]
```

### **Why centralized query keys?**

Suppose you update user 101.

You can invalidate:

```typescript
queryClient.invalidateQueries({
  queryKey: userKeys.detail("101"),
});
```

Or all user lists:

```typescript
queryClient.invalidateQueries({
  queryKey: userKeys.lists(),
});
```

You don't need to remember and manually construct query keys throughout your components.

## **6. Update API endpoint functions**

Reuse the API client from the previous implementation.

`api/endpoints/user-api.ts`

```typescript
import { request } from "../api-client";
import type { User } from "../types";

export interface UserFilters {
  page: number;
  search: string;
}

export interface UserListResponse {
  data: User[];
  total: number;
  page: number;
}

export type CreateUserInput = Pick<User, "name" | "email">;

export type UpdateUserInput = Partial<Pick<User, "name" | "email">>;

export const userApi = {
  getUsers(filters: UserFilters, signal?: AbortSignal) {
    const params = new URLSearchParams({
      page: String(filters.page),
      search: filters.search,
    });

    return request<UserListResponse>(`/api/v1/users?${params}`, {
      method: "GET",
      signal,
      retries: 0,
    });
  },

  getUser(userId: string, signal?: AbortSignal) {
    return request<User>(`/api/v1/users/${userId}`, {
      method: "GET",
      signal,
      retries: 0,
    });
  },

  updateUser(userId: string, payload: UpdateUserInput) {
    return request<User>(`/api/v1/users/${userId}`, {
      method: "PATCH",
      body: payload,
      retries: 0,
    });
  },

  createUser(payload: CreateUserInput) {
    return request<User>("/api/v1/users", {
      method: "POST",
      body: payload,
      idempotencyKey: crypto.randomUUID(),
      retries: 0,
    });
  },

  deleteUser(userId: string) {
    return request<void>(`/api/v1/users/${userId}`, {
      method: "DELETE",
      retries: 0,
    });
  },
};
```

Notice:

- Queries receive `AbortSignal`.
- Mutations don't automatically retry.
- POST has an idempotency key.
- The API client continues to manage authentication refresh.

For create operations, the key should be generated once per logical submission and retained if that same operation is retried. Do not generate a new key for every retry.

## **7. Implement GET queries with useQuery**

`queries/user-queries.ts`

```typescript
import { useQuery } from "@tanstack/react-query";

import { userApi } from "../api/endpoints/user-api";
import { userKeys } from "./user-keys";

export function useUsers(filters: { page: number; search: string }) {
  return useQuery({
    queryKey: userKeys.list(filters),

    queryFn: ({ signal }) => userApi.getUsers(filters, signal),
  });
}

export function useUser(userId: string) {
  return useQuery({
    queryKey: userKeys.detail(userId),

    queryFn: ({ signal }) => userApi.getUser(userId, signal),

    enabled: Boolean(userId),
  });
}
```

### **What happens when the query key changes?**

Imagine:

```plaintext
Search = React
     |
     v
Query key = ["users", "list", {search: "React"}]
     |
     v
Request A starts
```

The user changes the search:

```plaintext
Search = Redux
     |
     v
Query key = ["users", "list", {search: "Redux"}]
     |
     v
Request B starts
```

TanStack Query treats these as different queries.

When the previous query becomes inactive, TanStack Query can abort its request if the query function consumes the supplied `signal`.

```plaintext
React request A → Aborted
Redux request B → Active
```

Even if request A finishes late, its result belongs to the React query key, not the Redux query key. It cannot overwrite the Redux cache.

**This is one of the biggest advantages of using query keys correctly.**

## **8. Request deduplication**

TanStack Query automatically deduplicates concurrent requests that share the same query key and QueryClient.

Example:

```typescript
function UserHeader() {
  const { data } = useUser("101");

  return <h2>{data?.name}</h2>;
}

function UserDetails() {
  const { data } = useUser("101");

  return <p>{data?.email}</p>;
}
```

Both components use:

```typescript
["users", "detail", "101"];
```

If both request the same user while the query is fetching, TanStack Query can share the same in-flight Promise.

**UserHeader**

**UserDetails**

**Same query key**

**One shared network request**

**Header data**

**Details data**

Important considerations:

- Query keys must represent the same resource and parameters.
- Deduplication is scoped to the same QueryClient.
- Different query keys represent different cache entries.
- Deduplication is not the same as caching: caching can reuse completed results, while deduplication can share an in-flight request.

## **9. Implement optimistic updates**

This is one of the most important senior React interview topics.

An optimistic update immediately updates the UI before the server confirms the operation.

### **Example**

The user changes their name from:

```plaintext
Alex → Alexander
```

Without optimistic updates:

```plaintext
Click Save
    |
    v
Wait for API
    |
    v
Update UI
```

With optimistic updates:

```plaintext
Click Save
    |
    v
Update UI immediately
    |
    v
Send API request
    |
    ├── Success → Keep updated UI
    |
    └── Failure → Roll back previous UI
```

### **Implement update mutation**

`mutations/user-mutations.ts`

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { userApi } from "../api/endpoints/user-api";

import type { User, UserListResponse } from "../api/types";

import type { UpdateUserInput } from "../api/endpoints/user-api";

import { userKeys } from "../queries/user-keys";

interface UpdateVariables {
  userId: string;
  payload: UpdateUserInput;
}

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, payload }: UpdateVariables) =>
      userApi.updateUser(userId, payload),

    onMutate: async ({ userId, payload }) => {
      // Stop in-flight queries from overwriting
      // our optimistic update.
      await queryClient.cancelQueries({
        queryKey: userKeys.detail(userId),
      });

      // Save previous detail data.
      const previousUser = queryClient.getQueryData<User>(
        userKeys.detail(userId),
      );

      // Optimistically update detail cache.
      queryClient.setQueryData<User>(userKeys.detail(userId), (old) =>
        old ? { ...old, ...payload } : old,
      );

      return { previousUser };
    },

    onError: (_error, variables, context) => {
      // Roll back if API request fails.
      if (context?.previousUser) {
        queryClient.setQueryData(
          userKeys.detail(variables.userId),
          context.previousUser,
        );
      }
    },

    onSuccess: (updatedUser, variables) => {
      // Replace optimistic cache with server response.
      queryClient.setQueryData(userKeys.detail(variables.userId), updatedUser);
    },

    onSettled: (_data, _error, variables) => {
      // Reconcile list and detail caches.
      return Promise.all([
        queryClient.invalidateQueries({
          queryKey: userKeys.detail(variables.userId),
        }),

        queryClient.invalidateQueries({
          queryKey: userKeys.lists(),
        }),
      ]);
    },
  });
}
```

There is one TypeScript adjustment to make: import `UserListResponse` from the endpoint module where it is declared, or remove that unused import. The mutation above only needs `User`.

### **Why cancel queries before optimistic updates?**

Suppose a GET request is still running:

```plaintext
GET user 101 starts
       |
       v
User changes name
       |
       v
Optimistic update applied
       |
       v
Old GET response arrives
       |
       v
Old data could overwrite optimistic data
```

Calling `cancelQueries()` helps prevent that stale in-flight query from overwriting the optimistic cache.

### **Why save previous data?**

If the API request fails, you need to restore the previous cache value.

```typescript
const previousUser = queryClient.getQueryData(userKeys.detail(userId));
```

That snapshot is used in `onError` for rollback.

## **10. Handle create and delete mutations**

### **Create user**

```typescript
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userApi.createUser,

    onSuccess: (createdUser) => {
      // Populate detail cache immediately.
      queryClient.setQueryData(userKeys.detail(createdUser.id), createdUser);

      // Refresh all user lists.
      return queryClient.invalidateQueries({
        queryKey: userKeys.lists(),
      });
    },
  });
}
```

### **Delete user**

```typescript
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userApi.deleteUser,

    onSuccess: (_result, userId) => {
      // Remove the detail cache.
      queryClient.removeQueries({
        queryKey: userKeys.detail(userId),
        exact: true,
      });

      // Refresh lists.
      return queryClient.invalidateQueries({
        queryKey: userKeys.lists(),
      });
    },
  });
}
```

For DELETE, the API should return `204 No Content`, and the client should return `null` or `undefined` consistently. The mutation doesn't need a response body.

## **11. Query invalidation explained**

Invalidation marks cached queries as stale. Active queries generally refetch in the background.

Example:

```typescript
queryClient.invalidateQueries({
  queryKey: userKeys.all,
});
```

This invalidates all user-related queries.

More specific examples:

```typescript
// Invalidate all user lists.
queryClient.invalidateQueries({
  queryKey: userKeys.lists(),
});

// Invalidate one user's detail.
queryClient.invalidateQueries({
  queryKey: userKeys.detail("101"),
});

// Invalidate all user queries.
queryClient.invalidateQueries({
  queryKey: userKeys.all,
});
```

### **Invalidation vs setQueryData**

| Method              | Behavior                                              | When to use                               |
| ------------------- | ----------------------------------------------------- | ----------------------------------------- |
| `invalidateQueries` | Marks data stale and usually refetches active queries | Server is authoritative                   |
| `setQueryData`      | Updates cache immediately                             | You already have reliable updated data    |
| `removeQueries`     | Removes matching cache entries                        | Resource deleted or cache no longer valid |
| `cancelQueries`     | Cancels in-flight queries                             | Before optimistic updates                 |

**Senior-level point:** Don't invalidate every query after every mutation. Invalidate only the cache entries that may have become inconsistent.

## **12. Build a search component with automatic cancellation**

`components/UserList.tsx`

This example demonstrates:

- Search.
- Query-key changes.
- Automatic cancellation.
- Loading states.
- Error handling.
- Cached results.

```typescript

import { useState } from "react";

import { useUsers } from "../queries/user-queries";

export function UserList() {
  const [search, setSearch] = useState("");

  const {
    data,
    isPending,
    isFetching,
    error
  } = useUsers({
    page: 1,
    search
  });

  return (
    <section>
      <input
        value={search}
        placeholder="Search users..."
        onChange={event =>
          setSearch(event.target.value)
        }
      />

      {isPending && <p>Loading users...</p>}

      {isFetching && !isPending && (
        <p>Refreshing...</p>
      )}

      {error && (
        <p role="alert">{error.message}</p>
      )}

      {data?.data.map(user => (
        <article key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </article>
      ))}
    </section>
  );
}

```

For production search, add a debounce so each keystroke doesn't create a new request unnecessarily.

```typescript
import { useEffect, useState } from "react";

function useDebouncedValue<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
```

Use it:

```typescript
const [search, setSearch] = useState("");

const debouncedSearch = useDebouncedValue(search, 300);

const usersQuery = useUsers({
  page: 1,
  search: debouncedSearch,
});
```

The query key changes only after the user pauses typing.

## **13. Use the mutation in an edit component**

`components/EditUser.tsx`

```typescript

import { useState } from "react";

import { useUpdateUser } from "../mutations/user-mutations";

interface Props {
  userId: string;
  initialName: string;
}

export function EditUser({
  userId,
  initialName
}: Props) {
  const [name, setName] = useState(initialName);

  const updateMutation = useUpdateUser();

  function handleSubmit(
    event: React.FormEvent
  ) {
    event.preventDefault();

    updateMutation.mutate({
      userId,
      payload: { name }
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={event =>
          setName(event.target.value)
        }
      />

      <button
        type="submit"
        disabled={updateMutation.isPending}
      >
        {updateMutation.isPending
          ? "Saving..."
          : "Save"}
      </button>

      {updateMutation.isError && (
        <p role="alert">
          {updateMutation.error.message}
        </p>
      )}

      {updateMutation.isSuccess && (
        <p>User updated successfully.</p>
      )}
    </form>
  );
}

```

The optimistic update occurs in `onMutate`, so the cached profile can update immediately while the server request is running.

## **14. Important senior-level edge cases**

### **A. Multiple optimistic updates**

Suppose a user quickly submits two changes:

```plaintext
Mutation A: name = Alexander
Mutation B: name = Alex J
```

Mutation A fails after mutation B succeeds.

A simple snapshot rollback could restore an older value and overwrite the newer successful change.

This is a major production concern.

Possible solutions:

1. Serialize mutations for the same resource.
2. Use mutation scopes in TanStack Query v5.
3. Use version numbers or ETags for server-side concurrency control.
4. Avoid rolling back over a newer mutation.
5. Reconcile with an authoritative refetch.

TanStack Query v5 supports mutation scopes:

```typescript
return useMutation({
  mutationKey: ["users", "update", userId],

  scope: {
    id: `user-${userId}`,
  },

  mutationFn: updateUser,
});
```

Mutations sharing the same scope ID execute serially.

For highly concurrent applications, use server-side versioning too:

```http
PATCH /api/users/101
If-Match: "version-5"
```

If the record has changed, the server returns `412 Precondition Failed`.

### **B. User changes query parameters rapidly**

Example:

```plaintext
Page 1 → Page 2 → Page 3
```

Each page must have its own query key:

```typescript
["users", "list", { page: 1 }][("users", "list", { page: 2 })][
  ("users", "list", { page: 3 })
];
```

This prevents page 1 data from accidentally being treated as page 3 data.

### **C. Authentication changes**

If a user logs out and another user logs in, user-specific cache entries must not leak between sessions.

On logout:

```typescript
queryClient.clear();
```

On login, use appropriate user or tenant identity in query keys for user-specific data, and clear old authenticated cache data when the session changes.

Never rely on a query key for authorization. The backend must still enforce access control.

### **D. Cancellation doesn't necessarily stop backend processing**

`AbortController` cancels the browser's request handling. It doesn't guarantee that Node.js or a downstream service stopped executing the operation.

This matters especially for POST and payment operations.

Use backend idempotency and operation-status reconciliation for operations that might continue after the client disconnects.

## **15. Testing checklist**

Here are the important scenarios to test with Vitest and React Testing Library.

| Scenario                         | Expected behavior                               |
| -------------------------------- | ----------------------------------------------- |
| Two components request same user | One shared in-flight request                    |
| User changes search              | Previous query cancellation                     |
| GET returns 500                  | Bounded retry                                   |
| GET returns 404                  | No retry                                        |
| GET returns 429                  | Retry according to rate-limit policy            |
| PATCH succeeds                   | Optimistic data reconciled with server response |
| PATCH fails                      | Previous data restored                          |
| DELETE succeeds                  | Detail cache removed and lists invalidated      |
| POST succeeds                    | New user detail cache populated                 |
| Five requests return 401         | Single refresh per runtime                      |
| Refresh fails                    | Session cleared and authentication handled      |
| Component unmounts               | Query cancellation                              |
| Two updates target same user     | Serialized mutation or concurrency protection   |

### **One configuration correction for retries**

The earlier QueryClient example excluded all 4xx errors. That also excludes `408`, `425`, and `429`, which can be transient.

Use this more precise retry predicate:

```typescript
retry: (failureCount, error) => {
  if (!(error instanceof ApiError)) {
    return failureCount < 2;
  }

  if (error.type === "ABORT") {
    return false;
  }

  const status = error.status;

  if (status !== undefined) {
    const retryableStatus = [408, 425, 429, 500, 502, 503, 504];

    return retryableStatus.includes(status) && failureCount < 2;
  }

  return ["NETWORK", "TIMEOUT"].includes(error.type) && failureCount < 2;
};
```

For production, preserve `Retry-After` in your `ApiError` so the query retry-delay function can respect the server's requested delay.

## **16. Final comparison: useEffect vs TanStack Query**

| Capability            | useEffect + fetch        | TanStack Query               |
| --------------------- | ------------------------ | ---------------------------- |
| Fetching              | Manual                   | Built-in query lifecycle     |
| Loading state         | Manual                   | Built-in                     |
| Error state           | Manual                   | Built-in                     |
| Caching               | Manual                   | Built-in                     |
| Request deduplication | Manual                   | Built-in                     |
| Cancellation          | AbortController manually | Query signal                 |
| Retry                 | Manual                   | Configurable                 |
| Invalidation          | Manual                   | Built-in                     |
| Optimistic updates    | Manual                   | Mutation lifecycle           |
| Background refetch    | Manual                   | Built-in                     |
| Pagination            | Manual                   | Query keys / pagination APIs |

## **17. What you should remember for senior interviews**

**Five important design principles**

1. Query keys identify server state and must include all relevant parameters.
2. TanStack Query deduplicates concurrent requests with the same key.
3. Always consume the supplied `AbortSignal` in your API request.
4. Optimistic updates require snapshot, rollback, and server reconciliation.
5. Invalidation should target affected queries, not the entire cache unnecessarily.

   **Most important architecture distinction**

API client

**HTTP communication**

TanStack Query

**Server-state management**

React

**UI state and rendering**

Backend

**Business rules and data consistency**

**Recommended next step:** Build a complete financial transactions dashboard using this architecture, with cursor pagination, search, optimistic status updates, WebSocket synchronization, and stale-response protection.

# **Complete Financial Transactions Dashboard**

We'll build this as a production-oriented React + TypeScript application using the reusable API client and TanStack Query architecture from the previous examples.

The dashboard will support:

- Cursor-based transaction pagination.
- Debounced search and filtering.
- Optimistic transaction status updates with rollback.
- WebSocket synchronization for live transaction changes.
- Protection against stale API responses and out-of-order WebSocket events.
- Request cancellation when search filters or query keys change.
- Cache invalidation and reconciliation.
- Loading, empty, error, and reconnect states.

We'll use mock transaction data conceptually, but design the client contracts so they can connect to a real Node.js backend.

## **1. Architecture**

**React dashboard**

Search · Filters · Table · Status actions

**TanStack Query**

**Infinite Query**

Cursor pagination

**Mutation**

Optimistic status

**Query Cache**

Shared server state

**WebSocket**

Live reconciliation

**Reusable API client**

Auth · Refresh · AbortController · Errors

**Node.js API · Database · Event publisher**

### **Project structure**

```plaintext
src/
├── api/
│   ├── api-client.ts
│   ├── api-error.ts
│   └── transaction-api.ts
│
├── features/
│   └── transactions/
│       ├── types.ts
│       ├── transaction-keys.ts
│       ├── transaction-queries.ts
│       ├── transaction-mutations.ts
│       ├── transaction-socket.ts
│       ├── use-transaction-stream.ts
│       ├── use-debounced-value.ts
│       ├── TransactionDashboard.tsx
│       ├── TransactionFilters.tsx
│       ├── TransactionTable.tsx
│       └── TransactionRow.tsx
│
├── queries/
│   └── query-client.ts
│
├── App.tsx
└── main.tsx
```

## **2. Define transaction types**

`features/transactions/types.ts`

```typescript
export type TransactionStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export interface Transaction {
  id: string;
  reference: string;
  description: string;
  amount: number;
  currency: string;
  type: "CREDIT" | "DEBIT";
  status: TransactionStatus;
  createdAt: string;
  updatedAt: string;

  // Server-managed optimistic concurrency version.
  version: number;
}

export interface TransactionFilters {
  search: string;
  status: TransactionStatus | "ALL";
  type: "ALL" | "CREDIT" | "DEBIT";
  fromDate?: string;
  toDate?: string;
}

export interface TransactionPage {
  items: Transaction[];
  nextCursor: string | null;
  hasMore: boolean;
}

export interface UpdateStatusInput {
  transactionId: string;
  status: TransactionStatus;
  expectedVersion: number;
}

export interface TransactionSocketEvent {
  eventId: string;
  transactionId: string;
  sequence: number;
  transaction: Transaction;
  occurredAt: string;
}
```

### **Why include&#x20;**`version`**&#x20;and&#x20;**`sequence`**?**

These two fields protect against different kinds of stale data.

| Field      | Protects against                                          |
| ---------- | --------------------------------------------------------- |
| `version`  | Updating a transaction based on an outdated server record |
| `sequence` | Applying an older WebSocket event after a newer event     |

For example:

```plaintext
Transaction version 4
        |
        v
User submits update with expectedVersion = 4
        |
        v
Another update changes server version to 5
        |
        v
First update receives 409 Conflict
```

The backend must enforce the version check atomically. A client-side check alone cannot prevent concurrent updates.

## **3. Create transaction API functions**

`api/transaction-api.ts`

These functions reuse the previously created `request<T>()` API client.

```typescript
import { request } from "./api-client";

import type {
  Transaction,
  TransactionFilters,
  TransactionPage,
  UpdateStatusInput,
} from "../features/transactions/types";

export const transactionApi = {
  getTransactions(
    filters: TransactionFilters,
    cursor: string | null,
    signal?: AbortSignal,
  ) {
    const params = new URLSearchParams();

    params.set("limit", "25");

    if (cursor) {
      params.set("cursor", cursor);
    }

    if (filters.search) {
      params.set("search", filters.search);
    }

    if (filters.status !== "ALL") {
      params.set("status", filters.status);
    }

    if (filters.type !== "ALL") {
      params.set("type", filters.type);
    }

    if (filters.fromDate) {
      params.set("fromDate", filters.fromDate);
    }

    if (filters.toDate) {
      params.set("toDate", filters.toDate);
    }

    return request<TransactionPage>(`/api/v1/transactions?${params}`, {
      method: "GET",
      signal,
      retries: 0,
    });
  },

  updateStatus(input: UpdateStatusInput) {
    return request<Transaction>(
      `/api/v1/transactions/${input.transactionId}/status`,
      {
        method: "PATCH",
        body: {
          status: input.status,
          expectedVersion: input.expectedVersion,
        },
        retries: 0,
      },
    );
  },
};
```

The backend should return:

```json
{
  "items": [],
  "nextCursor": "opaque-server-cursor",
  "hasMore": true
}
```

The cursor should be opaque to the client. It should encode or reference a stable position in the server's ordering, not just an array index.

For reliable pagination, the backend should order by a stable pair such as:

```sql
ORDER BY created_at DESC, id DESC
```

The cursor must represent both values so records with identical timestamps aren't skipped or duplicated.

## **4. Centralize transaction query keys**

`transaction-keys.ts`

```typescript
import type { TransactionFilters } from "./types";

export const transactionKeys = {
  all: ["transactions"] as const,

  lists: () => [...transactionKeys.all, "list"] as const,

  list: (filters: TransactionFilters) =>
    [...transactionKeys.lists(), filters] as const,

  detail: (id: string) => [...transactionKeys.all, "detail", id] as const,
};
```

A separate query key is created for each filter combination.

```plaintext
["transactions", "list", { search: "rent", status: "ALL" }]

["transactions", "list", { search: "salary", status: "COMPLETED" }]

["transactions", "detail", "txn-101"]
```

This means changing the search or status automatically switches to a different cache entry.

## **5. Configure TanStack Query**

`queries/query-client.ts`

```typescript
import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "../api/api-error";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      gcTime: 5 * 60_000,

      retry: (failureCount, error) => {
        if (!(error instanceof ApiError)) {
          return failureCount < 2;
        }

        if (error.type === "ABORT") {
          return false;
        }

        const status = error.status;

        if (status !== undefined) {
          return (
            [408, 425, 429, 500, 502, 503, 504].includes(status) &&
            failureCount < 2
          );
        }

        return ["NETWORK", "TIMEOUT"].includes(error.type) && failureCount < 2;
      },

      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10_000),
    },

    mutations: {
      retry: false,
    },
  },
});
```

If your API client already retries requests internally, keep its retries disabled for TanStack-managed queries. Otherwise retries can multiply.

For `429`, ideally expose `Retry-After` through `ApiError` and use it in the retry-delay configuration.

## **6. Implement cursor-based infinite queries**

`transaction-queries.ts`

```typescript
import { useInfiniteQuery } from "@tanstack/react-query";

import { transactionApi } from "../../api/transaction-api";
import { transactionKeys } from "./transaction-keys";

import type { TransactionFilters } from "./types";

export function useTransactions(filters: TransactionFilters) {
  return useInfiniteQuery({
    queryKey: transactionKeys.list(filters),

    initialPageParam: null as string | null,

    queryFn: ({ pageParam, signal }) =>
      transactionApi.getTransactions(filters, pageParam, signal),

    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.nextCursor : undefined,
  });
}
```

### **How cursor pagination works**

**GET /transactions?limit=25**

**Page 1**

25 transactions

nextCursor = cursor-A

Fetch next page

**GET /transactions?cursor=cursor-A**

Page 2 · 25 transactions

**Page 3**

Next cursor returned by page 2

hasMore = false when complete

Unlike offset pagination, cursor pagination is generally more stable when new transactions are inserted while a user is browsing.

The query's `signal` is passed to `request()`, so when the filter changes and the old query is no longer needed, TanStack Query can cancel the request.

## **7. Add debounced search**

`use-debounced-value.ts`

```typescript
import { useEffect, useState } from "react";

export function useDebouncedValue<T>(value: T, delay = 300) {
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

This avoids making a request for every character typed.

Example:

```plaintext
User types: salary

s → no request yet
sa → no request yet
sal → no request yet
sala → no request yet
salar → no request yet
salary → wait 300ms → request
```

The search value is part of the query key, so an older search result cannot replace the current search result.

## **8. Implement optimistic status updates**

The user can update a transaction from `PENDING` to `COMPLETED`, for example.

We need to handle:

1. Immediate UI update.
2. Snapshot of the previous cache.
3. Server request with expected version.
4. Rollback if the request fails.
5. Cache reconciliation on success.
6. Protection against an older mutation overwriting newer WebSocket data.

`transaction-mutations.ts`

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { transactionApi } from "../../api/transaction-api";
import { transactionKeys } from "./transaction-keys";

import type {
  Transaction,
  TransactionPage,
  TransactionStatus,
  UpdateStatusInput,
} from "./types";

type InfiniteTransactions = {
  pages: TransactionPage[];
  pageParams: (string | null)[];
};

interface Snapshot {
  key: readonly unknown[];
  data: InfiniteTransactions;
}

function updateTransactionInPages(
  old: InfiniteTransactions | undefined,
  transactionId: string,
  update: (transaction: Transaction) => Transaction,
): InfiniteTransactions | undefined {
  if (!old) return old;

  return {
    ...old,
    pages: old.pages.map((page) => ({
      ...page,
      items: page.items.map((transaction) =>
        transaction.id === transactionId ? update(transaction) : transaction,
      ),
    })),
  };
}

export function useUpdateTransactionStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["transactions", "update-status"],

    mutationFn: (input: UpdateStatusInput) =>
      transactionApi.updateStatus(input),

    onMutate: async (input) => {
      // Cancel any pending list requests.
      await queryClient.cancelQueries({
        queryKey: transactionKeys.lists(),
      });

      const snapshots: Snapshot[] = [];

      // Snapshot every currently cached transaction list.
      const entries = queryClient.getQueriesData<InfiniteTransactions>({
        queryKey: transactionKeys.lists(),
      });

      for (const [key, data] of entries) {
        if (data) {
          snapshots.push({ key, data });
        }
      }

      // Optimistically update the matching transaction.
      queryClient.setQueriesData<InfiniteTransactions>(
        { queryKey: transactionKeys.lists() },
        (old) =>
          updateTransactionInPages(old, input.transactionId, (transaction) => ({
            ...transaction,
            status: input.status,
            updatedAt: new Date().toISOString(),
          })),
      );

      return { snapshots };
    },

    onError: (_error, input, context) => {
      // Restore only the transaction we attempted to update.
      // Do not replace an entire page with an old snapshot.
      if (!context) return;

      for (const snapshot of context.snapshots) {
        queryClient.setQueryData<InfiniteTransactions>(
          snapshot.key,
          (current) => {
            if (!current) return current;

            const previousTransaction = snapshot.data.pages
              .flatMap((page) => page.items)
              .find((item) => item.id === input.transactionId);

            if (!previousTransaction) return current;

            return updateTransactionInPages(
              current,
              input.transactionId,
              (existing) =>
                // Don't roll back over a newer server version.
                existing.version > previousTransaction.version
                  ? existing
                  : previousTransaction,
            );
          },
        );
      }
    },

    onSuccess: (serverTransaction, input) => {
      // Update matching cached list records with
      // the authoritative server response.
      queryClient.setQueriesData<InfiniteTransactions>(
        { queryKey: transactionKeys.lists() },
        (old) =>
          updateTransactionInPages(old, input.transactionId, (existing) =>
            serverTransaction.version >= existing.version
              ? serverTransaction
              : existing,
          ),
      );
    },

    onSettled: (_data, _error, input) => {
      // Reconcile with the backend.
      return queryClient.invalidateQueries({
        queryKey: transactionKeys.lists(),
      });
    },
  });
}
```

**Important concurrency note:** This implementation illustrates cache snapshots and version-aware reconciliation, but a production application with multiple overlapping mutations on the same transaction needs stronger coordination. A snapshot can still become stale when multiple operations overlap. We'll serialize updates per transaction and use the server's version check as the final authority.

For status changes, also validate allowed transitions on the backend. A client should not be able to mark an arbitrary transaction completed simply by changing the request body.

## **9. WebSocket synchronization**

The WebSocket is responsible for pushing server changes to connected dashboards.

Example event:

```json
{
  "eventId": "evt-9001",
  "transactionId": "txn-101",
  "sequence": 42,
  "occurredAt": "2027-01-01T10:30:00.000Z",
  "transaction": {
    "id": "txn-101",
    "reference": "TXN-101",
    "description": "Monthly salary",
    "amount": 75000,
    "currency": "INR",
    "type": "CREDIT",
    "status": "COMPLETED",
    "createdAt": "2027-01-01T09:00:00.000Z",
    "updatedAt": "2027-01-01T10:30:00.000Z",
    "version": 5
  }
}
```

The server should publish events only after the corresponding database transaction commits. A transactional outbox is a reliable way to coordinate database changes and event publication.

### **9.1 Create a WebSocket manager**

`transaction-socket.ts`

```typescript
import type { TransactionSocketEvent } from "./types";

type EventHandler = (event: TransactionSocketEvent) => void;

export class TransactionSocket {
  private socket: WebSocket | null = null;

  private handlers = new Set<EventHandler>();

  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  private reconnectAttempts = 0;

  private closed = false;

  connect(url: string) {
    this.closed = false;

    if (
      this.socket?.readyState === WebSocket.OPEN ||
      this.socket?.readyState === WebSocket.CONNECTING
    ) {
      return;
    }

    const socket = new WebSocket(url);

    this.socket = socket;

    socket.onopen = () => {
      this.reconnectAttempts = 0;
    };

    socket.onmessage = (message) => {
      try {
        const event = JSON.parse(message.data) as TransactionSocketEvent;

        this.handlers.forEach((handler) => {
          handler(event);
        });
      } catch {
        // Record malformed messages in telemetry.
      }
    };

    socket.onclose = () => {
      this.scheduleReconnect(url);
    };

    socket.onerror = () => {
      socket.close();
    };
  }

  subscribe(handler: EventHandler) {
    this.handlers.add(handler);

    return () => {
      this.handlers.delete(handler);
    };
  }

  private scheduleReconnect(url: string) {
    if (this.closed) return;

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }

    const delay = Math.min(1000 * 2 ** this.reconnectAttempts, 30_000);

    const jitter = Math.random() * 500;

    this.reconnectAttempts++;

    this.reconnectTimer = setTimeout(() => {
      this.connect(url);
    }, delay + jitter);
  }

  disconnect() {
    this.closed = true;

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    this.socket?.close();
    this.socket = null;

    this.handlers.clear();
  }
}
```

This is a basic reconnecting manager. In production, add heartbeat/ping-pong, connection-state reporting, authentication handling, and a way to resume events from the last acknowledged sequence.

### **9.2 Apply WebSocket events to the query cache**

`use-transaction-stream.ts`

We must prevent old events from overwriting newer data.

A useful rule:

```typescript
if (incoming.version <= current.version) {
  ignoreEvent();
}
```

The server's transaction version is authoritative for each transaction.

```typescript
import { useEffect } from "react";

import { useQueryClient } from "@tanstack/react-query";

import { transactionKeys } from "./transaction-keys";
import { TransactionSocket } from "./transaction-socket";

import type {
  Transaction,
  TransactionPage,
  TransactionSocketEvent,
} from "./types";

const socket = new TransactionSocket();

type InfiniteTransactions = {
  pages: TransactionPage[];
  pageParams: (string | null)[];
};

function applyEvent(
  event: TransactionSocketEvent,
  queryClient: ReturnType<typeof useQueryClient>,
) {
  const incoming = event.transaction;

  // Update any cached detail entry.
  queryClient.setQueryData<Transaction>(
    transactionKeys.detail(incoming.id),
    (current) => {
      if (!current) return incoming;

      if (incoming.version <= current.version) {
        return current;
      }

      return incoming;
    },
  );

  let foundInCache = false;

  // Update the transaction in every cached list.
  queryClient.setQueriesData<InfiniteTransactions>(
    { queryKey: transactionKeys.lists() },
    (old) => {
      if (!old) return old;

      const exists = old.pages.some((page) =>
        page.items.some((item) => item.id === incoming.id),
      );

      if (!exists) return old;

      foundInCache = true;

      return {
        ...old,
        pages: old.pages.map((page) => ({
          ...page,
          items: page.items.map((current) => {
            if (current.id !== incoming.id) {
              return current;
            }

            if (incoming.version <= current.version) {
              return current;
            }

            return incoming;
          }),
        })),
      };
    },
  );

  // An update can change search membership, status filters,
  // ordering, or whether a transaction belongs in a page.
  // Re-fetch lists to reconcile those cases.
  if (!foundInCache) {
    void queryClient.invalidateQueries({
      queryKey: transactionKeys.lists(),
    });
  }
}

export function useTransactionStream() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const url = "wss://api.example.com/ws/transactions";

    const unsubscribe = socket.subscribe((event) => {
      applyEvent(event, queryClient);
    });

    socket.connect(url);

    return () => {
      unsubscribe();
    };
  }, [queryClient]);
}
```

This example updates cached transactions and invalidates lists when the transaction isn't already cached. For a complete production implementation, also reconcile list membership when an update changes a transaction's status, search text, date, or sort position. An event may cause a transaction to stop matching a cached filter even though it is already present.

Also, don't assume the WebSocket's `sequence` is globally comparable unless the server explicitly guarantees that. Per-transaction `version` is sufficient for the comparison above.

### **9.3 Important: socket lifecycle**

The example uses one module-level socket. This is suitable for a single authenticated application session, but it must be disconnected on logout and must not be shared across different user sessions.

For multi-tenant applications, ensure the backend authorizes each WebSocket subscription against the authenticated user and tenant. Do not put access tokens in WebSocket query strings.

## **10. Stale-response protection**

There are three independent stale-data problems to solve.

**Problem 1: Search response race**

An old search finishes after a newer search.

Protected by query keys

`["transactions", "list", { search: "salary" }]` and `["transactions", "list", { search: "rent" }]` are separate cache entries.

**Problem 2: API request race**

A request is no longer needed after filters change.

Protected by AbortSignal

The query function passes TanStack Query's signal to `fetch`.

**Problem 3: WebSocket event race**

An old event arrives after a newer transaction update.

Protected by version checks

Only accept events whose transaction version is newer than the cached version.

There is another important case: a GET request can start before a mutation and finish after it. Before applying an optimistic mutation, cancel the affected queries. After the mutation, reconcile from the server.

For even stronger consistency, the backend can provide an event replay endpoint:

```http
GET /api/v1/transactions/events?afterSequence=42
```

When the socket reconnects, the client requests missed events before treating the live stream as synchronized.

## **11. Build the dashboard filters**

`TransactionFilters.tsx`

```typescript

import type {
  TransactionFilters as Filters
} from "./types";

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function TransactionFilters({
  filters,
  onChange
}: Props) {
  return (
    <div className="filters">
      <input
        value={filters.search}
        placeholder="Search transactions..."
        onChange={event =>
          onChange({
            ...filters,
            search: event.target.value
          })
        }
      />

      <select
        value={filters.status}
        onChange={event =>
          onChange({
            ...filters,
            status: event.target.value as Filters["status"]
          })
        }
      >
        <option value="ALL">All statuses</option>
        <option value="PENDING">Pending</option>
        <option value="PROCESSING">Processing</option>
        <option value="COMPLETED">Completed</option>
        <option value="FAILED">Failed</option>
        <option value="CANCELLED">Cancelled</option>
      </select>

      <select
        value={filters.type}
        onChange={event =>
          onChange({
            ...filters,
            type: event.target.value as Filters["type"]
          })
        }
      >
        <option value="ALL">All types</option>
        <option value="CREDIT">Credit</option>
        <option value="DEBIT">Debit</option>
      </select>
    </div>
  );
}

```

## **12. Build the transaction table**

`TransactionTable.tsx`

```typescript

import { useUpdateTransactionStatus } from "./transaction-mutations";

import type {
  Transaction,
  TransactionStatus
} from "./types";

interface Props {
  transactions: Transaction[];
}

const statuses: TransactionStatus[] = [
  "PENDING",
  "PROCESSING",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
];

function formatAmount(
  amount: number,
  currency: string,
  type: Transaction["type"]
) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(amount);
}

export function TransactionTable({
  transactions
}: Props) {
  const mutation = useUpdateTransactionStatus();

  function changeStatus(transaction: Transaction, status: TransactionStatus) {
    mutation.mutate({
      transactionId: transaction.id,
      status,
      expectedVersion: transaction.version
    });
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Reference</th>
            <th>Description</th>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map(transaction => (
            <tr key={transaction.id}>
              <td>{transaction.reference}</td>

              <td>{transaction.description}</td>

              <td>
                {new Date(
                  transaction.createdAt
                ).toLocaleString()}
              </td>

              <td>{transaction.type}</td>

              <td>
                {formatAmount(
                  transaction.amount,
                  transaction.currency,
                  transaction.type
                )}
              </td>

              <td>
                <select
                  value={transaction.status}
                  disabled={
                    mutation.isPending &&
                    mutation.variables?.transactionId === transaction.id
                  }
                  onChange={event =>
                    changeStatus(
                      transaction,
                      event.target.value as TransactionStatus
                    )
                  }
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                {mutation.isError &&
                  mutation.variables?.transactionId === transaction.id && (
                    <p role="alert">
                      Update failed. Refresh and try again.
                    </p>
                  )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

```

For a real application, don't offer every status transition just because the type allows it. Render only transitions permitted by the business rules, and enforce the same rules on the server.

The amount formatter assumes the API returns a positive amount and uses `type` to distinguish credit from debit. If your API represents debits as negative numbers, don't apply an additional negative sign.

## **13. Assemble the complete dashboard**

`TransactionDashboard.tsx`

```typescript

import { useMemo, useState } from "react";

import { useTransactions } from "./transaction-queries";
import { useTransactionStream } from "./use-transaction-stream";
import { useDebouncedValue } from "./use-debounced-value";

import { TransactionFilters } from "./TransactionFilters";
import { TransactionTable } from "./TransactionTable";

import type { TransactionFilters as Filters } from "./types";

const initialFilters: Filters = {
  search: "",
  status: "ALL",
  type: "ALL"
};

export function TransactionDashboard() {
  const [filters, setFilters] =
    useState<Filters>(initialFilters);

  const debouncedSearch = useDebouncedValue(
    filters.search,
    300
  );

  const queryFilters = useMemo(
    () => ({
      ...filters,
      search: debouncedSearch
    }),
    [filters, debouncedSearch]
  );

  const {
    data,
    error,
    isPending,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isFetchNextPageError,
    refetch
  } = useTransactions(queryFilters);

  useTransactionStream();

  const transactions = useMemo(
    () => data?.pages.flatMap(page => page.items) ?? [],
    [data]
  );

  const totalLoaded = transactions.length;

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Financial Transactions</h1>
          <p>Monitor and manage transaction activity.</p>
        </div>

        <span>
          {isFetching ? "Synchronizing..." : "Up to date"}
        </span>
      </header>

      <section className="summary">
        <article>
          <h3>Loaded transactions</h3>
          <strong>{totalLoaded}</strong>
        </article>

        <article>
          <h3>Pages loaded</h3>
          <strong>{data?.pages.length ?? 0}</strong>
        </article>
      </section>

      <TransactionFilters
        filters={filters}
        onChange={setFilters}
      />

      {isPending && <p>Loading transactions...</p>}

      {error && (
        <div role="alert">
          <p>{error.message}</p>
          <button onClick={() => refetch()}>
            Retry
          </button>
        </div>
      )}

      {!isPending && !error && transactions.length === 0 && (
        <p>No transactions found.</p>
      )}

      {transactions.length > 0 && (
        <TransactionTable
          transactions={transactions}
        />
      )}

      {isFetchNextPageError && (
        <p role="alert">
          Couldn't load the next page.
          <button onClick={() => fetchNextPage()}>
            Retry loading more
          </button>
        </p>
      )}

      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage
            ? "Loading..."
            : "Load more transactions"}
        </button>
      )}

      {!hasNextPage && transactions.length > 0 && (
        <p>You've reached the end of the results.</p>
      )}
    </main>
  );
}

```

The summary cards deliberately show the number of loaded records, not the user's total transaction count or account balance. Those figures should come from a dedicated server aggregation endpoint, not from a partially loaded cursor result.

## **14. Configure the application entry point**

`main.tsx`

```typescript

import React from "react";
import ReactDOM from "react-dom/client";

import {
  QueryClientProvider
} from "@tanstack/react-query";

import {
  ReactQueryDevtools
} from "@tanstack/react-query-devtools";

import { queryClient } from "./queries/query-client";
import { TransactionDashboard } from "./features/transactions/TransactionDashboard";

import "./styles.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <TransactionDashboard />

      <ReactQueryDevtools
        initialIsOpen={false}
      />
    </QueryClientProvider>
  </React.StrictMode>
);

```

`styles.css`

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f5f6f8;
  color: #20242c;
  font-family: Arial, sans-serif;
}

.dashboard {
  max-width: 1400px;
  margin: 0 auto;
  padding: 28px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.dashboard-header p {
  color: #667085;
}

.summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 24px 0;
}

.summary article {
  padding: 20px;
  border: 1px solid #e3e6eb;
  border-radius: 10px;
  background: white;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

input,
select,
button {
  padding: 10px 12px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  background: white;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.table-wrapper {
  overflow-x: auto;
  border: 1px solid #e3e6eb;
  border-radius: 10px;
  background: white;
}

table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
}

th,
td {
  padding: 14px;
  border-bottom: 1px solid #e3e6eb;
  text-align: left;
}

th {
  background: #f9fafb;
}

tr:last-child td {
  border-bottom: 0;
}

@media (max-width: 700px) {
  .dashboard {
    padding: 16px;
  }

  .summary {
    grid-template-columns: 1fr;
  }

  .dashboard-header {
    align-items: flex-start;
    flex-direction: column;
  }
}
```

## **15. Backend API contract**

The frontend depends on a few backend guarantees.

| Endpoint                          | Method    | Responsibility                       |
| --------------------------------- | --------- | ------------------------------------ |
| `/api/v1/transactions`            | GET       | Cursor pagination and filters        |
| `/api/v1/transactions/:id/status` | PATCH     | Version-checked status update        |
| `/ws/transactions`                | WebSocket | Live transaction events              |
| `/api/v1/transactions/events`     | GET       | Replay missed events after reconnect |

### **Example status update request**

```http
PATCH /api/v1/transactions/txn-101/status
Content-Type: application/json
```

```json
{
  "status": "COMPLETED",
  "expectedVersion": 4
}
```

Success:

```json
{
  "id": "txn-101",
  "status": "COMPLETED",
  "version": 5
}
```

If the version is outdated:

```http
409 Conflict
```

```json
{
  "code": "VERSION_CONFLICT",
  "message": "Transaction has been updated by another request."
}
```

The backend must perform the version check and update atomically, for example:

```sql
UPDATE transactions
SET
  status = $1,
  version = version + 1,
  updated_at = NOW()
WHERE
  id = $2
  AND version = $3
RETURNING *;
```

If no row is returned, the expected version was stale or the record was unavailable. The API should distinguish those cases according to its authorization and resource-disclosure policy.

## **16. Production improvements before deployment**

The implementation above is a strong application scaffold. These additional protections matter when the dashboard receives substantial concurrent traffic.

| Area               | Production improvement                                    |
| ------------------ | --------------------------------------------------------- |
| WebSocket events   | Deduplicate by `eventId`                                  |
| Event ordering     | Track per-transaction version                             |
| Reconnection       | Replay events missed during disconnection                 |
| High event volume  | Batch cache updates                                       |
| Pagination         | Stable cursor ordering and snapshot consistency           |
| Optimistic updates | Serialize same-transaction updates                        |
| Concurrency        | Server-side version checks                                |
| Authorization      | Scope every query by user and tenant                      |
| Search             | Debounce and server-side filtering                        |
| Large datasets     | Virtualize rows                                           |
| Observability      | Track request failures, retries, reconnects and event lag |

### **Important WebSocket cache correction**

The earlier `applyEvent` example invalidates lists only when the transaction isn't already cached. That is insufficient when a transaction changes a field used by a filter or sort order.

For example:

```plaintext
Cached list filter: status = PENDING

WebSocket event:
status = COMPLETED
```

The transaction is already cached, but it no longer belongs in that list.

A safe initial strategy is to invalidate affected lists after applying an event. For a high-volume dashboard, batch these invalidations or determine whether the changed fields affect list membership or ordering.

Also, the socket manager should expose connection state and synchronize missed events after reconnect. A connected socket does not necessarily mean the cache is fully synchronized.

## **17. Performance architecture for 50,000 transactions**

Don't fetch 50,000 transactions into React state.

Use:

**Recommended data flow**

User searches / filters

Server-side indexed search

Cursor pagination · 25–100 rows

TanStack Query cache

Virtualized transaction table

For high-volume WebSocket updates:

1. Buffer incoming events briefly.
2. Deduplicate events by ID.
3. Keep the newest version per transaction.
4. Apply cache changes in batches.
5. Invalidate affected lists selectively.
6. If event gaps are detected, replay missed events or refetch a consistent snapshot.

For example, if 100 events arrive per second, updating the entire table for every event can create unnecessary rendering work.

## **18. Test scenarios for senior React interviews**

These are the cases I'd prioritize in a production review.

| Scenario                                 | Expected result                                      |
| ---------------------------------------- | ---------------------------------------------------- |
| Search changes while request is pending  | Previous request is cancelled or isolated by its key |
| Page 2 returns after filters change      | It cannot populate the new filter's cache            |
| Two components request the same page     | In-flight request is deduplicated                    |
| Status update succeeds                   | Cache reconciles with server version                 |
| Status update fails                      | Optimistic value rolls back                          |
| WebSocket sends version 5 then version 4 | Version 4 is ignored                                 |
| Same WebSocket event arrives twice       | Duplicate is ignored                                 |
| Socket disconnects                       | Reconnect and replay missed events                   |
| User changes tenant                      | Old tenant's cache is not reused                     |
| Two users update one transaction         | Server detects version conflict                      |
| Transaction no longer matches search     | It disappears after reconciliation                   |
| 50,000 transactions exist                | Only requested pages are loaded                      |

## **19. Interview questions to practice**

**Senior interview practice**

5/6 revealed

**1. Why use cursor pagination instead of offset pagination for a frequently changing transaction table?**

Cursor pagination uses a stable position in the ordered dataset, reducing duplicate and skipped records when new records are inserted.

Hide answer

**2. How do you prevent an old WebSocket event from overwriting a newer API response?**

Compare server-managed transaction versions and apply only a strictly newer version.

Hide answer

**3. Why should the API client receive TanStack Query's AbortSignal?**

It allows obsolete requests to be cancelled when queries become inactive or are cancelled explicitly.

Hide answer

**4. What happens if an optimistic update fails after a newer WebSocket event arrives?**

A naive snapshot rollback can overwrite newer data. Use version-aware reconciliation, serialize same-resource mutations, and refetch authoritative state when necessary.

Hide answer

**5. How do you recover events missed during a WebSocket disconnect?**

Persist a sequence or event cursor, reconnect, replay events after the last acknowledged position, and fall back to a fresh snapshot if the replay window has expired.

Hide answer

**6. Why is a frontend status check insufficient?**

Reveal answer

**The key architectural takeaway:** TanStack Query owns server-state caching and request lifecycle; the API client owns HTTP concerns; WebSockets deliver changes; version checks and backend transactions protect data consistency. React should render the resulting state rather than becoming another source of truth.
