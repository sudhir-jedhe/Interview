# **CORS Under the Hood — Senior React + Node.js Deep Dive**

Your cheat sheet covers the fundamentals. The most important correction is this:

**CORS does not generally prevent a cross-origin request from being sent. It controls whether browser JavaScript is allowed to access the response.**

For preflighted requests, the browser first checks permission with an `OPTIONS` request. If preflight fails, it doesn't send the actual request.

Let's examine the browser, network and backend behavior together.

## **1. First correction: Same-Origin Policy doesn't block every cross-origin request**

The Same-Origin Policy (SOP) restricts how documents and scripts interact across origins. It does not simply block all cross-origin communication.

For example:

| Operation                       | Cross-origin behavior                              |
| ------------------------------- | -------------------------------------------------- |
| `fetch()` API request           | Requires CORS permission to read response          |
| XMLHttpRequest                  | Requires CORS permission to read response          |
| Load an image with `<img>`      | Usually allowed                                    |
| Load a stylesheet with `<link>` | Usually allowed, subject to restrictions           |
| Load a script with `<script>`   | Usually allowed, subject to script/CORS mode       |
| Embed an iframe                 | Possible, but access to its document is restricted |
| Read another window's DOM       | Restricted by SOP                                  |

### **What is an origin?**

An origin consists of three components:

```plaintext
Scheme + Host + Port
```

Example:

```plaintext
https://app.example.com:443
```

These are different origins:

```plaintext
https://app.example.com
http://app.example.com
https://api.example.com
https://app.example.com:3000
```

But these are the same origin:

```plaintext
https://app.example.com/dashboard
https://app.example.com/profile
https://app.example.com/api/users
```

Paths don't determine the origin.

**Interview trap:** `app.example.com` and `api.example.com` are different origins, but they can be considered the same site for cookie `SameSite` purposes when their scheme and registrable domain align.

Origin and site are different concepts.

## **2. How CORS actually works**

Consider:

- React application: `https://app.example.com`
- Node.js API: `https://api.example.com`

**React application**

[https://app.example.com](https://app.example.com?utm_source=chatgpt.com)

Cross-origin fetch

**Node.js API**

[https://api.example.com](https://api.example.com?utm_source=chatgpt.com)

**CORS response headers**

**Browser validates CORS**

**React JavaScript can access response**

Only when the CORS checks succeed

For a simple request:

1. React sends a cross-origin request.
2. The server processes it.
3. The server returns the response with CORS headers.
4. The browser validates the headers.
5. JavaScript can access the response if the checks pass.

Important: The server may already have processed the request even if the browser subsequently blocks JavaScript from reading the response.

This is especially important for POST requests.

## **3. Simple request vs preflight request**

Your conditions are broadly correct, but there's an important detail about credentials.

**Credentials do not automatically trigger preflight.**

A request with cookies can still be a simple request if its method, headers and content type satisfy the simple-request conditions.

### **Simple request**

A simplified example:

```javascript
fetch("https://api.example.com/users", {
  method: "GET",
});
```

Browser sends:

```http
GET /users HTTP/1.1
Host: api.example.com
Origin: https://app.example.com
```

Server responds:

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.example.com
Content-Type: application/json

{"users":[]}
```

No preflight is required.

### **What makes a request preflighted?**

Common reasons:

- Method such as `PUT`, `PATCH` or `DELETE`.
- Non-safelisted request headers, such as `Authorization`.
- `Content-Type: application/json`.
- Other request characteristics outside the CORS safelist.

For example:

```javascript
fetch("https://api.example.com/users/10", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer token",
  },
  body: JSON.stringify({
    name: "Updated User",
  }),
});
```

This triggers preflight.

One correction: `Content-Type` is safelisted only for the permitted media types and subject to the additional CORS safelist restrictions. `application/json` is not one of those media types.

## **4. Preflight request — step-by-step**

Let's use the PUT example.

### **Step 1: Browser sends OPTIONS**

```http
OPTIONS /users/10 HTTP/1.1
Host: api.example.com
Origin: https://app.example.com

Access-Control-Request-Method: PUT
Access-Control-Request-Headers: authorization, content-type
```

Notice:

- `Origin`: identifies the requesting origin.
- `Access-Control-Request-Method`: tells the server which method the browser wants to use.
- `Access-Control-Request-Headers`: tells the server which non-safelisted headers the actual request needs.

The browser is asking for permission. This is not the actual PUT operation.

### **Step 2: Server approves the request**

```http
HTTP/1.1 204 No Content

Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Max-Age: 3600
```

The browser checks whether the requested origin, method and headers are allowed.

### **Step 3: Browser sends the actual request**

```http
PUT /users/10 HTTP/1.1
Host: api.example.com
Origin: https://app.example.com
Content-Type: application/json
Authorization: Bearer token

{"name":"Updated User"}
```

### **Step 4: Actual response must also pass CORS**

```http
HTTP/1.1 200 OK

Access-Control-Allow-Origin: https://app.example.com
Content-Type: application/json

{"success":true}
```

The actual response needs the appropriate CORS headers too. A successful preflight alone doesn't guarantee JavaScript can access the actual response.

### **Important: Preflight caching**

```http
Access-Control-Max-Age: 3600
```

The browser may cache the preflight permission for up to the specified duration, subject to browser-specific limits.

This avoids repeating OPTIONS requests unnecessarily.

It does not cache the actual API response.

## **5. Credentials and cookies — the most important interview topic**

Suppose:

```plaintext
React: https://app.example.com
API:   https://api.example.com
```

You use cookie-based authentication.

### **Frontend**

```javascript
const response = await fetch("https://api.example.com/profile", {
  method: "GET",
  credentials: "include",
});
```

Axios equivalent:

```javascript
axios.get("https://api.example.com/profile", {
  withCredentials: true,
});
```

### **Backend response**

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
Vary: Origin
```

The browser needs:

- `credentials: "include"` on the frontend.
- An exact allowed origin on the backend.
- `Access-Control-Allow-Credentials: true` on the backend.

You cannot use this combination:

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Credentials: true
```

The browser rejects it for credentialed CORS access.

### **Cookie attributes matter too**

A possible cookie configuration:

```http
Set-Cookie: refreshToken=...;
  HttpOnly;
  Secure;
  SameSite=Lax;
  Path=/;
  Max-Age=604800
```

For `app.example.com` and `api.example.com`, these are cross-origin but ordinarily same-site when both use HTTPS.

Therefore, `SameSite=Lax` can work for this same-site subdomain arrangement, depending on the cookie's other attributes and request context.

For genuinely cross-site cookie use, `SameSite=None; Secure` is generally needed. Browser third-party-cookie restrictions can still affect behavior.

**Important distinctions:**

| Mechanism              | Responsibility                                   |
| ---------------------- | ------------------------------------------------ |
| CORS                   | Controls cross-origin response access            |
| `credentials: include` | Allows credentials to participate in fetch       |
| `HttpOnly`             | Prevents JavaScript from reading the cookie      |
| `Secure`               | Restricts cookie transmission to secure contexts |
| `SameSite`             | Controls cross-site cookie sending               |
| CSRF token             | Helps protect state-changing requests            |
| Authentication         | Establishes user identity                        |
| Authorization          | Determines permitted actions                     |

CORS is not a replacement for CSRF protection.

## **6. Authorization header vs cookies**

A common interview question:

**Does using an Authorization header automatically mean the request includes credentials?**

There are two meanings of credentials to distinguish.

An explicitly supplied header:

```javascript
fetch("/api/profile", {
  headers: {
    Authorization: "Bearer token",
  },
});
```

The `Authorization` header is not CORS-safelisted, so it normally triggers preflight.

However, it does not mean browser-managed cookies are automatically included.

For cookies, use:

```javascript
credentials: "include";
```

Also, `Authorization` is a special CORS request-header case: it must be explicitly permitted in `Access-Control-Allow-Headers`; wildcard behavior does not simply cover it.

## **7. Configure CORS correctly in Node.js / Express**

This is a practical production example.

Install:

```bash
npm install cors
```

### **Example configuration**

```javascript
import express from "express";
import cors from "cors";

const app = express();

const allowedOrigins = new Set([
  "https://app.example.com",
  "https://admin.example.com",
]);

app.use(
  cors({
    origin(origin, callback) {
      // Requests without Origin may be server-to-server,
      // same-origin or other non-browser requests.
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.has(origin)) {
        return callback(null, origin);
      }

      return callback(new Error("Origin not allowed"));
    },

    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],

    allowedHeaders: ["Content-Type", "Authorization", "X-Request-ID"],

    exposedHeaders: ["X-Total-Count"],

    credentials: true,

    maxAge: 3600,
  }),
);

app.use(express.json());

app.get("/api/profile", (req, res) => {
  res.json({
    id: 1,
    name: "Example User",
  });
});

app.listen(3000);
```

The Express `cors` middleware handles OPTIONS preflight requests for routes where it is installed.

**Production considerations:**

1. Keep the allowed-origin list explicit.
2. Don't blindly reflect any supplied Origin.
3. Ensure CORS headers are present on error responses too.
4. Configure reverse proxies and API gateways consistently.
5. Don't assume requests without an Origin header are trusted.
6. Never use CORS as backend authorization.

For a real application, also configure error handling so rejected origins and application failures produce appropriate responses without accidentally exposing internal details.

## **8.&#x20;**`Vary: Origin`**&#x20;— why it matters**

Suppose the same API supports:

```plaintext
https://app.example.com
https://admin.example.com
```

The server dynamically returns:

```http
Access-Control-Allow-Origin: https://app.example.com
```

or:

```http
Access-Control-Allow-Origin: https://admin.example.com
```

A shared cache might otherwise reuse a response generated for one origin when serving another.

Add:

```http
Vary: Origin
```

This tells HTTP caches that the response can vary based on the request's Origin header.

It is particularly important when dynamically selecting the allowed origin.

Note that `Vary: Origin` doesn't make sensitive responses safe to cache publicly. Authentication-sensitive responses need their own appropriate cache policy.

## **9. CORS vs CSRF vs XSS**

These concepts are frequently mixed up in interviews.

| Security concept | What it protects against                                                |
| ---------------- | ----------------------------------------------------------------------- |
| SOP              | Restricts cross-origin document/script interactions                     |
| CORS             | Controls browser access to cross-origin responses                       |
| CSRF             | Prevents unauthorized actions using an existing user's credentials      |
| XSS              | Prevents attacker-controlled script execution in an application context |
| CSP              | Restricts which resources and scripts a page can load or execute        |

### **Example: CSRF**

Imagine a user is logged into a banking application.

A malicious website attempts to make a request to the banking API using the user's browser.

If the browser attaches the user's cookies and the server doesn't validate the request appropriately, the server might process an unwanted state-changing operation.

CORS alone doesn't prevent this.

Useful defenses include:

- Appropriate `SameSite` cookie settings.
- CSRF tokens.
- Origin/Referer validation.
- Avoiding state-changing GET endpoints.
- Server-side authorization.

### **Example: XSS**

React escapes normal text rendering:

```javascript
<div>{userInput}</div>
```

But this can introduce risk:

```javascript
<div
  dangerouslySetInnerHTML={{
    __html: userInput,
  }}
/>
```

Use a suitable HTML sanitizer if rich HTML is genuinely required. CORS does not prevent XSS.

## **10. Common CORS errors and debugging**

These are errors you will frequently encounter in React applications.

| Browser error / symptom               | Likely reason                              | Solution                           |
| ------------------------------------- | ------------------------------------------ | ---------------------------------- |
| No `Access-Control-Allow-Origin`      | Missing CORS response header               | Configure backend                  |
| Wildcard not allowed with credentials | `*` used with credentialed request         | Return exact origin                |
| Method not allowed                    | Requested method isn't permitted           | Configure `Allow-Methods`          |
| Header not allowed                    | Custom header isn't permitted              | Configure `Allow-Headers`          |
| Preflight request fails               | OPTIONS isn't handled correctly            | Fix middleware/proxy configuration |
| Network error in React                | CORS, network, DNS or TLS failure          | Inspect Network tab                |
| Cookie not sent                       | Credentials or cookie attributes incorrect | Check fetch and cookie settings    |
| Works in Postman but not browser      | Browser CORS enforcement                   | Configure API response headers     |

### **How to debug using Chrome DevTools**

1. Open DevTools.
2. Navigate to Network.
3. Trigger the API request.
4. Look for the OPTIONS request.
5. Inspect Request Headers.
6. Inspect Response Headers.
7. Check the actual API request.
8. Inspect cookie attributes under the Cookies tab.
9. Check the Console for the specific CORS error.

Useful commands:

```bash
# Inspect an OPTIONS response
curl -i -X OPTIONS \
  https://api.example.com/users/10 \
  -H "Origin: https://app.example.com" \
  -H "Access-Control-Request-Method: PUT" \
  -H "Access-Control-Request-Headers: authorization,content-type"
```

```bash
# Inspect a normal response
curl -i \
  https://api.example.com/users \
  -H "Origin: https://app.example.com"
```

Remember: `curl` doesn't enforce browser CORS rules. It helps inspect server responses, but a successful curl request doesn't prove browser JavaScript can access the response.

## **11. Senior-level real-world scenarios**

| #   | Scenario                                                   | Expected reasoning                                                           |
| --- | ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | React works locally but production has CORS errors         | Compare frontend/API origins and production headers                          |
| 2   | GET works but PUT fails                                    | Inspect OPTIONS preflight and allowed methods                                |
| 3   | API works in Postman but not browser                       | Postman doesn't enforce browser CORS                                         |
| 4   | Cookie isn't sent to API                                   | Check credentials, SameSite, Secure and cookie scope                         |
| 5   | `Authorization` header causes preflight failure            | Explicitly allow Authorization                                               |
| 6   | OPTIONS returns 401                                        | Handle preflight before authentication middleware                            |
| 7   | API returns 500 but React reports a CORS error             | Ensure error responses include appropriate CORS headers                      |
| 8   | CORS works in staging but not production                   | Check proxy, CDN, gateway and environment configuration                      |
| 9   | One frontend works but another doesn't                     | Check allowed origins and origin-specific caching                            |
| 10  | API request is processed but React reports a CORS error    | Server may have processed the request before browser blocked response access |
| 11  | Multiple API calls cause repeated OPTIONS requests         | Check preflight caching and request headers                                  |
| 12  | CORS is configured correctly but requests are unauthorized | Investigate authentication and authorization separately                      |

### **Deep dive: Scenario A — OPTIONS returns 401**

A common backend mistake:

```plaintext
Browser
   |
   v
OPTIONS /api/users
   |
   v
Authentication Middleware
   |
   v
401 Unauthorized
   |
   v
Browser blocks actual request
```

Why?

The browser's preflight request is not the actual authenticated operation. It generally doesn't carry the actual request's credentials.

The server must handle preflight before requiring normal user authentication.

A better flow:

```plaintext
Browser
   |
   v
OPTIONS /api/users
   |
   v
CORS Middleware
   |
   v
204 No Content
   |
   v
Actual PUT request
   |
   v
Authentication Middleware
   |
   v
Authorization Middleware
   |
   v
Business Logic
```

This does not mean the actual PUT request should bypass authentication.

### **Deep dive: Scenario B — API returns 500 but browser shows CORS error**

Suppose:

1. React calls the API.
2. Backend processes the request.
3. Database throws an error.
4. Express returns a 500 response.
5. The error response doesn't include CORS headers.
6. Browser prevents React from accessing that response.

React might report a generic network or CORS-related error instead of exposing the actual server response.

Solution: ensure CORS middleware runs early enough to cover normal routes and error responses.

This is why middleware ordering matters.

### **Deep dive: Scenario C — Duplicate OPTIONS requests**

Suppose a React dashboard makes 10 API requests with custom headers.

Each request might need preflight validation.

Solutions:

- Use `Access-Control-Max-Age`.
- Avoid unnecessary custom headers.
- Reuse API connections where possible.
- Avoid unnecessary cross-origin boundaries.

But don't remove required security headers just to avoid preflight.

## **12. CI/CD and infrastructure considerations**

CORS configuration isn't only an Express concern.

In production, the request might pass through:

```plaintext
React Browser
     |
     v
CloudFront / CDN
     |
     v
WAF / Load Balancer
     |
     v
API Gateway
     |
     v
Node.js / Express
     |
     v
Database
```

Any layer that handles or caches responses can affect CORS behavior.

For example:

- API Gateway might need OPTIONS configuration.
- CDN caching might need to forward Origin.
- CDN responses might need to include the correct CORS headers.
- Error responses generated by the gateway also need appropriate handling.
- Multiple layers should not produce conflicting `Access-Control-Allow-Origin` headers.

For a React + Node.js production deployment, include CORS verification in integration and deployment smoke tests.

## **13. Final interview revision sheet**

# **CORS — Remember These**

**Origin = Scheme + Host + Port**

**Simple request**

- Actual request is sent directly.
- Browser checks response CORS headers.

**Preflight request**

- Browser sends OPTIONS first.
- Server approves origin, method and headers.
- Browser sends actual request if approved.

**Credentialed request**

- Frontend: `credentials: "include"`.
- Backend: exact `Access-Control-Allow-Origin`.
- Backend: `Access-Control-Allow-Credentials: true`.
- Cookie attributes must also permit sending.

**Security**

- CORS ≠ Authentication.
- CORS ≠ Authorization.
- CORS ≠ CSRF protection.
- CORS ≠ XSS protection.

**Production**

- Allow only trusted origins.
- Handle OPTIONS correctly.
- Add `Vary: Origin` when dynamically selecting origins.
- Include CORS headers on error responses.
- Verify CDN, gateway and proxy behavior.

## **14. Test your understanding**

**CORS knowledge check**

0/5 answered

**1. React sends a PUT request with application/json. What normally happens first?**

GET request

OPTIONS preflight

DNS lookup only

POST request

**2. Does credentials: include automatically trigger preflight?**

Always

Never

No, not by itself

Only with HTTPS

**3. Why is Access-Control-Allow-Origin: \* rejected for a credentialed CORS request?**

Wildcard is invalid HTTP

Credentialed CORS requires a specific allowed origin

Cookies require port 443

OPTIONS is disabled

**4. An API processes a POST, but React receives a CORS error. Is the operation necessarily cancelled?**

Yes

No

Only for JSON

Only when using Axios

**5. Does CORS protect an API from unauthorized curl requests?**

Yes

No

Only with credentials

Only with OPTIONS

Check answers

**The senior engineer's mindset:** CORS is a browser boundary, not an API security boundary. Understand what the browser sends, what the server returns, what the browser validates, and which infrastructure layer might be changing the response.
