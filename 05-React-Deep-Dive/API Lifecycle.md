# **API Lifecycle — From a React Click to a UI Update**

Your 17-step lifecycle is a good high-level model. For a senior React/full-stack interview, the most important thing is to understand **what happens at each boundary, what can fail, and how the application recovers**.

There are a few technical corrections worth making first:

1. **DNS, TCP and TLS do not necessarily happen for every API request.** Browsers reuse DNS results and existing connections.
2. **HTTP/3 uses QUIC over UDP, not TCP.** HTTP/2 generally uses TCP with TLS.
3. **A CDN does not always sit in front of an API Gateway.** The actual architecture depends on the infrastructure.
4. **Authentication and authorization are different.** Authentication identifies the caller; authorization checks whether the caller may perform the operation.
5. **React does not automatically update state when an API responds.** Your application code or data-fetching library updates the relevant state/cache.
6. **A successful HTTP response does not guarantee a successful business operation.** The response body and application-level result matter too.

Let's trace a realistic example: a React dashboard loading user transactions.

## **1. Complete architecture**

**React Application**

Click → Handler → API Client → Loading State

**Browser / Network**

DNS → Connection → TLS → HTTP Request

**CDN / WAF / Load Balancer / API Gateway**

Edge cache → Security → Routing → Rate limits

**Node.js Application**

Authentication → Authorization → Validation → Business logic

**Redis Cache**

Fast data lookup

**Database**

Persistent data

**Response → React Cache / State → Re-render → UI**

The response travels back through the applicable network layers. React then processes the result and updates the UI.

## **2. Detailed request lifecycle**

### **Step 1 — User action**

```javascript
function TransactionButton() {
  async function handleClick() {
    console.log("Load transactions");
  }

  return <button onClick={handleClick}>Load Transactions</button>;
}
```

The browser dispatches the click event, and React invokes the handler.

### **Step 2 — Browser prepares the request**

```javascript
fetch("/api/transactions?page=1");
```

The browser and Fetch implementation handle request construction, credentials, headers, connection selection, caching rules and network dispatch.

The browser may reuse:

- DNS cache.
- Existing TCP/TLS connections.
- HTTP cache.
- Service Worker responses.

### **Step 3 — DNS resolution**

The browser needs to resolve a hostname such as:

```plaintext
api.example.com
```

into an IP address.

Conceptually:

```plaintext
Browser DNS cache
       |
       v
OS DNS cache
       |
       v
Recursive DNS resolver
       |
       v
Authoritative DNS
       |
       v
IP address
```

Common DNS record types:

| Record | Purpose       |
| ------ | ------------- |
| A      | IPv4 address  |
| AAAA   | IPv6 address  |
| CNAME  | Alias         |
| MX     | Mail routing  |
| TXT    | Text metadata |

DNS results are cached according to TTL and other resolver/browser rules.

### **Step 4 — Connection establishment**

For HTTP/1.1 and HTTP/2 over TCP:

```plaintext
Client              Server
  |                    |
  |------ SYN -------->|
  |<--- SYN-ACK -------|
  |------ ACK -------->|
  |                    |
  |   TCP established  |
```

TCP provides reliable, ordered byte delivery.

For HTTP/3, the transport is QUIC over UDP, which provides connection management, reliability and stream multiplexing.

### **Step 5 — TLS handshake**

For HTTPS, TLS establishes an encrypted and authenticated connection.

Conceptually:

```plaintext
Client                 Server
  |                       |
  |--- ClientHello ------>|
  |<-- ServerHello -------|
  |<-- Certificate -------|
  |                       |
  |  Certificate checks  |
  |  Key establishment   |
  |                       |
  |=== Encrypted HTTP ====|
```

This is simplified; TLS 1.3 has more precise handshake message sequencing.

TLS provides:

- Confidentiality.
- Integrity.
- Server authentication.

### **Step 6 — CDN / Edge**

A CDN may serve the request directly if a suitable cached response exists.

```plaintext
Request
   |
   v
CDN
   |
   +---- Cache HIT ----> Cached response
   |
   +---- Cache MISS ---> Origin / API
```

Not all API requests should be cached.

For example:

- Public product catalog: potentially cacheable.
- User-specific account transactions: require careful private caching rules.
- Payment creation: should not be treated as an ordinary cacheable GET.

### **Step 7 — API Gateway**

The API Gateway may perform:

- Route selection.
- Rate limiting.
- Request size limits.
- Authentication integration.
- TLS termination.
- Request transformation.
- Routing to backend services.

A gateway can reject a request before it reaches Node.js.

### **Step 8 — Authentication and authorization**

Authentication:

```plaintext
Who is making the request?
```

Authorization:

```plaintext
Can this user access these transactions?
```

For example, after validating a JWT, the server may obtain:

```javascript
{
  sub: "user-123",
  role: "customer",
  tenantId: "tenant-1"
}
```

The server must still verify that the requested transaction records belong to the authenticated user and authorized tenant.

A valid JWT alone does not grant access to every resource.

### **Step 9 — Node.js application processing**

A typical Express flow:

```plaintext
Incoming Request
      |
      v
Request ID Middleware
      |
      v
Authentication Middleware
      |
      v
Authorization Middleware
      |
      v
Input Validation
      |
      v
Route Handler
      |
      v
Business Service
      |
      v
Repository / Cache
```

Example:

```javascript
app.get(
  "/api/transactions",
  authenticate,
  authorize("transactions:read"),
  validateQuery,
  transactionController.getTransactions,
);
```

### **Step 10 — Cache lookup**

The service checks Redis:

```javascript
const cacheKey = `transactions:${userId}:page:${page}`;

const cached = await redis.get(cacheKey);

if (cached) {
  return JSON.parse(cached);
}
```

If the cache misses, the application queries the database.

### **Step 11 — Database**

Example:

```sql
SELECT id, amount, created_at
FROM transactions
WHERE user_id = $1
ORDER BY created_at DESC
LIMIT $2 OFFSET $3;
```

Important considerations:

- Indexes.
- Query plans.
- Connection pooling.
- Pagination.
- Transaction isolation.
- Query timeouts.
- Database load.

The database returns results to the application.

### **Step 12 — Build response**

The application serializes its result into JSON and chooses an appropriate HTTP status code.

```javascript
res.status(200).json({
  data: transactions,
  meta: {
    page,
    total,
  },
});
```

### **Steps 13–14 — Response through the network**

The server sends the response through the applicable infrastructure and network path.

A CDN may cache eligible responses. TLS protects the response in transit.

### **Step 15 — Browser processes response**

```javascript
const response = await fetch("/api/transactions");

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}

const data = await response.json();
```

Remember: `fetch()` normally resolves for HTTP errors such as 404 and 500. Check `response.ok`.

### **Steps 16–17 — React state and UI**

```javascript
const [transactions, setTransactions] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
```

Once the state is updated, React schedules rendering and commits the necessary changes to the DOM.

## **3. A complete React implementation**

Here is a practical implementation combining loading, error handling, cancellation and stale-request protection.

```javascript
import { useEffect, useRef, useState } from "react";

function TransactionDashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const controllerRef = useRef(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    return () => {
      // Invalidate any outstanding request on unmount.
      requestIdRef.current++;
      controllerRef.current?.abort();
    };
  }, []);

  async function loadTransactions() {
    // Cancel a previous request if the user clicks again.
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    const requestId = ++requestIdRef.current;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/transactions?page=1&limit=10", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const result = await response.json();

      // Ignore stale responses.
      if (requestId !== requestIdRef.current) return;

      if (!Array.isArray(result.data)) {
        throw new Error("Invalid API response");
      }

      setTransactions(result.data);
    } catch (error) {
      if (error.name === "AbortError") return;

      if (requestId === requestIdRef.current) {
        setError(error.message || "Unable to load transactions");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }

  return (
    <section>
      <button onClick={loadTransactions} disabled={loading}>
        {loading ? "Loading..." : "Load Transactions"}
      </button>

      {error && <p role="alert">{error}</p>}

      {loading && <p role="status">Fetching transactions...</p>}

      <ul>
        {transactions.map((transaction) => (
          <li key={transaction.id}>
            {transaction.id}: {transaction.amount}
          </li>
        ))}
      </ul>
    </section>
  );
}
```

**Why use both&#x20;**`AbortController`**&#x20;and a request ID?**

- `AbortController` requests cancellation of the previous fetch.
- Request IDs protect against stale results even when cancellation is too late or an asynchronous operation cannot be cancelled.
- The cleanup invalidates outstanding work when the component unmounts.

For a larger application, a server-state library such as TanStack Query can manage caching, request deduplication, retries and query lifecycle.

## **4. Protocol stack — An important correction**

Your protocol stack is correct for the traditional TCP-based HTTP model, but it needs an HTTP/3 distinction.

**HTTP/1.1 and HTTP/2**

**HTTP**

Application protocol

**TLS**

Encryption (HTTPS)

**TCP**

Reliable transport

**IP**

Network routing

**Link / Physical**

Frames and signals

**HTTP/3**

**HTTP/3**

Application protocol

**QUIC + TLS 1.3**

Secure transport over UDP

**UDP → IP → Link**

Transport, routing and network interface

| Protocol | Transport     | Important characteristic                                    |
| -------- | ------------- | ----------------------------------------------------------- |
| HTTP/1.1 | TCP           | Multiple connections commonly used by browsers              |
| HTTP/2   | TCP           | Multiplexed streams over one connection                     |
| HTTP/3   | QUIC over UDP | Stream multiplexing without TCP-level head-of-line blocking |

One subtle point: TLS is not a separate network layer in the same way as TCP or IP. It is a security protocol layered over the transport. QUIC integrates TLS 1.3 into its connection establishment.

## **5. Understanding the HTTP request and response**

Your request example:

```http
GET /api/users?page=1&limit=10 HTTP/2
Host: api.example.com
Authorization: Bearer <token>
Accept: application/json
Cache-Control: no-cache
```

Some important details:

- `GET` retrieves a resource.
- Query parameters provide pagination information.
- `Authorization` carries authentication credentials.
- `Accept` describes the response media types the client accepts.
- `Cache-Control` expresses caching behavior.

For HTTP/2 and HTTP/3, the traditional HTTP/1.1 textual request-line and `Host` representation is not the literal wire format. HTTP/2 and HTTP/3 use pseudo-headers such as `:method`, `:path` and `:authority`.

### **Response headers**

```http
HTTP/2 200
Content-Type: application/json
Cache-Control: private, max-age=60
```

A response such as:

```json
{
  "data": [
    { "id": 1, "name": "Alice" },
    { "id": 2, "name": "Bob" }
  ],
  "meta": {
    "page": 1,
    "total": 100
  }
}
```

The browser parses the JSON, and the React application decides how to use it.

**Caching warning:** For user-specific financial data, `private` or `no-store` may be more appropriate than `public`. The correct policy depends on the sensitivity and freshness requirements. Never assume that a CDN should cache every successful GET.

## **6. Failure points — What happens in production?**

A senior developer should be able to identify the failing layer rather than treating every problem as an API error.

| Failure            | Possible cause                     | Investigation                         |
| ------------------ | ---------------------------------- | ------------------------------------- |
| DNS failure        | Domain cannot resolve              | DNS records, resolver, TTL            |
| Connection timeout | Network or server unavailable      | Browser waterfall, connection metrics |
| TLS error          | Certificate or handshake issue     | Certificate chain, hostname, expiry   |
| CORS error         | Browser blocks cross-origin access | Preflight and response headers        |
| 401                | Missing or invalid authentication  | Token/session validation              |
| 403                | Permission denied                  | Authorization policy                  |
| 404                | Route or resource not found        | API path and resource lookup          |
| 409                | State conflict                     | Version or uniqueness conflict        |
| 429                | Rate limit exceeded                | Rate-limit policy and retry timing    |
| 500                | Application failure                | Backend logs and traces               |
| 502                | Upstream failure                   | Gateway and upstream health           |
| 503                | Service unavailable                | Capacity and dependency health        |
| 504                | Upstream timeout                   | Dependency latency and timeouts       |

### **CORS vs network failure**

Consider:

```plaintext
React: app.example.com
API:   api.example.com
```

These are different origins, so browser CORS rules apply.

A request might trigger an OPTIONS preflight:

```http
OPTIONS /api/users HTTP/2
Origin: https://app.example.com
Access-Control-Request-Method: GET
Access-Control-Request-Headers: authorization
```

The API must return suitable CORS headers, including an explicit allowed origin and the necessary allowed methods and headers.

A browser CORS error does not necessarily mean the server failed to receive the request. The browser may have blocked access to the response.

**Important:** CORS is a browser-enforced cross-origin access policy, not authentication, authorization or CSRF protection.

## **7. Performance optimization at each layer**

Performance is an end-to-end problem. Optimizing React alone will not fix a slow database query.

| Layer       | Optimization                                |
| ----------- | ------------------------------------------- |
| React       | Avoid unnecessary requests and renders      |
| Browser     | Cache, lazy loading, resource hints         |
| DNS         | Appropriate DNS caching and TTL             |
| Connection  | Keep-alive, connection reuse                |
| Network     | HTTP/2 or HTTP/3, compression               |
| CDN         | Cache suitable static and dynamic responses |
| API Gateway | Efficient routing and rate limiting         |
| Node.js     | Avoid blocking the event loop               |
| Redis       | Cache frequently accessed data              |
| Database    | Indexes, query optimization, pagination     |

### **Understand TTFB**

TTFB means _Time to First Byte_.

Conceptually:

```plaintext
Request begins
     |
     v
DNS / Connection / TLS
     |
     v
Request reaches server
     |
     v
Server processing
     |
     v
First response byte arrives
```

TTFB is not the same as total API duration or page loading time.

Useful performance metrics:

- DNS lookup duration.
- Connection and TLS duration.
- Request waiting time.
- Time to first byte.
- Response download duration.
- JSON parsing and JavaScript execution.
- React render and commit time.
- Largest Contentful Paint (LCP).
- Interaction to Next Paint (INP).

Use Chrome DevTools Network and Performance panels to separate these stages.

## **8. Real-world scenario: API takes five seconds**

Suppose a user clicks **Load Transactions**, but the UI takes five seconds to show data.

Don't immediately optimize the React component.

Investigate in order:

## **Debugging workflow**

1. **Browser Network tab**

   Check whether time is spent in DNS, connection, TLS, waiting or downloading.

2. **CDN / Gateway**

   Check cache hit/miss, rate limiting, gateway latency and upstream timing.

3. **Node.js**

   Check event-loop delay, CPU usage, request duration and middleware timing.

4. **Redis**

   Check cache hit ratio, latency and connection pool.

5. **Database**

   Check query execution plans, indexes, locks and connection pool waits.

6. **React**

   Check JSON parsing, state updates, component rendering and large-list rendering.

For example, suppose the timing looks like this:

| Stage              | Duration |
| ------------------ | -------- |
| DNS                | 20 ms    |
| Connection + TLS   | 80 ms    |
| Gateway            | 30 ms    |
| Node.js processing | 100 ms   |
| Database           | 4,000 ms |
| Response transfer  | 100 ms   |
| React processing   | 50 ms    |

Illustrative API latency breakdown

Example timings, not measurements from a real application.

0 ms1K ms2K ms3K ms4K msDNSConnection + TLSGatewayNode.jsDatabaseTransferReact

The database is the bottleneck. Reducing React render time by 20 ms would barely change the overall experience.

## **9. Production monitoring and observability**

A production API should be traceable across the entire request lifecycle.

A typical flow:

```plaintext
React
  |
  | Request ID / Trace Context
  v
CDN / API Gateway
  |
  v
Node.js API
  |
  +---- Redis
  |
  +---- Database
  |
  v
Response
```

Three essential observability pillars:

| Pillar  | What it tells you         |
| ------- | ------------------------- |
| Logs    | What happened?            |
| Metrics | How often and how slowly? |
| Traces  | Where did time get spent? |

Example structured log:

```javascript
logger.info({
  requestId,
  method: req.method,
  path: req.path,
  statusCode: res.statusCode,
  durationMs,
  userId,
});
```

Avoid logging passwords, access tokens, refresh tokens, sensitive personal data or financial details.

Useful metrics:

- Request rate.
- Error rate.
- p50, p95 and p99 latency.
- Database query duration.
- Redis hit ratio.
- Event-loop delay.
- Active database connections.
- Queue backlog.

Tools commonly used include OpenTelemetry, Prometheus, Grafana, AWS CloudWatch and distributed tracing platforms.

## **10. Senior-level API lifecycle interview questions**

These scenarios test whether you understand the complete system rather than just `fetch()`.

**12 interview scenarios**

12/12

**1. The user clicks Load Data five times. How do you prevent duplicate requests?**

Disable the action while loading, deduplicate identical in-flight requests, or cancel superseded requests. Use server-side idempotency for operations that change data.

Hide answer

**2. The user changes pages quickly. Page 1 responds after page 2. What do you do?**

Use AbortController and request identity checks, or a query library that manages query keys and stale results.

Hide answer

**3. The API returns HTTP 200 but the JSON is invalid. What happens?**

JSON parsing or schema validation fails. Handle parsing and response-contract errors separately from HTTP status errors.

Hide answer

**4. The API responds 401 after the access token expires. How do you recover?**

Coordinate a single refresh request, queue waiting requests, retry each original request at most once, and handle refresh failure by ending the authenticated session.

Hide answer

**5. The database succeeds but the response is lost. What should the client do?**

The client may not know whether the operation succeeded. For mutations, use an idempotency key and provide a way to query operation status.

Hide answer

**6. The CDN returns stale user data. How do you prevent it?**

Use appropriate private/no-store caching policies for sensitive data, correct cache keys and controlled invalidation.

Hide answer

**7. The API is slow, but Node.js CPU usage is low. What do you investigate?**

Database waits, connection pool saturation, network latency, external APIs, locks, DNS, and queueing.

Hide answer

**8. The API responds 429. Should the client immediately retry?**

No. Respect Retry-After when supplied, use bounded exponential backoff with jitter, and avoid retrying beyond a defined budget.

Hide answer

**9. A POST request times out. Should you send it again?**

Not blindly. The server may have completed it. Reuse the same idempotency key and reconcile the operation's status.

Hide answer

**10. Three dashboard APIs run independently, but one fails. Should the entire dashboard disappear?**

Usually not. Use independent loading/error states or Promise.allSettled so successful widgets remain available.

Hide answer

**11. How do you prevent a slow API from blocking the Node.js server?**

Avoid CPU-heavy synchronous work on the event loop. Use bounded asynchronous I/O, worker threads for suitable CPU-intensive work and timeouts for dependencies.

Hide answer

**12. How do you debug a production request across multiple services?**

Propagate trace context and request IDs, inspect distributed traces, correlate structured logs and examine per-service latency and error metrics.

Hide answer

Hide all answers

## **11. Final revision cheat sheet**

| Stage          | Main responsibility             |
| -------------- | ------------------------------- |
| User action    | Initiate request                |
| React          | Handler, loading state          |
| Browser        | Fetch and connection management |
| DNS            | Hostname resolution             |
| TCP / QUIC     | Transport                       |
| TLS            | Encryption and authentication   |
| CDN            | Edge caching                    |
| API Gateway    | Routing and request policies    |
| Authentication | Verify caller identity          |
| Authorization  | Check permissions               |
| Node.js        | Business logic                  |
| Redis          | Fast cache lookup               |
| Database       | Persistent data                 |
| HTTP response  | Return status, headers and body |
| Browser        | Receive and parse response      |
| React          | Update state/cache              |
| Rendering      | Update UI                       |

**Five concepts to remember for senior interviews:**

1. An API request is an end-to-end system, not just a `fetch()` call.
2. Connection reuse means DNS, TCP and TLS may not happen for every request.
3. Authentication, authorization, caching and validation belong at different boundaries.
4. Handle cancellation, stale responses, retries, timeouts and unknown mutation outcomes.
5. Use distributed tracing and latency breakdowns to find the actual bottleneck.

**The central idea:** A successful API lifecycle means more than receiving HTTP 200. It means delivering the correct, authorized, fresh data to the UI reliably and efficiently.
