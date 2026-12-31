***API Interview.md***

Preparing for a frontend interview requires a solid understanding of how your React application communicates with backend servers via REST APIs. This curated guide covers the essential REST API interview questions tailored for a frontend fresher, complete with concise, professional answers.

---

## 1. HTTP Methods & Idempotency

### Q: What are the primary HTTP methods used in REST APIs, and what do they do?

- **`GET`**: Retrieves data from the server. It should be safe and read-only (should not modify server state).
- **`POST`**: Sends data to the server to create a new resource. It is **not** idempotent.
- **`PUT`**: Replaces an existing resource entirely or creates it if it doesn't exist. It **is** idempotent.
- **`PATCH`**: Applies partial modifications to an existing resource.
- **`DELETE`**: Removes a specified resource from the server. It **is** idempotent.

### Q: What does "idempotency" mean in REST APIs?

An operation is idempotent if making multiple identical requests produces the exact same result on the server as making a single request.

- **Idempotent methods:** `GET`, `PUT`, `DELETE` (Calling `DELETE` three times on an already deleted resource still results in the resource being gone).
- **Non-idempotent methods:** `POST` (Calling `POST /checkout` three times might create three separate orders and charge the user three times).

---

## 2. HTTP Status Codes

### Q: What are the common HTTP status codes you should handle on the frontend?

Status codes are grouped into five classes:

- **`200 OK`**: The request succeeded.
- **`201 Created`**: The request succeeded, and a new resource was successfully created (typically returned after a `POST`).
- **`400 Bad Request`**: The server could not process the request due to client-side syntax errors or invalid input.
- **`401 Unauthorized`**: The user is unauthenticated; missing or invalid authentication tokens.
- **`403 Forbidden`**: The user is authenticated, but does not have permission to access the requested resource.
- **`404 Not Found`**: The requested resource or endpoint does not exist on the server.
- **`500 Internal Server Error`**: A generic error indicating something went wrong on the backend server.

---

## 3. The `fetch` API

### Q: How does the native `fetch` API work, and what is a common gotcha with error handling?

`fetch()` is a built-in browser API that returns a **Promise** which resolves to the `Response` object of the request.

> **Crucial Gotcha:** `fetch` **only** rejects a promise on network failures (like a total loss of internet connection or a DNS lookup failure). It **does not** reject on HTTP error statuses like `404` or `500`. If a server responds with a 404, `fetch` considers the request *successful* and resolves.

#### Correct Error Handling Example

```javascript
async function getUserData() {
  try {
    const response = await fetch("/api/user/1");

    // Explicitly check response.ok (status in the range 200–299)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch data:", error);
  }
}
```

---

## 4. CORS (Cross-Origin Resource Sharing)

### Q: What is CORS, and why does it occur in frontend applications?

**CORS** is a security mechanism implemented by web browsers (enforced by the Same-Origin Policy). It prevents a web page from making requests to a different domain than the one that served the web page, unless the server explicitly grants permission via specific HTTP headers (like `Access-Control-Allow-Origin`).

- **Why it happens:** If your React app runs on `http://localhost:5173` and tries to fetch data from `[https://api.mybackend.com](https://api.mybackend.com)`, the browser blocks the response if the backend hasn't configured CORS headers allowing your frontend origin.
- **How to solve it:** The backend server must include appropriate CORS headers. During local development, developers often use a **dev server proxy** (like Vite's `server.proxy` or webpack proxy) to route API calls through the same origin.

---

## 5. Authentication & Authorization

### Q: How do you handle authentication tokens (like JWT) in a frontend application?

Authentication tokens prove who the user is. There are two primary storage strategies:

1. **HttpOnly Cookies (Recommended for Security):** The server sets a cookie marked as `HttpOnly` and `Secure`. JavaScript cannot access it via `document.cookie`, making it immune to **XSS (Cross-Site Scripting)** attacks. The browser automatically attaches cookies to every request.
2. **`localStorage` / `sessionStorage`:** Tokens are stored in web storage and manually attached to API request headers (e.g., `Authorization: Bearer <token>`). While easy to implement, this is vulnerable to XSS attacks because any malicious script running on the page can steal the token.

---

## 6. Caching & Pagination

### Q: How do you handle pagination in frontend API requests?

Pagination prevents loading massive datasets all at once. There are two main strategies managed via query parameters:

- **Offset-based Pagination (`?page=2&limit=10`):** Jumps to specific page numbers. Easy to implement, but performance degrades on large datasets and can cause duplicate items if rows are added or deleted while browsing.
- **Cursor-based Pagination (`?cursor=eyJpZCI6MTA5fQ==&limit=10`):** Uses an opaque string pointer (cursor) pointing to the last fetched item. Ideal for infinite scrolling and high-frequency data feeds because it handles real-time additions/deletions seamlessly.

---

## 7. Error Handling & API Contracts

### Q: What is an API Contract, and why is it important for frontend developers?

An **API Contract** is an agreement between frontend and backend teams defining how communication will occur. It specifies endpoint URLs, HTTP methods, expected request body schemas, query parameters, and exact JSON response structures. Tools like **OpenAPI (Swagger)** are frequently used to document these contracts. It allows frontend developers to mock APIs and build UIs before the backend is fully written.

Bridging the gap between an API contract and a resilient user interface is precisely what interviewers look for when evaluating a frontend developer's architectural thinking. Moving beyond basic syntax, they want to see how you handle real-world edge cases like network latency, race conditions, and security boundaries.

---

### 1. Mapping API Contracts to Methods

An interviewer will look closely at whether you choose the semantic HTTP verb that matches the backend contract:

- **Idempotency & Safety:** Using `GET` for retrieval, `PUT`/`PATCH` for updates, and `POST` for creation.
- **Payload Shape:** Ensuring your request body matches the schema expected by the contract (e.g., sending JSON payloads with proper `Content-Type: application/json` headers).

---

### 2. Defensive Status Code Handling

Production UIs cannot crash or freeze when an API fails. Interviewers evaluate how you handle both success and error responses:

- **Success Ranges (200-299):** Handling standard `200 OK` or `201 Created` payloads.
- **Client Errors (4xx):** Intercepting `401` to trigger a token refresh or redirect to login, handling `403` for permission denied states, and showing validation errors for `400`.
- **Server Errors (5xx):** Catching `500` errors to display a user-friendly fallback UI (e.g., *"Something went wrong on our end. Please try again later."*).

---

### 3. Comprehensive State Management (Loading & Error States)

A reliable UI accounts for asynchronous latency at every stage of the request lifecycle:

- **Loading States:** Using skeleton loaders, disabled buttons, or spinners to prevent duplicate submissions while a request is in flight.
- **Error States:** Displaying inline error messages (e.g., form field errors) or global banners rather than leaving the user staring at an unresponsive screen.
- **Optimistic Updates:** Instantly updating the UI before the API responds (like toggling a "like" button) and rolling back the state if the request fails.

---

### 4. Secure Authentication Transport

Interviewers will test your understanding of how credentials travel across the network:

- **Authorization Headers:** Attaching tokens manually via `Authorization: Bearer <token>` for token-based auth.
- **HttpOnly Cookies:** Relying on the browser to automatically transmit session cookies, protecting your app against Cross-Site Scripting (XSS) token theft.

---

### 5. Demystifying CORS Failures

A classic interview question is: *"Why did my API call fail with a CORS error?"*

- **The Answer:** CORS is a **browser security feature** (Same-Origin Policy), not a server or network failure. The browser successfully reaches the server and gets a response, but because the server's response headers lack the correct `Access-Control-Allow-Origin` directive, the browser blocks your JavaScript code from reading the response data.

---

### 6. Preventing Duplicate & Stale Requests (Race Conditions)

Advanced frontend interviews test whether you can prevent bugs caused by rapid user interaction or out-of-order network responses:

- **Request Cancellation (`AbortController`):** When a user types quickly into a search bar, previous uncompleted `fetch` requests should be aborted so older, slower responses don't overwrite newer data (race conditions).

```javascript
const controller = new AbortController();
fetch("/api/search?q=react", { signal: controller.signal });

// Cancel the request if the user types again
controller.abort();
```

- **Debouncing & Throttling:** Delaying API calls triggered by high-frequency events like window resizing, scrolling, or rapid typing.

***********************

# **API Interview – Senior React Developer Review**

Your notes cover the REST API fundamentals well. They are currently written for a frontend fresher, but several sections can be strengthened for a **Senior React Developer interview**.

The most important topics to improve are HTTP semantics, CORS, authentication, pagination, race conditions, and production error handling.

## **1. Important technical corrections**

| Topic           | Your explanation               | Senior-level clarification                                                                      |
| --------------- | ------------------------------ | ----------------------------------------------------------------------------------------------- |
| GET             | Retrieves data                 | GET is safe and idempotent. It should not modify server state.                                  |
| POST            | Creates a resource             | POST is generally non-idempotent, but backend idempotency keys can protect specific operations. |
| PUT             | Replaces a resource            | PUT is idempotent. Repeating the same request should have the same intended server effect.      |
| PATCH           | Partial update                 | PATCH is not necessarily idempotent. It depends on the operation and patch format.              |
| DELETE          | Removes resource               | DELETE is idempotent in its intended effect, even if subsequent responses differ.               |
| 401             | Unauthenticated                | Authentication is missing or invalid.                                                           |
| 403             | Forbidden                      | The server understands the request but refuses authorization.                                   |
| 404             | Not found                      | Could mean the resource or endpoint is unavailable.                                             |
| CORS            | Browser blocks response        | CORS is enforced by browsers; the server must configure the appropriate policy.                 |
| HttpOnly cookie | Protects token from JavaScript | Reduces token theft through JavaScript, but does not eliminate XSS or CSRF risks.               |

### **Important correction: HttpOnly cookies**

Your statement that HttpOnly cookies are immune to XSS is too strong.

An HttpOnly cookie cannot be read directly by JavaScript, but malicious scripts running on your page may still perform authenticated requests using the browser's cookies.

Also understand:

- `HttpOnly`: JavaScript cannot read the cookie.
- `Secure`: Cookie is sent over HTTPS.
- `SameSite`: Controls cross-site cookie sending.
- CSRF protection: May require additional tokens or origin validation, depending on the architecture.

## **2. Additional HTTP status codes to prepare**

You should know more than just 200, 201, 400, 401, 403, 404 and 500.

| Status | Meaning               | Frontend handling                                   |
| ------ | --------------------- | --------------------------------------------------- |
| 202    | Accepted              | Show processing/in-progress state.                  |
| 204    | No Content            | Do not attempt to parse an empty JSON response.     |
| 206    | Partial Content       | Handle partial content when supported by the API.   |
| 409    | Conflict              | Show conflict or refresh/reconcile state.           |
| 410    | Gone                  | Explain that the resource is no longer available.   |
| 422    | Unprocessable Content | Display validation errors.                          |
| 429    | Too Many Requests     | Respect `Retry-After` and apply controlled retries. |
| 502    | Bad Gateway           | Show a temporary service error.                     |
| 503    | Service Unavailable   | Show temporary unavailability and retry guidance.   |
| 504    | Gateway Timeout       | Show timeout feedback.                              |

## **3. CORS – Understand preflight requests**

One important topic missing from your notes is the **OPTIONS preflight request**.

For example, suppose your React application calls an API using:

```javascript
fetch("https://api.example.com/users", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer token"
  },
  body: JSON.stringify({ name: "John" })
});
```

The browser may first send an OPTIONS request to check whether the server allows the actual request.

**CORS preflight flow**

**React application**

OPTIONS preflight

**Backend CORS validation**

Allowed origin, methods and headers

**Actual PUT request**

A preflight request is not required for every cross-origin request. It depends on the request method, headers and content type.

**Interview question:** Can you fix CORS from React code?

**Answer:** No. CORS permission must be configured by the server. A development proxy can help locally, but it does not replace correct production server configuration.

## **4. Pagination – Senior-level comparison**

| Offset pagination                            | Cursor pagination                                    |
| -------------------------------------------- | ---------------------------------------------------- |
| Uses page and limit                          | Uses cursor and limit                                |
| Easy to jump to page numbers                 | Usually follows sequentially                         |
| Can become expensive for large offsets       | Can perform better with indexed cursor fields        |
| Concurrent inserts/deletes can shift results | More stable when designed with a consistent ordering |
| Good for admin tables                        | Good for feeds and infinite scrolling                |

One correction: cursor pagination does not automatically guarantee consistency during concurrent data changes. The backend needs stable ordering and, where required, snapshot/version semantics.

## **5. Race conditions – Improve your example**

Your current AbortController example demonstrates cancellation, but it does not show the complete React search implementation.

Here is a practical example:

```typescript

import { useEffect, useState } from "react";

function SearchUsers() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setUsers([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/users?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const result: string[] = await response.json();

        setUsers(result);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError("Unable to search users");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users"
      />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {users.map((user, index) => (
        <p key={`${user}-${index}`}>{user}</p>
      ))}
    </div>
  );
}

```

This example combines:

1. Debouncing – waits 400 ms after typing stops.
2. Cancellation – aborts the previous request.
3. Cleanup – clears the previous timer.
4. Error handling – handles failed HTTP requests.
5. Race prevention – prevents aborted requests from updating the UI.

In a production application, use a stable unique user ID as the list key rather than the array index.

## **6. Additional senior-level topics missing from your notes**

These are important additions to your interview preparation.

### **A. Optimistic updates**

**Scenario:** A user clicks a Like button. Should the UI wait for the backend?

A common approach:

1. Update the UI immediately.
2. Send the API request.
3. If successful, retain the updated state.
4. If unsuccessful, roll back or reconcile with the server state.

For concurrent updates, the rollback strategy must avoid overwriting newer state.

### **B. API contract and runtime validation**

TypeScript interface:

```typescript
interface User {
  id: number;
  name: string;
}
```

This does not validate the actual API response.

The backend could return:

```json
{
  "id": "invalid",
  "name": null
}
```

A runtime schema validator such as Zod can verify the actual response before your application trusts it.

### **C. Request deduplication**

**Scenario:** Five components request the same user data simultaneously.

A server-state library such as TanStack Query can share an in-flight query for the same query key within the same QueryClient.

This avoids unnecessary duplicate requests in suitable situations.

### **D. API versioning**

Examples:

```plaintext
/api/v1/users
/api/v2/users
```

Versioning helps backend teams introduce contract changes without unexpectedly breaking older frontend clients.

### **E. Rate limiting**

If the backend returns:

```plaintext
HTTP 429 Too Many Requests
Retry-After: 10
```

The client should respect the server's retry guidance instead of repeatedly sending requests.

### **F. Idempotency**

**Scenario:** The user submits an order, but the browser times out.

The browser does not know whether the backend processed the order.

Use a backend-supported idempotency key:

```http
POST /api/orders
Idempotency-Key: unique-operation-id
```

The backend should recognize repeated requests with the same key and avoid creating duplicate orders.

## **7. Senior React API interview questions**

Here are 12 additional scenario-based questions worth practising.

**Senior interview practice**

10/12 answered

**Q1. A GET API returns HTTP 500. Why doesn't fetch enter catch automatically?**

Fetch rejects on network-level failures, not ordinary HTTP error statuses. Check response.ok and throw or return a normalized error.

**Q2. A user types React, then Redux, quickly. The React response arrives last. What do you do?**

Cancel the previous request and guard against stale responses using request identity or a query library.

**Q3. The backend returns HTTP 204. What happens if you call response.json()?**

Parsing an empty response as JSON can fail. Handle 204 explicitly.

**Q4. The browser reports a CORS error. Can you add Access-Control-Allow-Origin to fetch headers?**

No. The server must send the CORS response headers. Adding that request header does not grant permission.

**Q5. A POST request times out. Is it safe to retry?**

Not necessarily. The backend may have processed it. Use idempotency keys or check operation status.

**Q6. The API returns 401 for ten simultaneous requests. What is a robust token refresh strategy?**

Coordinate refresh through one shared in-flight promise and retry eligible requests once.

**Q7. A list contains 100,000 records. Should you download everything?**

Usually not. Use server-side pagination, filtering and sorting, with virtualization if the rendered list is large.

**Q8. The API contract changes the user field from name to fullName. How do you reduce breakage?**

Show answer

**Q9. An optimistic update fails. How do you restore the UI?**

Show answer

**Q10. Five components request the same data. How do you reduce duplicate requests?**

Use shared server-state caching and consistent query keys, or a shared request-deduplication layer.

**Q11. The backend returns invalid JSON data that TypeScript claims is User[]. What protects the application?**

Runtime validation at the API boundary, followed by a controlled error state.

**Q12. How do you prevent sensitive information from appearing in API logs?**

Redact authorization headers, cookies and sensitive payload fields; log request IDs, timing and safe diagnostic metadata.

Reveal all answers

## **8. Final interview-ready answer**

> In a React application, I communicate with backend services using REST APIs over HTTP. I select HTTP methods based on their semantics, handle status codes appropriately, and maintain loading, success, empty and error states.
>
> I centralize network communication in an API client and keep business-specific API operations in service modules. For complex applications, I use a server-state solution such as TanStack Query to manage caching, request deduplication, retries and background synchronization.
>
> I also handle race conditions using request cancellation, debounce search operations, validate API responses when necessary, and implement secure authentication.
>
> From a senior engineering perspective, I pay particular attention to idempotency, duplicate submissions, API contracts, pagination, CORS, observability and the boundary between frontend responsibilities and backend security.

**Key distinction:** A junior developer knows how to call an API. A senior developer understands what happens when the API is slow, unavailable, returns unexpected data, or succeeds while the browser never receives the response.
