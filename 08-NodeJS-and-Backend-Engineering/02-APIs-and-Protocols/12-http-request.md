An **HTTP (Hypertext Transfer Protocol) Request** is a message sent by a client (such as a web browser, mobile app, or backend service) to a server across the internet or a local network. It is the foundational mechanism used to request web pages, fetch data from APIs, submit forms, and perform server mutations.

---

## 1. Anatomy of an HTTP Request

A complete HTTP request consists of three primary parts: **Request Line**, **Headers**, and an optional **Body**.

### A. The Request Line (First Line)

Defines the HTTP method, the target resource path, and the HTTP protocol version.

- **Format:** `METHOD /path/to/resource HTTP/Version`
- **Example:** `POST /api/v1/users HTTP/1.1`

### B. HTTP Headers (Metadata)

Key-value pairs that provide essential context to the server about what the client wants, how it expects the response, authentication credentials, and data formatting.

- **Example Headers:**
- `Host: api.example.com` (Target server domain)
- `Authorization: Bearer eyJhbGciOi...` (Client authentication)
- `Content-Type: application/json` (Format of the request body)
- `Accept: application/json` (Desired response format)

### C. Request Body / Payload (Optional)

The data sent along with the request. `GET`, `HEAD`, and `OPTIONS` requests typically do not have a body, whereas `POST`, `PUT`, and `PATCH` requests carry data (like JSON or form-data) inside the body.

---

## 2. What an HTTP Request Looks Like on the Wire

If you inspected a raw TCP packet or text transmission of an HTTP request, it looks like this:

```http
POST /api/v1/posts HTTP/1.1
Host: api.example.com
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Content-Type: application/json
Content-Length: 42
Authorization: Bearer token_abc123

{
  "title": "Understanding HTTP Requests",
  "published": true
}

```

---

## 3. The Client-Server Request Lifecycle

When you trigger an HTTP request (via `fetch`, `axios`, or a browser navigation), the following sequence occurs under the hood:

1. **DNS Lookup:** The browser translates the domain name (e.g., `api.example.com`) into an IP address using DNS.
2. **TCP Connection (Three-Way Handshake):** The client establishes a reliable TCP connection with the server.
3. **TLS / SSL Handshake:** If the connection is secure (`https://`), encryption keys and certificates are negotiated.
4. **Sending the Request:** The client sends the formatted HTTP Request over the connection.
5. **Server Processing:** The server parses the request line, reads headers, validates authentication, executes business logic (e.g., queries a database), and prepares a response.
6. **HTTP Response:** The server sends back an **HTTP Response** containing a Status Code (e.g., `200 OK`, `201 Created`, `404 Not Found`), response headers, and response data.
7. **Connection Closure / Keep-Alive:** The connection is either closed or kept open for subsequent requests depending on the `Connection` header.

An **HTTP Request** is an application-layer data packet formatted according to the Hypertext Transfer Protocol (HTTP) specification. It is sent across a network connection (typically TCP/IP or QUIC) from a client to a server to initiate an action or request a resource.

---

**Structural Anatomy of an HTTP Request**

An HTTP message consists of four discrete components: the Request Line, Request Headers, an empty separator line, and an optional Message Body.

```http
POST /api/v1/users?source=web HTTP/1.1
Host: api.example.com
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json; charset=utf-8
Content-Length: 48
Accept: application/json

{"name":"Sudhir Jedhe","role":"Lead Architect"}

```

**1. The Request Line (Start Line)**
The initial single line that defines the request intent:

- **HTTP Method:** The operation to perform (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`).
- **Request Target (URI/Path):** The path to the target resource, including any optional query string (`/api/v1/users?source=web`).
- **Protocol Version:** The HTTP version used (`HTTP/1.1`, `HTTP/2`, or `HTTP/3`).

**2. Request Headers (Metadata Block)**
Colon-separated key-value pairs (`Header-Name: Value`) terminating with carriage return and line feed (`\r\n`). They provide instructions on:

- **Target routing:** `Host` (mandatory in HTTP/1.1).
- **Identity:** `Authorization`, `Cookie`, `User-Agent`.
- **Content formatting:** `Content-Type`, `Accept`, `Content-Encoding`.
- **State & conditional execution:** `If-Match`, `If-None-Match`.

**3. Empty Line (`CRLF`)**
A mandatory blank line (`\r\n`) separating headers from the payload. It signals the end of metadata to the HTTP parser.

**4. Message Body (Payload)**
The actual data stream sent to the server. Omitted in safe operations (`GET`, `HEAD`, `DELETE`), but present in mutations (`POST`, `PUT`, `PATCH`) as JSON, form data, XML, or raw binary streams.

---

**HTTP Request Lifecycle**

```js
Client                     DNS Server                  API Server
  |                             |                           |
  |--- 1. Resolve Hostname ---->|                           |
  |<-- 2. Returns IP Address ---|                           |
  |                                                         |
  |--- 3. TCP Handshake (SYN -> SYN-ACK -> ACK) ----------->|
  |--- 4. TLS Handshake (Certificate / Key Exchange) ------>|
  |                                                         |
  |=== 5. Transmit Formatted HTTP Request =================>|
  |                                                         | (Process Request)
  |<== 6. Receive HTTP Response (Status, Headers, Body) ====|

```

1. **DNS Resolution:** Client translates the hostname into an IP address.
2. **Transport Connection:** Client completes a 3-way TCP handshake (or UDP initialization for HTTP/3).
3. **TLS Negotiation:** Secure channels establish encryption ciphers and exchange certificates over HTTPS.
4. **Packet Serialization & Dispatch:** The client engine formats the start line, headers, and body bytes, sending them over the established socket.
5. **Server Ingestion:** The web server or reverse proxy parses headers, performs auth verification, routes the request to controller logic, and returns a formatted HTTP response.

---

**Method Semantics & Characteristics**

| Method        | Body Allowed? | Safe? (No State Change) | Idempotent? (Repeats produce identical server state) |
| ------------- | ------------- | ----------------------- | ---------------------------------------------------- |
| **`GET`**     | No            | **Yes**                 | **Yes**                                              |
| **`HEAD`**    | No            | **Yes**                 | **Yes**                                              |
| **`POST`**    | Yes           | No                      | No                                                   |
| **`PUT`**     | Yes           | No                      | **Yes**                                              |
| **`PATCH`**   | Yes           | No                      | Condition-dependent                                  |
| **`DELETE`**  | Optional      | No                      | **Yes**                                              |
| **`OPTIONS`** | No            | **Yes**                 | **Yes**                                              |

---

**HTTP/1.1 vs. HTTP/2 vs. HTTP/3 Request Mechanics**

- **HTTP/1.1 (Text-Based Streaming):** Plain-text ASCII headers and payloads sent sequentially. Suffers from Head-of-Line (HoL) blocking on single TCP sockets.
- **HTTP/2 (Binary Framing):** Replaces raw text with binary frames. Headers are compressed via **HPACK**. Multiple requests are multiplexed concurrently across a single TCP connection.
- **HTTP/3 (QUIC / UDP-Based):** Operates over QUIC instead of TCP, eliminating transport-level HoL blocking on packet drops and using **QPACK** header compression.

Your notes cover the fundamentals of an HTTP request well. For senior React + Node.js interviews, I'd keep the structure but make a few technical corrections and add the practical details that connect HTTP requests to API architecture.

# **1. Anatomy of an HTTP request**

Your four-part structure is correct for an HTTP/1.1 request:

**1. Request line**

Method · Request target · HTTP version

`PATCH /api/v1/transactions/101 HTTP/1.1`

**2. Request headers**

Authentication · Content negotiation · Caching · Metadata

`Authorization: Bearer ...`\
`Content-Type: application/json`\
`If-Match: "transaction-v10"`

**3. Empty line (CRLF)**

Separates headers from the body

**4. Optional message body**

JSON · FormData · XML · Binary data

`{"status":"COMPLETED"}`

One important distinction: HTTP/2 and HTTP/3 do not transmit this HTTP/1.1 textual structure directly. They use binary framing.

# **2. Important corrections to your notes**

| Your statement                                   | More accurate explanation                                                                                                                                                                               |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTTP request is an application-layer data packet | It is an application-layer protocol message, carried through transport protocols.                                                                                                                       |
| HTTP/1.1 uses TCP                                | Correct. HTTP/1.1 uses TCP, normally with TLS for HTTPS.                                                                                                                                                |
| HTTP/2 uses TCP                                  | Correct. HTTP/2 uses TCP, with binary frames and HPACK.                                                                                                                                                 |
| HTTP/3 uses UDP                                  | HTTP/3 uses QUIC over UDP, with integrated TLS 1.3 security.                                                                                                                                            |
| GET, HEAD and OPTIONS do not have bodies         | They generally don't need bodies. HTTP specifications don't universally prohibit them, but GET and HEAD body semantics are not generally defined and many servers/intermediaries reject or ignore them. |
| DELETE has an optional body                      | Some implementations support it, but its semantics are undefined by HTTP. Prefer path, query parameters or a dedicated operation resource.                                                              |
| PUT is idempotent                                | Yes, according to intended server effect, even if response codes or timestamps differ.                                                                                                                  |
| PATCH is conditionally idempotent                | Correct. It depends on the patch operation.                                                                                                                                                             |
| Connection: keep-alive controls connections      | Relevant to HTTP/1.1; HTTP/2 and HTTP/3 do not use the Connection header.                                                                                                                               |

## **3. HTTP methods — senior-level understanding**

Your method table is a good starting point. Here's the version I'd memorize.

| Method  | Safe | Idempotent | Typical use                            |
| ------- | ---- | ---------- | -------------------------------------- |
| GET     | Yes  | Yes        | Retrieve data                          |
| HEAD    | Yes  | Yes        | Retrieve headers only                  |
| POST    | No   | No         | Create/process operation               |
| PUT     | No   | Yes        | Replace resource                       |
| PATCH   | No   | Depends    | Partial modification                   |
| DELETE  | No   | Yes        | Delete resource                        |
| OPTIONS | Yes  | Yes        | Discover capabilities / CORS preflight |

**Three definitions matter:**

- **Safe:** The intended semantics do not modify server state.
- **Idempotent:** Repeating the same request has the same intended effect on server state.
- **Cacheable:** A response can be stored and reused under HTTP caching rules.

These are different properties. For example, POST is not generally idempotent, but some POST responses can be cached under specific conditions.

### **Example: PUT vs PATCH**

PUT:

```http
PUT /api/users/101
Content-Type: application/json

{
  "name": "Alex",
  "email": "alex@example.com"
}
```

PATCH:

```http
PATCH /api/users/101
Content-Type: application/json

{
  "name": "Alex"
}
```

A PATCH operation such as incrementing a balance by 100 is not inherently idempotent. Repeating it may apply the increment twice.

# **4. HTTP request lifecycle**

Your lifecycle is conceptually correct, but the exact network sequence depends on connection reuse, DNS caching, TLS resumption and the negotiated HTTP version.

1. **DNS resolution**

   Resolve the hostname to an IP address. DNS results may already be cached.

2. **Transport connection**

   TCP handshake for HTTP/1.1 and HTTP/2, or QUIC connection establishment for HTTP/3.

3. **TLS negotiation**

   Establish secure communication. HTTPS over HTTP/3 integrates TLS 1.3 into QUIC.

4. **HTTP request transmission**

   Send method, target, headers and optional body using the negotiated HTTP version.

5. **Server processing**

   Reverse proxy → routing → authentication → authorization → validation → business logic → database.

6. **HTTP response**

   Server returns status, headers and optional body.

**Interview insight:** DNS lookup, TCP handshake and TLS handshake do not necessarily happen for every request. Browsers reuse existing connections.

# **5. HTTP/1.1 vs HTTP/2 vs HTTP/3**

[HTTP/1.1와 비교하면서 알아보는 HTTP/2 — 테오의 학습기록](https://images.openai.com/static-rsc-4/IyNmpWt1GLBt338K9iRdJdM6xYnkNdq30aM_3xMVNNMawmkMnV1qpOKy3FUYAQR7aRvxqmHL_xPKwJPU_D4R1Zhgm1mNeMezciE1X2-VTVu4MoHOdK8lJd-i8mCwr1ZIMw-VdbmeD5wOGlIwTYeXPrGqmZ9jYCptV3zQORYzav4?purpose=inline)

**HTTP/1.1 — Text-based**

- Textual start lines and headers.
- Persistent connections.
- Multiple requests can be sent on a connection, but responses are ordered.
- Pipelining is rarely used.
- Browser connection limits can require multiple connections.

[Top Strategies to Reduce Latency - ByteByteGo Newsletter](https://images.openai.com/static-rsc-4/R-E34K55T4BETlLK-oODqTIn3I4lvFFxKUUIkRZz9Cj0ygM_VdZyFwX1u_cvd3wl9BS7nyDJo5_-JLdh5reTBQFk6cPAq-0XQc74WTI8q0uYbzixS91qUD3-WHzqKvYA3792eDy1g3CEN_XRYWysSQJ-7-63t7nkPw8T5tkzFBA?purpose=inline)

**HTTP/2 — Binary framing**

- Binary frames.
- HPACK header compression.
- Multiplexing multiple streams on one TCP connection.
- TCP packet loss can still block all streams at the transport layer.

[A Closer Look at HTTP3 and QUIC by Gowtham Tamilarasan | Medium](https://images.openai.com/static-rsc-4/JAiGA--T51-UUT-NWIbMpJ02RD5tN97tTRzyCRc-aibfl10ip3wAI2bafz_Zqz5347Xpyj4yvem3F4xVLPy_oGJdBiezZgwML2gdPLlq-iwC6aV84eZV_cuwLCiSCLG8rh5-3BZjpWz1ogigsTN20i9wsAnt-O0bdOrA4kIGenc?purpose=inline)

**HTTP/3 — QUIC**

- Uses QUIC over UDP.
- QPACK header compression.
- Independent streams avoid TCP-level head-of-line blocking between streams.
- TLS 1.3 integrated into QUIC.
- Connection migration is supported.

The most important interview distinction:

HTTP/2 multiplexes streams over one TCP connection, so packet loss can affect all streams. HTTP/3 uses independent QUIC streams, reducing this cross-stream blocking.

# **6. What actually happens in React when calling fetch?**

Consider:

```typescript
const response = await fetch("https://api.example.com/api/v1/users/101", {
  method: "GET",
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${accessToken}`,
  },
});
```

The browser performs several responsibilities:

1. Parses the URL.
2. Determines whether it needs a network connection.
3. Applies applicable CORS rules.
4. Handles DNS and connection establishment when necessary.
5. Adds relevant browser-managed headers.
6. Sends the request.
7. Receives and processes the HTTP response.
8. Resolves the Fetch promise when response headers are available.

Important: `fetch()` does not reject just because the server returns `404`, `401` or `500`.

```typescript
const response = await fetch(url);

if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}

const data = await response.json();
```

The response body is a stream and is normally consumed once.

# **7. Practical Node.js request processing**

For a transaction API, the request processing sequence should look like this:

```plaintext
Incoming HTTP Request
        |
        v
CORS / Preflight
        |
        v
Request Parsing
        |
        v
Authentication (JWT)
        |
        v
Authorization (Resource Ownership)
        |
        v
Schema Validation
        |
        v
Idempotency Check
        |
        v
If-Match / Version Check
        |
        v
Business Logic
        |
        v
Database Transaction
        |
        v
HTTP Response
```

One important ordering detail: authentication and authorization must occur before returning stored idempotency results. Otherwise, an idempotency lookup could leak another user's result.

For mutations, the database transaction should coordinate idempotency and resource updates, as in the previous implementation.

# **8. Senior React + Node.js interview scenarios**

**Test your understanding**

10/10

**1. Your GET request returns 500. Does fetch() throw automatically?**

No. Fetch resolves with a Response for HTTP errors. Check response.ok or response.status.

Hide answer

**2. Two requests update the same transaction simultaneously. What prevents lost updates?**

ETag with If-Match and an atomic database version check.

Hide answer

**3. A POST request times out, but the server may have processed it. What do you do?**

Retry using the same idempotency key, so the server can return the original result instead of processing it twice.

Hide answer

**4. Why does an Authorization header cause a CORS preflight?**

Authorization is not a CORS-safelisted request header, so the browser checks whether the server permits it.

Hide answer

**5. Does HTTP/2 eliminate head-of-line blocking completely?**

No. It removes HTTP/1.1 application-level response ordering constraints, but TCP packet loss can still block streams.

Hide answer

**6. Can DELETE have a request body?**

Some implementations accept one, but its semantics are not generally defined. Avoid depending on it.

Hide answer

**7. Why can a browser reuse an existing HTTP connection?**

Persistent connections avoid repeated transport and TLS setup overhead.

Hide answer

**8. What is the difference between HTTP caching and application caching?**

HTTP caching follows HTTP directives and validators. Application caching may be maintained by tools such as TanStack Query or Redis.

Hide answer

**9. Does AbortController guarantee the backend operation stops?**

No. It cancels the client-side request or response processing, but server-side work may already have started.

Hide answer

**10. What is the difference between HTTP 401 and 403?**

401 indicates missing or invalid authentication credentials. 403 indicates the server refuses the authenticated request.

Hide answer

## **9. Final revision notes**

These are the key points worth retaining:

| Topic               | Remember                                          |
| ------------------- | ------------------------------------------------- |
| Request structure   | Start line + headers + blank line + optional body |
| HTTP/1.1            | Textual message format over TCP                   |
| HTTP/2              | Binary frames, multiplexing, HPACK                |
| HTTP/3              | QUIC over UDP, QPACK                              |
| Safe methods        | GET, HEAD, OPTIONS                                |
| Idempotent methods  | GET, HEAD, PUT, DELETE, OPTIONS                   |
| Authentication      | Authorization header                              |
| Content negotiation | Accept and Content-Type                           |
| Concurrency         | ETag and If-Match                                 |
| Duplicate mutations | Idempotency-Key                                   |
| Browser security    | CORS and CSRF                                     |
| Cancellation        | AbortController                                   |

**My recommendation:** Your next topic should be the **HTTP Response lifecycle and anatomy**, followed by browser networking, CORS preflight, connection pooling, and the browser rendering pipeline. These topics connect HTTP fundamentals directly to senior frontend architecture.

# **HTTP Response Lifecycle, Browser Networking, CORS, Connection Pooling & Browser Rendering**

These five topics form an important part of senior frontend engineering because they explain what happens after React calls an API, how the browser communicates with servers, and how the response eventually becomes pixels on the screen.

We'll use one example throughout:

```typescript
const response = await fetch("https://api.example.com/api/v1/transactions");

const transactions = await response.json();
```

The journey is:

**React application**

Initiates Fetch request

**Browser networking**

DNS · Connection · TLS · CORS

**Backend server**

Routing · Authentication · Business logic · Database

**HTTP response**

Status · Headers · Body

**Browser rendering**

DOM · CSSOM · Layout · Paint · Composite

# **Part 1. HTTP Response lifecycle and anatomy**

## **1. What is an HTTP response?**

An HTTP response is a message returned by the server after processing a client request.

It communicates:

- Whether the request succeeded.
- Whether the resource was created or modified.
- Whether authentication or authorization failed.
- How the response body should be interpreted.
- Whether the response can be cached.
- Additional information such as redirects and retry instructions.

An HTTP/1.1 response has this structure:

**1. Status line**

`HTTP/1.1 200 OK`

Protocol version · Status code · Reason phrase

**2. Response headers**

`Content-Type: application/json`

`Cache-Control: private, no-store`

`ETag: "transaction-v10"`

**3. Empty line (CRLF)**

**4. Optional response body**

`{"data":[{"id":"101","status":"PENDING"}]}`

Note: HTTP/2 and HTTP/3 use binary framing rather than this textual response format.

## **2. Example of a complete HTTP response**

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 45
Cache-Control: private, no-store
ETag: "transactions-v10"
Date: Fri, 01 Jan 2027 06:00:00 GMT

{
  "data": [
    {
      "id": "101",
      "status": "PENDING"
    }
  ]
}
```

The browser uses the status and headers to understand how to handle the response body.

## **3. HTTP status codes**

There are five major status-code categories.

| Category      | Range | Meaning                                    |
| ------------- | ----- | ------------------------------------------ |
| Informational | 1xx   | Request processing continues               |
| Success       | 2xx   | Request successfully handled               |
| Redirection   | 3xx   | Further action or cached response          |
| Client error  | 4xx   | Problem with request or client credentials |
| Server error  | 5xx   | Server failed to fulfill request           |

### **Important response codes**

| Status | Meaning                | React application behavior         |
| ------ | ---------------------- | ---------------------------------- |
| 200    | OK                     | Process response                   |
| 201    | Created                | Show creation success              |
| 202    | Accepted               | Track asynchronous operation       |
| 204    | No Content             | Do not parse a body                |
| 206    | Partial Content        | Process requested range            |
| 301    | Permanent redirect     | Resource permanently moved         |
| 302    | Temporary redirect     | Temporary redirection              |
| 304    | Not Modified           | Reuse cached representation        |
| 307    | Temporary redirect     | Preserve HTTP method               |
| 308    | Permanent redirect     | Preserve HTTP method               |
| 400    | Bad Request            | Show validation/request error      |
| 401    | Unauthorized           | Authenticate or refresh            |
| 403    | Forbidden              | Show permission error              |
| 404    | Not Found              | Show missing-resource state        |
| 409    | Conflict               | Resolve application-level conflict |
| 412    | Precondition Failed    | Refetch stale resource             |
| 413    | Content Too Large      | Explain upload limit               |
| 415    | Unsupported Media Type | Correct request format             |
| 422    | Unprocessable Content  | Show field validation errors       |
| 429    | Too Many Requests      | Respect Retry-After                |
| 500    | Internal Server Error  | Show generic failure               |
| 502    | Bad Gateway            | Handle upstream failure            |
| 503    | Service Unavailable    | Consider bounded retry             |
| 504    | Gateway Timeout        | Handle upstream timeout            |

### **Important distinction: 202 vs 200**

Imagine exporting 500,000 financial transactions.

The API may not finish generating the file during the initial request.

Instead:

```http
HTTP/1.1 202 Accepted
Content-Type: application/json
```

```json
{
  "jobId": "export-123",
  "status": "PROCESSING",
  "statusUrl": "/api/exports/export-123"
}
```

React can poll the status endpoint or subscribe to WebSocket updates.

The important point: `202 Accepted` means the request has been accepted for processing, not that the operation has completed.

## **4. Response body parsing in Fetch**

Fetch returns a `Response` object, not the parsed JSON directly.

```typescript
const response = await fetch("/api/users");

console.log(response.status);
console.log(response.ok);
console.log(response.headers);
```

Common parsing methods:

| Method                   | Returns                           |
| ------------------------ | --------------------------------- |
| `response.json()`        | Parsed JSON                       |
| `response.text()`        | Text                              |
| `response.blob()`        | Blob                              |
| `response.arrayBuffer()` | ArrayBuffer                       |
| `response.formData()`    | FormData                          |
| `response.bytes()`       | Uint8Array in supporting runtimes |

### **Critical edge case: 204 No Content**

Incorrect:

```typescript
const response = await fetch("/api/users/101", {
  method: "DELETE",
});

const data = await response.json();
```

If the server returns 204, parsing JSON fails because there is no response body.

Correct:

```typescript
async function parseResponse<T>(response: Response): Promise<T | null> {
  if (
    response.status === 204 ||
    response.status === 205 ||
    response.status === 304
  ) {
    return null;
  }

  const contentType = response.headers.get("Content-Type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text() as Promise<T>;
}
```

For production, also handle malformed JSON, empty bodies, structured error payloads and content types such as `application/problem+json`.

## **5. Response body is a stream**

This is an important browser API concept.

```typescript
const response = await fetch("/api/users");

const first = await response.json();

// This will fail because the body has already been consumed.
const second = await response.json();
```

A response body can normally be consumed only once.

If two consumers need it:

```typescript
const response = await fetch("/api/users");

const copy = response.clone();

const data = await response.json();
const text = await copy.text();
```

Avoid unnecessary cloning for large responses because it can increase memory consumption.

## **6. Response caching and validation**

Consider this response:

```http
HTTP/1.1 200 OK
Cache-Control: private, max-age=60
ETag: "user-v10"
```

The browser can reuse the response while it remains fresh.

After it becomes stale, it may revalidate:

```http
GET /api/users/101
If-None-Match: "user-v10"
```

If unchanged:

```http
HTTP/1.1 304 Not Modified
ETag: "user-v10"
```

The browser can reuse its stored representation.

Remember:

- `Cache-Control` defines caching behavior.
- `ETag` identifies a representation version.
- `If-None-Match` validates a cached representation.
- `If-Match` protects conditional modifications.

# **Part 2. Browser networking**

When React calls `fetch()`, the browser networking layer handles the communication.

The browser does much more than simply send an HTTP request.

## **7. Browser networking architecture**

[What happens when you type a URL into your browser - System Design](https://images.openai.com/static-rsc-4/xbg7UXW4pRhij5JyVVjuU0jyBcgzzOI6T0OcfsYAcAcmvjSgKd2gefmZfSP8Z1KYWNFeKs20j2f7WH9dQoplyTBrRCP8JnJqcXKcIWRQJLEuzTAwQehxRpV_QIjFC44ybeCdrwa0HvwO1sibeACrZL860TAS0xMkO1GQKGiAEas?purpose=inline)

[prepcity.io](https://www.prepcity.io/library/what-happens-when-you-type-a-url-into-your-browser?utm_source=chatgpt.com)

A simplified request journey:

```plaintext
React Component
      |
      v
Fetch API
      |
      v
Browser Network Service
      |
      +---- Service Worker (if applicable)
      |
      +---- HTTP Cache
      |
      +---- DNS Cache / DNS Lookup
      |
      +---- Connection Pool
      |
      +---- TCP + TLS or QUIC
      |
      v
Reverse Proxy / CDN
      |
      v
Node.js API
      |
      v
HTTP Response
      |
      v
Fetch Promise Resolves
```

The exact architecture varies by browser, but this is a useful conceptual model.

## **8. DNS resolution**

DNS converts a hostname into an IP address.

Example:

```plaintext
https://api.example.com/users
          |
          v
       DNS Lookup
          |
          v
     203.0.113.10
```

The browser may check several caches before contacting a DNS resolver:

1. Browser DNS cache.
2. Operating system DNS cache.
3. Configured DNS resolver.
4. DNS hierarchy, if the resolver needs to look up the hostname.

Example:

```bash
nslookup api.example.com
```

Or:

```bash
dig api.example.com
```

**Interview question:** Does the browser perform DNS lookup for every fetch request?

No. DNS caching and connection reuse can avoid repeated lookups.

## **9. TCP three-way handshake**

For HTTP/1.1 and HTTP/2 over TCP, the client establishes a TCP connection.

**TCP three-way handshake**

Conceptual sequence; the actual TCP packets contain sequence and acknowledgement numbers.

The three steps:

1. Client sends SYN.
2. Server responds with SYN-ACK.
3. Client sends ACK.

A TCP connection is now established.

TCP provides:

- Reliable byte-stream delivery.
- Ordered delivery.
- Retransmission of lost data.
- Flow control.
- Congestion control.

HTTP/3 does not use TCP. It uses QUIC over UDP.

## **10. TLS handshake**

For HTTPS, communication is encrypted.

For HTTP/1.1 and HTTP/2 over TCP:

```plaintext
TCP Connection
      |
      v
TLS Handshake
      |
      v
Certificate Validation
      |
      v
Secure Session Established
      |
      v
HTTP Request / Response
```

TLS provides:

- Encryption.
- Server authentication through certificates.
- Integrity protection.

TLS 1.3 is the modern version commonly used.

For HTTP/3, TLS 1.3 is integrated into QUIC rather than being negotiated as a separate TLS-over-TCP layer.

### **What is ALPN?**

ALPN stands for Application-Layer Protocol Negotiation.

During TLS negotiation, client and server can agree on the HTTP protocol to use.

For example:

```plaintext
Client supports:
  - h2
  - http/1.1

Server selects:
  - h2
```

The browser can then communicate using HTTP/2 over the established TCP+TLS connection.

## **11. Browser network waterfall**

The browser's DevTools Network panel is one of the most useful tools for senior frontend debugging.

[How many HTTP requests can a TCP connection send?](https://images.openai.com/static-rsc-4/7JVwfSM_p0jL6rN7l2Jioez6Nld9V5QVeKsuLMhwAhGpS-7L7r-q0J5JjDCCVQ3W52TcqcRyEg2u-VNy6exc13Z4v4Fz1rWrZEC3YlvcrCCBCIl0M6MVVmGtPpxfN6W9WsIG0Y7eal0lFLKnwdAJwJsamlsu8XQZmZJDA0_aAFs?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/how-many-http-requests-can-tcp-connection-send-huynh-vuong?utm_source=chatgpt.com)

Common timing phases include:

| Phase              | Meaning                                        |
| ------------------ | ---------------------------------------------- |
| Queueing           | Browser is waiting to schedule the request     |
| Stalled            | Waiting for a connection or other browser work |
| DNS Lookup         | Resolving hostname                             |
| Initial Connection | Establishing transport connection              |
| SSL                | Negotiating TLS                                |
| Request Sent       | Sending request data                           |
| Waiting (TTFB)     | Waiting for first response byte                |
| Content Download   | Receiving response data                        |

Not every request shows every phase. A reused connection, cache hit or Service Worker response may skip several phases.

### **TTFB — Time to First Byte**

TTFB measures the time from starting a navigation or request until the first response byte is received.

It can be affected by:

- DNS and connection setup.
- TLS negotiation.
- Network latency.
- Server processing.
- Database queries.
- CDN and cache behavior.

A high TTFB does not automatically mean the Node.js server is slow. Investigate the entire request path.

# **Part 3. CORS preflight**

## **12. What is CORS?**

CORS stands for Cross-Origin Resource Sharing.

It is a browser-enforced security mechanism that controls whether JavaScript from one origin can access a resource from another origin.

An origin consists of:

```plaintext
scheme + hostname + port
```

Examples:

| URL                            | Origin                    |
| ------------------------------ | ------------------------- |
| `https://app.example.com`      | `https://app.example.com` |
| `https://api.example.com`      | `https://api.example.com` |
| `http://app.example.com`       | Different origin          |
| `https://app.example.com:3000` | Different origin          |

Even though two applications use the same domain family, different subdomains are different origins.

## **13. Why does CORS preflight happen?**

Imagine:

```plaintext
React:
https://app.example.com

Node.js API:
https://api.example.com
```

React sends:

```typescript
fetch("https://api.example.com/api/transactions", {
  method: "PATCH",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer token",
  },
  body: JSON.stringify({
    status: "COMPLETED",
  }),
});
```

This request requires a preflight because:

- `PATCH` is not a CORS-safelisted method.
- `Authorization` is not a safelisted request header.
- `application/json` is not a safelisted Content-Type value.

The browser first sends an OPTIONS request.

## **14. Complete CORS preflight flow**

**React application**

Wants to send PATCH with Authorization

**Browser sends OPTIONS**

```http
OPTIONS /api/transactions/101
Origin: https://app.example.com
Access-Control-Request-Method: PATCH
Access-Control-Request-Headers: authorization, content-type
```

**Server returns permission**

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: PATCH
Access-Control-Allow-Headers: Authorization, Content-Type
```

**Browser sends actual PATCH request**

Only if preflight succeeds

**React receives accessible response**

Important: the browser, not React code, creates the preflight request. You generally don't manually send OPTIONS from your component.

## **15. Which requests trigger preflight?**

| Request                                       | Preflight?                          |
| --------------------------------------------- | ----------------------------------- |
| GET with safelisted headers                   | Usually no                          |
| POST with `application/x-www-form-urlencoded` | Usually no                          |
| POST with `multipart/form-data`               | Usually no, if otherwise safelisted |
| POST with `application/json`                  | Yes                                 |
| PATCH                                         | Yes                                 |
| PUT                                           | Yes                                 |
| DELETE                                        | Yes                                 |
| GET with Authorization                        | Yes                                 |

A request can avoid preflight only if it meets the relevant CORS-safelisted method, header and Content-Type requirements.

Avoid changing your API design just to eliminate preflight. Correct security and API semantics are more important.

## **16. CORS with credentials**

For cookie-based authentication:

```typescript
fetch("https://api.example.com/api/auth/refresh", {
  method: "POST",
  credentials: "include",
  headers: {
    "X-CSRF-Token": csrfToken,
  },
});
```

The server needs:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
```

Important rules:

- `Access-Control-Allow-Origin: *` cannot be used with credentialed CORS requests.
- The server must allow the required request headers.
- `Set-Cookie` is not exposed to JavaScript through response headers.
- `Access-Control-Expose-Headers` can expose headers such as `ETag` and `Retry-After`.
- CORS is not a substitute for CSRF protection.

### **SameSite vs same-origin**

These are different concepts.

- **Same-origin** compares scheme, hostname and port.
- **Same-site** uses the scheme and registrable domain, with browser cookie rules.

For example, `app.example.com` and `api.example.com` are cross-origin but generally same-site when both use HTTPS.

This distinction matters when choosing cookie `SameSite` settings.

## **17. Why does the browser show a CORS error?**

Common causes:

1. The server does not return `Access-Control-Allow-Origin`.
2. The requested method is not allowed.
3. A custom header is missing from `Access-Control-Allow-Headers`.
4. Credentialed requests use a wildcard origin.
5. The OPTIONS request is redirected or rejected.
6. Error responses omit the necessary CORS headers.

A CORS failure can make JavaScript unable to read the response even when the server received the request.

**Interview tip:** Inspect both the OPTIONS request and the actual request in DevTools. Also inspect server logs. The browser console's CORS message often hides the underlying server response.

# **Part 4. Connection pooling**

## **18. What is connection pooling?**

Connection pooling is the reuse of established network connections instead of creating a new connection for every HTTP request.

Imagine React makes five API requests:

```typescript
await Promise.all([
  fetch("/api/users"),
  fetch("/api/transactions"),
  fetch("/api/accounts"),
  fetch("/api/notifications"),
  fetch("/api/reports"),
]);
```

Without connection reuse, repeatedly establishing connections can add unnecessary latency.

With connection reuse, the browser can use existing connections.

**Without connection reuse**

Request 1 → Connection 1

Request 2 → Connection 2

Request 3 → Connection 3

**With connection reuse**

**One reusable connection**

Request 1

Request 2

Request 3

Browsers manage connection reuse automatically. Frontend developers generally don't manually create or manage browser HTTP connection pools.

## **19. HTTP/1.1 connection reuse**

HTTP/1.1 supports persistent connections.

Example:

```http
GET /api/users HTTP/1.1
Host: api.example.com
```

The same connection can be reused for later requests.

Historically, browsers used multiple connections per origin to allow parallel downloads.

HTTP/1.1 pipelining exists, but has limited adoption because responses must be delivered in request order, creating application-level head-of-line blocking.

## **20. HTTP/2 multiplexing**

HTTP/2 introduces multiplexing.

Instead of requiring separate connections for multiple concurrent requests, HTTP/2 can carry multiple streams over one TCP connection.

[A Deep Dive into HTTP: From HTTP 1 to HTTP 3](https://images.openai.com/static-rsc-4/NAdXabcWYVglHqJhbbdZleOKs7IoGYTtxTgu4EPR4smA-_WsC7_yRFnsozoMtJMgy5NqH0yVqjfCIDIMDbB1DDeApziW86iPaEKxJnpbkzGU9jTDBHqKpKlaFKZ4O_oqdw8J83B-jNuCsbKPWerhwPXtBrB8KYBi78XEGJroJcI?purpose=inline)

[blog.bytebytego.com](https://blog.bytebytego.com/p/a-deep-dive-into-http-from-http-1?utm_source=chatgpt.com)

Example:

```plaintext
Single TCP Connection
       |
       +---- Stream 1: GET /users
       |
       +---- Stream 3: GET /transactions
       |
       +---- Stream 5: GET /accounts
       |
       +---- Stream 7: GET /reports
```

Benefits:

- Multiplexed requests.
- Header compression using HPACK.
- Reduced need for multiple TCP connections.
- Better utilization of a connection.

However, all streams still share TCP transport. Packet loss can delay delivery of data for multiple streams.

## **21. HTTP/3 connection handling**

HTTP/3 uses QUIC.

[2.8 QUIC 设计原理与实践 | 深入高可用系统原理与设计](https://images.openai.com/static-rsc-4/mWdG_0VC23nhp29slcWLzDZYMFpSJl-ZdYxnuGwM_4272MkqyP5-dduyPyVIo5TyKjBQ2BK31ZMpLlBSIqWMYpRz0fOC5x_p-um7DN7XQ9QOcpiKrPn6O2tSBCvvQAgNtmMdjvsO1msR_up_E3Bs2O0TneAy2n0CDxDUfaaFkYA?purpose=inline)

[thebyte.com.cn](https://www.thebyte.com.cn/http/quic.html?utm_source=chatgpt.com)

Key advantages:

- Independent transport streams.
- Reduced cross-stream head-of-line blocking.
- Faster connection establishment in many situations.
- Connection migration when the client's network changes.

Example: A user switches from Wi-Fi to a mobile network. QUIC can support maintaining a connection across network changes, subject to the connection and network conditions.

## **22. HTTP/1.1 vs HTTP/2 vs HTTP/3 comparison**

| Feature             | HTTP/1.1               | HTTP/2         | HTTP/3                   |
| ------------------- | ---------------------- | -------------- | ------------------------ |
| Transport           | TCP                    | TCP            | QUIC over UDP            |
| Message format      | Textual                | Binary frames  | Binary frames            |
| Multiplexing        | No native multiplexing | Yes            | Yes                      |
| Header compression  | None built in          | HPACK          | QPACK                    |
| Transport-level HoL | TCP ordering           | TCP ordering   | Independent QUIC streams |
| TLS                 | Optional               | Commonly HTTPS | Integrated TLS 1.3       |

### **Senior interview scenario**

**Your React dashboard sends 30 API requests simultaneously. How would you optimize it?**

A good answer:

1. Use HTTP/2 or HTTP/3 where supported.
2. Reuse connections through browser-managed networking.
3. Avoid unnecessary API calls.
4. Combine related requests where appropriate.
5. Use request deduplication.
6. Cache appropriate server state with TanStack Query.
7. Prioritize critical requests.
8. Use lazy loading for noncritical dashboard widgets.
9. Avoid excessive polling; consider WebSockets or Server-Sent Events when appropriate.

Don't assume that HTTP/2 automatically makes 30 requests efficient. Server capacity, database load, payload sizes and browser scheduling still matter.

# **Part 5. Browser rendering pipeline**

This is particularly important for senior React interviews.

## **23. What happens after the browser receives HTML, CSS and JavaScript?**

The browser must convert document resources into pixels.

[Critical JavaScript Path - Speaker Deck](https://images.openai.com/static-rsc-4/-pt0Lo5aIfeSmypqeiKxgEmoAAYCAqs_fzWUd234HQZiDnecJCDnNlwDdNyodoGsPDY2hJBmwX8xCQF5xYm3nUJi3qiayhjeoX9VUYVl4VVs5LKRDzTKXjn_wwJyV1pJEO86Rv_gb-t6mgyuPk5IBM9c5LLDIlMM8eQ01ov80t0?purpose=inline)

[speakerdeck.com](https://speakerdeck.com/jonthanfielding/critical-javascript-path?utm_source=chatgpt.com)

The simplified pipeline:

```plaintext
HTML
 |
 v
DOM Construction
 |
 |             CSS
 |              |
 |              v
 |           CSSOM
 |              |
 +-------> Render Tree
                |
                v
              Layout
                |
                v
               Paint
                |
                v
             Rasterize
                |
                v
             Composite
                |
                v
           Pixels on Screen
```

Let's understand each stage.

## **24. DOM construction**

DOM stands for Document Object Model.

The browser parses HTML and creates a tree of nodes.

HTML:

```html
<body>
  <div id="root">
    <h1>Transactions</h1>
    <button>Refresh</button>
  </div>
</body>
```

Simplified DOM:

```plaintext
Document
  |
  body
   |
   div#root
     |
     +---- h1
     |      |
     |      +---- "Transactions"
     |
     +---- button
             |
             +---- "Refresh"
```

JavaScript can interact with the DOM through APIs such as:

```javascript
document.querySelector("#root");
```

## **25. CSSOM construction**

CSSOM means CSS Object Model.

The browser parses CSS and builds a structure representing styles and their rules.

CSS:

```css
.container {
  display: flex;
  gap: 16px;
}

.title {
  font-size: 24px;
  color: black;
}
```

The browser determines which CSS rules apply to each element.

The DOM and CSSOM contribute to the render tree.

Important: CSS is generally render-blocking for the initial rendering path because the browser needs the relevant styles to calculate the correct presentation.

## **26. Render tree**

The render tree represents the content and styling information required for rendering.

It is derived from the DOM and CSS.

Not every DOM node necessarily appears in the render tree.

For example:

```css
.hidden {
  display: none;
}
```

An element with `display: none` does not generate a rendered box.

By contrast:

```css
.invisible {
  visibility: hidden;
}
```

The element still participates in layout but is not visible.

## **27. Layout (Reflow)**

The browser calculates the geometry of elements:

- Width.
- Height.
- Position.
- Margins.
- Padding.
- Relationships between elements.

Example:

```css
.container {
  width: 800px;
  display: flex;
}

.sidebar {
  width: 200px;
}

.content {
  flex: 1;
}
```

The browser calculates where each element belongs.

Layout can be expensive when changes affect many elements.

### **What triggers layout?**

Examples:

```javascript
element.style.width = "500px";
element.style.height = "300px";
element.style.margin = "20px";
```

These changes can require layout recalculation.

Other triggers include inserting/removing elements and changing text content.

## **28. Paint**

After layout, the browser determines how elements should be drawn.

Painting includes:

- Text.
- Background colors.
- Borders.
- Shadows.
- Images.
- Decorations.

Example:

```css
.card {
  background: white;
  border: 1px solid #ddd;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

The browser records the visual drawing operations needed for the card.

A color change can require repainting without necessarily requiring a new layout.

## **29. Rasterization**

Painting describes what needs to be drawn. Rasterization converts drawing commands into pixels, often organized into tiles.

The browser may use CPU and GPU resources depending on the implementation and operation.

## **30. Compositing**

The compositor combines the relevant layers or surfaces into the final frame.

Certain changes can be handled primarily by the compositor without recalculating layout and repainting the entire page.

For example:

```css
.card {
  transform: translateX(20px);
}
```

Or:

```css
.card {
  opacity: 0.5;
}
```

These properties are often suitable for compositor-driven animation, although the browser's actual behavior depends on the element, layerization and rendering conditions.

**Rendering cost comparison**

**Layout**

Geometry recalculation

**Paint**

Drawing operations

**Composite**

Combining layers

These are different stages, not guaranteed separate full-page operations on every update.

# **Part 6. How React participates in browser rendering**

## **31. React rendering vs browser rendering**

These are two different processes.

**React rendering:**

- Calls component functions.
- Calculates the next React element tree.
- Reconciles the previous and next trees.
- Determines what needs to change in the host environment.

**Browser rendering:**

- Updates DOM-related rendering structures.
- Calculates layout.
- Paints and composites visual content.

Example:

```typescript
function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

When the button is clicked:

```plaintext
User Click
   |
   v
setCount()
   |
   v
React Schedules Update
   |
   v
React Render Phase
   |
   v
Reconciliation
   |
   v
React Commit Phase
   |
   v
DOM Mutation
   |
   v
Browser Style / Layout / Paint / Composite
   |
   v
Updated Screen
```

React's render phase does not directly paint pixels. The browser handles visual rendering.

## **32. What is the difference between React render and commit?**

| Render phase                               | Commit phase                              |
| ------------------------------------------ | ----------------------------------------- |
| Calculates next UI                         | Applies necessary changes                 |
| Can be interrupted in concurrent rendering | Commit is synchronous                     |
| May run more than once                     | Applies the completed update              |
| Should remain pure                         | Performs DOM mutations and commit effects |

A common interview mistake is saying React directly updates the screen during its render phase.

It doesn't. React calculates the changes and commits them to the host environment.

## **33. React batching**

Consider:

```typescript
function handleClick() {
  setCount((count) => count + 1);
  setCount((count) => count + 1);
  setCount((count) => count + 1);
}
```

React can batch these updates.

Instead of necessarily performing three separate commits, React can process them together.

Using functional updates ensures each update receives the latest queued state.

Batching reduces unnecessary rendering work, but it doesn't guarantee a single browser paint in every situation.

## **34. Avoiding forced synchronous layout**

A common performance problem is layout thrashing.

Bad example:

```javascript
const elements = document.querySelectorAll(".item");

elements.forEach((element) => {
  element.style.width = "200px";

  console.log(element.offsetWidth);

  element.style.height = "100px";
});
```

Reading `offsetWidth` after a style write can force the browser to calculate layout immediately.

Repeated write/read/write/read operations can create expensive synchronous layout work.

Better:

```javascript
const elements = document.querySelectorAll(".item");

// Read phase
const measurements = Array.from(elements).map((element) => ({
  element,
  width: element.offsetWidth,
}));

// Write phase
measurements.forEach(({ element }) => {
  element.style.width = "200px";
  element.style.height = "100px";
});
```

In real applications, avoid unnecessary DOM measurement and prefer CSS layout solutions.

## **35. Performance-friendly CSS**

Prefer:

```css
.card {
  transition:
    transform 200ms ease,
    opacity 200ms ease;
}

.card:hover {
  transform: translateY(-4px);
  opacity: 0.9;
}
```

Avoid frequently animating properties such as:

```css
.card {
  transition:
    width 200ms,
    height 200ms,
    margin 200ms;
}
```

Those properties can trigger layout work.

Also, don't blindly apply `will-change: transform` to every element. It can increase memory use and create unnecessary layers.

# **Part 7. Critical rendering path and Core Web Vitals**

## **36. Critical rendering path**

The critical rendering path is the sequence of work required to display the initial page.

Typical resources:

- HTML.
- CSS.
- JavaScript.
- Fonts.
- Images.
- Other critical dependencies.

Some resources can delay initial rendering.

For example:

```html
<head>
  <link rel="stylesheet" href="/styles.css" />

  <script src="/app.js"></script>
</head>
```

A classic script without `async` or `defer` can block HTML parsing while it is fetched and executed.

Better:

```html
<script src="/app.js" defer></script>
```

Or use a JavaScript module:

```html
<script type="module" src="/app.js"></script>
```

Module scripts are deferred by default.

## **37. async vs defer**

| Feature         | async                               | defer                                       |
| --------------- | ----------------------------------- | ------------------------------------------- |
| Fetch           | Parallel with HTML parsing          | Parallel with HTML parsing                  |
| Execution       | As soon as downloaded               | After HTML parsing                          |
| Execution order | Not guaranteed                      | Document order for classic deferred scripts |
| DOM parsing     | Can be interrupted during execution | Continues while downloading                 |

Use `async` for independent scripts that don't depend on document parsing order.

Use `defer` for classic scripts that need the DOM and should execute in document order.

## **38. Core Web Vitals**

These metrics help evaluate real user experience.

**LCP — Largest Contentful Paint**

# **≤ 2.5s**

Measures loading performance.

Largest content element becomes visible.

**INP — Interaction to Next Paint**

# **≤ 200ms**

Measures interaction responsiveness.

Measures interaction latency across a page visit.

**CLS — Cumulative Layout Shift**

# **≤ 0.1**

Measures visual stability.

Unexpected movement of page content.

Good thresholds at the 75th percentile of page visits, measured separately for mobile and desktop.

### **Improving LCP**

- Optimize the largest image.
- Use responsive images.
- Preload genuinely critical resources.
- Reduce server response time.
- Avoid render-blocking resources.
- Use a CDN.

### **Improving INP**

- Avoid long JavaScript tasks.
- Break up expensive work.
- Virtualize large lists.
- Avoid unnecessary React renders.
- Move expensive computations into Web Workers where appropriate.
- Reduce expensive synchronous event handlers.

### **Improving CLS**

- Reserve image dimensions.
- Reserve space for advertisements or dynamic content.
- Avoid inserting content above existing content.
- Use appropriate font-loading strategies.

# **Part 8. Real-world senior React scenario**

## **39. A financial dashboard with 50,000 transactions**

Imagine a dashboard with:

- 50,000 transaction records.
- Multiple widgets.
- Search and filtering.
- Live WebSocket updates.
- Charts.
- Export functionality.

A poor implementation could make the browser slow even if the backend responds quickly.

### **Recommended architecture**

```plaintext
React Dashboard
      |
      +---- Dashboard Layout
      |
      +---- Lazy-loaded Widgets
      |       |
      |       +---- Suspense
      |       +---- Error Boundary
      |
      +---- TanStack Query
      |       |
      |       +---- Cursor Pagination
      |       +---- Query Cache
      |       +---- Request Deduplication
      |
      +---- WebSocket
      |       |
      |       +---- Event Deduplication
      |       +---- Version Checks
      |
      +---- Virtualized Table
      |
      +---- Web Worker
              |
              +---- Expensive Computation
              +---- Export Preparation
```

### **Performance strategy**

| Problem                | Solution                             |
| ---------------------- | ------------------------------------ |
| 50,000 DOM rows        | Virtualization                       |
| Large initial bundle   | Lazy loading                         |
| Repeated API requests  | Request deduplication                |
| Slow search            | Debouncing and indexed search        |
| Expensive calculations | Web Workers                          |
| Stale responses        | AbortController and request identity |
| Too many React updates | Batching and normalized state        |
| Slow images            | Responsive images and lazy loading   |
| Long-running exports   | Background jobs                      |
| Live update bursts     | Batch and coalesce events            |

The key senior-level lesson is:

**Frontend performance is not just React optimization. It involves networking, server response time, caching, JavaScript execution, rendering and memory management.**

# **Part 9. Interview knowledge check**

Try answering these without looking at the explanations.

**12 senior interview questions**

10/12 revealed

**1. What is the difference between response.json() and response.text()?**

They consume the response body stream and return parsed JSON or text. The body can normally be consumed only once.

Hide answer

**2. Why does fetch() resolve when the server returns 404?**

HTTP errors are valid HTTP responses. Check response.ok or status.

Hide answer

**3. Why does a PATCH request trigger CORS preflight?**

PATCH is not a CORS-safelisted method, so the browser checks permission with OPTIONS.

Hide answer

**4. Does CORS prevent the server from receiving a cross-origin request?**

Not always. A simple request can be sent before the browser blocks JavaScript from accessing its response. Preflight can prevent the actual request from being sent.

Hide answer

**5. Does HTTP/2 completely eliminate head-of-line blocking?**

No. TCP packet loss can still block data delivery across HTTP/2 streams.

Hide answer

**6. What is connection pooling?**

Reusing existing network connections instead of establishing a new one for every request.

Hide answer

**7. What is the difference between DOM and CSSOM?**

DOM represents document structure; CSSOM represents parsed CSS rules and style information.

Hide answer

**8. What is layout thrashing?**

Reveal answer

**9. Why is transform generally preferred over animating width?**

Transform can often be handled by the compositor without triggering layout.

Hide answer

**10. Does React render equal browser paint?**

No. React calculates and commits UI changes; the browser performs layout, paint, rasterization and compositing.

Hide answer

**11. What is the difference between LCP and INP?**

LCP measures loading performance; INP measures responsiveness to user interactions.

Hide answer

**12. Why can a page have fast API responses but poor performance?**

Reveal answer

## **40. Recommended study sequence**

| Order | Topic                    | Main concepts                           |
| ----- | ------------------------ | --------------------------------------- |
| 1     | HTTP Response            | Status, headers, body, caching          |
| 2     | Browser Networking       | DNS, TCP, TLS, QUIC                     |
| 3     | CORS                     | Origin, preflight, credentials          |
| 4     | Connection Pooling       | Keep-alive, multiplexing                |
| 5     | Browser Rendering        | DOM, CSSOM, layout, paint               |
| 6     | React Rendering          | Fiber, reconciliation, commit           |
| 7     | Core Web Vitals          | LCP, INP, CLS                           |
| 8     | Performance Optimization | Virtualization, workers, code splitting |

**The next particularly valuable topic is the JavaScript event loop and browser task scheduling**: tasks, microtasks, rendering opportunities, `requestAnimationFrame`, `requestIdleCallback`, long tasks and how React concurrent rendering interacts with the browser's main thread.
