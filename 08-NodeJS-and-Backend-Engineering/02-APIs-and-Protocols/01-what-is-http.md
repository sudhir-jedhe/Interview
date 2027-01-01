# **HTTP – JavaScript / Frontend Interview Notes**

Your material covers the fundamentals of HTTP: how clients and servers communicate, HTTP methods, status codes, headers, and HTTPS.

## **1. What is HTTP?**

**HTTP (HyperText Transfer Protocol)** is an application-layer protocol that defines how clients and servers exchange information.

It follows a request-response model:

**Client (Browser / React App)**

HTTP Request

**Server (Node.js / API)**

Processes request and accesses data

HTTP Response

**Client receives response**

## **2. HTTP request structure**

An HTTP request typically contains:

| Component | Purpose                                  |
| --------- | ---------------------------------------- |
| Method    | GET, POST, PUT, PATCH, DELETE            |
| URL       | Resource being requested                 |
| Headers   | Authentication, content type, etc.       |
| Body      | Data sent to the server, when applicable |

Example:

```http
POST /api/users HTTP/1.1
Host: example.com
Content-Type: application/json
Authorization: Bearer token

{
  "name": "John"
}
```

## **3. HTTP methods**

| Method  | Purpose                        | Safe | Idempotent    |
| ------- | ------------------------------ | ---- | ------------- |
| GET     | Retrieve data                  | Yes  | Yes           |
| POST    | Create/process data            | No   | Not generally |
| PUT     | Replace resource               | No   | Yes           |
| PATCH   | Partially update               | No   | Not generally |
| DELETE  | Delete resource                | No   | Yes           |
| HEAD    | Retrieve headers only          | Yes  | Yes           |
| OPTIONS | Discover communication options | Yes  | Yes           |

**Interview distinction:**

- Safe means the method is not intended to change server state.
- Idempotent means repeating the same request has the same intended effect as making it once.
- PATCH can be idempotent depending on how the server implements the operation.

## **4. HTTP status codes**

| Category | Meaning       | Examples                     |
| -------- | ------------- | ---------------------------- |
| 1xx      | Informational | 100, 101                     |
| 2xx      | Success       | 200, 201, 204                |
| 3xx      | Redirection   | 301, 302, 304                |
| 4xx      | Client error  | 400, 401, 403, 404, 409, 422 |
| 5xx      | Server error  | 500, 502, 503, 504           |

Important distinctions:

- **401:** Authentication is missing or invalid.
- **403:** Server understood the request but refuses access.
- **404:** Resource not found.
- **409:** Request conflicts with the current resource state.
- **422:** Request content cannot be processed due to validation or semantic errors.
- **502:** Gateway received an invalid upstream response.
- **503:** Service temporarily unavailable.

## **5. HTTP vs HTTPS**

| HTTP                           | HTTPS                                  |
| ------------------------------ | -------------------------------------- |
| No transport encryption        | Encrypted using TLS                    |
| Default port 80                | Default port 443                       |
| Data can be exposed in transit | Protects confidentiality and integrity |
| No TLS server authentication   | TLS authenticates the server           |

Note: HTTPS uses **TLS**. SSL is its older predecessor and is deprecated.

## **6. Important HTTP headers**

| Header                      | Purpose                             |
| --------------------------- | ----------------------------------- |
| Content-Type                | Format of request/response body     |
| Accept                      | Response formats accepted by client |
| Authorization               | Authentication credentials          |
| Cookie                      | Sends cookies to server             |
| Set-Cookie                  | Server sets cookies                 |
| Cache-Control               | Controls caching                    |
| ETag                        | Resource version identifier         |
| Origin                      | Identifies request origin           |
| Access-Control-Allow-Origin | CORS response permission            |

## **7. Senior frontend interview scenarios**

1. Your React application sends a request and receives a 401. How do you handle token refresh without creating an infinite retry loop?
2. Two users update the same resource simultaneously. How can ETag and `If-Match` prevent lost updates?
3. A GET request is slow. How would you implement cancellation using `AbortController`?
4. Your API returns 204 No Content. What happens if your code calls `response.json()`?
5. Your API returns 200 with an empty array. How do you distinguish that from an error?
6. A POST request times out. How do you prevent duplicate resource creation when retrying?
7. Why can a browser reject a cross-origin request even when the API returns 200?
8. How do Cache-Control, ETag, and conditional requests work together?
9. Why is a 304 response useful?
10. How would you handle a 429 response and its `Retry-After` header?

**Next topic recommendation:** HTTP polyfills and browser APIs — implement `fetch`, `Promise`, `AbortController`, and `Array.prototype` methods as JavaScript interview exercises.

# **HTTP Scenario-Based Interview Answers (React + JavaScript)**

## **1. Handle 401 token refresh without an infinite retry loop**

**Problem:** An API returns `401 Unauthorized` because the access token has expired.

**Solution:** Use an Axios response interceptor with:

- A retry flag (`_retry`) to prevent repeated retries.
- A refresh endpoint to obtain a new access token.
- A shared refresh promise to prevent multiple simultaneous refresh requests.
- Logout if refresh fails.

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

let refreshPromise = null;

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
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            "/api/auth/refresh",
            {},
            {
              withCredentials: true,
            },
          )
          .then((response) => {
            setAccessToken(response.data.accessToken);
            return response.data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      clearAccessToken();
      redirectToLogin();

      return Promise.reject(refreshError);
    }
  },
);
```

**Important edge cases:**

- Multiple requests receive 401 simultaneously.
- Refresh token expires.
- Refresh endpoint itself returns 401.
- Original request is retried only once.
- Do not automatically retry failed POST requests unless their operation is safe to retry.

**Interview follow-up:** Why use a shared refresh promise?

Because otherwise 10 simultaneous 401 responses could trigger 10 refresh requests, causing token rotation conflicts.

## **2. Prevent lost updates using ETag and If-Match**

**Problem:** Two users edit the same resource simultaneously.

Initial resource:

```json
{
  "id": 101,
  "name": "Product A",
  "price": 100
}
```

Both users receive:

```http
ETag: "version-1"
```

User A updates the price to 150.

```http
PUT /products/101
If-Match: "version-1"
```

Server accepts the update and generates:

```http
ETag: "version-2"
```

User B tries updating the same resource using the old ETag:

```http
PUT /products/101
If-Match: "version-1"
```

Server responds:

```http
HTTP/1.1 412 Precondition Failed
```

**Why?**

The resource has changed since User B fetched it.

### **React implementation**

```javascript
async function updateProduct(product, etag) {
  const response = await fetch(`/api/products/${product.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "If-Match": etag,
    },
    body: JSON.stringify(product),
  });

  if (response.status === 412) {
    throw new Error("Resource changed. Please reload the latest version.");
  }

  if (!response.ok) {
    throw new Error("Update failed");
  }

  return {
    data: await response.json(),
    etag: response.headers.get("ETag"),
  };
}
```

**Key points:**

- ETag identifies a resource representation/version.
- `If-Match` checks whether the resource still matches the expected version.
- `412` indicates the precondition failed.
- The server must enforce this check atomically.

## **3. Cancel a slow GET request using AbortController**

**Problem:** User searches for `React`, then quickly searches for `Redux`.

The first request should be cancelled to avoid unnecessary work and stale results.

### **React implementation**

```javascript
import { useEffect, useState } from "react";

function Search({ query }) {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) {
      setData([]);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      try {
        setError("");

        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }

        setError(err.message);
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, [query]);

  if (error) return <p>{error}</p>;

  return (
    <ul>
      {data.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

**How it works:**

1. Create an AbortController.
2. Pass its signal to fetch.
3. When query changes, React runs cleanup.
4. Cleanup calls `abort()`.
5. Fetch rejects with `AbortError`.
6. Ignore the cancellation error.

**Interview follow-up:** Does aborting a fetch guarantee that the server stops processing?

No. It cancels the browser-side request/response handling, but the server might already be processing the request.

## **4. What happens when response.json() is called on a 204 response?**

**204 means No Content.**

Example:

```http
HTTP/1.1 204 No Content
```

This code:

```javascript
const response = await fetch("/api/users/1");

const data = await response.json();
```

will generally throw a `SyntaxError` because the response body is empty and cannot be parsed as JSON.

### **Correct implementation**

```javascript
async function apiRequest(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  if (response.status === 204 || response.status === 205) {
    return null;
  }

  return response.json();
}
```

**Interview point:** A successful HTTP response does not always contain JSON.

## **5. Distinguish 200 with an empty array from an error**

Consider:

```http
HTTP/1.1 200 OK
Content-Type: application/json
```

Response:

```json
[]
```

This is a successful request with zero records.

### **Correct handling**

```javascript
async function getUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const users = await response.json();

  if (!Array.isArray(users)) {
    throw new Error("Invalid API response");
  }

  return users;
}
```

React UI:

```javascript
function UserList({ users, loading, error }) {
  if (loading) return <p>Loading...</p>;

  if (error) return <p>Something went wrong.</p>;

  if (users.length === 0) {
    return <p>No users found.</p>;
  }

  return users.map((user) => <p key={user.id}>{user.name}</p>);
}
```

**Important distinction:**

| Response     | Meaning                                        |
| ------------ | ---------------------------------------------- |
| 200 + `[]`   | Success, no records                            |
| 200 + `null` | Success status, unexpected or nullable payload |
| 400          | Client request error                           |
| 401          | Authentication required                        |
| 403          | Permission denied                              |
| 500          | Server error                                   |

## **6. Prevent duplicate resource creation when POST times out**

**Problem:** Client sends a POST request. The server creates the resource, but the response times out.

The client doesn't know whether the resource was created.

If it retries, duplicate resources might be created.

**Solution: Idempotency Key.**

### **Client implementation**

```javascript
async function createOrder(order) {
  const idempotencyKey = crypto.randomUUID();

  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error("Order creation failed");
  }

  return response.json();
}
```

For retries, the same logical operation must reuse the same key.

The key should be created once per operation, not once per retry.

### **Backend logic**

```javascript
async function createOrder(req, res) {
  const key = req.headers["idempotency-key"];

  if (!key) {
    return res.status(400).json({
      message: "Idempotency key required",
    });
  }

  const existing = await db.idempotency.findUnique({
    where: { key },
  });

  if (existing?.status === "completed") {
    return res.status(existing.responseStatus).json(existing.responseBody);
  }

  // Production implementation must atomically claim
  // the key and coordinate concurrent requests.
  const order = await db.order.create({
    data: req.body,
  });

  return res.status(201).json(order);
}
```

**Production considerations:**

- Store the key and result in persistent storage.
- Use a unique database constraint.
- Handle simultaneous requests using the same key.
- Associate the key with the authenticated user and operation.
- Reject reuse of a key with a different request payload.
- Define key expiration and recovery for in-progress operations.

## **7. Why can a browser reject a cross-origin request even when API returns 200?**

This is a **CORS (Cross-Origin Resource Sharing)** issue.

Example:

Frontend:

```plaintext
https://app.example.com
```

Backend:

```plaintext
https://api.example.com
```

The API might return:

```http
HTTP/1.1 200 OK
```

But the browser may block JavaScript from accessing the response if the server does not provide the required CORS headers.

### **Backend configuration example**

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

Frontend:

```javascript
fetch("https://api.example.com/users", {
  credentials: "include",
});
```

**Important:**

When credentials are enabled:

```http
Access-Control-Allow-Origin: *
```

is invalid. The server must return the specific allowed origin.

Also, some cross-origin requests trigger an OPTIONS preflight. If the preflight fails, the browser may never send the actual request.

**Interview point:** CORS is enforced by browsers, not by the API server rejecting the HTTP request.

## **8. How do Cache-Control, ETag, and conditional requests work together?**

They help reduce unnecessary network transfer and improve performance.

### **First request**

```http
GET /api/products
```

Server responds:

```http
HTTP/1.1 200 OK
Cache-Control: private, max-age=60
ETag: "products-v1"
Content-Type: application/json
```

Browser caches the response.

### **Within 60 seconds**

Browser can reuse the fresh cached response without contacting the server.

### **After cache becomes stale**

Browser sends:

```http
GET /api/products
If-None-Match: "products-v1"
```

If the data hasn't changed:

```http
HTTP/1.1 304 Not Modified
ETag: "products-v1"
```

Browser reuses its cached body.

If data has changed:

```http
HTTP/1.1 200 OK
ETag: "products-v2"
```

Browser stores the new response.

**Key differences:**

| Header        | Purpose                                             |
| ------------- | --------------------------------------------------- |
| Cache-Control | Defines caching behavior                            |
| ETag          | Identifies a representation                         |
| If-None-Match | Checks whether cached representation is still valid |
| 304           | Tells browser to reuse cached content               |

## **9. Why is a 304 response useful?**

`304 Not Modified` tells the browser that its cached representation is still valid.

Example:

**Without conditional caching**

Browser

Server

GET request

200 + full response body

**With conditional caching**

GET + If-None-Match

304 + no response body

**Benefits:**

- Less bandwidth usage.
- Faster page loading.
- Reduced response transfer.
- Better performance for frequently accessed resources.

Remember: 304 is not an error. It is a cache-validation response.

## **10. Handle 429 and Retry-After**

**429 means Too Many Requests.**

The server is rate-limiting the client.

Example:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 10
```

This tells the client to wait 10 seconds before retrying.

`Retry-After` can also contain an HTTP date.

### **JavaScript implementation**

```javascript
function getRetryDelay(response) {
  const retryAfter = response.headers.get("Retry-After");

  if (!retryAfter) {
    return 1000;
  }

  const seconds = Number(retryAfter);

  if (Number.isFinite(seconds) && seconds >= 0) {
    return seconds * 1000;
  }

  const retryDate = Date.parse(retryAfter);

  if (!Number.isNaN(retryDate)) {
    return Math.max(0, retryDate - Date.now());
  }

  return 1000;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url);

    if (response.status !== 429) {
      return response;
    }

    if (attempt >= maxRetries) {
      throw new Error("Rate limit exceeded");
    }

    const delay = getRetryDelay(response);

    await sleep(delay);
  }
}
```

**Production improvements:**

- Add exponential backoff when `Retry-After` is absent.
- Add jitter to avoid many clients retrying simultaneously.
- Respect a maximum retry delay.
- Support cancellation while waiting.
- Retry only operations that are safe to repeat.
- Do not retry indefinitely.

# **Senior React interview: important follow-up questions**

| Topic           | Follow-up question                                                                     |
| --------------- | -------------------------------------------------------------------------------------- |
| Token refresh   | How do you handle 20 simultaneous 401 responses?                                       |
| ETag            | What is the difference between 409 and 412?                                            |
| AbortController | How do you prevent stale responses from updating React state?                          |
| 204             | How do you build a generic API response parser?                                        |
| Empty array     | How do you model loading, success, empty and error states?                             |
| POST retry      | What if the server creates the order but crashes before saving the idempotency result? |
| CORS            | Why does a request work in Postman but fail in the browser?                            |
| Caching         | What is the difference between `no-cache` and `no-store`?                              |
| 304             | Does a 304 response contain the cached response body?                                  |
| 429             | How do you implement a retry queue for multiple API requests?                          |

**Most important senior-level concepts to master:** concurrency, idempotency, race conditions, cache validation, authentication lifecycle, and browser security. These connect HTTP fundamentals directly to real-world React application architecture.

# **Advanced HTTP & React Architecture – Senior Interview Preparation**

These six concepts are interconnected. A senior React developer should understand not only how to implement them, but also how they behave under concurrent requests, failures, retries, and multiple users.

Let's use a **banking and financial dashboard** as our running example.

**Financial dashboard architecture**

**React application**

UI · Hooks · State management

**HTTP / API layer**

Concurrency

Request limits

Idempotency

Safe retries

Race control

Latest response

Cache validation

ETag / 304

Authentication

Token lifecycle

Security

CORS / CSRF / XSS

**Backend services**

API Gateway · Auth · Database · Redis

# **1. Concurrency**

**Question: What happens when React sends 100 API requests simultaneously?**

Example: A dashboard loads 100 account-related resources.

Sending all requests immediately can:

- Overload the browser's connection capacity.
- Increase backend load.
- Cause rate limiting.
- Consume unnecessary resources.

### **Solution: Concurrency pool**

Allow only five requests to execute simultaneously.

```javascript
async function promisePool(tasks, limit) {
  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (true) {
      const index = nextIndex++;

      if (index >= tasks.length) return;

      results[index] = await tasks[index]();
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, tasks.length) }, () => worker()),
  );

  return results;
}
```

Usage:

```javascript
const tasks = Array.from(
  { length: 100 },
  (_, i) => () =>
    fetch(`/api/accounts/${i}`).then((response) => {
      if (!response.ok) {
        throw new Error(`Request ${i} failed`);
      }
      return response.json();
    }),
);

const results = await promisePool(tasks, 5);
```

Maximum 5 active requests

**Important:** This implementation rejects when a task fails. In production, decide whether to fail fast or collect individual failures with `Promise.allSettled()`.

### **Senior interview follow-ups**

1. How do you cancel pending tasks?
2. How do you prioritize important API requests?
3. How do you implement a queue with retry and backoff?
4. How do you prevent duplicate requests?
5. How do you handle 429 responses inside a concurrency pool?

# **2. Idempotency**

**Question: A user clicks Pay twice, or a POST request times out. How do you prevent duplicate transactions?**

An operation is idempotent when repeating it produces the same intended effect as performing it once.

Example:

```http
POST /api/payments
Idempotency-Key: payment-123
```

Backend approach:

```plaintext
Receive request
     |
     v
Read idempotency key
     |
     v
Does key already exist?
     |
   Yes ----------------> Return stored result
     |
     No
     |
     v
Atomically reserve key
     |
     v
Process payment
     |
     v
Store result
     |
     v
Return response
```

### **Client example**

```javascript
async function submitPayment(payment, key) {
  return fetch("/api/payments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify(payment),
  });
}

const operationKey = crypto.randomUUID();

// Same key for retries of this payment operation.
await submitPayment(payment, operationKey);
```

Generate the key once when the logical operation begins, not on each retry.

**Important distinction:**

| Method | Idempotent by HTTP semantics? |
| ------ | ----------------------------- |
| GET    | Yes                           |
| PUT    | Yes                           |
| DELETE | Yes                           |
| POST   | Not necessarily               |
| PATCH  | Not necessarily               |

A backend can implement idempotency for POST using an idempotency key.

### **Senior interview follow-ups**

- What happens if two requests with the same key arrive simultaneously?
- What if the server crashes after processing but before storing the result?
- How do you handle an idempotency key with a different payload?
- How do you prevent duplicate processing across multiple backend instances?

# **3. Race conditions**

**Question: A user searches for React, then Redux. The React response arrives last. What happens?**

Without protection, the older React response might overwrite the newer Redux results.

**Example of a race condition**

1. **Request A**

   Search `React` starts.

2. **Request B**

   Search `Redux` starts.

3. **Response B**

   Redux results arrive first and update UI.

4. **Response A**

   React results arrive later and incorrectly overwrite Redux.

### **Solution A: AbortController**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function search() {
    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(query)}`,
        { signal: controller.signal },
      );

      if (!response.ok) throw new Error("Search failed");

      const result = await response.json();
      setResults(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  search();

  return () => controller.abort();
}, [query]);
```

### **Solution B: Request ID**

Useful when cancellation is unavailable or when you want an explicit latest-request-wins policy.

```javascript
let latestRequestId = 0;

async function search(query) {
  const requestId = ++latestRequestId;

  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);

  if (!response.ok) throw new Error("Search failed");

  const result = await response.json();

  if (requestId !== latestRequestId) {
    return;
  }

  updateResults(result);
}
```

**Remember:** Cancellation reduces unnecessary work; request IDs protect the state from stale results. They solve related but distinct problems.

### **Senior interview follow-ups**

- What happens if a component unmounts during a request?
- How do you handle out-of-order WebSocket messages?
- How do you prevent stale updates in Redux?
- How do you handle race conditions during pagination?
- How do you avoid duplicate effects in React Strict Mode?

# **4. Cache validation**

**Question: Your dashboard repeatedly requests the same 50,000 transaction records. How can you reduce unnecessary data transfer?**

Use HTTP caching and conditional requests.

### **Step 1: Server returns resource with ETag**

```http
HTTP/1.1 200 OK
Cache-Control: private, max-age=60
ETag: "transactions-v1"
```

### **Step 2: Browser stores response**

The browser can reuse the cached response while it is fresh.

### **Step 3: Browser validates stale response**

```http
GET /api/transactions
If-None-Match: "transactions-v1"
```

### **Step 4: Server checks the ETag**

If unchanged:

```http
HTTP/1.1 304 Not Modified
```

If changed:

```http
HTTP/1.1 200 OK
ETag: "transactions-v2"
```

### **React API example**

```javascript
async function getTransactions() {
  const response = await fetch("/api/transactions");

  if (!response.ok) {
    throw new Error("Unable to load transactions");
  }

  return response.json();
}
```

The browser handles standard HTTP caching according to response headers. You don't need to manually implement ETag handling in every React component.

**Important caching headers:**

| Header       | Purpose                                    |
| ------------ | ------------------------------------------ |
| `max-age=60` | Response is fresh for 60 seconds           |
| `no-cache`   | Validate before reuse                      |
| `no-store`   | Do not store the response                  |
| `private`    | Cache only in a private cache              |
| `public`     | Allows shared caches to store the response |

For sensitive financial information, choose cache directives carefully. `no-cache` does not mean "don't store."

### **Senior interview follow-ups**

- Difference between ETag and Last-Modified?
- Difference between `no-cache` and `no-store`?
- How do you invalidate cached data after a mutation?
- What is the difference between browser cache and TanStack Query cache?
- How do you prevent one user's data from appearing in another user's cache?

# **5. Authentication lifecycle**

**Question: How do you manage authentication securely in a React SPA?**

A common architecture uses:

- Short-lived access token held in memory.
- Refresh token stored in an HttpOnly, Secure, appropriately configured SameSite cookie.
- Backend-managed refresh token rotation.

**Authentication lifecycle**

1. **Login**

   User submits credentials. Backend validates them and issues tokens.

2. **API request**

   React sends the access token in the Authorization header.

3. **Access token expires**

   API returns 401.

4. **Refresh**

   Browser sends the refresh cookie to the refresh endpoint.

5. **Rotation**

   Backend validates the refresh token and rotates it.

6. **Retry**

   React retries the original request once with the new access token.

7. **Logout**

   Backend invalidates the refresh session and clears its cookie.

### **Important implementation considerations**

| Problem                | Solution                                          |
| ---------------------- | ------------------------------------------------- |
| Multiple 401 responses | Single-flight refresh promise                     |
| Refresh token reuse    | Server-side rotation and reuse detection          |
| Access token exposure  | Keep it in memory where practical                 |
| CSRF                   | SameSite cookies and appropriate CSRF protections |
| Expired refresh token  | Require authentication again                      |
| Multiple browser tabs  | Coordinate refresh/session state across tabs      |

**Senior interview follow-ups:**

1. Why not store refresh tokens in localStorage?
2. How do you handle refresh token rotation?
3. What happens when two tabs refresh simultaneously?
4. How do you prevent an infinite refresh loop?
5. What is the difference between authentication and authorization?

# **6. Browser security**

**Question: Your React app is secure at the UI level. Can it still be attacked?**

Yes. Frontend security requires browser, server, and API protections.

### **The six important concepts**

**CORS**

Controls whether browser JavaScript can access cross-origin responses.

Server must return correct `Access-Control-Allow-Origin` and related headers.

**CSRF**

Prevents unauthorized state-changing requests made using a user's existing browser credentials.

Use appropriate SameSite cookies, CSRF tokens, and Origin/Referer validation.

**XSS**

Prevents malicious scripts from executing in your application.

Avoid unsafe HTML injection, sanitize untrusted HTML, and use Content Security Policy.

**HTTPS**

Encrypts communication between browser and server using TLS.

**Cookie security**

Use HttpOnly, Secure, and appropriate SameSite attributes for session cookies.

**Authorization**

Backend must verify permissions on every protected operation. Hiding a React button is not access control.

### **CORS vs CSRF vs XSS**

| Concept       | Main concern                                  |
| ------------- | --------------------------------------------- |
| CORS          | Cross-origin response access                  |
| CSRF          | Unwanted authenticated actions                |
| XSS           | Script injection and execution                |
| HTTPS         | Data confidentiality and integrity in transit |
| Authorization | Whether the user can perform an action        |

# **7. Senior-level combined scenario questions**

These scenarios combine multiple concepts. Try answering them without looking at the hints first.

**Practice questions**

8/8 hints revealed

**1. A dashboard fires 100 requests. Some return 429, some time out, and users navigate away. Design the request-management layer.**

**HINT**

Concurrency pool, AbortController, retry queue, Retry-After, exponential backoff, request priorities.

Hide hint

**2. Two users update the same bank account settings. Both fetched the same initial version. How do you prevent overwriting?**

**HINT**

ETag, If-Match, atomic backend version check, 412 response, conflict resolution.

Hide hint

**3. A payment request times out, but the payment may already have been processed. The user clicks Pay again.**

**HINT**

Idempotency key, persistent backend record, atomic reservation, stored result, same key for retry.

Hide hint

**4. A user logs out in one tab while another tab is refreshing its access token.**

**HINT**

Server-side session invalidation, cross-tab coordination, refresh failure handling, clear local authentication state.

Hide hint

**5. A cached transaction list is shown after the user switches accounts.**

**HINT**

User/account-scoped cache keys, cache invalidation, authorization checks, avoid cross-account data reuse.

Hide hint

**6. An API returns 200, but the React application cannot read its response.**

**HINT**

Inspect CORS headers, preflight, allowed origin, credentials, allowed headers and methods.

Hide hint

**7. A search response arrives after the user has changed filters and navigated to page two.**

**HINT**

Request identity, cancellation, query-key separation, stale-response prevention.

Hide hint

**8. A user can see an admin-only button hidden in React but still calls the admin API.**

**HINT**

Backend authorization, role/permission validation, deny by default, audit logging.

Hide hint

## **8. What you should be able to implement in a senior React interview**

| Implementation                        | Core concepts                  |
| ------------------------------------- | ------------------------------ |
| API client with interceptors          | Authentication, retries        |
| Request concurrency manager           | Concurrency, cancellation      |
| Search with stale-response prevention | Race conditions                |
| Optimistic update with rollback       | Concurrency, cache consistency |
| ETag-based update                     | Cache validation, lost updates |
| Idempotent payment flow               | Safe retries                   |
| Protected route and permission system | Authentication, authorization  |
| Secure API integration                | CORS, CSRF, XSS                |

**Recommended learning order:** Concurrency → Race conditions → Idempotency → Cache validation → Authentication lifecycle → Browser security.

This order builds from JavaScript asynchronous behavior toward complete application-level system design.

# **24 Advanced React + JavaScript Interview Answers**

These questions cover six important areas of senior frontend engineering:

1. Request concurrency and scheduling
2. Idempotency and distributed systems
3. Race conditions and React lifecycle
4. HTTP caching and cache consistency
5. Authentication and token rotation
6. Browser security

For each question, focus on **the problem, implementation, edge cases, and production considerations**.

# **1. Concurrency and request management**

## **1. How do you cancel pending tasks?**

**Scenario:** You have 100 API requests in a queue with a concurrency limit of five. The user navigates away. You want to cancel both running and pending tasks.

Use `AbortController` for running requests and a cancellation flag for queued requests.

```javascript
function createTaskQueue(limit) {
  const queue = [];
  const running = new Set();

  let cancelled = false;

  async function worker() {
    while (!cancelled) {
      const task = queue.shift();

      if (!task) return;

      const controller = new AbortController();
      running.add(controller);

      try {
        await task(controller.signal);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        running.delete(controller);
      }
    }
  }

  return {
    add(task) {
      if (!cancelled) queue.push(task);
    },

    async start() {
      await Promise.all(Array.from({ length: limit }, () => worker()));
    },

    cancel() {
      cancelled = true;
      queue.length = 0;

      running.forEach((controller) => {
        controller.abort();
      });
    },
  };
}
```

Usage:

```javascript
const queue = createTaskQueue(5);

for (let i = 0; i < 100; i++) {
  queue.add((signal) => fetch(`/api/users/${i}`, { signal }));
}

const execution = queue.start();

// Cancel all running and pending tasks.
queue.cancel();

await execution;
```

**Important:** Aborting a browser request doesn't guarantee the backend stops processing it.

Production considerations:

- Return cancellation results to callers.
- Support individual task cancellation.
- Handle tasks that ignore the abort signal.
- Do not silently discard queued work when callers need to know it was cancelled.

## **2. How do you prioritize important API requests?**

**Scenario:** A dashboard loads:

- User profile.
- Account balance.
- Transaction history.
- Analytics.
- Notifications.

Account balance is more important than analytics.

Use a priority queue.

```javascript
class PriorityQueue {
  constructor() {
    this.tasks = [];
  }

  add(task, priority = 3) {
    this.tasks.push({ task, priority });

    this.tasks.sort((a, b) => a.priority - b.priority);
  }

  next() {
    return this.tasks.shift();
  }

  get size() {
    return this.tasks.length;
  }
}
```

Usage:

```javascript
const queue = new PriorityQueue();

queue.add(fetchAccountBalance, 1);
queue.add(fetchUserProfile, 1);
queue.add(fetchTransactions, 2);
queue.add(fetchAnalytics, 5);
```

Lower number means higher priority.

| Priority | Request         |
| -------- | --------------- |
| 1        | Account balance |
| 2        | Transactions    |
| 3        | Notifications   |
| 5        | Analytics       |

**Production improvements:**

- Combine priority scheduling with a concurrency limit.
- Prevent starvation of low-priority tasks.
- Allow cancellation of queued tasks.
- Consider separate queues for critical and background traffic.

## **3. How do you implement a queue with retry and backoff?**

**Scenario:** An API temporarily fails because of network issues or server overload.

Use exponential backoff:

\\[ delay = \min(maxDelay,\ baseDelay \times 2^{attempt}) \\]

Add jitter to avoid synchronized retries.

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retryTask(task, maxRetries = 3, baseDelay = 500) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await task();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const exponential = baseDelay * 2 ** attempt;

      const jitter = Math.random() * 300;

      await sleep(exponential + jitter);
    }
  }
}
```

Example delays are approximately:

- First retry: 500 ms.
- Second retry: 1,000 ms.
- Third retry: 2,000 ms.

**Production considerations:**

Do not retry every error.

| Error           | Typical approach             |
| --------------- | ---------------------------- |
| Network failure | Retry selectively            |
| 400             | Don't retry                  |
| 401             | Refresh authentication first |
| 403             | Don't retry                  |
| 429             | Respect Retry-After          |
| 500             | Retry selectively            |
| 503             | Retry with backoff           |

For POST requests, use an idempotency mechanism before retrying operations that could create resources.

## **4. How do you prevent duplicate requests?**

**Scenario:** Five React components request the same user profile simultaneously.

Instead of sending five requests, share one in-flight promise.

```javascript
const inFlightRequests = new Map();

function fetchDeduplicated(url) {
  if (inFlightRequests.has(url)) {
    return inFlightRequests.get(url);
  }

  const promise = fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Request failed");
      }

      return response.json();
    })
    .finally(() => {
      inFlightRequests.delete(url);
    });

  inFlightRequests.set(url, promise);

  return promise;
}
```

Usage:

```javascript
const [a, b, c] = await Promise.all([
  fetchDeduplicated("/api/user/1"),
  fetchDeduplicated("/api/user/1"),
  fetchDeduplicated("/api/user/1"),
]);
```

Only one network request is made.

**Important:** This is in-flight deduplication, not persistent caching.

Production improvements:

- Include query parameters and relevant headers in the key.
- Scope requests by authenticated user.
- Handle cancellation when multiple consumers share one request.
- Consider TanStack Query, which already supports query deduplication.

## **5. How do you handle 429 responses inside a concurrency pool?**

**Scenario:** Five requests are running simultaneously. The server responds with 429.

The pool should respect the server's retry instructions and avoid flooding the API again.

```javascript
function retryAfterMs(response) {
  const value = response.headers.get("Retry-After");

  if (!value) return 1000;

  const seconds = Number(value);

  if (Number.isFinite(seconds) && seconds >= 0) {
    return seconds * 1000;
  }

  const date = Date.parse(value);

  return Number.isNaN(date) ? 1000 : Math.max(0, date - Date.now());
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestWithRetry(url, signal) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url, { signal });

    if (response.status !== 429) {
      return response;
    }

    if (attempt >= 3) {
      throw new Error("Rate limit exceeded");
    }

    await sleep(retryAfterMs(response));
  }
}
```

**Important production detail:** A simple retry inside a worker keeps that worker occupied while waiting. A better scheduler can temporarily pause the affected API queue, release the worker, and reschedule the task.

Also:

- Apply a shared cooldown for the relevant rate-limit scope.
- Respect `Retry-After`.
- Add jitter when appropriate.
- Keep the concurrency limit active after rescheduling.

# **2. Idempotency and distributed systems**

## **6. What happens if two requests with the same idempotency key arrive simultaneously?**

**Scenario:** A user clicks Pay twice.

Both requests contain:

```http
Idempotency-Key: payment-123
```

A simple database lookup is insufficient:

```plaintext
Request A: Key does not exist
Request B: Key does not exist
Request A: Create payment
Request B: Create payment
```

Both could create duplicate payments.

**Solution:** Atomically reserve the key using a unique database constraint.

Example table:

| key         | status     | result |
| ----------- | ---------- | ------ |
| payment-123 | PROCESSING | null   |

Processing flow:

```plaintext
Request A ──┐
            ├── Atomic insert of key
Request B ──┘
                 |
           Unique constraint
                 |
       ┌─────────┴─────────┐
       |                   |
   Request A           Request B
   Wins reservation    Duplicate key
       |                   |
   Process payment    Check status
       |                   |
   Store result       Return in-progress
       |               or stored result
   Return result
```

Use a unique index:

```sql
CREATE UNIQUE INDEX unique_idempotency_key
ON idempotency_records(user_id, idempotency_key);
```

**Key point:** The reservation must be atomic. Both requests must not be allowed to claim the same key.

## **7. What if the server crashes after processing but before storing the result?**

This is a difficult distributed-systems problem.

Example:

```plaintext
1. Receive payment request.
2. Process payment successfully.
3. Server crashes.
4. Idempotency result was not stored.
5. Client retries.
6. Payment may be processed again.
```

**Solution options:**

1. Store the operation state and result transactionally with the business operation when both share the same database.
2. Use a transactional outbox for reliable event publication.
3. Use downstream idempotency support if an external payment provider is involved.
4. Reconcile uncertain operations using a durable operation ID.

Example database transaction:

```sql
BEGIN;

INSERT INTO payments (
  operation_id,
  amount,
  status
)
VALUES (
  'payment-123',
  500,
  'COMPLETED'
);

UPDATE idempotency_records
SET status = 'COMPLETED',
    response_body = '{"success":true}'
WHERE idempotency_key = 'payment-123';

COMMIT;
```

This example assumes the payment operation and idempotency record are in the same transactional database.

**Important:** A database transaction cannot atomically commit an external payment provider's action. That requires provider-side idempotency and reconciliation.

## **8. How do you handle an idempotency key with a different payload?**

Example:

First request:

```json
{
  "amount": 500,
  "currency": "INR"
}
```

Second request with the same key:

```json
{
  "amount": 1000,
  "currency": "INR"
}
```

The server should reject the second request.

Typical response:

```http
HTTP/1.1 409 Conflict
```

Backend strategy:

1. Generate a canonical representation of the request.
2. Calculate a payload fingerprint or hash.
3. Store it alongside the idempotency key.
4. Compare fingerprints on reuse.
5. Reject mismatched payloads.

```javascript
if (existingRecord) {
  if (existingRecord.payloadHash !== incomingHash) {
    return res.status(409).json({
      message: "Idempotency key reused with different payload",
    });
  }

  return res
    .status(existingRecord.responseStatus)
    .json(existingRecord.responseBody);
}
```

The server should also scope keys to the authenticated user and operation.

## **9. How do you prevent duplicate processing across multiple backend instances?**

**Scenario:** Your application has three backend instances behind a load balancer.

```plaintext
             Load Balancer
              /    |    \
             /     |     \
          API 1  API 2  API 3
             \     |     /
               Database
```

An in-memory Map on API 1 cannot protect API 2 and API 3.

Use shared coordination:

- Database unique constraints.
- Redis atomic operations or distributed locks where appropriate.
- Durable job queues.
- Transactional state changes.
- Idempotent consumers.

**Recommended approach:** For idempotency, use a durable database record with a unique constraint as the source of truth. Redis can improve coordination, but should not replace durable correctness.

For event consumers, maintain a unique event ID and atomically record processed events with the business update.

# **3. Race conditions and React lifecycle**

## **10. What happens if a component unmounts during a request?**

React component unmounts, but an ordinary fetch may still be running.

Without cleanup, the result may be wasted and associated resources remain active.

Use `AbortController`.

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  loadUsers();

  return () => {
    controller.abort();
  };
}, []);
```

**Important:** React's cleanup runs on unmount and before the effect runs again with changed dependencies.

With modern React, the main concern is correct cancellation, stale results, and resource cleanup—not simply avoiding a warning.

## **11. How do you handle out-of-order WebSocket messages?**

**Scenario:** You receive account updates.

```plaintext
Message 1: version 10
Message 2: version 12
Message 3: version 11
```

If version 11 overwrites version 12, state becomes stale.

Use server-generated sequence numbers or versions.

```javascript
function applyUpdate(current, incoming) {
  if (incoming.version <= current.version) {
    return current;
  }

  return incoming;
}
```

For more complex systems:

- Use monotonic per-entity versions.
- Detect missing sequence numbers.
- Request a snapshot or replay missing events.
- Deduplicate event IDs.
- Partition ordering by entity or stream.

**Important:** Do not assume WebSocket delivery guarantees the business ordering you need across reconnects or multiple producers.

## **12. How do you prevent stale updates in Redux?**

**Scenario:** Two requests fetch the same data. The older request finishes last.

Redux Toolkit provides `requestId` in `createAsyncThunk`.

```javascript
export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
});
```

Reducer:

```javascript
const usersSlice = createSlice({
  name: "users",

  initialState: {
    data: [],
    currentRequestId: null,
    status: "idle",
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state, action) => {
        state.currentRequestId = action.meta.requestId;
        state.status = "loading";
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }

        state.data = action.payload;
        state.status = "succeeded";
        state.currentRequestId = null;
      })

      .addCase(fetchUsers.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) {
          return;
        }

        state.status = "failed";
        state.currentRequestId = null;
      });
  },
});
```

Only the latest request can update this slice.

**Important:** This example assumes one global users request. For independent queries, track request IDs per query or entity key. RTK Query is often a better fit for server-state caching and deduplication.

## **13. How do you handle race conditions during pagination?**

**Scenario:**

```plaintext
Page 1 request starts
Page 2 request starts
Page 2 response arrives
Page 1 response arrives
```

If the application blindly appends responses, the list may be incorrect.

Use:

- Query identity.
- Page number or cursor.
- Request identity.
- Cancellation when appropriate.
- Deduplication by record ID.

Example:

```javascript
const pages = new Map();

async function fetchPage(page, query) {
  const key = `${query}:${page}`;

  if (pages.has(key)) {
    return pages.get(key);
  }

  const response = await fetch(
    `/api/users?page=${page}&q=${encodeURIComponent(query)}`,
  );

  if (!response.ok) {
    throw new Error("Page request failed");
  }

  const result = await response.json();

  pages.set(key, result);

  return result;
}
```

For infinite scrolling, keep separate page results and combine them in the intended order.

**Senior-level point:** A cursor-based pagination API is often more reliable than offset pagination when records are changing frequently.

## **14. How do you avoid duplicate effects in React Strict Mode?**

In development, React Strict Mode may run an effect's setup, cleanup, and setup again to expose missing cleanup logic.

This can make an API request appear twice.

**Incorrect approach:**

```javascript
const hasRun = useRef(false);

useEffect(() => {
  if (hasRun.current) return;

  hasRun.current = true;
  fetchUsers();
}, []);
```

This hides the symptom rather than fixing effect cleanup. It can also cause issues with real remounts.

**Better approach:**

```javascript
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/users", {
    signal: controller.signal,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Request failed");
      }

      return response.json();
    })
    .then(setUsers)
    .catch((error) => {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    });

  return () => controller.abort();
}, []);
```

For server-state fetching, use TanStack Query or RTK Query.

**Important:** Aborting the first development request does not guarantee the server never received it. Mutations should be triggered by user actions and designed with appropriate idempotency rather than relying on effects to execute exactly once.

# **4. HTTP caching and cache consistency**

## **15. Difference between ETag and Last-Modified?**

Both support conditional requests.

| ETag                              | Last-Modified                       |
| --------------------------------- | ----------------------------------- |
| Resource representation validator | Modification timestamp              |
| Usually more precise              | Usually second-level date precision |
| Uses `If-None-Match`              | Uses `If-Modified-Since`            |
| Can represent version changes     | Represents modification time        |

Example ETag:

```http
ETag: "users-v5"
```

Client:

```http
If-None-Match: "users-v5"
```

Example Last-Modified:

```http
Last-Modified: Fri, 01 Jan 2027 10:00:00 GMT
```

Client:

```http
If-Modified-Since: Fri, 01 Jan 2027 10:00:00 GMT
```

ETag is generally the stronger validator when timestamp precision is insufficient.

## **16. Difference between no-cache and no-store?**

This is a very common interview question.

| Directive  | Meaning                                   |
| ---------- | ----------------------------------------- |
| `no-cache` | May store, but must validate before reuse |
| `no-store` | Must not store the response               |

Example:

```http
Cache-Control: no-cache
```

The browser may retain the response but needs to validate it before reuse.

```http
Cache-Control: no-store
```

The browser and compliant caches should not store the response.

**Remember:** `no-cache` does not mean caching is disabled.

## **17. How do you invalidate cached data after a mutation?**

**Scenario:** User updates a transaction category. The old transaction list remains visible.

You need to invalidate related cached queries.

### **TanStack Query example**

```javascript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: updateTransaction,

  onSuccess: (updatedTransaction) => {
    queryClient.setQueryData(
      ["transaction", updatedTransaction.id],
      updatedTransaction,
    );

    queryClient.invalidateQueries({
      queryKey: ["transactions"],
    });
  },
});
```

Possible strategies:

1. Update cached data directly.
2. Invalidate related queries.
3. Optimistically update and rollback on failure.
4. Refetch data from the server.

**Senior-level point:** Invalidate all affected views, not just the screen where the mutation happened.

## **18. Difference between browser cache and TanStack Query cache?**

| Browser HTTP cache                     | TanStack Query cache                     |
| -------------------------------------- | ---------------------------------------- |
| Managed by browser                     | Managed by application library           |
| Uses HTTP caching headers              | Uses query keys and stale-time policies  |
| Can avoid network requests             | Can share server state across components |
| Uses ETag and Last-Modified validation | Uses query invalidation and refetching   |
| Stores HTTP representations            | Stores parsed application data           |

Example:

```javascript
useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
  staleTime: 60_000,
});
```

Here, `staleTime` controls when TanStack Query considers its cached data stale. It is not the same thing as HTTP `max-age`.

Both caching layers can work together.

## **19. How do you prevent one user's data from appearing in another user's cache?**

**Scenario:** User A logs out. User B logs in on the same browser.

If query keys are not scoped correctly, old data might appear.

Use identity-aware query keys:

```javascript
useQuery({
  queryKey: ["transactions", userId, accountId],
  queryFn: () => getTransactions(accountId),
  enabled: Boolean(userId && accountId),
});
```

On logout:

```javascript
queryClient.clear();
```

Also:

- Clear user-specific persisted cache.
- Avoid using shared keys for different accounts.
- Do not treat client cache isolation as authorization.
- Always enforce access control on the backend.

# **5. Authentication lifecycle**

## **20. Why not store refresh tokens in localStorage?**

`localStorage` is accessible to JavaScript.

If malicious JavaScript executes through an XSS vulnerability, it can read tokens stored there.

A common design is:

| Token         | Storage                       |
| ------------- | ----------------------------- |
| Access token  | In-memory JavaScript variable |
| Refresh token | HttpOnly Secure cookie        |

Example:

```http
Set-Cookie: refreshToken=...;
HttpOnly;
Secure;
SameSite=Strict;
Path=/api/auth/refresh
```

The refresh cookie cannot be read through `document.cookie`.

**Important:** HttpOnly reduces token theft through JavaScript but does not eliminate CSRF or all session risks.

## **21. How do you handle refresh token rotation?**

Instead of using the same refresh token repeatedly, the backend issues a new refresh token after successful refresh.

```plaintext
Initial login
     |
     v
Refresh Token A
     |
     v
Refresh request
     |
     v
Validate Token A
     |
     v
Issue Token B
     |
     v
Invalidate Token A
```

Backend maintains token family/session information.

If an already-used refresh token appears again, the backend can detect possible token reuse and revoke the affected session family according to its security policy.

**Important:** Rotation must be coordinated with concurrent refresh requests. Otherwise, a legitimate second request may look like token reuse.

## **22. What happens when two tabs refresh simultaneously?**

**Scenario:**

```plaintext
Tab A: Access token expires
Tab B: Access token expires
```

Both tabs send refresh requests using the same cookie.

Depending on backend rotation behavior:

- Tab A refreshes successfully.
- Tab B attempts to use the old token.
- Tab B may receive a failure or trigger reuse detection.

**Solutions:**

- Coordinate refresh operations across tabs with the Web Locks API where supported.
- Use `BroadcastChannel` to notify other tabs that refresh completed.
- Have the backend handle concurrent refresh requests safely.
- Keep session state consistent across tabs.

Example notification:

```javascript
const channel = new BroadcastChannel("auth");

channel.postMessage({
  type: "TOKEN_REFRESHED",
});

channel.onmessage = (event) => {
  if (event.data.type === "TOKEN_REFRESHED") {
    // Recheck authentication state or request
    // a valid access token through the auth layer.
  }
};
```

Do not broadcast refresh tokens through the channel.

## **23. How do you prevent an infinite refresh loop?**

Use a retry flag and exclude the refresh endpoint itself.

```javascript
if (
  error.response?.status === 401 &&
  !originalRequest._retry &&
  !originalRequest.url?.includes("/auth/refresh")
) {
  originalRequest._retry = true;

  // Refresh token and retry original request once.
}
```

Also:

- Use a shared refresh promise for concurrent failures.
- Clear authentication state if refresh fails.
- Do not refresh on 403.
- Do not repeatedly retry a request that remains unauthorized.
- Handle refresh endpoint failures separately.

## **24. Difference between authentication and authorization?**

**Authentication:** Who are you?

**Authorization:** What are you allowed to do?

Example:

A user successfully logs in.

```json
{
  "id": 101,
  "role": "viewer"
}
```

Authentication confirms the user's identity.

Authorization determines whether the user can perform operations.

| Operation          | Viewer | Admin |
| ------------------ | ------ | ----- |
| View transactions  | Yes    | Yes   |
| Create transaction | No     | Yes   |
| Delete transaction | No     | Yes   |
| Manage users       | No     | Yes   |

React can hide buttons based on permissions, but the backend must enforce authorization on every protected operation.

# **Senior React Interview – 24 Model Answers**

Below are interview-ready answers with implementation approaches, important edge cases, and the reasoning expected from a senior developer.

## **1. Concurrency and request management**

### **1. How do you cancel pending tasks?**

I use `AbortController` to cancel running fetch requests and a cancellation flag to stop queued tasks from starting.

```javascript
function createQueue(tasks, limit) {
  const queue = [...tasks];
  const controllers = new Set();
  let cancelled = false;

  async function worker() {
    while (!cancelled && queue.length) {
      const task = queue.shift();
      const controller = new AbortController();

      controllers.add(controller);

      try {
        await task(controller.signal);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        controllers.delete(controller);
      }
    }
  }

  return {
    start() {
      return Promise.all(
        Array.from({ length: Math.min(limit, queue.length) }, () => worker()),
      );
    },

    cancel() {
      cancelled = true;
      queue.length = 0;

      controllers.forEach((controller) => {
        controller.abort();
      });
    },
  };
}
```

**Edge cases:** Tasks already executing might not support cancellation. Also, cancellation of fetch does not guarantee that backend processing stops.

### **2. How do you prioritize important API requests?**

I use a priority queue combined with a concurrency limiter.

Example:

| Priority | Request             |
| -------- | ------------------- |
| 1        | Account balance     |
| 2        | User profile        |
| 3        | Transaction history |
| 5        | Analytics           |

```javascript
class PriorityQueue {
  constructor() {
    this.tasks = [];
  }

  add(task, priority = 3) {
    this.tasks.push({ task, priority });

    this.tasks.sort((a, b) => a.priority - b.priority);
  }

  next() {
    return this.tasks.shift();
  }
}
```

For production, I also implement:

- Maximum concurrent requests.
- Cancellation.
- Starvation prevention.
- Separate foreground and background queues.

### **3. How do you implement a queue with retry and backoff?**

I use exponential backoff with jitter.

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= maxRetries) throw error;

      const delay = Math.min(10_000, 500 * 2 ** attempt);

      await sleep(delay + Math.random() * 300);
    }
  }
}
```

Retry only appropriate failures.

- 400 and 403: normally don't retry.
- 401: handle token refresh.
- 429: respect `Retry-After`.
- 500 and 503: retry selectively.
- POST: use idempotency protection before retrying.

### **4. How do you prevent duplicate requests?**

Use in-flight request deduplication.

```javascript
const requests = new Map();

function fetchOnce(url) {
  if (requests.has(url)) {
    return requests.get(url);
  }

  const promise = fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Request failed");
      }

      return response.json();
    })
    .finally(() => requests.delete(url));

  requests.set(url, promise);

  return promise;
}
```

Three components requesting the same URL share one promise.

For real applications, TanStack Query provides built-in query deduplication and caching.

### **5. How do you handle 429 responses inside a concurrency pool?**

429 means the server has rate-limited the client.

I would:

1. Read `Retry-After`.
2. Pause or reschedule the affected requests.
3. Apply exponential backoff if no retry instruction exists.
4. Add jitter.
5. Keep the concurrency limit.
6. Stop retrying after a defined limit.

```javascript
async function fetchWith429Retry(url, signal) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(url, { signal });

    if (response.status !== 429) {
      return response;
    }

    const value = response.headers.get("Retry-After");
    const seconds = Number(value);

    const delay = Number.isFinite(seconds)
      ? seconds * 1000
      : 1000 * 2 ** attempt;

    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, delay);

      signal?.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          reject(new DOMException("Aborted", "AbortError"));
        },
        { once: true },
      );
    });
  }

  throw new Error("Rate limit exceeded");
}
```

A production scheduler should release the worker while a request is waiting for its retry time.

## **2. Idempotency and distributed systems**

### **6. What happens if two requests with the same key arrive simultaneously?**

Both requests might initially check the database and find no existing key.

A simple check-then-insert approach is unsafe.

**Solution:** Use an atomic database insert protected by a unique constraint.

```sql
CREATE UNIQUE INDEX unique_payment_key
ON idempotency_records(user_id, idempotency_key);
```

The first request reserves the key. The second detects the conflict and checks the existing operation's status.

Possible outcomes:

- Completed: return the stored result.
- Processing: return an in-progress response.
- Failed: follow the defined retry policy.

### **7. What if the server crashes after processing but before storing the result?**

This is the classic uncertain-outcome problem.

Example:

```plaintext
Payment processed
      |
Server crashes
      |
Idempotency result not stored
      |
Client retries
      |
Potential duplicate payment
```

I would use:

- Database transactions when the business operation and idempotency record share a database.
- Transactional outbox for reliable event publication.
- Downstream provider idempotency for external operations.
- Durable operation IDs and reconciliation.

**Important:** A database transaction cannot atomically cover an external payment provider unless that provider supports a suitable idempotency mechanism.

### **8. How do you handle an idempotency key with a different payload?**

Calculate a canonical request fingerprint and store it with the key.

```javascript
if (existingRecord) {
  if (existingRecord.payloadHash !== incomingHash) {
    return res.status(409).json({
      message: "Idempotency key reused with different payload",
    });
  }

  return res
    .status(existingRecord.responseStatus)
    .json(existingRecord.responseBody);
}
```

The same key with a different payload should be rejected.

### **9. How do you prevent duplicate processing across multiple backend instances?**

In-memory Maps are insufficient because each backend instance has separate memory.

I use shared, durable coordination:

- Database unique constraints.
- Atomic database transactions.
- Redis where distributed coordination is appropriate.
- Durable queues.
- Idempotent event consumers.

For critical business operations, I prefer a database uniqueness constraint as the source of truth rather than relying solely on a distributed lock.

## **3. Race conditions and React lifecycle**

### **10. What happens if a component unmounts during a request?**

The request might continue even though its component no longer exists.

Use `AbortController` in the effect cleanup.

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadData() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setUsers(await response.json());
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  loadData();

  return () => controller.abort();
}, []);
```

This also handles dependency changes.

### **11. How do you handle out-of-order WebSocket messages?**

Use server-generated sequence numbers or entity versions.

Example:

```plaintext
Message A: version 10
Message B: version 12
Message C: version 11
```

Reject version 11 after version 12 has already been applied.

```javascript
function updateState(current, incoming) {
  if (incoming.version <= current.version) {
    return current;
  }

  return incoming;
}
```

For missing messages, request a fresh snapshot or replay the missing events.

### **12. How do you prevent stale updates in Redux?**

Use request IDs.

Redux Toolkit's `createAsyncThunk` provides `meta.requestId`.

```javascript
builder
  .addCase(fetchUsers.pending, (state, action) => {
    state.currentRequestId = action.meta.requestId;
  })

  .addCase(fetchUsers.fulfilled, (state, action) => {
    if (state.currentRequestId !== action.meta.requestId) {
      return;
    }

    state.data = action.payload;
    state.currentRequestId = null;
  });
```

Only the latest request updates the state.

For multiple independent queries, maintain request IDs separately for each query key.

### **13. How do you handle race conditions during pagination?**

Suppose page 2 returns before page 1.

I would:

- Associate each response with its page or cursor.
- Store results separately.
- Combine pages in the correct order.
- Deduplicate records using IDs.
- Cancel obsolete requests when appropriate.

For frequently changing datasets, cursor-based pagination is often preferable to offset pagination.

### **14. How do you avoid duplicate effects in React Strict Mode?**

React Strict Mode intentionally performs an additional effect setup/cleanup cycle in development to expose unsafe effects.

I don't disable Strict Mode or use a `useRef` flag to hide duplicate execution.

Instead:

- Make effects clean up correctly.
- Abort obsolete fetch requests.
- Use a query library for server-state deduplication.
- Keep mutations in user-triggered event handlers.
- Make important server operations idempotent.

Remember: Strict Mode does not guarantee that the first request never reaches the server.

## **4. HTTP caching and cache consistency**

### **15. Difference between ETag and Last-Modified?**

| ETag                              | Last-Modified                    |
| --------------------------------- | -------------------------------- |
| Resource representation validator | Modification timestamp           |
| Usually more precise              | Typically second-level precision |
| Uses `If-None-Match`              | Uses `If-Modified-Since`         |
| Supports version-based validation | Supports date-based validation   |

ETag is generally preferred when timestamp precision is insufficient.

### **16. Difference between&#x20;**`no-cache`**&#x20;and&#x20;**`no-store`**?**

| Directive  | Meaning                                   |
| ---------- | ----------------------------------------- |
| `no-cache` | Can store, but must validate before reuse |
| `no-store` | Must not store the response               |

This is a common interview trap: `no-cache` does not mean caching is disabled.

### **17. How do you invalidate cached data after a mutation?**

With TanStack Query:

```javascript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: updateTransaction,

  onSuccess: (updated) => {
    queryClient.setQueryData(["transaction", updated.id], updated);

    queryClient.invalidateQueries({
      queryKey: ["transactions"],
    });
  },
});
```

I can either:

- Update the cached data directly.
- Invalidate affected queries.
- Optimistically update and rollback.
- Refetch from the server.

### **18. Difference between browser cache and TanStack Query cache?**

| Browser cache                 | TanStack Query cache                           |
| ----------------------------- | ---------------------------------------------- |
| Managed by browser            | Managed by JavaScript application              |
| HTTP headers control behavior | Query keys and query policies control behavior |
| Uses ETag and Last-Modified   | Uses invalidation and refetching               |
| Caches HTTP responses         | Caches application data                        |

They work together, but they are separate caching layers.

### **19. How do you prevent one user's data from appearing in another user's cache?**

Include user and account identity in query keys.

```javascript
useQuery({
  queryKey: ["transactions", userId, accountId],
  queryFn: () => getTransactions(accountId),
  enabled: Boolean(userId && accountId),
});
```

On logout:

```javascript
queryClient.clear();
```

Also clear persisted user-specific caches.

Backend authorization must still be enforced independently.

## **5. Authentication lifecycle**

### **20. Why not store refresh tokens in localStorage?**

JavaScript can access localStorage.

An XSS vulnerability could expose a stored refresh token.

A common architecture:

| Token         | Storage                 |
| ------------- | ----------------------- |
| Access token  | In-memory variable      |
| Refresh token | HttpOnly, Secure cookie |

HttpOnly prevents JavaScript from directly reading the refresh token.

However, cookies introduce CSRF considerations, so use appropriate SameSite settings and additional CSRF protections where required.

### **21. How do you handle refresh token rotation?**

Each successful refresh issues a new refresh token and invalidates the old one.

```plaintext
Refresh token A
      |
      v
Refresh request
      |
      v
Validate A
      |
      v
Issue B
      |
      v
Invalidate A
```

The backend tracks token families and detects reuse of previously rotated tokens.

### **22. What happens when two tabs refresh simultaneously?**

Both tabs may attempt to use the same refresh token.

This can cause a rotation conflict.

Solutions:

- Web Locks API for coordinating refresh operations.
- BroadcastChannel for communicating refresh status.
- Backend-side concurrent refresh handling.
- Session state synchronization.

```javascript
const channel = new BroadcastChannel("auth");

channel.postMessage({
  type: "TOKEN_REFRESHED",
});
```

Never broadcast the refresh token itself.

### **23. How do you prevent an infinite refresh loop?**

Use a retry flag and exclude the refresh endpoint.

```javascript
if (
  error.response?.status === 401 &&
  !originalRequest._retry &&
  !originalRequest.url?.includes("/auth/refresh")
) {
  originalRequest._retry = true;

  // Refresh token and retry original request once.
}
```

Additionally:

- Use one shared refresh promise.
- Clear authentication state if refresh fails.
- Never refresh on 403.
- Do not retry the original request indefinitely.

### **24. Difference between authentication and authorization?**

**Authentication = Who are you?**

**Authorization = What are you allowed to do?**

Example:

A user logs in successfully and has the `viewer` role.

| Action              | Viewer | Admin |
| ------------------- | ------ | ----- |
| View transactions   | Yes    | Yes   |
| Create transactions | No     | Yes   |
| Delete transactions | No     | Yes   |
| Manage users        | No     | Yes   |

React can hide unauthorized buttons, but the backend must validate permissions on every protected operation.

# **6. Quick senior interview revision**

| Concept                | Main implementation        | Key edge case                 |
| ---------------------- | -------------------------- | ----------------------------- |
| Concurrency            | Worker pool                | Cancellation                  |
| Prioritization         | Priority queue             | Starvation                    |
| Retry                  | Exponential backoff        | Retry only safe operations    |
| Deduplication          | Shared promise             | Different request parameters  |
| Rate limiting          | Retry-After                | Shared cooldown               |
| Idempotency            | Unique key                 | Simultaneous requests         |
| Crash recovery         | Transactional state        | External side effects         |
| Payload mismatch       | Request fingerprint        | Same key, different payload   |
| Distributed processing | Database constraints       | Multiple instances            |
| Unmount                | AbortController            | Stale results                 |
| WebSocket              | Sequence numbers           | Missing messages              |
| Redux                  | Request ID                 | Multiple query keys           |
| Pagination             | Cursor/request identity    | Out-of-order responses        |
| Strict Mode            | Correct cleanup            | Duplicate server-side effects |
| ETag                   | If-None-Match              | Representation validation     |
| Cache-Control          | no-cache/no-store          | Incorrect caching assumptions |
| Mutation               | Cache invalidation         | Related queries               |
| TanStack Query         | Query cache                | Browser cache interaction     |
| User isolation         | Identity-aware keys        | Logout/login                  |
| Token storage          | HttpOnly cookie            | XSS and CSRF                  |
| Rotation               | Refresh token families     | Token reuse                   |
| Multi-tab              | BroadcastChannel/Web Locks | Concurrent refresh            |
| Refresh loop           | Retry flag                 | Refresh endpoint failure      |
| Authentication         | Identity verification      | Expired session               |
| Authorization          | Permission validation      | Backend enforcement           |

## **7. Test your understanding**

**Knowledge check**

0/6 answered

**1. Five components request the same endpoint simultaneously. What technique reduces network calls?**

Priority queue

In-flight request deduplication

ETag only

AbortController

**2. Two users update the same resource using the same old ETag. What should the second update receive?**

200

204

412 Precondition Failed

304

**3. What is the safest approach to retrying an uncertain POST payment?**

Generate a new key on every retry

Use the same idempotency key

Retry forever

Use GET instead

**4. What does Cache-Control: no-cache mean?**

Never store the response

Store but validate before reuse

Always return 304

Disable ETag

**5. How do you prevent stale Redux responses from overwriting newer results?**

setTimeout

Request identity checking

Disable Strict Mode

Use localStorage

**6. Where should a refresh token commonly be stored in a browser application?**

localStorage

URL query parameter

HttpOnly Secure cookie

Redux state

Check answers

**Interview tip:** Don't just explain which API or hook you use. Explain what happens when two requests execute simultaneously, the network fails, the component unmounts, or the backend processes a request but the response is lost. That is where senior-level understanding becomes visible.

# **Understanding Failure Scenarios in React + API Architecture**

These four situations are extremely important in senior React interviews because real applications rarely execute requests in a perfectly predictable order.

Let's understand each with a practical example.

# **1. What happens when two requests execute simultaneously?**

**Scenario:** A user opens a financial dashboard. Two components request the same account information.

```javascript
// Component A
fetch("/api/account/101");

// Component B
fetch("/api/account/101");
```

Both requests execute independently.

**Without request deduplication**

**Component A**

Request 1

**Component B**

Request 2

**API Server**

Processes two identical requests

Response A

Response B

### **Problems**

- Unnecessary network requests.
- Additional backend load.
- Potentially different response versions.
- More complicated state synchronization.

### **Solution 1: Request deduplication**

Share one in-flight promise.

```javascript
const requestCache = new Map();

function fetchUser(id) {
  const key = `user-${id}`;

  if (requestCache.has(key)) {
    return requestCache.get(key);
  }

  const promise = fetch(`/api/users/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Request failed");
      }

      return response.json();
    })
    .finally(() => {
      requestCache.delete(key);
    });

  requestCache.set(key, promise);

  return promise;
}
```

Now both components share the same request.

### **Solution 2: Concurrency control**

If requests are different, use a concurrency pool.

For example, allow five requests at a time instead of sending 100 simultaneously.

### **Important interview distinction**

| Situation                                | Solution                  |
| ---------------------------------------- | ------------------------- |
| Same request executes twice              | Deduplication             |
| Many different requests execute together | Concurrency pool          |
| Older response arrives last              | Race-condition protection |
| Same mutation executes twice             | Idempotency               |

# **2. What happens when the network fails?**

**Scenario:** React sends a request to the server, but the internet connection disappears.

```javascript
const response = await fetch("/api/users");
```

Possible outcomes include:

- Network unavailable.
- DNS resolution failure.
- Connection timeout.
- Connection reset.
- Request aborted.

For `fetch`, network-level failures generally reject the promise.

However, HTTP errors such as 404 and 500 do not automatically reject the promise.

### **Correct implementation**

```javascript
async function getUsers() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    console.error("API request failed:", error);

    throw error;
  }
}
```

### **How should React handle the failure?**

Maintain separate states:

```javascript
{
  data: [],
  loading: false,
  error: null
}
```

Possible UI states:

Loading

Fetching account information...

Success

Account information loaded.

Error

Unable to load account information.

Offline

Check your internet connection.

### **Should we retry?**

Depends on the request.

| Request | Retry approach                     |
| ------- | ---------------------------------- |
| GET     | Usually safe to retry              |
| PUT     | Can retry if designed idempotently |
| DELETE  | Can retry if designed idempotently |
| POST    | Use idempotency protection         |
| 401     | Refresh token first                |
| 429     | Respect Retry-After                |

**Senior interview point:** A network failure does not necessarily mean the server did not process the request.

This becomes especially important for POST requests.

# **3. What happens when a component unmounts during a request?**

**Scenario:**

A user opens the Users page.

```plaintext
Users Component mounts
       |
       v
GET /api/users starts
       |
       v
User navigates to Dashboard
       |
       v
Users Component unmounts
       |
       v
API response arrives
```

The component no longer needs the result.

Without cancellation:

- The network request may continue.
- Its response may be wasted.
- Associated subscriptions or resources might remain active.

### **Solution: AbortController**

```javascript
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load users");
        }

        const result = await response.json();

        setUsers(result);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    loadUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### **What happens internally?**

1. Component mounts.
2. Controller is created.
3. Fetch receives the abort signal.
4. Component unmounts.
5. React runs effect cleanup.
6. `controller.abort()` is called.
7. Fetch rejects with `AbortError`.
8. The cancellation is handled separately from normal errors.

**Important:** Aborting the request does not guarantee that the backend stopped processing it.

### **Senior interview follow-up**

What if the response is already received but JSON parsing or other asynchronous processing is still happening?

Use an abort check or request identity check before applying the result, depending on the operation. Cancellation alone is not a universal stale-state solution.

# **4. What happens when the backend processes a request but the response is lost?**

Important distributed-systems scenario

**Scenario:** User submits a payment request.

```http
POST /api/payments
```

Backend processes the payment successfully.

But the response never reaches React because the network connection fails.

**What actually happens**

1. **React sends POST**

   Payment request reaches the backend.

2. **Backend processes payment**

   Payment is successfully recorded.

3. **Response is lost**

   Network connection fails before React receives the response.

4. **React sees an error**

   The application cannot tell whether the payment succeeded.

5. **User retries**

   A second payment might be created if the backend does not protect against duplicates.

This is called an **uncertain outcome**.

The critical point is:

**Client timeout ≠ server operation failure.**

### **Solution: Idempotency key**

React generates an operation key:

```javascript
const paymentKey = crypto.randomUUID();
```

Send it with the request:

```javascript
async function createPayment(payment, key) {
  return fetch("/api/payments", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },

    body: JSON.stringify(payment),
  });
}
```

If the network fails, retry with the same key.

```javascript
await createPayment(payment, paymentKey);

// If retry is needed:
await createPayment(payment, paymentKey);
```

The key must remain the same for the same logical payment operation.

### **Backend processing**

```plaintext
Receive request
      |
      v
Read idempotency key
      |
      v
Check database
      |
      +---- Completed ----> Return stored response
      |
      +---- Processing ---> Return in-progress status
      |
      +---- New ----------> Atomically reserve key
                                  |
                                  v
                            Process operation
                                  |
                                  v
                            Store result
                                  |
                                  v
                            Return response
```

The backend must enforce atomic key reservation using a database uniqueness constraint or equivalent durable coordination.

### **What if the backend crashes?**

Suppose payment processing succeeds but the backend crashes before saving the idempotency result.

A database transaction can protect the payment record and idempotency record together if both are in the same database.

For external payment providers, use the provider's idempotency mechanism and reconcile uncertain outcomes. A local database transaction alone cannot guarantee exactly-once execution across an external service.

# **5. Compare all four scenarios**

| Scenario                       | What goes wrong?             | Main solution                       |
| ------------------------------ | ---------------------------- | ----------------------------------- |
| Two requests simultaneously    | Duplicate work               | Deduplication / concurrency control |
| Network failure                | Request outcome unknown      | Error handling and selective retry  |
| Component unmounts             | Unnecessary or stale work    | AbortController                     |
| Response lost after processing | Duplicate business operation | Idempotency key                     |

# **6. One combined real-world interview scenario**

**Question:** You are building a banking dashboard. A user clicks the Transfer button, the request takes a long time, and they navigate away. Meanwhile, the server successfully processes the transfer but the response is lost.

How would you design the flow?

A strong senior-level answer:

1. Generate a unique operation ID for the transfer.
2. Disable duplicate submissions while the operation is being initiated.
3. Send the operation ID as an idempotency key.
4. Let the backend atomically reserve and process that operation.
5. If the UI unmounts, cancel the browser's waiting request where appropriate.
6. Do not assume cancellation means the transfer was cancelled.
7. When the user returns, query the operation status using its operation ID.
8. Retry with the same idempotency key if the outcome remains uncertain.
9. Display the final backend-confirmed status.

**Recommended architecture**

**React Transfer Component**

Operation ID + UI state

**API Layer**

AbortController · Retry · Idempotency key

**Backend**

Atomic reservation · Operation status

**Database / Payment Provider**

Durable operation record · Reconciliation

The most important senior-level distinction is knowing **which problem belongs to React, which belongs to the HTTP client, and which must be solved by the backend**.

- React handles component lifecycle and UI state.
- The API layer handles request scheduling, cancellation, retries, and deduplication.
- The backend handles idempotency, authorization, durable processing, and consistency.
