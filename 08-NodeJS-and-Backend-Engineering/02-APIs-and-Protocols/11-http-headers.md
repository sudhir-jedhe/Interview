**HTTP Headers** are the core metadata components of HTTP requests and responses. They act as key-value pairs transmitted between a client (like a browser or mobile app) and a server, carrying crucial instructions about authentication, caching, data formats, security, and connection behavior.

---

## 1. The Four Main Categories of HTTP Headers

HTTP headers are generally categorized based on where they appear in the request-response lifecycle:

### A. Request Headers

Sent by the client to give the server additional context about the request, the user's environment, or what data formats the client can handle.

- _Examples:_ `User-Agent`, `Authorization`, `Accept`, `Host`

### B. Response Headers

Sent by the server back to the client to provide additional context about the server itself or how the client should handle the response.

- _Examples:_ `Server`, `Set-Cookie`, `ETag`, `Access-Control-Allow-Origin`

### C. Representation (Payload) Headers

Describe the actual body/content of the message (whether in a request or a response), such as its size, compression format, or MIME type.

- _Examples:_ `Content-Type`, `Content-Length`, `Content-Encoding`, `Content-Language`

### D. General Headers

Headers that apply to both requests and responses alike, but don't relate to the body payload itself.

- _Examples:_ `Cache-Control`, `Connection`, `Date`, `Via`

---

## 2. Most Common & Essential Headers in Practice

| Header Category         | Header Name                   | Purpose / Description                                                     | Example Value                                       |
| ----------------------- | ----------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------- |
| **Content Negotiation** | `Content-Type`                | Tells the receiver what media format the request/response body is in.     | `application/json`, `text/html`                     |
| **Content Negotiation** | `Accept`                      | Informs the server what media types the client is willing to receive.     | `application/json`, `image/webp`                    |
| **Authentication**      | `Authorization`               | Carries credentials or tokens to authenticate the client.                 | `Bearer eyJhbGciOi...`                              |
| **Caching**             | `Cache-Control`               | Directives for caching mechanisms in browsers and CDNs.                   | `no-cache`, `max-age=3600`                          |
| **Security**            | `Strict-Transport-Security`   | Enforces secure (HTTPS) connections (HSTS).                               | `max-age=31536000; includeSubDomains`               |
| **Security**            | `X-Content-Type-Options`      | Prevents browsers from MIME-sniffing away from the declared content-type. | `nosniff`                                           |
| **CORS**                | `Access-Control-Allow-Origin` | Specifies which domains are allowed to access resource responses.         | `[https://example.com](https://example.com)` or `*` |
| **Client Info**         | `User-Agent`                  | Contains information about the browser, operating system, and device.     | `Mozilla/5.0 (Windows NT 10.0)...`                  |

---

## 3. Custom Headers & Best Practices

- **Custom Headers (`X-` Prefix):** Historically, developers prefixed custom, non-standard headers with `X-` (e.g., `X-Request-ID`, `X-Custom-Auth`). However, RFC 6648 deprecated the `X-` prefix because standardizing headers caused confusion when they later became official. Today, you can use any clear, descriptive name without the prefix (e.g., `Request-ID` or `App-Version`).
- **Case Insensitivity:** HTTP header names are **case-insensitive** according to the HTTP specification (e.g., `content-type`, `Content-Type`, and `CONTENT-TYPE` are treated identically by HTTP parsers). However, convention dictates Pascal-Kebab-Case (e.g., `Content-Type`).
- **Security Considerations:** Never put sensitive information (like unencrypted passwords or internal API secrets) into custom request headers unless they are encrypted over TLS (HTTPS). Additionally, be mindful of header size limits enforced by web servers and proxies (usually between 8KB to 32KB total).

**HTTP headers** are key-value pairs passed between a client (browser, mobile app, API consumer) and a server in every HTTP request and response. They carry essential metadata about authentication, content formatting, caching rules, security constraints, and network state.

---

**Core Header Categories**

- **Request Headers:** Sent by the client to describe itself, configure auth, or specify acceptable response types (e.g., `Authorization`, `Accept`, `User-Agent`).
- **Response Headers:** Sent by the server to provide server context, set cookies, or guide client behavior (e.g., `Set-Cookie`, `Server`, `Location`).
- **Representation / Payload Headers:** Describe the body content directly (e.g., `Content-Type`, `Content-Length`, `Content-Encoding`).
- **General Headers:** Apply to the overall transmission rather than the payload (e.g., `Connection`, `Date`, `Cache-Control`).

---

**High-Priority Headers by Function**

| Category           | Header                        | Purpose                                                            | Example Value                                               |
| ------------------ | ----------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------- |
| **Authentication** | `Authorization`               | Passes bearer tokens, basic auth, or API credentials               | `Bearer eyJhbGciOi...`                                      |
| **Content Type**   | `Content-Type`                | Declares the media format of the payload body                      | `application/json; charset=utf-8`                           |
| **Negotiation**    | `Accept`                      | Informs the server what format the client expects                  | `application/json`, `text/html`                             |
| **Caching**        | `Cache-Control`               | Dictates caching behavior across browsers and CDNs                 | `public, max-age=86400, must-revalidate`                    |
| **Conditional**    | `If-None-Match` / `ETag`      | Prevents re-downloading unchanged data ($304\text{ Not Modified}$) | `ETag: "686897696a7c8"`                                     |
| **CORS**           | `Access-Control-Allow-Origin` | Governs cross-domain browser access                                | `[https://app.example.com](https://app.example.com)` or `*` |
| **Security**       | `Strict-Transport-Security`   | Enforces HTTPS connections (HSTS)                                  | `max-age=31536000; includeSubDomains`                       |
| **Security**       | `Content-Security-Policy`     | Restricts allowed scripts, styles, and asset origins               | `default-src 'self'`                                        |

---

**Key Technical Rules**

- **Case Insensitivity:** Header names are case-insensitive per RFC 7230 (`content-type` is identical to `Content-Type`), though Pascal-Kebab-Case is the standard convention.
- **Custom Headers:** Standardize on clear names like `Request-Id` or `Api-Version`. The legacy `X-` prefix (e.g., `X-Custom-Header`) was deprecated in RFC 6648.
- **Size Limits:** Web servers and load balancers typically enforce limits between **8 KB and 32 KB** total across all headers in a single request. Keep tokens and metadata lean.

Your notes cover the important HTTP headers. They are a good foundation for API and React interviews. However, there are a few technical corrections and some important headers missing.

Let's organize this into a **senior-level HTTP Headers interview guide**, including practical React, Fetch, Axios, and Node.js examples.

# **1. HTTP header categories**

Your four categories are useful for learning, but there is an important standards distinction.

HTTP/1.1 historically classified headers as:

- General headers
- Request headers
- Response headers
- Entity headers (now generally discussed as representation metadata)

Modern HTTP specifications organize fields according to their semantics rather than relying on these four categories as strict universal classifications.

| Category       | Examples                          | Purpose                             |
| -------------- | --------------------------------- | ----------------------------------- |
| Request        | Authorization, Accept, Origin     | Client request context              |
| Response       | Set-Cookie, Location, ETag        | Server response instructions        |
| Representation | Content-Type, Content-Encoding    | Describe the message representation |
| Caching        | Cache-Control, ETag, Vary         | Control caching and validation      |
| Security       | CSP, HSTS, X-Content-Type-Options | Browser security policies           |

# **2. Most important HTTP headers**

## **A. Content negotiation headers**

**Content-Type**

Describes the media type of the message body.

```http
Content-Type: application/json
```

**Accept**

Tells the server which response media types the client accepts.

```http
Accept: application/json
```

**Content-Encoding**

Describes compression applied to the representation.

```http
Content-Encoding: gzip
```

**Accept-Encoding**

Lists compression algorithms the client supports.

```http
Accept-Encoding: gzip, br
```

### **Important interview question**

What is the difference between `Content-Type` and `Accept`?

| Content-Type                   | Accept                                |
| ------------------------------ | ------------------------------------- |
| Describes the body being sent  | Describes acceptable response formats |
| Used in requests and responses | Primarily a request header            |
| Example: application/json      | Example: application/json             |

Example:

```http
POST /api/users
Content-Type: application/json
Accept: application/json
```

The client sends JSON and expects JSON in return.

## **B. Authentication headers**

| Header              | Purpose                                 |
| ------------------- | --------------------------------------- |
| Authorization       | Sends authentication credentials        |
| WWW-Authenticate    | Server describes authentication schemes |
| Proxy-Authorization | Credentials for a proxy                 |
| Proxy-Authenticate  | Proxy requests authentication           |

Example:

```http
Authorization: Bearer <access-token>
```

Server response:

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer
```

**Important:** A 401 response generally means authentication is missing or invalid. A 403 generally means the request was understood but access is refused.

For a React application, a good architecture is:

- Keep short-lived access tokens in memory where practical.
- Use a Secure, HttpOnly refresh cookie.
- Refresh through a centralized API client.
- Protect cookie-authenticated state-changing requests against CSRF.

## **C. Caching headers**

These are particularly important for senior React and API interviews.

| Header            | Direction        | Purpose                                         |
| ----------------- | ---------------- | ----------------------------------------------- |
| Cache-Control     | Request/Response | Caching directives                              |
| ETag              | Response         | Identifies a representation version             |
| If-None-Match     | Request          | Conditional GET validation                      |
| Last-Modified     | Response         | Last modification time                          |
| If-Modified-Since | Request          | Conditional GET validation                      |
| Expires           | Response         | Absolute freshness expiration                   |
| Vary              | Response         | Selects cache variants based on request headers |

### **Example: ETag caching**

First request:

```http
GET /api/users/101
```

Response:

```http
HTTP/1.1 200 OK
ETag: "user-v5"
Cache-Control: private, no-cache
```

The client stores the representation and its ETag.

Next request:

```http
GET /api/users/101
If-None-Match: "user-v5"
```

If unchanged:

```http
HTTP/1.1 304 Not Modified
ETag: "user-v5"
```

The cached representation can be reused.

### **Important distinction**

| Directive      | Meaning                                            |
| -------------- | -------------------------------------------------- |
| `no-cache`     | May store, but must revalidate before reuse        |
| `no-store`     | Must not store the response                        |
| `private`      | Shared caches must not store it                    |
| `public`       | Shared caches may store it, subject to other rules |
| `max-age=3600` | Freshness lifetime of 3600 seconds                 |

For sensitive financial information, avoid shared caching and carefully define private caching policies.

### **ETag for concurrent updates**

A different use of ETag is optimistic concurrency control.

```http
PATCH /api/users/101
If-Match: "user-v5"
Content-Type: application/json
```

If the resource has changed:

```http
HTTP/1.1 412 Precondition Failed
```

This prevents overwriting another user's update based on stale data.

Remember:

- `If-None-Match` is commonly used for cache validation.
- `If-Match` is commonly used for conditional updates.

## **D. CORS headers**

CORS stands for Cross-Origin Resource Sharing.

It controls whether browser JavaScript can access responses from another origin.

Important headers:

| Header                           | Direction | Purpose                                     |
| -------------------------------- | --------- | ------------------------------------------- |
| Origin                           | Request   | Identifies the requesting origin            |
| Access-Control-Allow-Origin      | Response  | Permitted origin                            |
| Access-Control-Allow-Methods     | Response  | Permitted HTTP methods                      |
| Access-Control-Allow-Headers     | Response  | Permitted request headers                   |
| Access-Control-Allow-Credentials | Response  | Allows credentialed requests                |
| Access-Control-Expose-Headers    | Response  | Allows JS to read selected response headers |
| Access-Control-Max-Age           | Response  | Caches preflight permission                 |

### **Example**

React application:

```plaintext
https://app.example.com
```

Backend:

```plaintext
https://api.example.com
```

Browser sends:

```http
OPTIONS /api/users
Origin: https://app.example.com
Access-Control-Request-Method: PATCH
Access-Control-Request-Headers: authorization, content-type
```

Server responds:

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Allow-Credentials: true
Access-Control-Max-Age: 600
```

Important rules:

1. Credentialed CORS requests cannot use `Access-Control-Allow-Origin: *`.
2. The server must explicitly allow the requesting origin.
3. `Authorization` and custom headers can trigger preflight.
4. CORS is not authentication or authorization.
5. CORS is enforced by browsers, not a security boundary for server-to-server requests.

## **E. Security headers**

These headers help protect browser applications.

| Header                       | Purpose                                       |
| ---------------------------- | --------------------------------------------- |
| Strict-Transport-Security    | Enforces HTTPS for future requests            |
| Content-Security-Policy      | Restricts permitted content sources           |
| X-Content-Type-Options       | Prevents MIME sniffing                        |
| Referrer-Policy              | Controls referrer information                 |
| Permissions-Policy           | Controls access to selected browser features  |
| Cross-Origin-Opener-Policy   | Controls browsing-context group relationships |
| Cross-Origin-Resource-Policy | Controls cross-origin resource loading        |

### **Example security configuration**

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'
Permissions-Policy: camera=(), microphone=()
```

Important details:

- HSTS should be configured only when the site is correctly served over HTTPS.
- `includeSubDomains` affects all subdomains, so verify they support HTTPS.
- CSP needs to account for legitimate scripts, styles, images, API endpoints, and other application resources.
- `X-XSS-Protection` is obsolete and should not be relied upon.

# **3. Headers frequently used in real-world APIs**

Here are some additional headers worth knowing.

| Header              | Purpose                                    | Example                             |
| ------------------- | ------------------------------------------ | ----------------------------------- |
| Location            | Resource URL after creation or redirection | `/users/101`                        |
| Retry-After         | Suggested time before retrying             | `120`                               |
| Idempotency-Key     | Identifies one logical operation           | `order-123-abc`                     |
| Request-ID          | Correlates a request across services       | `req-789`                           |
| Traceparent         | Distributed tracing context                | W3C trace context                   |
| Accept-Language     | Preferred response language                | `en-IN`                             |
| Content-Disposition | Controls download presentation             | `attachment; filename="report.csv"` |
| Range               | Requests part of a resource                | `bytes=0-999`                       |
| Content-Range       | Identifies the returned range              | `bytes 0-999/5000`                  |
| Vary                | Identifies cache variation dimensions      | `Accept-Encoding`                   |

**Interview tip:** `Idempotency-Key` is not a standard HTTP field defined for every API. It is a widely used API convention for making retryable operations safer.

# **4. Important HTTP header implementation in React**

Let's connect these concepts to our existing reusable API client.

## **A. Adding common request headers**

```typescript
async function createHeaders(options: RequestInit, token?: string) {
  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  headers.set("Request-ID", crypto.randomUUID());

  return headers;
}
```

Do not automatically set `Content-Type: application/json` for every request.

For example, when uploading files using `FormData`, the browser must generate the multipart boundary.

## **B. Handling ETag with Fetch**

```typescript
async function getUser() {
  const response = await fetch("/api/users/101");

  if (!response.ok) {
    throw new Error("Request failed");
  }

  const etag = response.headers.get("ETag");

  const user = await response.json();

  return {
    user,
    etag,
  };
}
```

Note that the response's ETag may not be accessible to browser JavaScript in a cross-origin request unless the server exposes it:

```http
Access-Control-Expose-Headers: ETag
```

## **C. Reading Retry-After**

```typescript
function getRetryAfter(response: Response) {
  const value = response.headers.get("Retry-After");

  if (!value) return null;

  const seconds = Number(value);

  if (Number.isFinite(seconds)) {
    return Math.max(0, seconds * 1000);
  }

  const date = Date.parse(value);

  if (Number.isNaN(date)) {
    return null;
  }

  return Math.max(0, date - Date.now());
}
```

This supports both valid `Retry-After` formats:

```http
Retry-After: 30
```

or:

```http
Retry-After: Fri, 01 Jan 2027 06:30:00 GMT
```

The retry policy should still be bounded and should respect cancellation.

# **5. Node.js Express: configure important response headers**

A backend can centralize security and CORS configuration.

```typescript
import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: "https://app.example.com",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Request-ID",
      "Idempotency-Key",
    ],
    exposedHeaders: ["ETag", "Location", "Retry-After", "Request-ID"],
  }),
);

app.use(express.json());

app.get("/api/users/101", (req, res) => {
  const user = {
    id: "101",
    name: "Alex",
  };

  res
    .set("Cache-Control", "private, no-cache")
    .set("ETag", '"user-v5"')
    .json(user);
});

app.listen(3000);
```

For production:

- Configure a specific trusted origin, not a wildcard with credentials.
- Ensure the API's CORS policy matches its actual authentication strategy.
- Configure proxy trust correctly before relying on forwarded headers.
- Don't trust client-provided request IDs for security decisions.
- Use a server-generated correlation ID or validate and sanitize an incoming one.

# **6. Common interview mistakes and corrections**

| Incorrect assumption                                   | Correct understanding                                                               |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| All headers are request headers                        | Headers can appear in requests and responses                                        |
| Header names are case-sensitive                        | HTTP field names are case-insensitive                                               |
| `Content-Type` means accepted response type            | `Accept` expresses acceptable response types                                        |
| CORS authenticates users                               | CORS controls browser cross-origin access                                           |
| `no-cache` means don't store                           | It means revalidate before reuse                                                    |
| `ETag` prevents every concurrent update                | Use `If-Match` with atomic server-side version checking                             |
| `Authorization` is automatically readable by frontend  | Only if the application has access to the credential                                |
| All custom headers need `X-`                           | The historical `X-` convention is discouraged for new fields                        |
| HTTPS makes all header values secret from every system | TLS protects data in transit, but endpoints, proxies and logs may still see headers |
| Header size limits are universally 8–32 KB             | Limits depend on servers, proxies and infrastructure                                |

### **Small correction to your notes**

The `Host` header is important for HTTP/1.1 requests, but HTTP/2 and HTTP/3 use the `:authority` pseudo-header for this purpose. Likewise, `Connection` is a hop-by-hop header and must not be used in HTTP/2 or HTTP/3.

Also, the `Date` header describes when the message was generated, and `Via` records intermediary information; neither should be treated as a payload header.

# **7. Senior React interview practice**

**Test your understanding**

7/7

**1. Your API returns an ETag. How do you avoid downloading unchanged data?**

Store the ETag and send If-None-Match on the next request. Handle 304 by reusing the previously cached representation.

Hide answer

**2. Your React app sends Authorization and Content-Type headers. Why does the browser send OPTIONS first?**

These headers can make a cross-origin request non-simple, causing a CORS preflight. The server must permit the requested method and headers.

Hide answer

**3. Your API returns 429 with Retry-After. How should the API client respond?**

Read Retry-After, convert it to a delay, and schedule a bounded, abort-aware retry if the operation is safe to retry.

Hide answer

**4. How do you prevent another user from overwriting an updated transaction?**

Return an ETag or version and require If-Match on the update. Perform the comparison and update atomically on the backend.

Hide answer

**5. Why can JavaScript fail to read the ETag response header even when DevTools displays it?**

For cross-origin requests, the server must expose ETag using Access-Control-Expose-Headers.

Hide answer

**6. Why should FormData requests not always set Content-Type manually?**

The browser needs to generate the multipart boundary. Setting multipart/form-data manually can omit that boundary and break parsing.

Hide answer

**7. What is the difference between Cache-Control private and no-store?**

Private restricts storage to private caches, while no-store instructs caches not to store the response.

Hide answer

## **8. Quick revision sheet**

**Remember these 12 headers**

| Header                        | Remember                                   |
| ----------------------------- | ------------------------------------------ |
| `Content-Type`                | What am I sending?                         |
| `Accept`                      | What can I receive?                        |
| `Authorization`               | Who is authenticating?                     |
| `Cache-Control`               | How should this be cached?                 |
| `ETag`                        | Which representation version?              |
| `If-None-Match`               | Has it changed?                            |
| `If-Match`                    | Is my update based on the current version? |
| `Origin`                      | Which origin initiated this request?       |
| `Access-Control-Allow-Origin` | Which origin is permitted?                 |
| `Strict-Transport-Security`   | Enforce HTTPS                              |
| `Retry-After`                 | When should I retry?                       |
| `Idempotency-Key`             | Is this the same logical operation?        |

**My recommendation:** Prioritize `Authorization`, `Content-Type`, `Accept`, `Cache-Control`, `ETag`, `If-Match`, CORS headers, `Retry-After`, and `Set-Cookie`. These are especially important when designing a secure, reliable React + Node.js application.

Let's study these **9 essential HTTP headers in depth**, using a practical React + Node.js financial transactions application.

For each header, focus on four things:

1. What problem does it solve?
2. How does the browser use it?
3. How do you implement it in Node.js?
4. What senior-level interview scenarios can arise?

# **1. Authorization**

Authentication

**Purpose:** Sends credentials to the server to authenticate a request.

Example:

```http
GET /api/v1/transactions
Authorization: Bearer eyJhbGciOi...
```

### **React implementation**

```typescript
async function getTransactions() {
  const token = authManager.getAccessToken();

  const response = await fetch("/api/v1/transactions", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}
```

### **Node.js implementation**

```typescript
import jwt from "jsonwebtoken";

function authenticate(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.sendStatus(401);
  }

  const token = authorization.slice(7);

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET!);

    next();
  } catch {
    return res.sendStatus(401);
  }
}
```

### **Important security rules**

- Validate token signature, issuer, audience and expiration.
- Never trust user IDs supplied by the frontend for authorization.
- Check resource ownership and permissions on the backend.
- Use short-lived access tokens.
- Prefer Secure, HttpOnly refresh cookies where appropriate.
- Never log tokens.

**Interview scenario:** A user has a valid JWT but requests another user's transaction.

Answer: Authentication establishes identity; authorization checks whether that identity has permission to access the requested transaction.

# **2. Content-Type**

Request and response representation

**Purpose:** Describes the media type of the HTTP message body.

Example:

```http
Content-Type: application/json
```

### **React examples**

JSON:

```typescript
await fetch("/api/v1/transactions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    description: "Electricity bill",
    amount: 2500,
  }),
});
```

File upload:

```typescript
const formData = new FormData();

formData.append("file", selectedFile);

await fetch("/api/v1/documents", {
  method: "POST",
  body: formData,
});
```

Notice that we don't manually set `Content-Type` for `FormData`. The browser generates the multipart boundary.

### **Node.js implementation**

```typescript
app.use(express.json());

app.post("/api/v1/transactions", (req, res) => {
  const transaction = req.body;

  res.status(201).json({
    data: transaction,
  });
});
```

For production, validate the payload schema and reject unsupported media types where appropriate.

**Interview scenario:** Your API receives `Content-Type: text/plain` but expects JSON.

Answer: Validate the media type and return `415 Unsupported Media Type` when the request representation is unsupported.

# **3. Accept**

Content negotiation

**Purpose:** Tells the server which response formats the client accepts.

Example:

```http
Accept: application/json
```

### **React implementation**

```typescript
const response = await fetch("/api/v1/transactions", {
  headers: {
    Accept: "application/json",
  },
});
```

### **Node.js implementation**

```typescript
app.get("/api/v1/report", (req, res) => {
  if (req.accepts("json")) {
    return res.json({
      data: [],
      format: "json",
    });
  }

  if (req.accepts("html")) {
    return res.send("<h1>Transaction Report</h1>");
  }

  return res.sendStatus(406);
});
```

`406 Not Acceptable` means the server cannot produce a representation matching the client's acceptable media types.

**Interview scenario:** What is the difference between `Accept` and `Content-Type`?

- `Accept`: What response format can I receive?
- `Content-Type`: What format is the body I'm sending or receiving?

# **4. Cache-Control**

Caching and performance

**Purpose:** Controls how browsers and intermediary caches store and reuse HTTP responses.

Important directives:

| Directive         | Meaning                                     |
| ----------------- | ------------------------------------------- |
| `public`          | Shared caches may store the response        |
| `private`         | Only private caches may store it            |
| `no-cache`        | Revalidate before reusing a stored response |
| `no-store`        | Do not store the response                   |
| `max-age=3600`    | Fresh for 3600 seconds                      |
| `must-revalidate` | Revalidate once stale                       |

### **React and API example**

```typescript
const response = await fetch("/api/v1/transactions", {
  headers: {
    Accept: "application/json",
  },
  cache: "no-store",
});
```

The Fetch `cache` option controls browser HTTP cache behavior. It is separate from TanStack Query's in-memory server-state cache.

### **Node.js implementation**

```typescript
app.get("/api/v1/transactions", (req, res) => {
  res.set("Cache-Control", "private, no-store");

  res.json({
    data: [],
  });
});
```

For sensitive financial transactions, `private, no-store` is a conservative choice.

For less sensitive user-specific data, `private, no-cache` can allow storage with mandatory revalidation.

### **Important distinction**

**HTTP cache vs TanStack Query cache**

**HTTP cache**

Controlled by HTTP headers and browser cache rules.

**TanStack Query cache**

Controlled by `staleTime`, `gcTime`, query keys and invalidation.

A TanStack Query cache can retain data in memory even when the HTTP response says `no-store`. Configure both layers according to the application's data sensitivity.

**Interview scenario:** Why does `no-cache` not mean that the browser cannot store a response?

Answer: It can store the response, but must validate it with the server before reusing it.

# **5. ETag**

Conditional requests

**Purpose:** Identifies a particular version of a resource representation.

Example response:

```http
HTTP/1.1 200 OK
ETag: "transaction-v10"
```

The browser or API client can save this ETag.

On the next GET:

```http
GET /api/v1/transactions/101
If-None-Match: "transaction-v10"
```

If the representation hasn't changed:

```http
HTTP/1.1 304 Not Modified
ETag: "transaction-v10"
```

The client can reuse its stored representation.

### **Node.js implementation**

```typescript
app.get("/api/v1/transactions/:id", async (req, res) => {
  const transaction = await findTransaction(req.params.id);

  if (!transaction) {
    return res.sendStatus(404);
  }

  const etag = `"transaction-${transaction.version}"`;

  res.set("ETag", etag);

  if (req.headers["if-none-match"] === etag) {
    return res.status(304).end();
  }

  return res.json({
    data: transaction,
  });
});
```

This example demonstrates the concept. For production, use a standards-compliant conditional-request implementation that handles weak ETags and lists of entity tags correctly.

**Important:** A 304 response has no response body. Your React API client must reuse its previously cached representation rather than call `response.json()`.

# **6. If-Match**

Optimistic concurrency control

**Purpose:** Prevents an update based on an outdated resource version.

This is one of the most important headers for financial applications.

Imagine:

- User A loads transaction version 10.
- User B loads transaction version 10.
- User A updates it, creating version 11.
- User B tries to update the old version 10.

Without concurrency control, User B might overwrite User A's changes.

### **Request**

```http
PATCH /api/v1/transactions/101
If-Match: "transaction-v10"
Content-Type: application/json
```

If the resource is now version 11:

```http
HTTP/1.1 412 Precondition Failed
```

### **React implementation**

```typescript
async function updateTransaction(
  id: string,
  payload: Partial<Transaction>,
  etag: string,
) {
  const response = await fetch(`/api/v1/transactions/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "If-Match": etag,
    },
    body: JSON.stringify(payload),
  });

  if (response.status === 412) {
    throw new Error("Transaction was modified by another user.");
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

### **Node.js implementation**

The comparison and update must happen atomically in the database.

Conceptually:

```sql
UPDATE transactions
SET
  status = $1,
  version = version + 1
WHERE id = $2
  AND version = $3
RETURNING *;
```

If zero rows are updated, the resource is missing or its version has changed. Distinguish those cases as required by your API contract.

**Senior interview distinction:**

- ETag identifies a representation version.
- If-Match sends a precondition.
- 412 indicates the precondition failed.
- The database must enforce the version comparison atomically.

# **7. CORS headers**

Browser cross-origin security

**Purpose:** Controls whether browser JavaScript can access responses from a different origin.

Example:

```plaintext
React:  https://app.example.com
API:    https://api.example.com
```

These are different origins because their hostnames differ.

### **Essential CORS headers**

| Header                           | Purpose                                                |
| -------------------------------- | ------------------------------------------------------ |
| Origin                           | Requesting origin                                      |
| Access-Control-Allow-Origin      | Permitted origin                                       |
| Access-Control-Allow-Methods     | Permitted methods                                      |
| Access-Control-Allow-Headers     | Permitted request headers                              |
| Access-Control-Allow-Credentials | Allows credentials                                     |
| Access-Control-Expose-Headers    | Makes selected response headers readable to JavaScript |
| Access-Control-Max-Age           | Preflight cache duration                               |

### **Node.js implementation**

```typescript
import cors from "cors";

app.use(
  cors({
    origin: "https://app.example.com",
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "If-Match",
      "Idempotency-Key",
    ],
    exposedHeaders: ["ETag", "Location", "Retry-After"],
  }),
);
```

### **Important interview question**

Why does the browser send an OPTIONS request before PATCH?

Because the cross-origin request may require a CORS preflight. The browser checks whether the server permits the intended method and headers before sending the actual request.

Also remember:

- Credentialed requests cannot use wildcard `Access-Control-Allow-Origin`.
- CORS does not replace authentication.
- CORS does not protect against CSRF.
- CORS headers must be present on relevant error responses too.

# **8. Retry-After**

Reliability and rate limiting

**Purpose:** Tells a client how long it should wait before retrying.

Commonly used with:

- `429 Too Many Requests`
- `503 Service Unavailable`

Example:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
```

The server asks the client to wait 30 seconds.

It can also contain an HTTP date:

```http
Retry-After: Fri, 01 Jan 2027 06:30:00 GMT
```

### **React implementation**

```typescript
function getRetryDelay(response: Response) {
  const value = response.headers.get("Retry-After");

  if (!value) return null;

  const seconds = Number(value);

  if (Number.isFinite(seconds)) {
    return Math.max(0, seconds * 1000);
  }

  const timestamp = Date.parse(value);

  if (Number.isNaN(timestamp)) {
    return null;
  }

  return Math.max(0, timestamp - Date.now());
}
```

### **Safe retry policy**

| Request | Automatic retry?                       |
| ------- | -------------------------------------- |
| GET     | Usually yes                            |
| HEAD    | Usually yes                            |
| OPTIONS | Usually yes                            |
| POST    | Only with idempotency protection       |
| PUT     | Only when operation semantics allow it |
| DELETE  | Only when operation semantics allow it |
| PATCH   | Usually no by default                  |

Never blindly retry a financial POST operation. A timeout does not prove that the server failed to process the request.

Use an idempotency key and the same key across retries of one logical operation.

# **9. Set-Cookie**

Session management

**Purpose:** Instructs the browser to store a cookie.

Example:

```http
Set-Cookie: refreshToken=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/api/auth
```

Important cookie attributes:

| Attribute | Purpose                                     |
| --------- | ------------------------------------------- |
| HttpOnly  | Prevents JavaScript from reading the cookie |
| Secure    | Sends cookie over secure connections        |
| SameSite  | Controls cross-site cookie sending          |
| Path      | Restricts applicable URL paths              |
| Domain    | Controls applicable hostnames               |
| Max-Age   | Cookie lifetime in seconds                  |
| Expires   | Cookie expiration date                      |

### **Node.js implementation**

```typescript
app.post("/api/auth/login", async (req, res) => {
  const refreshToken = await createRefreshToken(req.body);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api/auth",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    accessToken: createAccessToken(),
  });
});
```

The example assumes the server has already authenticated the user and generated the tokens securely.

### **Clearing the cookie**

Cookie deletion must use matching cookie scope attributes.

```typescript
res.clearCookie("refreshToken", {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/api/auth",
});
```

### **Important security distinction**

`HttpOnly` prevents JavaScript from reading the cookie, but it does not prevent the browser from sending it automatically.

Therefore, cookie-based authentication still needs CSRF protection.

For cross-site cookie scenarios, `SameSite=None; Secure` may be necessary, along with appropriate CSRF defenses and CORS configuration.

# **10. How all nine headers work together**

Here is a realistic transaction update flow.

**React transaction dashboard**

User updates transaction status

**Request headers**

```http
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json
If-Match: "transaction-v10"
Origin: https://app.example.com
```

**Node.js API**

Authenticate → Authorize → Validate → Atomic DB update

**Response headers**

```http
Cache-Control: private, no-store
ETag: "transaction-v11"
Access-Control-Allow-Origin: https://app.example.com
```

**React + TanStack Query**

Update cached transaction and synchronize UI

If the server responds with `412`, roll back the optimistic update and refetch the latest transaction.

If it responds with `429`, follow the bounded retry policy and respect `Retry-After`.

If authentication fails, use the centralized token refresh flow.

# **11. Senior interview questions**

**Knowledge check**

9/9 revealed

**1. Why is a valid JWT insufficient to authorize a transaction update?**

The backend must additionally check the user's ownership, tenant membership and permissions for the specific transaction.

Hide answer

**2. What happens if you call response.json() on a 304 response?**

It fails because 304 has no response body. Reuse the previously cached representation.

Hide answer

**3. How do ETag and If-Match prevent lost updates?**

The client sends the version it originally read. The server atomically compares that version before applying the update.

Hide answer

**4. Can HttpOnly cookies completely prevent CSRF?**

No. HttpOnly prevents JavaScript access, not automatic browser transmission. Use appropriate SameSite settings and CSRF defenses.

Hide answer

**5. Why does a custom header trigger CORS preflight?**

Non-safelisted headers require the browser to check whether the server permits them.

Hide answer

**6. Should a POST request be retried after a timeout?**

Only with a stable idempotency key and a server implementation that safely deduplicates the logical operation.

Hide answer

**7. What is the difference between no-store and TanStack Query staleTime: 0?**

They control different cache layers. no-store controls HTTP caching; staleTime controls TanStack Query freshness.

Hide answer

**8. Why expose ETag through Access-Control-Expose-Headers?**

Without exposure, browser JavaScript cannot read that non-safelisted response header on a cross-origin request.

Hide answer

**9. What should happen when two users update the same transaction concurrently?**

Use an atomic version check, reject the stale update with 412, and let the client reconcile with the latest server state.

Hide answer

## **12. Recommended learning order**

For a senior React + Node.js interview, I'd study these in this order:

1. `Authorization` + `Set-Cookie` — authentication and session security.
2. `Content-Type` + `Accept` — API communication.
3. CORS — browser security and cross-origin requests.
4. `Cache-Control` + `ETag` — caching and performance.
5. `If-Match` — concurrent updates.
6. `Retry-After` — rate limiting and resilience.

**The most important practical exercise:** Implement a transaction update API using JWT authentication, HttpOnly refresh cookies, ETag/If-Match concurrency control, CORS, and idempotency keys. This brings nearly all the important HTTP header concepts together in one realistic backend design.

# **Complete transaction update API — React + Node.js + PostgreSQL**

We'll build this using **Express, TypeScript, PostgreSQL and React**.

The design will support:

- JWT access-token authentication.
- HttpOnly refresh-cookie authentication with token rotation.
- CORS restricted to the React application.
- CSRF protection for cookie-authenticated endpoints.
- ETag and `If-Match` for optimistic concurrency.
- Idempotency keys to prevent duplicate logical updates.
- Atomic database updates.
- Consistent error responses.
- React integration with optimistic UI updates.

## **1. Architecture**

**React application**

Access token in memory · Refresh cookie managed by browser

**Express API**

CORS → Authentication → Authorization → Validation

**JWT middleware**

Verify identity

**CSRF middleware**

Protect cookie endpoints

**Transaction service**

Idempotency key → ETag validation → Atomic update

**PostgreSQL**

Transactions · Version checks · Refresh sessions · Idempotency records

**Important design decision:** The access token is a short-lived JWT. The refresh token is a random, opaque credential stored in an HttpOnly cookie. It does not need to be a JWT.

## **2. Project structure**

```plaintext
transaction-api/
├── src/
│   ├── app.ts
│   ├── db.ts
│   ├── middleware/
│   │   ├── authenticate.ts
│   │   └── error-handler.ts
│   ├── auth/
│   │   ├── auth.routes.ts
│   │   └── auth.service.ts
│   └── transactions/
│       ├── transaction.routes.ts
│       ├── transaction.service.ts
│       └── transaction.schema.ts
├── migrations/
│   └── 001_initial.sql
└── package.json
```

Install the dependencies:

```bash
npm install express cors cookie-parser jsonwebtoken pg zod
npm install -D typescript tsx @types/node @types/express \
  @types/cors @types/cookie-parser @types/jsonwebtoken @types/pg
```

We'll use `pg` for PostgreSQL access and `zod` for runtime request validation.

## **3. Database schema**

The database is responsible for enforcing concurrency and uniqueness. Application-level checks alone are not sufficient.

```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  description TEXT NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  status TEXT NOT NULL
    CHECK (status IN ('PENDING', 'COMPLETED', 'CANCELLED')),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_transactions_user_id
ON transactions(user_id, id);

CREATE TABLE refresh_sessions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  csrf_hash TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE idempotency_records (
  user_id UUID NOT NULL,
  idempotency_key TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  response_status INTEGER,
  response_body JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (user_id, idempotency_key)
);
```

The important constraints:

| Database feature                  | Responsibility                             |
| --------------------------------- | ------------------------------------------ |
| `version`                         | Tracks transaction changes                 |
| `user_id`                         | Establishes resource ownership             |
| Refresh `token_hash` unique       | Prevents duplicate active token records    |
| Idempotency composite primary key | Prevents duplicate keys per user           |
| Database transaction              | Makes update and idempotency result atomic |

For production, add cleanup jobs for expired refresh sessions and old idempotency records. Retention must exceed the maximum retry window clients are allowed to use.

## **4. PostgreSQL connection**

`src/db.ts`

```typescript
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});
```

## **5. Authentication and refresh-token rotation**

We'll use:

- Access token: signed JWT, short expiry, returned in JSON.
- Refresh token: cryptographically random opaque token, stored as a hash in PostgreSQL.
- CSRF token: returned in JSON and held in React memory; its hash is stored with the refresh session.

This means JavaScript cannot read the refresh token, but it can send the CSRF token in a request header.

`src/auth/auth.service.ts`

```typescript
import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { pool } from "../db";

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;

const REFRESH_COOKIE = "refreshToken";

function randomToken() {
  return crypto.randomBytes(32).toString("base64url");
}

function hash(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function createAccessToken(userId: string) {
  return jwt.sign({ sub: userId }, ACCESS_SECRET, {
    expiresIn: "10m",
    issuer: "transaction-api",
    audience: "transaction-app",
  });
}

export function createCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/api/auth",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

export async function createSession(userId: string) {
  const refreshToken = randomToken();
  const csrfToken = randomToken();

  await pool.query(
    `INSERT INTO refresh_sessions
      (id, user_id, token_hash, csrf_hash, expires_at)
     VALUES ($1, $2, $3, $4, NOW() + INTERVAL '7 days')`,
    [crypto.randomUUID(), userId, hash(refreshToken), hash(csrfToken)],
  );

  return {
    accessToken: createAccessToken(userId),
    refreshToken,
    csrfToken,
  };
}

export async function rotateSession(refreshToken: string, csrfToken: string) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT *
       FROM refresh_sessions
       WHERE token_hash = $1
         AND revoked_at IS NULL
         AND expires_at > NOW()
       FOR UPDATE`,
      [hash(refreshToken)],
    );

    const session = result.rows[0];

    if (!session || session.csrf_hash !== hash(csrfToken)) {
      await client.query("ROLLBACK");
      return null;
    }

    const nextRefreshToken = randomToken();
    const nextCsrfToken = randomToken();

    await client.query(
      `UPDATE refresh_sessions
       SET revoked_at = NOW()
       WHERE id = $1`,
      [session.id],
    );

    await client.query(
      `INSERT INTO refresh_sessions
        (id, user_id, token_hash, csrf_hash, expires_at)
       VALUES ($1, $2, $3, $4, NOW() + INTERVAL '7 days')`,
      [
        crypto.randomUUID(),
        session.user_id,
        hash(nextRefreshToken),
        hash(nextCsrfToken),
      ],
    );

    await client.query("COMMIT");

    return {
      accessToken: createAccessToken(session.user_id),
      refreshToken: nextRefreshToken,
      csrfToken: nextCsrfToken,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
```

The hash comparison above is sufficient for a simplified example because the stored hash is derived from a high-entropy random token. In a hardened implementation, use constant-time comparison for secret comparisons and handle refresh-token reuse according to your session security policy.

**Refresh rotation caveat:** If a refresh request succeeds on the server but the response is lost, the browser may still hold the old token. A production system needs a deliberate recovery policy for this uncertain outcome. Do not blindly accept every previously rotated token.

### **Authentication routes**

`src/auth/auth.routes.ts`

```typescript
import { Router } from "express";
import {
  createSession,
  createCookieOptions,
  rotateSession,
} from "./auth.service";

const router = Router();

// Demonstration only: replace with real password / identity-provider
// verification and account status checks.
router.post("/login", async (req, res, next) => {
  try {
    const { userId } = req.body;

    // Authenticate credentials before reaching this point.
    if (!userId) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const session = await createSession(userId);

    res.cookie("refreshToken", session.refreshToken, createCookieOptions());

    return res.json({
      accessToken: session.accessToken,
      csrfToken: session.csrfToken,
    });
  } catch (error) {
    next(error);
  }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    const csrfToken = req.get("X-CSRF-Token");

    if (!refreshToken || !csrfToken) {
      return res.sendStatus(401);
    }

    const session = await rotateSession(refreshToken, csrfToken);

    if (!session) {
      res.clearCookie("refreshToken", createCookieOptions());
      return res.sendStatus(401);
    }

    res.cookie("refreshToken", session.refreshToken, createCookieOptions());

    return res.json({
      accessToken: session.accessToken,
      csrfToken: session.csrfToken,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
```

The login route is deliberately a placeholder for credential verification. Never accept a `userId` from a public login request as proof of identity.

## **6. JWT authentication middleware**

`src/middleware/authenticate.ts`

```typescript
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;

export interface AuthRequest extends Request {
  user?: {
    id: string;
  };
}

export function authenticate(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const authorization = req.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  const token = authorization.slice(7);

  try {
    const payload = jwt.verify(token, ACCESS_SECRET, {
      issuer: "transaction-api",
      audience: "transaction-app",
    }) as jwt.JwtPayload;

    if (typeof payload.sub !== "string") {
      return res.sendStatus(401);
    }

    req.user = { id: payload.sub };

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired access token",
    });
  }
}
```

A valid JWT proves identity, not access to every transaction. The transaction query must always scope the resource to the authenticated user.

## **7. Validate the update request**

`src/transactions/transaction.schema.ts`

```typescript
import { z } from "zod";

export const updateTransactionSchema = z
  .object({
    description: z.string().trim().min(1).max(200).optional(),

    status: z.enum(["PENDING", "COMPLETED", "CANCELLED"]).optional(),
  })
  .strict()
  .refine(
    (value) => Object.keys(value).length > 0,
    "At least one field is required",
  );

export type UpdateTransaction = z.infer<typeof updateTransactionSchema>;
```

The `.strict()` setting rejects unknown fields instead of allowing accidental mass assignment.

For a real financial system, state transitions should also be validated. For example, a completed transaction may not be allowed to return to pending.

## **8. Transaction update service**

This is the core of the implementation.

`src/transactions/transaction.service.ts`

```typescript
import crypto from "node:crypto";
import { pool } from "../db";
import type { UpdateTransaction } from "./transaction.schema";

interface UpdateInput {
  userId: string;
  transactionId: string;
  expectedVersion: number;
  idempotencyKey: string;
  payload: UpdateTransaction;
}

function hashPayload(payload: UpdateTransaction) {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(payload))
    .digest("hex");
}

export async function updateTransaction(input: UpdateInput) {
  const client = await pool.connect();

  const { userId, transactionId, expectedVersion, idempotencyKey, payload } =
    input;

  const requestHash = hashPayload({
    ...payload,
  });

  try {
    await client.query("BEGIN");

    // 1. Claim the idempotency key.
    const inserted = await client.query(
      `INSERT INTO idempotency_records
        (user_id, idempotency_key, request_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT DO NOTHING
       RETURNING idempotency_key`,
      [userId, idempotencyKey, requestHash],
    );

    if (inserted.rowCount === 0) {
      // A concurrent request using the same key may have
      // completed while this INSERT waited for its transaction.
      const previous = await client.query(
        `SELECT request_hash, response_status, response_body
         FROM idempotency_records
         WHERE user_id = $1 AND idempotency_key = $2
         FOR UPDATE`,
        [userId, idempotencyKey],
      );

      const record = previous.rows[0];

      if (!record) {
        throw new Error("Idempotency record unavailable");
      }

      if (record.request_hash !== requestHash) {
        await client.query("ROLLBACK");

        return {
          status: 409,
          body: {
            message: "Idempotency key reused with a different request",
          },
        };
      }

      await client.query("COMMIT");

      return {
        status: record.response_status,
        body: record.response_body,
      };
    }

    // 2. Atomically update only the user's current version.
    const updated = await client.query(
      `UPDATE transactions
       SET
         description = COALESCE($1, description),
         status = COALESCE($2, status),
         version = version + 1,
         updated_at = NOW()
       WHERE id = $3
         AND user_id = $4
         AND version = $5
       RETURNING id, description, amount, status, version, updated_at`,
      [
        payload.description ?? null,
        payload.status ?? null,
        transactionId,
        userId,
        expectedVersion,
      ],
    );

    let status: number;
    let body: unknown;

    if (updated.rowCount === 1) {
      const transaction = updated.rows[0];

      status = 200;
      body = { data: transaction };
    } else {
      // 3. Determine whether the resource is missing or stale.
      const existing = await client.query(
        `SELECT version
         FROM transactions
         WHERE id = $1 AND user_id = $2`,
        [transactionId, userId],
      );

      if (existing.rowCount === 0) {
        status = 404;
        body = { message: "Transaction not found" };
      } else {
        status = 412;
        body = {
          message: "Transaction has changed",
          currentVersion: existing.rows[0].version,
        };
      }
    }

    // 4. Persist the result with the idempotency key.
    await client.query(
      `UPDATE idempotency_records
       SET response_status = $1,
           response_body = $2
       WHERE user_id = $3
         AND idempotency_key = $4`,
      [status, JSON.stringify(body), userId, idempotencyKey],
    );

    await client.query("COMMIT");

    return { status, body };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
```

**Why this works:**

1. The idempotency key is unique per user.
2. The request fingerprint prevents using the same key for a different payload.
3. The conditional `UPDATE` checks the version inside the database operation.
4. The transaction update and saved idempotency response commit together.
5. Concurrent requests using the same key wait for the first transaction's outcome and then reuse its saved result.

For a production implementation, canonicalize the JSON before hashing it. Ordinary `JSON.stringify()` can produce different hashes for semantically equivalent objects with different property order. Also validate key length and format, enforce retention, and handle database deadlocks with bounded retries.

## **9. Transaction route: ETag + If-Match + Idempotency-Key**

The client receives a strong ETag such as:

```http
ETag: "transaction-v10"
```

When updating, it must send that exact ETag through `If-Match`.

`src/transactions/transaction.routes.ts`

```typescript
import { Router } from "express";
import { z } from "zod";
import { authenticate, AuthRequest } from "../middleware/authenticate";
import { pool } from "../db";
import { updateTransactionSchema } from "./transaction.schema";
import { updateTransaction } from "./transaction.service";

const router = Router();

function createETag(version: number) {
  return `"transaction-v${version}"`;
}

function parseETag(value: string) {
  // This example accepts exactly one strong ETag.
  // It intentionally does not implement wildcard or ETag lists.
  const match = /^"transaction-v([1-9]\d*)"$/.exec(value);

  if (!match) return null;

  const version = Number(match[1]);

  return Number.isSafeInteger(version) ? version : null;
}

router.get("/:id", authenticate, async (req: AuthRequest, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, description, amount, status, version, updated_at
         FROM transactions
         WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.user!.id],
    );

    if (result.rowCount === 0) {
      return res.sendStatus(404);
    }

    const transaction = result.rows[0];

    res.set("Cache-Control", "private, no-store");
    res.set("ETag", createETag(transaction.version));

    return res.json({ data: transaction });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", authenticate, async (req: AuthRequest, res, next) => {
  try {
    const ifMatch = req.get("If-Match");
    const idempotencyKey = req.get("Idempotency-Key");

    if (!ifMatch) {
      return res.status(428).json({
        message: "If-Match header is required",
      });
    }

    const expectedVersion = parseETag(ifMatch);

    if (expectedVersion === null) {
      return res.status(400).json({
        message: "Invalid If-Match header",
      });
    }

    if (
      !idempotencyKey ||
      idempotencyKey.length > 128 ||
      !/^[A-Za-z0-9._:-]+$/.test(idempotencyKey)
    ) {
      return res.status(400).json({
        message: "A valid Idempotency-Key is required",
      });
    }

    const parsed = updateTransactionSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Invalid request body",
        issues: parsed.error.issues,
      });
    }

    const result = await updateTransaction({
      userId: req.user!.id,
      transactionId: req.params.id,
      expectedVersion,
      idempotencyKey,
      payload: parsed.data,
    });

    const data = (result.body as any)?.data;

    if (data?.version) {
      res.set("ETag", createETag(data.version));
    }

    res.set("Cache-Control", "private, no-store");

    return res.status(result.status).json(result.body);
  } catch (error) {
    next(error);
  }
});

export default router;
```

A missing `If-Match` receives `428 Precondition Required`. A stale version receives `412 Precondition Failed`.

One subtle point: when a successful idempotent request is replayed, it returns the original response and original ETag. The resource may have changed again since then, so the client should GET the resource before attempting another update.

## **10. Configure Express and CORS**

`src/app.ts`

```typescript
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./auth/auth.routes";
import transactionRoutes from "./transactions/transaction.routes";

const app = express();

const allowedOrigins = new Set(["https://app.example.com"]);

app.use(
  cors({
    origin(origin, callback) {
      // Requests without Origin are not browser CORS requests.
      // They still need normal authentication and authorization.
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed"));
    },

    credentials: true,

    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "If-Match",
      "Idempotency-Key",
      "X-CSRF-Token",
    ],

    exposedHeaders: ["ETag", "Retry-After"],

    maxAge: 600,
  }),
);

app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

app.use(
  (
    error: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    console.error(error.message);

    if (res.headersSent) {
      return next(error);
    }

    res.status(500).json({
      message: "Internal server error",
    });
  },
);

app.listen(4000, () => {
  console.log("API listening on port 4000");
});
```

For production:

- Configure trusted proxy behavior correctly if TLS terminates at a reverse proxy.
- Use HTTPS.
- Restrict allowed origins to your actual deployment origins.
- Ensure CORS headers are applied to error responses.
- Never treat CORS as authorization.
- Apply CSRF validation to cookie-authenticated state-changing routes.

For this design, the refresh endpoint checks the CSRF token. If you later add cookie-based authentication to other endpoints, apply the same protection there.

## **11. React API client**

The frontend will keep access and CSRF tokens in memory, with the CSRF token also held in `sessionStorage` so a page reload in the same tab doesn't lose it.

The refresh cookie is managed automatically by the browser.

`src/api/auth.ts`

```typescript
let accessToken: string | null = null;
let refreshPromise: Promise<void> | null = null;

const API_URL = "https://api.example.com";

export function setAccessToken(token: string) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

function getCsrfToken() {
  return sessionStorage.getItem("csrfToken");
}

export function saveCsrfToken(token: string) {
  sessionStorage.setItem("csrfToken", token);
}

export async function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const csrfToken = getCsrfToken();

      if (!csrfToken) {
        throw new Error("Session requires re-authentication");
      }

      const response = await fetch(`${API_URL}/api/auth/refresh`, {
        method: "POST",
        credentials: "include",
        headers: {
          "X-CSRF-Token": csrfToken,
        },
      });

      if (!response.ok) {
        accessToken = null;
        sessionStorage.removeItem("csrfToken");
        throw new Error("Session expired");
      }

      const result = await response.json();

      accessToken = result.accessToken;
      saveCsrfToken(result.csrfToken);
    })().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}
```

The shared `refreshPromise` prevents multiple simultaneous requests in the same tab from refreshing the session independently.

For multiple tabs, this example does not coordinate refresh operations. A production design should coordinate refresh rotation across tabs or use a BFF/session architecture.

### **Transaction API**

`src/api/transaction-api.ts`

```typescript
import { getAccessToken, refreshSession } from "./auth";

const API_URL = "https://api.example.com";

export interface Transaction {
  id: string;
  description: string;
  amount: string;
  status: "PENDING" | "COMPLETED" | "CANCELLED";
  version: number;
}

interface TransactionResponse {
  data: Transaction;
}

async function authenticatedFetch(
  url: string,
  init: RequestInit = {},
  canRefresh = true,
): Promise<Response> {
  const headers = new Headers(init.headers);

  headers.set("Accept", "application/json");

  const token = getAccessToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...init,
    headers,
    credentials: "include",
  });

  if (response.status === 401 && canRefresh) {
    await refreshSession();

    return authenticatedFetch(url, init, false);
  }

  return response;
}

export async function getTransaction(id: string): Promise<{
  transaction: Transaction;
  etag: string;
}> {
  const response = await authenticatedFetch(
    `${API_URL}/api/transactions/${id}`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch transaction");
  }

  const result: TransactionResponse = await response.json();
  const etag = response.headers.get("ETag");

  if (!etag) {
    throw new Error("Missing ETag response header");
  }

  return {
    transaction: result.data,
    etag,
  };
}

export async function updateTransaction(
  id: string,
  payload: Partial<Pick<Transaction, "description" | "status">>,
  etag: string,
  idempotencyKey: string,
): Promise<{
  transaction: Transaction;
  etag: string;
}> {
  const response = await authenticatedFetch(
    `${API_URL}/api/transactions/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "If-Match": etag,
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify(payload),
    },
  );

  if (response.status === 412) {
    throw new Error("Transaction changed. Fetch the latest version.");
  }

  if (response.status === 409) {
    throw new Error("Idempotency key conflict.");
  }

  if (response.status === 429) {
    throw new Error("Rate limit exceeded. Retry later.");
  }

  if (!response.ok) {
    throw new Error("Transaction update failed");
  }

  const result: TransactionResponse = await response.json();
  const newETag = response.headers.get("ETag");

  if (!newETag) {
    throw new Error("Missing ETag response header");
  }

  return {
    transaction: result.data,
    etag: newETag,
  };
}
```

**Important retry detail:** The same idempotency key must be reused when retrying the same logical update. Generate a new key only for a new user operation. The retry should also preserve the original request payload and `If-Match` value.

This simple client retries once after a 401. A production implementation should also exclude refresh endpoints from this behavior, distinguish expired access tokens from other authentication failures, and use an overall request deadline.

## **12. React optimistic update with TanStack Query**

We will optimistically update the UI, but roll back if the server rejects the operation.

```typescript
import {
  useMutation,
  useQuery,
  useQueryClient
} from "@tanstack/react-query";

import {
  getTransaction,
  updateTransaction,
  Transaction
} from "./api/transaction-api";

interface TransactionCache {
  transaction: Transaction;
  etag: string;
}

function TransactionDetails({
  transactionId
}: {
  transactionId: string;
}) {
  const queryClient = useQueryClient();

  const queryKey = ["transaction", transactionId];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => getTransaction(transactionId)
  });

  const mutation = useMutation({
    mutationFn: ({
      status,
      etag,
      idempotencyKey
    }: {
      status: Transaction["status"];
      etag: string;
      idempotencyKey: string;
    }) => updateTransaction(
      transactionId,
      { status },
      etag,
      idempotencyKey
    ),

    onMutate: async ({ status }) => {
      await queryClient.cancelQueries({
        queryKey
      });

      const previous =
        queryClient.getQueryData<TransactionCache>(queryKey);

      if (previous) {
        queryClient.setQueryData<TransactionCache>(
          queryKey,
          {
            ...previous,
            transaction: {
              ...previous.transaction,
              status
            }
          }
        );
      }

      return { previous };
    },

    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          queryKey,
          context.previous
        );
      }
    },

    onSuccess: (result) => {
      queryClient.setQueryData(queryKey, result);
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey
      });
    }
  });

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>Transaction not found.</p>;

  return (
    <div>
      <h2>{data.transaction.description}</h2>
      <p>Status: {data.transaction.status}</p>

      <button
        disabled={mutation.isPending}
        onClick={() => {
          mutation.mutate({
            status: "COMPLETED",
            etag: data.etag,
            idempotencyKey: crypto.randomUUID()
          });
        }}
      >
        Mark completed
      </button>

      {mutation.isError && (
        <p role="alert">{mutation.error.message}</p>
      )}
    </div>
  );
}
```

This example assumes one outstanding update per transaction. If multiple mutations can overlap, a simple snapshot rollback can overwrite a newer optimistic change. Serialize mutations per transaction or use mutation-aware reconciliation and refetch after conflicts.

Also, don't automatically retry a `412` with the latest ETag: that would silently overwrite another user's change. Fetch the latest resource and let the user or business rules resolve the conflict.

## **13. End-to-end HTTP flow**

### **Step 1 — Login**

```http
POST /api/auth/login
Content-Type: application/json
```

Response:

```http
HTTP/1.1 200 OK
Set-Cookie: refreshToken=...; HttpOnly; Secure; SameSite=Strict; Path=/api/auth
Content-Type: application/json
```

```json
{
  "accessToken": "short-lived-jwt",
  "csrfToken": "random-csrf-token"
}
```

### **Step 2 — Read transaction**

```http
GET /api/transactions/101
Authorization: Bearer <access-token>
Accept: application/json
```

Response:

```http
HTTP/1.1 200 OK
ETag: "transaction-v10"
Cache-Control: private, no-store
```

### **Step 3 — Update transaction**

```http
PATCH /api/transactions/101
Authorization: Bearer <access-token>
Content-Type: application/json
Accept: application/json
If-Match: "transaction-v10"
Idempotency-Key: 9a5d4e9c-1234
```

```json
{
  "status": "COMPLETED"
}
```

### **Step 4 — Successful update**

```http
HTTP/1.1 200 OK
ETag: "transaction-v11"
Cache-Control: private, no-store
```

```json
{
  "data": {
    "id": "101",
    "description": "Electricity bill",
    "amount": "2500.00",
    "status": "COMPLETED",
    "version": 11
  }
}
```

## **14. Important failure scenarios**

| Scenario                    | HTTP status     | Expected behavior                   |
| --------------------------- | --------------- | ----------------------------------- |
| Missing JWT                 | 401             | Authenticate or refresh session     |
| Expired JWT                 | 401             | Attempt one controlled refresh      |
| User lacks access           | 403 or 404      | Reject access                       |
| Missing `If-Match`          | 428             | Require version precondition        |
| Stale ETag                  | 412             | Roll back optimistic UI and refetch |
| Same key, same payload      | Original status | Return stored result                |
| Same key, different payload | 409             | Reject key reuse                    |
| Unsupported media type      | 415             | Reject request                      |
| Rate limited                | 429             | Respect `Retry-After`               |
| Invalid payload             | 400             | Show validation errors              |
| Database failure            | 500             | Log and return generic error        |

## **15. Senior-level production checklist**

Before using this architecture in a real application, address these additional concerns:

- Replace the demonstration login route with real credential verification.
- Store signing secrets in a secret manager; support JWT key rotation.
- Implement account/session revocation and refresh-token reuse detection.
- Design recovery for refresh rotation when a response is lost.
- Coordinate concurrent refresh requests across tabs.
- Implement CSRF protection on every cookie-authenticated state-changing route.
- Validate allowed transaction status transitions on the server.
- Ensure idempotency records and transaction updates share the same database transaction.
- Add idempotency record retention and payload canonicalization.
- Use a standards-compliant ETag parser if supporting multiple tags or `*`.
- Add rate limiting, audit logging and monitoring.
- Test simultaneous updates using separate database connections.
- Avoid logging access tokens, refresh tokens, cookies or sensitive transaction details.

**One particularly important distinction:** Idempotency and concurrency control solve different problems.

- **Idempotency-Key:** prevents repeating the same logical operation.
- **ETag + If-Match:** prevents overwriting a resource that has changed since it was read.

A robust transaction API often needs both.
