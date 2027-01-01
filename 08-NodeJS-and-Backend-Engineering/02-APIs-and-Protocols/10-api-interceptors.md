### **Interceptors in API Requests (Fetch / Axios)**

An **Interceptor** is a middleware-like mechanism that allows you to manipulate HTTP requests or responses before they are sent to the server or processed by your application. Both `Axios` and `Fetch` provide support for interceptors, although they are more commonly associated with `Axios`.

Interceptors are useful for adding functionality globally to API requests or responses, such as adding authentication tokens, logging, error handling, or modifying headers.

---

### **Interceptors in Axios**

In Axios, interceptors allow you to run custom logic before a request is sent or after a response is received. Axios provides two types of interceptors:

1. **Request Interceptor**: This allows you to modify the request before it is sent.
2. **Response Interceptor**: This allows you to modify the response before it is passed to your code.

Example of how interceptors work in Axios:

```js
// Request Interceptor
axios.interceptors.request.use(
  (config) => {
    // Modify the request before sending (e.g., add Authorization token)
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response Interceptor
axios.interceptors.response.use(
  (response) => {
    // Modify response before passing to your code (e.g., transform data)
    if (response.data) {
      // Optionally modify the response data before returning
    }
    return response;
  },
  (error) => {
    // Handle errors (e.g., show notification on 401 error)
    if (error.response && error.response.status === 401) {
      // Handle Unauthorized Access
      console.log("Unauthorized. Redirecting to login...");
    }
    return Promise.reject(error);
  },
);
```

---

### **Interceptors in Fetch**

Fetch does not have built-in support for interceptors. However, you can create custom middleware-like logic using JavaScript to achieve the same results.

You can create a wrapper around the `fetch` function to handle request and response transformations globally:

Example:

```js
// Custom Fetch Wrapper with Interceptors
function fetchWithInterceptors(url, options = {}) {
  // Modify request (e.g., add Authorization header)
  const token = localStorage.getItem("authToken");
  if (token) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    };
  }

  // Proceed with the request
  return fetch(url, options).then((response) => {
    // Handle response (e.g., transform data)
    if (response.ok) {
      return response.json();
    } else {
      // Handle errors (e.g., show notification for 401)
      if (response.status === 401) {
        console.log("Unauthorized access. Please log in again.");
      }
      return Promise.reject("Request failed");
    }
  });
}
```

---

### **Use Case Scenarios for Interceptors**

1. **Adding Authorization Headers (JWT, OAuth Tokens)**:
   - **When to use**: Add an authentication token (JWT or OAuth) to every request header to authorize API calls.
   - **Use Case**: In a secure web application, each API request to access resources should carry a valid authorization token. This is typically stored in the browser's `localStorage` or `sessionStorage`.
   - **Example**: Add a token to every API request:

     ```js
     axios.interceptors.request.use((config) => {
       const token = localStorage.getItem("authToken");
       if (token) {
         config.headers["Authorization"] = `Bearer ${token}`;
       }
       return config;
     });
     ```

2. **Handling Global Error Responses (e.g., 401 Unauthorized)**:
   - **When to use**: When you need to catch common errors (like 401 Unauthorized or 500 Internal Server Error) globally and show custom messages or actions (such as redirecting to the login page).
   - **Use Case**: If the server returns a 401 Unauthorized error (due to an expired or invalid token), you can handle it in the response interceptor to redirect the user to the login page.
   - **Example**:

     ```js
     axios.interceptors.response.use(
       (response) => response,
       (error) => {
         if (error.response && error.response.status === 401) {
           window.location.href = "/login"; // Redirect to login page
         }
         return Promise.reject(error);
       },
     );
     ```

3. **Logging API Requests and Responses for Debugging**:
   - **When to use**: When you want to log all outgoing requests and their responses for debugging or monitoring purposes.
   - **Use Case**: In a development or production environment, logging API requests and responses helps trace the sequence of network events, track errors, and monitor performance.
   - **Example**:

     ```js
     axios.interceptors.request.use((config) => {
       console.log("Request Sent:", config);
       return config;
     });

     axios.interceptors.response.use((response) => {
       console.log("Response Received:", response);
       return response;
     });
     ```

4. **Transforming API Response Data**:
   - **When to use**: Modify the API response globally before passing it to the application. This is useful when you need to transform or standardize the data received from the API.
   - **Use Case**: If the API response is structured in different ways, you can normalize or modify it consistently using a response interceptor.
   - **Example**:

     ```js
     axios.interceptors.response.use((response) => {
       // If response.data contains data in a nested structure, we can flatten or modify it
       if (response.data && response.data.result) {
         response.data = response.data.result; // Standardizing the response format
       }
       return response;
     });
     ```

5. **Handling Retrying Requests on Failure**:
   - **When to use**: Automatically retry failed API requests (e.g., retry failed requests due to network instability or server unavailability).
   - **Use Case**: In scenarios where network issues or server errors (e.g., 500 Internal Server Error) occur, you might want to retry the request before notifying the user.
   - **Example**:

     ```js
     axios.interceptors.response.use(
       (response) => response,
       (error) => {
         if (error.response.status === 500 && !error.config._retry) {
           error.config._retry = true;
           return axios(error.config); // Retry the request
         }
         return Promise.reject(error);
       },
     );
     ```

---

### **Summary of Interceptors Use Cases**

1. **Adding Authorization Token**: Automatically add an authorization token to every outgoing request to access secure endpoints.
2. **Error Handling (Global)**: Intercept common error responses (e.g., 401, 500) and handle them globally (e.g., redirect to login).
3. **Logging Requests and Responses**: Log request and response data for debugging, monitoring, or analytics.
4. **Transforming Response Data**: Normalize or modify API response data before passing it to the application (e.g., flatten nested response objects).
5. **Retrying Failed Requests**: Automatically retry failed API requests due to network or server issues before alerting the user.

By using interceptors, you can centralize the logic for requests and responses, making your API interactions more efficient and maintainable. This allows for better separation of concerns, ensuring that business logic and UI logic aren't coupled with repetitive network-related code.

Your notes explain the basic concept correctly. However, there are several important details worth improving for **senior React developer interviews**, especially because we've already built a reusable Fetch API client with token refresh, retries, cancellation, and TanStack Query.

Let's review the concept, correct some pitfalls, and implement a reusable interceptor architecture.

# **1. What are API interceptors?**

An interceptor is a middleware-like mechanism that executes logic around an HTTP request or response.

There are two primary interception points:

**React component**

userApi.getTransactions()

**Request interceptors**

- Add authorization headers
- Add correlation IDs
- Configure request metadata
- Log request timing

**HTTP request → Server**

**Response interceptors**

- Normalize responses
- Handle authentication errors
- Transform errors
- Record performance metrics

**React component receives result**

# **2. Axios vs Fetch interceptors**

| Feature                 | Axios                            | Fetch                     |
| ----------------------- | -------------------------------- | ------------------------- |
| Request interceptors    | Built-in                         | Custom wrapper            |
| Response interceptors   | Built-in                         | Custom wrapper            |
| Request transformation  | Built-in                         | Manual                    |
| Response transformation | Built-in                         | Manual                    |
| HTTP error rejection    | Automatic for non-2xx by default | No                        |
| Request cancellation    | AbortSignal                      | AbortSignal               |
| Timeout                 | Configurable                     | AbortSignal required      |
| Retry                   | Custom interceptor or library    | Custom wrapper            |
| Interceptor removal     | `eject()`                        | Depends on wrapper design |

**Important distinction:** Fetch does not reject its Promise for HTTP 400 or 500 responses. You must inspect `response.ok` or `response.status`.

# **3. Axios request and response interceptors**

First install Axios:

```bash
npm install axios
```

## **3.1 Create an Axios instance**

Avoid attaching application-specific interceptors to the global Axios object. Create an instance so configuration and interceptors are isolated.

`api/axios-client.ts`

```typescript
import axios from "axios";

export const axiosClient = axios.create({
  baseURL: "/api/v1",

  timeout: 15_000,

  headers: {
    Accept: "application/json",
  },

  withCredentials: true,
});
```

## **3.2 Request interceptor**

```typescript
import { axiosClient } from "./axios-client";

axiosClient.interceptors.request.use(
  (config) => {
    const token = authManager.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers["X-Request-ID"] = crypto.randomUUID();

    return config;
  },

  (error) => Promise.reject(error),
);
```

Every request passing through this instance receives the configured headers.

For an application using an HttpOnly refresh cookie, the refresh token itself should not be read by JavaScript. The short-lived access token can remain in memory.

## **3.3 Response interceptor**

```typescript
axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    if (error.response?.status === 401) {
      // Centralized authentication handling.
      authManager.clearAuth();
    }

    return Promise.reject(error);
  },
);
```

A 401 does not always mean the user must immediately log out. For an expired access token, attempt one controlled refresh first. Clear the session if refresh fails.

# **4. Important correction: Token refresh interceptor**

A common interview question:

**Your application makes 10 parallel API requests. All 10 receive 401. How do you prevent 10 token refresh requests?**

Use the single-flight pattern.

```typescript
import type { AxiosError, InternalAxiosRequestConfig } from "axios";

import { axiosClient } from "./axios-client";
import { authManager } from "./auth-manager";

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let refreshPromise: Promise<string> | null = null;

axiosClient.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as RetryConfig | undefined;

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
        refreshPromise = authManager.refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return axiosClient(originalRequest);
    } catch (refreshError) {
      authManager.clearAuth();

      return Promise.reject(refreshError);
    }
  },
);
```

Senior interview concept

**Single-flight token refresh**

```plaintext
Request A ── 401 ──┐
Request B ── 401 ──┤
Request C ── 401 ──┼── One refresh request
Request D ── 401 ──┤
Request E ── 401 ──┘
                         |
                         v
                   New access token
                         |
             ┌───────────┼───────────┐
             v           v           v
          Retry A     Retry B     Retry C
```

This handles concurrent requests within one JavaScript runtime. Cross-tab refresh coordination and backend refresh-token rotation still require separate design.

# **5. Implement Fetch interceptors using middleware**

Since our existing application uses Fetch, we'll extend that architecture rather than replace it with Axios.

The key idea is to define reusable request and response interceptor types.

`api/interceptors.ts`

```typescript
export type RequestInterceptor = (
  input: RequestInfo | URL,
  init: RequestInit,
) =>
  | Promise<{
      input: RequestInfo | URL;
      init: RequestInit;
    }>
  | {
      input: RequestInfo | URL;
      init: RequestInit;
    };

export type ResponseInterceptor = (
  response: Response,
) => Promise<Response> | Response;

export type ErrorInterceptor = (error: unknown) => Promise<unknown> | unknown;
```

## **5.1 Create the interceptor manager**

`api/fetch-client.ts`

```typescript
import type {
  RequestInterceptor,
  ResponseInterceptor,
  ErrorInterceptor,
} from "./interceptors";

export class FetchClient {
  private requestInterceptors: RequestInterceptor[] = [];

  private responseInterceptors: ResponseInterceptor[] = [];

  private errorInterceptors: ErrorInterceptor[] = [];

  useRequest(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor);

    return () => {
      this.requestInterceptors = this.requestInterceptors.filter(
        (item) => item !== interceptor,
      );
    };
  }

  useResponse(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor);

    return () => {
      this.responseInterceptors = this.responseInterceptors.filter(
        (item) => item !== interceptor,
      );
    };
  }

  useError(interceptor: ErrorInterceptor) {
    this.errorInterceptors.push(interceptor);

    return () => {
      this.errorInterceptors = this.errorInterceptors.filter(
        (item) => item !== interceptor,
      );
    };
  }

  async request(
    input: RequestInfo | URL,
    init: RequestInit = {},
  ): Promise<Response> {
    try {
      let currentInput = input;
      let currentInit = init;

      // Execute request interceptors in registration order.
      for (const interceptor of this.requestInterceptors) {
        const result = await interceptor(currentInput, currentInit);

        currentInput = result.input;
        currentInit = result.init;
      }

      let response = await fetch(currentInput, currentInit);

      // Execute response interceptors in registration order.
      for (const interceptor of this.responseInterceptors) {
        response = await interceptor(response);
      }

      return response;
    } catch (initialError) {
      let error = initialError;

      for (const interceptor of this.errorInterceptors) {
        error = await interceptor(error);
      }

      throw error;
    }
  }
}

export const fetchClient = new FetchClient();
```

This is a teaching implementation of an interceptor pipeline. A production implementation should also define explicit handling for interceptor failures, cloned response bodies, typed errors, and aborts.

## **5.2 Register request interceptors**

```typescript
import { fetchClient } from "./fetch-client";
import { authManager } from "./auth-manager";

fetchClient.useRequest(async (input, init) => {
  const headers = new Headers(init.headers);

  const token = authManager.getAccessToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  headers.set("X-Request-ID", crypto.randomUUID());

  return {
    input,
    init: {
      ...init,
      headers,
      credentials: "include",
    },
  };
});
```

Using `Headers` is important because `RequestInit.headers` can be a `Headers` object, an array of tuples, or a plain object. Object spreading alone does not correctly handle all three forms.

## **5.3 Register response interceptors**

```typescript
fetchClient.useResponse((response) => {
  if (response.status === 401) {
    console.warn("Authentication required");
  }

  return response;
});
```

Remember: this only observes the response. The API client still needs to check `response.ok` and convert HTTP failures into typed errors.

## **5.4 Register error interceptors**

```typescript
fetchClient.useError((error) => {
  // Send sanitized diagnostics to monitoring.
  console.error("API request failed", error);

  return error;
});
```

Never log access tokens, cookies, passwords, or sensitive financial payloads.

# **6. Interceptors vs TanStack Query**

This is particularly important for our financial transactions dashboard.

Don't confuse HTTP interceptors with TanStack Query lifecycle callbacks.

| Responsibility            | Best location           |
| ------------------------- | ----------------------- |
| Add authorization header  | API client interceptor  |
| Add request ID            | API client interceptor  |
| Refresh expired token     | API client              |
| Parse HTTP response       | API client              |
| Normalize HTTP errors     | API client              |
| Retry GET query           | TanStack Query          |
| Cache transaction pages   | TanStack Query          |
| Invalidate transactions   | TanStack Query          |
| Optimistic status update  | TanStack Query mutation |
| Roll back failed update   | TanStack Query mutation |
| Process WebSocket updates | WebSocket integration   |
| Show error notification   | UI-level error handling |

A useful principle:

**Interceptors handle transport-level concerns. TanStack Query handles server-state concerns.**

For example, don't put transaction cache invalidation inside a generic response interceptor. The interceptor shouldn't need to understand which business resource was updated.

# **7. Common interceptor mistakes in interviews**

| Mistake                                 | Better approach                                                          |
| --------------------------------------- | ------------------------------------------------------------------------ |
| Refresh token on every 401              | Single-flight refresh                                                    |
| Infinite retry loop                     | `_retry` flag and bounded refresh                                        |
| Retry every POST                        | Require idempotency                                                      |
| Retry all HTTP errors                   | Retry only appropriate transient failures                                |
| Log entire Axios config                 | Redact sensitive headers and payloads                                    |
| Mutate global Axios defaults            | Use a configured instance                                                |
| Parse every Fetch response as JSON      | Handle 204, text, JSON and malformed payloads                            |
| Install interceptors repeatedly         | Register once and eject when necessary                                   |
| Store long-lived tokens in localStorage | Prefer an HttpOnly refresh cookie and short-lived in-memory access token |
| Put business logic in interceptors      | Keep business logic in API/domain layers                                 |

One subtle issue with Fetch interceptors: a response body is a stream. If an interceptor calls `response.json()`, the calling API client cannot read the body again unless the response was cloned first. Prefer transforming the response in one well-defined parsing layer.

# **8. Senior-level interview scenarios**

**Interview practice**

5/6 answered

**1. Five API requests receive 401 simultaneously. How do you avoid multiple refresh requests?**

Use a shared refresh Promise (single-flight). Every failed request awaits the same refresh operation, then retries at most once.

Hide answer

**2. An interceptor is registered every time a React component renders. What can happen?**

The interceptor can execute multiple times per request, causing duplicated headers, logging, refresh attempts, or memory leaks. Register it once or clean it up.

Hide answer

**3. A response interceptor calls response.json(). The API client then calls response.json(). What happens?**

The response body stream has already been consumed. The second read fails. Parse once or clone before consuming.

Hide answer

**4. Should every failed POST request be retried?**

No. The operation may already have succeeded on the server. Retry only when the endpoint supports idempotency, using the same idempotency key.

Hide answer

**5. Should a 401 interceptor redirect immediately to login?**

Not necessarily. Attempt one valid refresh first. If refresh fails, clear the session and let centralized application-level authentication handling navigate to login.

Hide answer

**6. Should a generic response interceptor invalidate the transaction cache?**

Show answer

## **9. Final interview summary**

Remember this distinction:

- **Request interceptor:** Runs before the HTTP request.
- **Response interceptor:** Runs after the HTTP response arrives.
- **Error interceptor:** Handles transport or processing errors.
- **Axios:** Provides native request and response interceptor APIs.
- **Fetch:** Requires a custom wrapper or middleware pipeline.
- **TanStack Query:** Manages caching, query retries, optimistic updates, and invalidation independently.

For your existing React architecture, I'd keep the Fetch API client and introduce a small interceptor pipeline rather than migrating to Axios solely to gain interceptors.
