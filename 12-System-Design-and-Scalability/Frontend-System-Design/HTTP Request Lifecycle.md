# **HTTP Request Lifecycle**

The **HTTP Request Lifecycle** describes how a browser or client communicates with a server, sends an HTTP request, receives an HTTP response, and displays the result.

For a senior React developer, understanding this lifecycle helps with API integration, authentication, debugging, performance optimization, and security.

## **1. HTTP Request Lifecycle – Flow**

**1. User enters URL or interacts with React UI**

Example: Click Login button

**2. DNS Lookup**

Resolves domain name to an IP address

**3. Establish Connection**

TCP handshake and TLS handshake for HTTPS (or QUIC for HTTP/3)

**4. Send HTTP Request**

Method, URL, headers, and optional body

**5. Server Processes Request**

Authentication, authorization, business logic, database operations

**6. HTTP Response**

Status code, response headers, response body

**7. Browser Processes Response**

Parse JSON, update React state, render UI

## **2. Step-by-step explanation**

### **Step 1: User sends a request**

For example, a user clicks the Login button in a React application.

```javascript
async function login() {
  const response = await fetch(
    "https://api.example.com/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "user@example.com",
        password: "password123",
      }),
    }
  );

  const data = await response.json();
  console.log(data);
}
```

### **Step 2: DNS Lookup**

The browser converts the domain name into an IP address.

Example:

```plaintext
api.example.com
       |
       v
DNS Lookup
       |
       v
203.0.113.10
```

DNS helps the browser locate the server.

### **Step 3: Establish connection**

The browser establishes communication with the server.

For HTTPS:

- TCP connection establishment (HTTP/1.1 and HTTP/2).
- TLS handshake to establish encrypted communication.
- HTTP/3 uses QUIC over UDP instead of TCP.

### **Step 4: HTTP Request**

The browser sends an HTTP request.

Example:

```http
POST /login HTTP/1.1
Host: api.example.com
Content-Type: application/json
Accept: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

An HTTP request contains:

| Component | Description                              |
| --------- | ---------------------------------------- |
| Method    | GET, POST, PUT, PATCH, DELETE            |
| URL       | API endpoint                             |
| Headers   | Content-Type, Authorization, Accept      |
| Body      | Data sent to the server, when applicable |

### **Step 5: Server processes the request**

The backend typically performs these operations:

1. Receives the request.
2. Validates request data.
3. Authenticates the user.
4. Checks authorization and permissions.
5. Executes business logic.
6. Communicates with the database.
7. Prepares the response.

### **Step 6: HTTP Response**

The server sends a response.

Example:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 101,
    "name": "John"
  }
}
```

An HTTP response contains:

| Component   | Description                             |
| ----------- | --------------------------------------- |
| Status code | 200, 201, 400, 401, 404, 500            |
| Headers     | Content-Type, Cache-Control, Set-Cookie |
| Body        | JSON, HTML, text, or other data         |

### **Step 7: React processes the response**

React updates the application state and renders the UI.

```javascript
import { useState } from "react";

function Login() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    try {
      setLoading(true);

      const response = await fetch(
        "https://api.example.com/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: "user@example.com",
            password: "password123",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={handleLogin}>
        Login
      </button>

      {loading && <p>Loading...</p>}

      {user && <h2>Welcome {user.name}</h2>}
    </div>
  );
}
```

## **3. Important HTTP status codes**

| Status | Meaning               | Example                        |
| ------ | --------------------- | ------------------------------ |
| 200    | OK                    | Successful GET                 |
| 201    | Created               | User created                   |
| 204    | No Content            | Successful DELETE              |
| 301    | Moved Permanently     | Permanent redirect             |
| 302    | Found                 | Temporary redirect             |
| 400    | Bad Request           | Invalid input                  |
| 401    | Unauthorized          | Authentication required        |
| 403    | Forbidden             | Insufficient permission        |
| 404    | Not Found             | API endpoint not found         |
| 500    | Internal Server Error | Backend failure                |
| 502    | Bad Gateway           | Invalid upstream response      |
| 503    | Service Unavailable   | Server temporarily unavailable |

## **4. What happens when an API request fails?**

Common scenarios:

- DNS failure: Domain cannot be resolved.
- Connection failure: Server cannot be reached.
- Timeout: Server takes too long to respond.
- 401: User session is invalid or missing.
- 403: User lacks permission.
- 500: Backend encounters an error.
- CORS error: Browser blocks access to a cross-origin response due to CORS policy.

**Senior React developer responsibility:**

- Handle loading states.
- Handle API errors.
- Implement retry strategies where appropriate.
- Prevent duplicate requests.
- Cancel unnecessary requests using `AbortController`.
- Handle expired sessions.
- Avoid exposing sensitive information.

## **5. Senior React interview questions**

1. What happens internally when you call `fetch()`?
2. What is the difference between HTTP and HTTPS?
3. What happens during DNS lookup?
4. What is the difference between TCP and TLS handshake?
5. What is the difference between HTTP/1.1, HTTP/2, and HTTP/3?
6. What happens if the server takes 30 seconds to respond?
7. How do you cancel an ongoing API request in React?
8. What is the difference between 401 and 403?
9. What is CORS, and how does the browser enforce it?
10. What is the difference between cookies, localStorage, and sessionStorage?
11. What happens when multiple API requests are sent simultaneously?
12. How does browser caching affect HTTP requests?

**Interview takeaway:** The HTTP lifecycle starts with resolving the server address and establishing a connection, continues through request processing and response delivery, and ends with the client handling the response. In React, the final step typically involves updating state and rendering the UI.

# **HTTP – 12 Senior React Developer Interview Questions and Answers**

These questions cover browser internals, networking, API communication, security, and React performance.

## **1. What happens internally when you call&#x20;**`fetch()`**?**

`fetch()` is a browser API used to make HTTP requests and returns a Promise.

Example:

```javascript
const response = await fetch(
  "https://api.example.com/users"
);

const data = await response.json();

console.log(data);
```

### **Internal execution flow**

1. **Fetch is invoked**

   Browser validates the URL and request options.
2. **Request processing**

   Browser applies request policies, credentials, headers, CORS rules, and cache behavior.
3. **Network communication**

   Browser may reuse an existing connection or establish a new one, resolve DNS if needed, and communicate with the server.
4. **Server processing**

   Server receives the request and executes backend logic.
5. **Response received**

   Fetch Promise resolves to a `Response` object when response headers are available.
6. **Read response body**

   Methods such as `.json()`, `.text()`, and `.blob()` asynchronously consume the response body.
7. **Update React state**

   React processes the state update and renders the UI.

### **Important interview points**

- `fetch()` does not reject for HTTP errors such as 404 or 500.
- It generally rejects for network errors, CORS failures, and aborts.
- Response body reading is asynchronous.
- Fetch does not have a built-in timeout option; use `AbortController`.

```javascript
const response = await fetch("/api/users");

if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}

const users = await response.json();
```

**Real-world scenario:** Your React dashboard requests customer data. The server returns 500. Fetch still resolves, so you must check `response.ok` before processing the response.

## **2. What is the difference between HTTP and HTTPS?**

HTTP stands for Hypertext Transfer Protocol.

HTTPS stands for Hypertext Transfer Protocol Secure.

HTTPS uses HTTP over an encrypted TLS connection.

| HTTP                                                 | HTTPS                                                |
| ---------------------------------------------------- | ---------------------------------------------------- |
| Data is transmitted without TLS encryption.          | Data is encrypted using TLS.                         |
| No TLS server authentication.                        | Server identity is authenticated using certificates. |
| Vulnerable to network interception and modification. | Provides confidentiality and integrity in transit.   |
| Usually uses port 80.                                | Usually uses port 443.                               |
| URL starts with `http://`.                           | URL starts with `https://`.                          |

### **Example**

HTTP:

```plaintext
http://example.com/login
```

HTTPS:

```plaintext
https://example.com/login
```

### **Why HTTPS matters in React applications**

Consider a banking application that sends login credentials.

Without HTTPS, an attacker who can observe network traffic may read sensitive information.

With HTTPS:

- Credentials are encrypted in transit.
- Network attackers cannot easily read the data.
- TLS helps detect unauthorized modification.
- Certificates help authenticate the server.

**Interview takeaway:** HTTPS provides encryption, integrity, and authentication through TLS. It does not automatically make an application secure against XSS, SQL injection, or broken authorization.

## **3. What happens during DNS lookup?**

DNS stands for Domain Name System.

It converts a domain name into an IP address so the browser can locate the server.

Example:

```plaintext
https://api.example.com/users
```

The browser needs to resolve:

```plaintext
api.example.com
       |
       v
DNS Resolution
       |
       v
IP Address
       |
       v
Connect to server
```

### **DNS lookup process**

1. **Browser DNS cache**

   Browser checks whether it already knows the IP address.
2. **Operating system cache**

   If unavailable, the operating system checks its DNS cache and configured resolver information.
3. **DNS resolver**

   A recursive DNS resolver is queried, often through your ISP or a configured DNS provider.
4. **DNS hierarchy**

   If necessary, the resolver queries root, TLD, and authoritative DNS servers.
5. **IP address returned**

   The resolver returns the DNS record, commonly an A record for IPv4 or AAAA for IPv6.
6. **Connection established**

   Browser can now connect to the destination server.

### **Important DNS record types**

| Record | Purpose                                       |
| ------ | --------------------------------------------- |
| A      | Maps domain to IPv4                           |
| AAAA   | Maps domain to IPv6                           |
| CNAME  | Maps one hostname to another                  |
| MX     | Mail server information                       |
| TXT    | Text information, often used for verification |

**Real-world scenario:** Your React app works locally but API requests fail in production because `api.example.com` has an incorrect DNS record. The browser cannot resolve the API hostname.

## **4. What is the difference between TCP and TLS handshake?**

TCP and TLS perform different jobs.

- TCP establishes reliable communication between two endpoints.
- TLS establishes secure, encrypted communication over a transport connection such as TCP.

### **TCP three-way handshake**

**Client**

Browser

SYN

SYN-ACK

ACK

Server and client establish a TCP connection.

Three steps:

1. Client sends SYN.
2. Server responds with SYN-ACK.
3. Client sends ACK.

### **TLS handshake**

After TCP is established (for conventional HTTPS over TCP), TLS negotiation takes place.

Typical TLS 1.3 handshake:

1. Client sends ClientHello with supported versions and cryptographic parameters.
2. Server responds with ServerHello and its certificate information.
3. Client verifies the server certificate.
4. Both sides derive shared encryption keys.
5. Encrypted communication begins.

### **Comparison**

| TCP handshake                     | TLS handshake                                        |
| --------------------------------- | ---------------------------------------------------- |
| Establishes transport connection. | Establishes secure communication.                    |
| Uses SYN, SYN-ACK, ACK.           | Uses ClientHello, ServerHello and key establishment. |
| Does not provide encryption.      | Provides encryption and integrity.                   |
| Operates at transport layer.      | Operates above transport layer.                      |

**Senior-level point:** TLS 1.3 normally requires one round trip after TCP establishment. HTTP/3 uses QUIC, which integrates transport and TLS 1.3 handshake mechanisms rather than using a separate TCP handshake.

## **5. What is the difference between HTTP/1.1, HTTP/2, and HTTP/3?**

These are different versions of the HTTP protocol designed to improve communication between clients and servers.

[HTTP/2 vs. HTTP/1.1: How do they affect web performance? | by Sonika | @Walmart | Frontend Developer | 11 Years | Medium](https://images.openai.com/static-rsc-4/PPx6iUPwOVjuyKMYJ3SgU6PNUj3TSdbXIpzXV6Qs9SSmjqyxOfin-fon1MSZcxB6Q4d32A9yNJuYjkkhjOMLU1pK063XrDtUFc-uTDC0spjptgYolj5gS7cO4ZgCibZGQgVpoaPFMsTaXaOKmQsxx3WBKDlBzXa4IFu58wSW-NU?purpose=inline)

**HTTP/1.1**

- Text-based protocol.
- Supports persistent connections.
- Multiple requests can reuse a connection.
- Responses on one connection are ordered, which can cause application-level head-of-line blocking.

[Top Strategies to Reduce Latency - ByteByteGo Newsletter](https://images.openai.com/static-rsc-4/R-E34K55T4BETlLK-oODqTIn3I4lvFFxKUUIkRZz9Cj0ygM_VdZyFwX1u_cvd3wl9BS7nyDJo5_-JLdh5reTBQFk6cPAq-0XQc74WTI8q0uYbzixS91qUD3-WHzqKvYA3792eDy1g3CEN_XRYWysSQJ-7-63t7nkPw8T5tkzFBA?purpose=inline)

**HTTP/2**

- Binary framing.
- Supports multiplexing.
- Multiple request/response streams share one TCP connection.
- Supports header compression using HPACK.
- TCP packet loss can still block all streams on that connection.

[HTTP/3 with QUIC and TLS-1.3 | Austin Corso](https://images.openai.com/static-rsc-4/OwcWsKu1koEs9EiA7MD5mxNWDHFdLNkJ7V6IoRCnANj7uQjFI95PcZQJb0r_edrn8NyxFEHv7y65oOqwcxZFSxslxfJBXjKMxCq6hk3l9Mo7jLe8mU-ky29XBxslplNIbU6qKTzJQB_tHRWBvGXYrJmOCQDOdT39QEgL-G9h-YA?purpose=inline)

**HTTP/3**

- Uses QUIC over UDP.
- Supports independent streams.
- Avoids TCP-level head-of-line blocking between independent streams.
- Uses TLS 1.3 as part of QUIC.
- Supports connection migration.

### **Comparison table**

| Feature                   | HTTP/1.1              | HTTP/2                        | HTTP/3             |
| ------------------------- | --------------------- | ----------------------------- | ------------------ |
| Transport                 | TCP                   | TCP                           | QUIC/UDP           |
| Format                    | Text                  | Binary                        | Binary             |
| Multiplexing              | No                    | Yes                           | Yes                |
| Header compression        | No standard mechanism | HPACK                         | QPACK              |
| TCP head-of-line blocking | Yes                   | Yes                           | No TCP layer       |
| Encryption                | Optional              | Practically HTTPS in browsers | TLS 1.3 integrated |

### **Real-world React scenario**

Suppose your dashboard loads:

- User profile API.
- Transaction API.
- Investment API.
- Notification API.
- Dashboard analytics API.

With HTTP/2 or HTTP/3, multiple requests can share a connection and use independent streams.

This can improve performance compared with HTTP/1.1, depending on network conditions and server configuration.

**Interview takeaway:** HTTP/2 introduced multiplexing over TCP, while HTTP/3 uses QUIC to reduce transport-level head-of-line blocking.

## **6. What happens if the server takes 30 seconds to respond?**

If the server takes 30 seconds to respond, the browser generally keeps the request pending until:

- The server responds.
- The request is aborted.
- A timeout is reached.
- A network error occurs.
- The browser or connection terminates the request.

### **React example**

```javascript
const [loading, setLoading] = useState(false);

async function getUsers() {
  try {
    setLoading(true);

    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("API failed");
    }

    const data = await response.json();

    setUsers(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}
```

### **How do you handle a slow API?**

Use `AbortController` to implement a timeout.

```javascript
async function fetchUsers() {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch("/api/users", {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}
```

Here, the request is aborted after 10 seconds if it has not completed.

**Senior-level considerations:**

- Display a loading indicator.
- Provide a retry option.
- Use exponential backoff for appropriate transient failures.
- Avoid retrying non-idempotent requests blindly.
- Monitor API latency.
- Consider pagination, caching, and backend optimization.

**Interview scenario:** Your transaction API takes 30 seconds. Instead of allowing users to repeatedly click the button, disable duplicate submissions and show a clear loading state with an appropriate timeout and retry strategy.

## **7. How do you cancel an ongoing API request in React?**

Use the browser's `AbortController` API.

It allows you to cancel fetch requests that are no longer required.

### **Example using useEffect**

```javascript
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Request cancelled");
        } else {
          console.error(error);
        }
      }
    }

    fetchUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### **What happens internally?**

1. Component mounts.
2. API request starts.
3. User navigates to another page.
4. React executes the effect cleanup.
5. `controller.abort()` cancels the fetch.
6. The request rejects with an `AbortError`.

### **Real-world scenario: Search autocomplete**

Suppose a user types:

```plaintext
R → Re → Rea → Reac → React
```

You don't want outdated requests to update the UI after newer searches.

```javascript
useEffect(() => {
  if (!searchTerm.trim()) return;

  const controller = new AbortController();

  const timer = setTimeout(async () => {
    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(searchTerm)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      setResults(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }, 300);

  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}, [searchTerm]);
```

**Interview takeaway:** AbortController helps prevent unnecessary network work and stale UI updates. It does not guarantee that the server stops processing a request it has already received.

## **8. What is the difference between 401 and 403?**

Both are HTTP client error status codes, but they represent different situations.

| 401 Unauthorized                                | 403 Forbidden                                    |
| ----------------------------------------------- | ------------------------------------------------ |
| Authentication is missing or invalid.           | Server refuses access to the requested resource. |
| User may need to log in.                        | User may already be authenticated.               |
| Authentication credentials may need refreshing. | User may lack required permissions.              |

### **Example: Banking application**

**401 – Unauthorized**

User tries to access:

```http
GET /api/accounts
```

But the access token is expired.

Response:

```http
HTTP/1.1 401 Unauthorized
```

React application may:

- Attempt a secure token refresh.
- Redirect to login if refresh fails.
- Clear invalid session state.

**403 – Forbidden**

User is logged in but does not have permission to access the admin dashboard.

```http
HTTP/1.1 403 Forbidden
```

React application may display:

```plaintext
You do not have permission to access this page.
```

**Senior-level consideration:** Never rely only on React route guards or hidden buttons for security. Backend APIs must enforce authorization independently.

## **9. What is CORS, and how does the browser enforce it?**

CORS stands for Cross-Origin Resource Sharing.

It is a browser-enforced security mechanism that controls whether JavaScript from one origin can access resources from another origin.

### **What is an origin?**

An origin consists of:

```plaintext
Protocol + Domain + Port
```

Example:

```plaintext
Frontend:
https://app.example.com

Backend:
https://api.example.com
```

These are different origins because their hostnames differ.

### **How does CORS work?**

Suppose React sends a request:

```javascript
fetch("https://api.example.com/users");
```

The browser sends an `Origin` header:

```http
Origin: https://app.example.com
```

The server must respond with an appropriate CORS header:

```http
Access-Control-Allow-Origin: https://app.example.com
```

If the response allows the requesting origin, the browser permits JavaScript to access the response.

### **What is a preflight request?**

For certain cross-origin requests, the browser first sends an OPTIONS request to check whether the actual request is allowed.

Example:

```http
OPTIONS /users HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: authorization, content-type
```

Server response:

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Authorization, Content-Type
```

The browser can then send the actual request if the preflight checks succeed.

### **Important CORS points**

- Simple requests may not require preflight.
- Custom headers can trigger preflight.
- `application/json` POST requests generally trigger preflight.
- CORS is enforced by browsers, not a replacement for backend authentication.
- Postman and server-to-server requests are not subject to browser CORS enforcement in the same way.

**Interview scenario:** Your React application works in Postman but fails in Chrome with a CORS error. Check the backend's CORS configuration, allowed origin, methods, headers, and credentials settings.

## **10. What is the difference between cookies, localStorage, and sessionStorage?**

These are browser storage mechanisms used to store client-side information.

| Feature                 | Cookies                        | localStorage           | sessionStorage                |
| ----------------------- | ------------------------------ | ---------------------- | ----------------------------- |
| Storage capacity        | Usually around 4 KB per cookie | Typically several MB   | Typically several MB          |
| Expiration              | Configurable                   | Until manually cleared | Until tab/window session ends |
| Sent with HTTP requests | Yes, when applicable           | No                     | No                            |
| JavaScript access       | Depends on HttpOnly            | Yes                    | Yes                           |
| Scope                   | Domain/path based              | Origin based           | Origin and tab session        |
| Common use              | Session management             | Preferences            | Temporary tab state           |

### **Cookies**

```javascript
document.cookie = "theme=dark; path=/";
```

Cookies can have security attributes:

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax
```

- `HttpOnly`: JavaScript cannot access the cookie.
- `Secure`: Cookie is sent only over secure connections.
- `SameSite`: Controls cross-site cookie sending behavior.

### **localStorage**

```javascript
localStorage.setItem("theme", "dark");

const theme = localStorage.getItem("theme");
```

Data persists across browser restarts until cleared.

### **sessionStorage**

```javascript
sessionStorage.setItem("formStep", "2");

const step = sessionStorage.getItem("formStep");
```

Data generally remains available during the page's tab session.

### **Which one should you use?**

- Cookies: Session identifiers, especially HttpOnly cookies for authentication.
- localStorage: Non-sensitive persistent preferences.
- sessionStorage: Temporary tab-specific state.

**Senior-level security point:** Avoid storing sensitive session tokens in localStorage when a secure HttpOnly cookie-based design is appropriate. Also protect cookie-based authentication against CSRF and implement XSS prevention.

## **11. What happens when multiple API requests are sent simultaneously?**

When multiple API requests are triggered simultaneously, the browser can process them concurrently, subject to connection limits, protocol behavior, server capacity, and other browser scheduling constraints.

### **Example**

A React dashboard needs three APIs:

```javascript
async function loadDashboard() {
  const usersPromise = fetch("/api/users");
  const ordersPromise = fetch("/api/orders");
  const paymentsPromise = fetch("/api/payments");

  const [users, orders, payments] = await Promise.all([
    usersPromise,
    ordersPromise,
    paymentsPromise,
  ]);

  const data = await Promise.all([
    users.json(),
    orders.json(),
    payments.json(),
  ]);

  console.log(data);
}
```

### **Promise.all vs Promise.allSettled**

| Promise.all                             | Promise.allSettled                          |
| --------------------------------------- | ------------------------------------------- |
| Resolves when all promises resolve.     | Waits until all promises settle.            |
| Rejects when one promise rejects.       | Returns individual success/failure results. |
| Suitable when all results are required. | Suitable when APIs are independent.         |

Example using `Promise.allSettled()`:

```javascript
const results = await Promise.allSettled([
  fetch("/api/users"),
  fetch("/api/orders"),
  fetch("/api/payments"),
]);

results.forEach((result) => {
  if (result.status === "fulfilled") {
    console.log(result.value);
  } else {
    console.error(result.reason);
  }
});
```

Note: A fetch returning HTTP 500 is still a fulfilled Promise. Check `response.ok` separately.

### **Real-world scenario: Financial dashboard**

Suppose:

- User profile API succeeds.
- Transaction API fails.
- Investment API succeeds.

If you use `Promise.all()`, one rejected request rejects the entire combined Promise.

With `Promise.allSettled()`, you can independently display profile and investment information while showing an error for transactions.

**Senior-level considerations:**

- Avoid unnecessary API calls.
- Use request deduplication.
- Implement caching.
- Use pagination for large datasets.
- Prevent race conditions.
- Consider request cancellation.
- Use concurrency limits when calling many endpoints.

## **12. How does browser caching affect HTTP requests?**

Browser caching stores previously downloaded resources so they can be reused instead of downloading them again.

It improves:

- Page loading speed.
- Network performance.
- Server load.
- User experience.

### **How does it work?**

Suppose the browser requests:

```http
GET /images/logo.png
```

The server responds:

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=3600
ETag: "abc123"
```

The browser can reuse the cached image for one hour without making another network request.

### **Important caching headers**

**1. Cache-Control**

Defines caching behavior.

```http
Cache-Control: public, max-age=3600
```

The resource can be cached for 3600 seconds.

Other examples:

```http
Cache-Control: no-store
```

Do not store the response in caches.

```http
Cache-Control: no-cache
```

The response may be stored but must be revalidated before reuse.

**2. ETag**

Identifies a particular version of a resource.

Initial response:

```http
ETag: "version123"
```

Subsequent request:

```http
If-None-Match: "version123"
```

If the resource hasn't changed, the server can respond:

```http
HTTP/1.1 304 Not Modified
```

The browser reuses its cached copy.

**3. Last-Modified**

Indicates when the resource was last changed.

Request:

```http
If-Modified-Since: Wed, 24 Dec 2026 10:00:00 GMT
```

The server can return `304 Not Modified` if the resource has not changed.

### **Browser caching strategies**

| Strategy               | Description                                                    |
| ---------------------- | -------------------------------------------------------------- |
| Cache-first            | Check cache before network.                                    |
| Network-first          | Try network before cache.                                      |
| Stale-while-revalidate | Return cached response while checking for an updated response. |
| No-store               | Do not store the response.                                     |

### **How does caching help React applications?**

Consider a React application with:

- JavaScript bundles.
- CSS files.
- Product images.
- API responses.

You can configure long-lived caching for versioned static assets:

```http
Cache-Control: public, max-age=31536000, immutable
```

For frequently changing API data:

```http
Cache-Control: no-cache
```

For sensitive responses:

```http
Cache-Control: no-store
```

**Senior-level consideration:** When using Service Workers, remember that Cache API storage is separate from the browser's normal HTTP cache. Define explicit cache invalidation and versioning strategies.

## **Final revision – 12 questions**

| #   | Topic             | Key concept                           |
| --- | ----------------- | ------------------------------------- |
| 1   | Fetch API         | Promise, Response, body parsing       |
| 2   | HTTP vs HTTPS     | TLS encryption                        |
| 3   | DNS lookup        | Domain to IP resolution               |
| 4   | TCP vs TLS        | Connection vs security                |
| 5   | HTTP versions     | TCP, multiplexing, QUIC               |
| 6   | Slow API          | Timeout and retry                     |
| 7   | Cancel API        | AbortController                       |
| 8   | 401 vs 403        | Authentication vs authorization       |
| 9   | CORS              | Browser cross-origin security         |
| 10  | Browser storage   | Cookies, localStorage, sessionStorage |
| 11  | Multiple requests | Promise.all and Promise.allSettled    |
| 12  | Browser caching   | Cache-Control, ETag, 304              |

## **What I recommend mastering next**

For a senior React developer interview, these five topics deserve deeper practical understanding:

1. **CORS and preflight requests** – debugging real production API failures.
2. **AbortController and race conditions** – preventing stale API responses.
3. **HTTP caching** – optimizing React dashboard performance.
4. **Authentication and cookies** – secure session management.
5. **HTTP/2 and HTTP/3** – understanding network performance.

These topics often distinguish someone who knows React APIs from someone who understands how a React application works in a real browser and production environment.

# **5 Advanced HTTP Topics for Senior React Developers**

Let's understand these topics through **real-world scenarios, browser behavior, React code, debugging techniques, and interview questions**.

# **1. CORS and Preflight Requests**

## **What is CORS?**

CORS (Cross-Origin Resource Sharing) is a browser security mechanism that controls whether JavaScript running on one origin can access resources from another origin.

An origin consists of:

- Protocol
- Hostname
- Port

For example:

```plaintext
React frontend:
https://app.example.com

Backend API:
https://api.example.com
```

These are different origins because their hostnames differ.

## **How does CORS work?**

Suppose your React application calls:

```javascript
fetch("https://api.example.com/users");
```

The browser sends:

```http
GET /users HTTP/1.1
Host: api.example.com
Origin: https://app.example.com
```

The backend should respond with:

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.example.com
Content-Type: application/json
```

The browser checks the CORS response headers before allowing JavaScript to access the response.

## **What is a preflight request?**

A preflight request is an automatic OPTIONS request sent by the browser before certain cross-origin requests.

It checks whether the server allows the intended method and headers.

**Example: React POST request**

```javascript
fetch("https://api.example.com/users", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer token123",
  },
  body: JSON.stringify({
    name: "John",
  }),
});
```

Because this request uses `application/json` and an Authorization header, it normally requires preflight.

### **Browser sends OPTIONS request**

```http
OPTIONS /users HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: authorization, content-type
```

### **Server responds**

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Max-Age: 3600
```

If the preflight succeeds, the browser sends the actual POST request.

**Preflight request lifecycle**

React sends cross-origin request

Browser sends OPTIONS request

Server validates CORS request

Allowed

**Actual request sent**

Rejected

**Browser blocks request**

## **Production debugging scenario**

**Problem:** React application works in Postman but fails in Chrome with a CORS error.

Possible reasons:

1. Backend doesn't allow the frontend origin.
2. OPTIONS endpoint is not configured.
3. Authorization header is missing from allowed headers.
4. POST method is missing from allowed methods.
5. Credentials are enabled but wildcard origin is configured.
6. A proxy or API gateway is removing CORS headers.

### **Important credentials configuration**

Frontend:

```javascript
fetch("https://api.example.com/users", {
  credentials: "include",
});
```

Backend:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
```

You cannot combine credentialed CORS requests with:

```http
Access-Control-Allow-Origin: *
```

**Senior interview tip:** CORS must be configured on the server or API gateway. Adding `mode: "no-cors"` in React is not a proper fix because it produces an opaque response that JavaScript cannot read normally.

# **2. AbortController and Race Conditions**

## **What is a race condition?**

A race condition occurs when multiple asynchronous operations complete in an unexpected order and produce incorrect application state.

### **Real-world scenario: Search autocomplete**

A user types:

```plaintext
R → Re → Rea → React
```

React sends four API requests.

Suppose responses arrive in this order:

```plaintext
Request: R       → Response: 100ms
Request: Re      → Response: 500ms
Request: Rea     → Response: 300ms
Request: React   → Response: 150ms
```

The older `Re` response arrives last and may overwrite the correct `React` results.

**Race condition**

1. Request `R` starts.
2. Request `Re` starts.
3. Request `React` starts.
4. Latest request finishes first and displays correct results.
5. Older request finishes later and overwrites the UI with stale results.

Incorrect UI state

## **Solution A: AbortController**

Cancel the previous request whenever the search term changes.

```javascript
import { useEffect, useState } from "react";

function SearchUsers({ searchTerm }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(searchTerm)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm]);

  return (
    <ul>
      {results.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

This implementation combines:

- Debouncing: waits 300ms before making the request.
- AbortController: cancels the previous request.
- Effect cleanup: prevents obsolete requests from updating the UI.

## **Solution B: Request ID technique**

Sometimes cancellation isn't supported, or you want to protect against stale responses independently.

```javascript
import { useRef, useState } from "react";

function SearchUsers() {
  const requestId = useRef(0);
  const [results, setResults] = useState([]);

  async function search(term) {
    const currentRequestId = ++requestId.current;

    const response = await fetch(
      `/api/search?q=${encodeURIComponent(term)}`
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    const data = await response.json();

    if (currentRequestId === requestId.current) {
      setResults(data);
    }
  }

  return null;
}
```

Only the latest request is allowed to update state.

### **AbortController vs Request ID**

| AbortController                   | Request ID                               |
| --------------------------------- | ---------------------------------------- |
| Cancels fetch operation.          | Ignores stale responses.                 |
| Reduces unnecessary network work. | Prevents outdated state updates.         |
| Requires abort support.           | Works with many asynchronous operations. |
| Useful for component cleanup.     | Useful for latest-request-wins logic.    |

**Senior interview tip:** These approaches can also be combined. Cancellation reduces unnecessary work; request IDs protect state consistency.

# **3. HTTP Caching – Optimizing React Dashboard Performance**

## **What is HTTP caching?**

HTTP caching stores previously requested resources so the browser can reuse them instead of downloading them again.

Consider a financial dashboard containing:

- Customer profile.
- Investment portfolio.
- Transaction history.
- Market information.
- Dashboard images and JavaScript bundles.

Without caching, the application may repeatedly request the same resources.

With caching, unnecessary network requests can be reduced.

## **Important HTTP caching headers**

### **A. Cache-Control**

Controls how a response can be cached.

```http
Cache-Control: public, max-age=3600
```

The response can be reused for one hour by eligible caches.

Other examples:

```http
Cache-Control: private, max-age=300
```

Private browser caching for five minutes.

```http
Cache-Control: no-store
```

Do not store the response.

```http
Cache-Control: no-cache
```

The response can be stored, but must be revalidated before reuse.

### **B. ETag**

ETag identifies a particular version of a resource.

Initial response:

```http
HTTP/1.1 200 OK
ETag: "version123"
Cache-Control: no-cache
```

Next request:

```http
GET /api/portfolio HTTP/1.1
If-None-Match: "version123"
```

If the resource hasn't changed:

```http
HTTP/1.1 304 Not Modified
```

The browser reuses the stored response body.

If it has changed, the server returns the new response with status 200.

### **C. Last-Modified**

The server tells the browser when the resource was last modified.

```http
Last-Modified: Fri, 25 Dec 2026 10:00:00 GMT
```

The browser can later send:

```http
If-Modified-Since: Fri, 25 Dec 2026 10:00:00 GMT
```

The server can return 304 if the resource hasn't changed.

## **HTTP caching strategies**

| Strategy               | How it works                                 | Suitable for            |
| ---------------------- | -------------------------------------------- | ----------------------- |
| Cache-first            | Check cache, then network                    | Static assets           |
| Network-first          | Try network, then cache fallback             | Frequently updated data |
| Stale-while-revalidate | Return cached data and refresh in background | Dashboard data          |
| No-store               | Do not store                                 | Sensitive responses     |

## **Real-world React example**

Suppose your dashboard loads portfolio data.

```javascript
async function getPortfolio() {
  const response = await fetch("/api/portfolio", {
    cache: "no-cache",
  });

  if (!response.ok) {
    throw new Error("Failed to load portfolio");
  }

  return response.json();
}
```

Here, `cache: "no-cache"` allows the browser's HTTP cache to be used but requires revalidation before reuse when a cached response is available.

For static assets, configure the server:

```http
Cache-Control: public, max-age=31536000, immutable
```

This is appropriate for versioned or content-hashed files, such as:

```plaintext
main.a8f123.js
styles.b2d456.css
```

## **HTTP cache vs React Query cache vs Service Worker cache**

This is an important senior-level interview distinction.

| Cache                | Managed by                 | Purpose                                 |
| -------------------- | -------------------------- | --------------------------------------- |
| HTTP cache           | Browser                    | Reuse network responses                 |
| TanStack Query cache | Application library        | Reuse server state                      |
| Cache API            | Service Worker/application | Explicit offline and network strategies |
| localStorage         | Application                | Persist small client-side values        |

These caches are independent, although they can interact.

### **Important production scenario: Tenant switching**

Suppose a financial dashboard supports multiple tenants.

Tenant A's portfolio is cached. The user switches to Tenant B.

You must:

- Partition query-cache keys by tenant.
- Clear or invalidate old tenant data.
- Avoid serving Tenant A's response to Tenant B.
- Configure HTTP caching carefully for authenticated responses.
- Ensure the backend authorizes every request.

Example TanStack Query key:

```javascript
useQuery({
  queryKey: ["portfolio", tenantId],
  queryFn: () => getPortfolio(tenantId),
});
```

**Senior interview takeaway:** HTTP caching improves network efficiency, while application caching improves server-state management. Both need deliberate invalidation and security policies.

# **4. Authentication and Cookies – Secure Session Management**

## **What is cookie-based authentication?**

Cookie-based authentication allows the server to create a session and send a session identifier to the browser.

The browser stores the cookie and automatically sends it with eligible requests.

### **Authentication lifecycle**

**1. User logs in**

React sends login credentials over HTTPS.

**2. Backend validates credentials**

Server authenticates the user.

**3. Server sets session cookie**

Set-Cookie response header.

**4. Browser stores cookie**

HttpOnly, Secure and SameSite attributes.

**5. Browser sends cookie with eligible API requests**

Server validates the session.

## **Example implementation**

### **Step 1: React login request**

```javascript
async function login(credentials) {
  const response = await fetch(
    "https://api.example.com/login",
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    }
  );

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}
```

### **Step 2: Backend sends cookie**

```http
HTTP/1.1 200 OK
Set-Cookie: sessionId=abc123;
  HttpOnly;
  Secure;
  SameSite=Lax;
  Path=/
```

The browser stores the cookie.

React cannot access it using:

```javascript
document.cookie
```

because it is marked `HttpOnly`.

### **Step 3: React calls protected API**

```javascript
async function getProfile() {
  const response = await fetch(
    "https://api.example.com/profile",
    {
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to load profile");
  }

  return response.json();
}
```

The browser automatically attaches the eligible cookie.

### **Important cookie security attributes**

| Attribute | Purpose                                  |
| --------- | ---------------------------------------- |
| HttpOnly  | Prevents JavaScript access to the cookie |
| Secure    | Sends cookie only over HTTPS             |
| SameSite  | Controls cross-site cookie sending       |
| Path      | Restricts applicable URL paths           |
| Domain    | Controls applicable host scope           |
| Max-Age   | Sets cookie lifetime                     |

## **What is CSRF?**

CSRF stands for Cross-Site Request Forgery.

It occurs when an attacker tricks a user's browser into making an unwanted authenticated request to a website where the user is already logged in.

Example:

A user logs into a banking application. An attacker creates a malicious page that attempts to submit a transfer request to the banking application.

Because cookies may be automatically attached, the browser could send the authenticated request.

### **How to prevent CSRF?**

- Configure appropriate `SameSite` cookie attributes.
- Use CSRF tokens where required.
- Validate request origin or Referer where appropriate.
- Use proper CORS configuration.
- Require appropriate authorization and transaction validation on the server.

**Important:** CORS alone is not a CSRF defense.

## **Cookies vs localStorage for authentication**

| HttpOnly cookie                                            | localStorage token                              |
| ---------------------------------------------------------- | ----------------------------------------------- |
| Not readable by JavaScript.                                | Readable by JavaScript.                         |
| Browser sends automatically when eligible.                 | Application manually adds token to headers.     |
| Helps reduce token theft through direct JavaScript access. | Vulnerable to token theft if XSS occurs.        |
| Requires CSRF protection depending on design.              | Not automatically sent cross-site like cookies. |

**Senior interview takeaway:** For many browser applications, an HttpOnly, Secure cookie-based session is a strong option. It reduces JavaScript access to session credentials, but still requires XSS prevention, CSRF protection, proper cookie configuration, and backend authorization.

# **5. HTTP/2 and HTTP/3 – Understanding Network Performance**

## **Why were HTTP/2 and HTTP/3 introduced?**

Imagine a React dashboard loading ten independent APIs.

With older HTTP/1.1 behavior, browsers commonly used multiple TCP connections to improve concurrency.

HTTP/2 and HTTP/3 introduced more efficient ways to manage multiple requests.

## **HTTP/1.1**

HTTP/1.1 supports persistent connections, but responses on a single connection are ordered.

Consider:

```plaintext
Request 1 → Slow API
Request 2 → Fast API
Request 3 → Fast API
```

The second and third responses cannot overtake the first response on that same connection.

This is application-level head-of-line blocking.

## **HTTP/2 – Multiplexing**

HTTP/2 allows multiple independent streams over one TCP connection.

**HTTP/2 – One TCP connection**

TCP connection

Stream 1

Users API

Stream 2

Orders API

Stream 3

Payments API

Multiple streams share the same TCP connection.

Advantages:

- Multiplexing.
- Header compression using HPACK.
- Reduced need for multiple TCP connections.
- More efficient resource delivery.

However, if a TCP packet is lost, the TCP connection can delay delivery of data across its streams.

## **HTTP/3 – QUIC**

HTTP/3 uses QUIC, which runs over UDP.

Unlike HTTP/2 over TCP, QUIC supports independent streams at the transport layer.

**HTTP/3 – QUIC**

QUIC connection

Stream 1

Users

Stream 2

Orders

Stream 3

Payments

Loss affecting one stream does not inherently block delivery on other streams.

Advantages:

- Reduces transport-level head-of-line blocking.
- Faster connection establishment in many situations.
- TLS 1.3 integrated into QUIC.
- Supports connection migration when network paths change.

### **Comparison**

| Feature                   | HTTP/1.1                | HTTP/2 | HTTP/3         |
| ------------------------- | ----------------------- | ------ | -------------- |
| Transport                 | TCP                     | TCP    | QUIC/UDP       |
| Multiplexing              | No                      | Yes    | Yes            |
| Header compression        | No standard compression | HPACK  | QPACK          |
| Connection migration      | No                      | No     | Yes            |
| TCP head-of-line blocking | Yes                     | Yes    | Not applicable |

## **Real-world React scenario**

Suppose your investment dashboard loads:

```plaintext
/api/profile
/api/portfolio
/api/transactions
/api/notifications
/api/market-data
```

As a senior React developer, you should:

1. Avoid unnecessary API calls.
2. Fetch independent resources concurrently.
3. Use caching for repeated requests.
4. Optimize payload size.
5. Use pagination for large datasets.
6. Monitor request latency and transfer sizes.
7. Work with the backend and infrastructure team to enable suitable HTTP protocol support.

**Important:** React does not directly select HTTP/1.1, HTTP/2, or HTTP/3. The browser, server, and network infrastructure negotiate the protocol.

# **Final senior-level interview questions**

Use these scenarios to test whether you can apply the concepts in production.

| #   | Scenario                                               | What interviewer expects                                |
| --- | ------------------------------------------------------ | ------------------------------------------------------- |
| 1   | API works in Postman but fails in Chrome.              | CORS, OPTIONS, preflight                                |
| 2   | Older search results overwrite newer results.          | AbortController, request IDs                            |
| 3   | Dashboard repeatedly downloads the same data.          | HTTP caching, ETag, query cache                         |
| 4   | User session expires during API calls.                 | Cookie authentication, 401 handling                     |
| 5   | Attacker tries to use another user's session.          | HttpOnly, Secure, CSRF protection                       |
| 6   | Dashboard makes 20 API calls.                          | Concurrent requests, HTTP/2, HTTP/3                     |
| 7   | User switches tenants but sees previous tenant's data. | Cache isolation, cancellation, authorization            |
| 8   | API response takes 30 seconds.                         | Timeout, retry, loading state                           |
| 9   | User changes Wi-Fi to mobile network.                  | QUIC connection migration                               |
| 10  | Multiple tabs share the same authenticated session.    | Cookie scope, session lifecycle, cross-tab coordination |

## **Practical learning order**

## **Your HTTP preparation checklist**

**Progress**

0/8 completed

CORS and preflight debugging

AbortController and race conditions

HTTP caching and ETag

Cookie authentication and CSRF

HTTP/1.1 vs HTTP/2 vs HTTP/3

Network debugging using Chrome DevTools

Production API error handling

Multi-tenant cache and session isolation

**My recommendation:** Practice these topics by opening Chrome DevTools → Network tab and inspecting actual requests, response headers, OPTIONS requests, timing, caching, and protocol information. This practical knowledge is especially valuable in senior React interviews.
