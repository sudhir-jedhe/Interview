# **Cross-Origin Resource Sharing (CORS)**

CORS is an important topic for Senior React and Node.js interviews because it involves browser security, frontend-backend communication, HTTP headers, and authentication.

## **1. What is CORS?**

**CORS (Cross-Origin Resource Sharing)** is a browser security mechanism that allows a web application running on one origin to access resources from another origin, provided the server explicitly permits it.

By default, browsers enforce the **Same-Origin Policy (SOP)**.

An origin consists of three parts:

- Protocol: `http` or `https`
- Domain: `example.com`
- Port: `3000`, `8080`, etc.

For example:

| Frontend                  | Backend                     | Cross-origin? |
| ------------------------- | --------------------------- | ------------- |
| `http://localhost:3000`   | `http://localhost:3000/api` | No            |
| `http://localhost:3000`   | `http://localhost:5000`     | Yes           |
| `http://localhost:3000`   | `https://localhost:3000`    | Yes           |
| `https://app.example.com` | `https://api.example.com`   | Yes           |

Even different ports count as different origins.

## **2. How does CORS work?**

Suppose we have:

- React frontend: `http://localhost:3000`
- Node.js backend: `http://localhost:5000`

React makes an API request:

```javascript
fetch("http://localhost:5000/api/users");
```

The browser sends the request with an `Origin` header:

```http
GET /api/users HTTP/1.1
Host: localhost:5000
Origin: http://localhost:3000
```

The backend responds:

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: http://localhost:3000
Content-Type: application/json
```

The browser checks the `Access-Control-Allow-Origin` header.

- If the origin is permitted, JavaScript can access the response.
- If the origin is not permitted, the browser blocks JavaScript from accessing the response.

**CORS request flow**

**React frontend**

localhost:3000

Request with Origin header

**Node.js API**

localhost:5000

Access-Control-Allow-Origin

Response with CORS headers

**Browser validates CORS headers**

Allowed → React reads response

Denied → JavaScript cannot read response

Important: CORS is enforced by browsers. It is not an authentication or authorization mechanism. Non-browser clients such as curl and server-to-server requests are not restricted by browser CORS enforcement.

## **3. What is a CORS preflight request?**

For certain cross-origin requests, the browser first sends an HTTP `OPTIONS` request to check whether the actual request is permitted.

This is called a **preflight request**.

For example, consider:

```javascript
fetch("http://localhost:5000/api/users", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer token",
  },
  body: JSON.stringify({
    name: "John",
  }),
});
```

Because this request uses `PUT`, `Authorization`, and JSON content type, the browser normally sends a preflight request first.

**Step 1: Browser sends OPTIONS**

```http
OPTIONS /api/users HTTP/1.1
Origin: http://localhost:3000
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: authorization, content-type
```

**Step 2: Server responds**

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Max-Age: 600
```

**Step 3: Browser sends the actual PUT request.**

The browser sends the actual request only if the preflight response permits it.

### **When does preflight happen?**

Common triggers include:

- Methods other than `GET`, `HEAD`, and `POST`.
- Custom headers such as `Authorization`.
- Certain content types, including `application/json`.

A simple request can avoid preflight if it meets all the CORS safelist requirements.

## **4. Important CORS headers**

| Header                             | Purpose                                                        |
| ---------------------------------- | -------------------------------------------------------------- |
| `Access-Control-Allow-Origin`      | Specifies permitted origin                                     |
| `Access-Control-Allow-Methods`     | Specifies permitted HTTP methods                               |
| `Access-Control-Allow-Headers`     | Specifies permitted request headers                            |
| `Access-Control-Allow-Credentials` | Allows credentialed cross-origin requests                      |
| `Access-Control-Expose-Headers`    | Allows frontend JavaScript to read additional response headers |
| `Access-Control-Max-Age`           | Controls how long preflight results can be cached              |

## **5. How to handle CORS in a React + Node.js application**

The correct approach is to configure CORS on the backend, not to try to bypass browser security in React.

### **Node.js + Express implementation**

Install:

```bash
npm install cors
```

Configure:

```javascript
import express from "express";
import cors from "cors";

const app = express();

const allowedOrigins = ["http://localhost:3000", "https://myapp.example.com"];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

app.use(express.json());

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "David" },
  ]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
```

Important:

- Configure CORS before your routes.
- Use an explicit origin allowlist.
- Ensure your reverse proxy and backend both handle `OPTIONS` correctly.
- Don't use `origin: "*"` with credentials.

### **React frontend with credentials**

If using cookies for authentication:

```javascript
const response = await fetch("http://localhost:5000/api/users", {
  method: "GET",
  credentials: "include",
});

const users = await response.json();
```

The backend must respond with:

```http
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Credentials: true
```

You cannot combine:

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Credentials: true
```

The browser rejects that combination.

## **6. Common CORS issues and solutions**

| Problem                                     | Solution                                                        |
| ------------------------------------------- | --------------------------------------------------------------- |
| Missing `Access-Control-Allow-Origin`       | Configure backend CORS                                          |
| OPTIONS returns 404                         | Handle preflight requests                                       |
| Authorization header rejected               | Add Authorization to allowed headers                            |
| PUT/DELETE blocked                          | Add methods to allowed methods                                  |
| Cookie not sent                             | Use `credentials: "include"` and configure credential headers   |
| Wildcard with credentials                   | Use an explicit origin                                          |
| Frontend cannot read custom response header | Configure `Access-Control-Expose-Headers`                       |
| Works in Postman but not browser            | Inspect browser CORS enforcement and response headers           |
| CORS fails after deployment                 | Check CDN, API Gateway, proxy, and backend header configuration |

## **7. Important senior-level interview scenarios**

**Q1. Why does an API work in Postman but fail in React?**

Postman is not subject to browser CORS enforcement. Browsers enforce the Same-Origin Policy and CORS response checks.

**Q2. Can we fix CORS from React?**

No. The server must return the appropriate CORS headers. During development, a Vite proxy can route requests through the development server, avoiding a browser cross-origin request.

Example:

```typescript
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
```

React can then call:

```javascript
fetch("/api/users");
```

This is a development proxy, not a replacement for production CORS configuration.

**Q3. What happens if the OPTIONS request fails?**

The browser does not send the actual preflighted request. Check the server's OPTIONS response, routing, authentication middleware, and proxy configuration.

**Q4. Does CORS prevent CSRF attacks?**

No. CORS is not a general CSRF defense. Cookie-authenticated applications still need appropriate `SameSite` cookie settings and CSRF protections where required.

**Q5. What is the difference between CORS and Same-Origin Policy?**

- Same-Origin Policy restricts cross-origin access by default.
- CORS is a controlled mechanism that allows servers to relax certain browser restrictions.

**Q6. Can we allow multiple domains?**

Yes. Validate the request's origin against an allowlist and return that specific origin. Do not reflect arbitrary origins without validation.

**Q7. Does CORS protect backend APIs from curl or Postman?**

No. CORS is browser enforcement, not server-side access control. Backend authentication and authorization are still necessary.

## **8. Quick interview revision**

| Concept       | Remember                                    |
| ------------- | ------------------------------------------- |
| CORS          | Cross-Origin Resource Sharing               |
| SOP           | Same-Origin Policy                          |
| Preflight     | OPTIONS request                             |
| Origin        | Protocol + domain + port                    |
| Credentials   | Cookies and HTTP authentication credentials |
| Wildcard      | Cannot be used with credentialed CORS       |
| Enforcement   | Browser                                     |
| Configuration | Server response headers                     |

**Senior developer takeaway:** When debugging CORS, inspect the browser Network tab, identify whether the failing request is `OPTIONS` or the actual API call, check the response headers, and verify the backend, gateway, and CDN configuration. Never treat CORS as a substitute for authentication or authorization.

# **Web Security: XSS and CSRF**

Both **Cross-Site Scripting (XSS)** and **Cross-Site Request Forgery (CSRF)** are common web security vulnerabilities. They are important topics for Senior React and Node.js interviews.

The main difference:

- **XSS:** An attacker injects malicious JavaScript into a trusted website, causing it to execute in another user's browser.
- **CSRF:** An attacker tricks an authenticated user's browser into sending an unwanted request to a trusted website.

# **1. Cross-Site Scripting (XSS)**

## **What is XSS?**

Cross-Site Scripting is a security vulnerability in which untrusted input is treated as executable content by a browser.

For example, imagine a React application that displays user comments.

A user submits content containing malicious HTML and JavaScript. If the application inserts that content into the page without proper sanitization, the browser may execute the injected script.

**How XSS happens**

**Attacker submits untrusted content**

**Application stores or renders the content unsafely**

**Victim's browser executes injected script**

## **Types of XSS**

There are three main types.

### **A. Stored XSS**

Malicious content is saved in a database and served to users later.

Example:

- A user submits a comment.
- The application stores it.
- Other users open the comments page.
- Unsafe rendering causes the injected script to execute.

Common locations:

- Comments
- User profiles
- Reviews
- Discussion forums

### **B. Reflected XSS**

Malicious input is included in a request and reflected immediately in the server response.

Example:

A search page reads a query parameter and inserts it into the HTML without proper output encoding.

Common locations:

- Search pages
- Error messages
- URL query parameters

### **C. DOM-based XSS**

The vulnerability exists in client-side JavaScript when untrusted data flows into an unsafe DOM operation.

Example of unsafe JavaScript:

```javascript
const params = new URLSearchParams(window.location.search);

const search = params.get("search");

document.getElementById("result").innerHTML = search;
```

The problem is `innerHTML`: it parses the supplied string as HTML.

Safer alternative:

```javascript
document.getElementById("result").textContent = search;
```

`textContent` treats the value as text rather than HTML.

## **How to prevent XSS in React?**

### **1. Use JSX safely**

React escapes text values by default.

```typescript
function Comment({ message }: { message: string }) {
  return <div>{message}</div>;
}
```

If `message` contains HTML-like text, React displays it as text rather than executing it.

Preferred approach

### **2. Avoid dangerouslySetInnerHTML**

Avoid rendering untrusted HTML directly.

```typescript
function Comment({ message }: { message: string }) {
  return (
    <div dangerouslySetInnerHTML={{ __html: message }} />
  );
}
```

This can introduce XSS vulnerabilities if `message` is untrusted.

If HTML rendering is genuinely required, sanitize it with a maintained HTML sanitizer such as DOMPurify.

```bash
npm install dompurify
```

```typescript
import DOMPurify from "dompurify";

function SafeHtml({ html }: { html: string }) {
  const cleanHtml = DOMPurify.sanitize(html);

  return (
    <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />
  );
}
```

Remember: sanitization should happen with an appropriate HTML-aware sanitizer, not a homemade regular expression.

### **3. Use Content Security Policy (CSP)**

CSP is an additional browser security layer that restricts which sources can load scripts and other resources.

Example HTTP response header:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'
```

This is a simplified example. Production policies should account for legitimate scripts, styles, APIs, and other resources.

Avoid allowing arbitrary inline scripts or using unsafe CSP exceptions without a specific need.

### **4. Validate and sanitize input**

Perform server-side validation for all untrusted inputs.

Example:

```javascript
function validateUsername(username) {
  return (
    typeof username === "string" &&
    username.length >= 3 &&
    username.length <= 30
  );
}
```

Important distinction:

- Validation checks whether input meets business rules.
- Sanitization makes content safe for a particular output context.
- Output encoding ensures content is interpreted as data, not executable code.

Input validation alone does not prevent XSS.

### **5. Use secure cookies**

For session cookies:

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax
```

- `HttpOnly`: JavaScript cannot read the cookie.
- `Secure`: Cookie is sent over HTTPS only.
- `SameSite`: Controls cross-site cookie sending.

`HttpOnly` helps protect session cookies from direct JavaScript access, but does not prevent XSS itself.

## **XSS prevention summary**

| Prevention            | Purpose                                 |
| --------------------- | --------------------------------------- |
| React JSX escaping    | Safely renders text                     |
| DOMPurify             | Sanitizes HTML                          |
| CSP                   | Restricts script execution sources      |
| Input validation      | Enforces business rules                 |
| Output encoding       | Prevents data being interpreted as code |
| HttpOnly cookies      | Protects cookies from JavaScript access |
| Avoid unsafe DOM APIs | Reduces DOM-based XSS                   |

# **2. Cross-Site Request Forgery (CSRF)**

## **What is CSRF?**

CSRF is an attack in which an attacker causes a user's browser to send an unwanted request to a website where the user is already authenticated.

The browser may automatically attach authentication cookies to the request.

For example, imagine a wealth-management application:

- A user is logged into `bank.example.com`.
- The application uses cookie-based authentication.
- The user visits an unrelated malicious website in another tab.
- That website attempts to trigger an unwanted request to the banking application.
- If the server does not verify the request's legitimacy, it may process it using the user's authenticated session.

The important point: the attacker does not need to know the user's password or session cookie.

**How CSRF happens**

**User logs into trusted application**

Authentication cookie is stored by browser

**User visits an untrusted website**

Website attempts to trigger a request to the trusted application

**Browser may attach authentication cookie**

Server must verify that the request is legitimate

## **Example of CSRF**

Suppose a backend exposes this endpoint:

```http
POST /api/transfer
```

It uses the authenticated user's session cookie.

A vulnerable implementation might accept the request without checking whether it originated from a trusted application interaction.

An attacker could attempt to trigger an unwanted request from another website.

**Important:** A browser's Same-Origin Policy generally prevents the attacking page from reading the response, but it does not necessarily prevent the request from being sent. That is why CSRF protection is needed.

## **How to prevent CSRF?**

### **1. CSRF Token**

A CSRF token is a unique, unpredictable value associated with a user's session or request context.

The server validates the token before processing a state-changing request.

Example:

```typescript
async function updateProfile(data: object, csrfToken: string) {
  const response = await fetch("/api/profile", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Profile update failed");
  }

  return response.json();
}
```

Backend validation:

```javascript
app.post("/api/profile", (req, res) => {
  const token = req.headers["x-csrf-token"];

  if (!validateCsrfToken(req, token)) {
    return res.status(403).json({
      message: "Invalid CSRF token",
    });
  }

  // Process the authenticated user's request.
  res.json({ success: true });
});
```

`validateCsrfToken` represents server-side validation against the token associated with the user's session. It must be implemented securely.

### **2. SameSite Cookie Attribute**

Configure authentication cookies appropriately:

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax
```

| SameSite | Behavior                                                                                     |
| -------- | -------------------------------------------------------------------------------------------- |
| Strict   | Cookie is restricted to same-site contexts                                                   |
| Lax      | Cookie is generally sent for same-site requests and certain top-level cross-site navigations |
| None     | Allows cross-site cookie sending; requires Secure                                            |

For sensitive applications, `Strict` or `Lax` can reduce CSRF exposure, depending on application requirements.

`SameSite` is useful defense-in-depth, but don't assume it replaces every other CSRF control.

### **3. Validate Origin and Referer**

The backend can validate the request's `Origin` header against a trusted allowlist.

Example:

```javascript
const allowedOrigins = ["https://app.example.com"];

function validateOrigin(req, res, next) {
  const origin = req.get("Origin");

  if (!origin || !allowedOrigins.includes(origin)) {
    return res.status(403).json({
      message: "Invalid request origin",
    });
  }

  next();
}
```

Apply this to appropriate state-changing endpoints.

If using `Referer` as a fallback, account for privacy settings and missing headers. Do not treat missing values as automatically trusted.

### **4. Use Custom Request Headers**

For APIs that require JSON and a custom CSRF header, cross-origin browser requests generally trigger preflight.

The backend can require a custom header and validate its CSRF token.

However, a custom header alone is not a complete CSRF defense. Configure CORS correctly and validate the token server-side.

### **5. Avoid GET for State-Changing Operations**

Do not perform operations such as transfers, account updates, or deletions through GET requests.

Bad:

```http
GET /api/delete-account
```

Better:

```http
POST /api/delete-account
```

Using POST does not automatically prevent CSRF. It must be combined with appropriate protections.

# **3. XSS vs CSRF — Important Interview Comparison**

| Feature                  | XSS                                                         | CSRF                                       |
| ------------------------ | ----------------------------------------------------------- | ------------------------------------------ |
| Full form                | Cross-Site Scripting                                        | Cross-Site Request Forgery                 |
| Main attack              | Injects executable content                                  | Triggers unwanted authenticated requests   |
| Target                   | User's browser and application context                      | Authenticated user's session               |
| Requires authentication? | No                                                          | Usually relies on an authenticated session |
| Common cause             | Unsafe rendering of untrusted content                       | Missing request legitimacy checks          |
| Prevention               | Escaping, sanitization, CSP                                 | CSRF tokens, SameSite, Origin validation   |
| React protection         | JSX escaping                                                | Usually backend/session configuration      |
| Main risk                | Unauthorized actions or data access through injected script | Unauthorized state-changing requests       |

# **4. Important Senior-Level Interview Scenarios**

**Q1. Does React automatically prevent XSS?**

React escapes values rendered through JSX by default. However, unsafe HTML rendering, DOM APIs, third-party libraries, and poorly handled URLs can still introduce XSS.

**Q2. Does HttpOnly prevent XSS?**

No. It prevents JavaScript from directly reading the cookie. An injected script may still perform actions using the user's active browser session.

**Q3. Does CORS prevent CSRF?**

No. CORS controls whether JavaScript can access cross-origin responses. It does not reliably prevent cross-origin requests from being sent.

**Q4. Can JWT authentication have CSRF vulnerabilities?**

Yes, if the JWT is stored in a cookie that the browser automatically sends with requests.

If the JWT is attached manually through an Authorization header from JavaScript, traditional CSRF risk is generally lower because an attacker-controlled website cannot normally read that token. However, XSS can compromise this approach.

**Q5. Does SameSite=Strict completely prevent CSRF?**

It significantly reduces many cross-site cookie-based CSRF attacks, but should not be treated as the only security control. Application flows, browser behavior, and other request mechanisms must be considered.

**Q6. Can XSS bypass CSRF protection?**

Potentially, yes. If malicious JavaScript executes in the trusted application's origin, it may be able to read CSRF tokens accessible to JavaScript and send authenticated requests.

This is why XSS prevention is also important for CSRF defense.

**Q7. How would you secure a financial transfer API?**

For a React + Node.js financial application:

1. Authenticate the user.
2. Validate tenant and account ownership.
3. Use CSRF protection for cookie-authenticated requests.
4. Validate Origin where appropriate.
5. Use server-side authorization for every transfer.
6. Validate transfer limits and account balances.
7. Use idempotency keys to prevent duplicate transfers.
8. Record immutable audit events.
9. Require additional transaction confirmation for sensitive operations.

## **5. Quick revision: Remember these differences**

XSS

**Attacker executes malicious code in the victim's trusted application context.**

Prevention: JSX escaping, HTML sanitization, CSP, secure coding.

CSRF

**Attacker tricks the victim's browser into making an unwanted authenticated request.**

Prevention: CSRF tokens, SameSite cookies, Origin validation.

**Senior interview takeaway:** XSS is primarily about preventing untrusted content from becoming executable code. CSRF is about ensuring that authenticated state-changing requests genuinely originate from an authorized application interaction. Both require frontend awareness and backend enforcement.
