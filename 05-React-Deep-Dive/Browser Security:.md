# **Browser Security — Senior React + Node.js Developer Guide**

Browser security is not just about protecting React components. It is about protecting the complete application boundary:

- Browser execution and isolation.
- Communication between origins.
- Authentication and session management.
- API access and authorization.
- User data and server-side resources.
- Third-party scripts and dependencies.

For a senior full-stack developer, the important question is not simply _what does each security header do?_ It is:

**What attack does it prevent, where must the protection be implemented, and what happens if that protection fails?**

First, a few important corrections to the cheatsheet:

1. SOP does not block every cross-origin request. It primarily restricts how scripts can access cross-origin resources. CORS selectively permits certain cross-origin reads.
2. CORS is not authentication or authorization, and it is not a general CSRF defense.
3. `HttpOnly` prevents JavaScript from reading a cookie, but does not prevent the browser from sending it with requests.
4. JWT payloads are normally encoded, not encrypted. Sensitive information should not be placed in readable claims.
5. Storing tokens in `localStorage` increases exposure to JavaScript-based attacks. An HttpOnly cookie or a BFF-based session is often preferable, depending on the architecture.
6. A timeout or aborted browser request does not prove that the server stopped processing it.

## **1. Browser security architecture**

**Browser Security**

SOP · CORS · CSP · Cookie policy · Iframe isolation

**Network Security**

HTTPS · TLS · HSTS · Secure transport

**Server Security**

Authentication · Authorization · CSRF · Input validation · Rate limiting

**Data Security**

Database permissions · Encryption · Secrets · Audit logs

A common interview mistake is saying, "We use CORS, so our API is secure."

CORS only controls browser-enforced cross-origin access. Your backend still needs authentication, authorization, input validation, and protection against abuse.

## **2. Same-Origin Policy (SOP)**

The browser uses the Same-Origin Policy to isolate documents and scripts from different origins.

An origin consists of:

\\[ \text{Origin} = \text{Scheme} + \text{Host} + \text{Port} \\]

For example:

| URL                           | Same origin as `https://example.com`? |
| ----------------------------- | ------------------------------------- |
| `https://example.com/profile` | Yes                                   |
| `https://example.com:443`     | Yes (default HTTPS port)              |
| `http://example.com`          | No                                    |
| `https://example.com:8080`    | No                                    |
| `https://api.example.com`     | No                                    |

### **Practical React scenario**

Your React application runs at:

```plaintext
https://app.example.com
```

Your API runs at:

```plaintext
https://api.example.com
```

These are different origins because their hosts differ.

The browser applies cross-origin restrictions to JavaScript access.

### **Important distinction**

SOP does not mean the browser cannot send a request to another origin. Some cross-origin requests can be sent, but reading the response is restricted unless the relevant browser security rules permit it.

**Interview takeaway:** SOP is a browser isolation mechanism. CORS is a controlled mechanism for relaxing certain cross-origin access restrictions.

## **3. CORS — Cross-Origin Resource Sharing**

CORS allows a server to tell browsers which origins may access its responses.

### **Example architecture**

```plaintext
React Application
https://app.example.com
         |
         | Fetch API
         v
Node.js API
https://api.example.com
         |
         v
CORS response headers
         |
         v
Browser checks permission
         |
         v
JavaScript can read response
```

### **Express implementation**

```typescript
import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: ["https://app.example.com", "https://admin.example.com"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"],
    credentials: true,
  }),
);
```

For credentialed requests, the server must return a specific allowed origin rather than `*`.

### **What is a preflight request?**

Some cross-origin requests cause the browser to send an `OPTIONS` request before the actual request.

Example:

```http
OPTIONS /api/profile HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: content-type, authorization
```

The server responds with permission:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: Content-Type, Authorization
```

The browser then decides whether to send the actual request.

### **Common interview trap**

**Does CORS stop Postman, curl or another backend server from calling your API?**

No. CORS is enforced by browsers. Non-browser clients can send requests without following browser CORS enforcement.

**Does CORS prevent CSRF?**

No. An attacker may be able to cause a browser to send a request even when JavaScript cannot read the response.

## **4. CSRF — Cross-Site Request Forgery**

CSRF tricks a user's browser into sending an unwanted request to an application where the user is already authenticated.

### **Example scenario**

A user is signed in to a banking application. They visit an unrelated website that causes their browser to submit an unwanted request to the banking application.

```plaintext
User signs in
     |
     v
Browser stores session cookie
     |
     v
User visits another website
     |
     v
Unwanted request sent to banking site
     |
     v
Browser may attach session cookie
     |
     v
Backend receives authenticated request
```

The browser automatically attaches eligible cookies. The server must determine whether the request is legitimate.

### **Prevention strategies**

**1. CSRF token**

The backend issues a token that the application includes with state-changing requests.

```typescript
await fetch("/api/transfer", {
  method: "POST",
  credentials: "include",
  headers: {
    "Content-Type": "application/json",
    "X-CSRF-Token": csrfToken,
  },
  body: JSON.stringify(transfer),
});
```

The backend validates the token before processing the request.

**2. SameSite cookies**

```http
Set-Cookie: session=...; Secure; HttpOnly; SameSite=Lax
```

- `Strict`: Restricts cookies on cross-site requests more strongly.
- `Lax`: Allows certain top-level navigations.
- `None`: Allows cross-site cookie use and requires `Secure`.

**3. Origin/Referer validation**

For state-changing requests, the backend can verify that the request originated from an expected origin.

### **Important senior-level points**

- Never perform state-changing operations through GET requests.
- `SameSite` is defense in depth, not a universal replacement for CSRF tokens.
- XSS can undermine CSRF protections.
- Protect sensitive actions with appropriate reauthentication or confirmation.
- Validate authorization independently of CSRF tokens.

OWASP's guidance covers synchronizer tokens, double-submit cookies and additional defenses.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://cheatsheetseries.owasp.org&sz=32)

OWASP Cheat Sheet Series+1

## **5. XSS — Cross-Site Scripting**

XSS occurs when untrusted content is interpreted as executable browser content.

### **Three common types**

**1. Stored XSS**

Malicious content is stored and later displayed to other users.

User content → Database → Application renders content

**2. Reflected XSS**

Untrusted request data is reflected into an HTML response.

Request parameter → Server response → Browser

**3. DOM-based XSS**

Client-side JavaScript puts untrusted content into an unsafe DOM operation.

URL / user data → JavaScript → DOM

### **React example**

React normally escapes text values:

```typescript
function Comment({ comment }: { comment: string }) {
  return <div>{comment}</div>;
}
```

This treats the comment as text rather than executable HTML.

Be careful with:

```typescript
function Comment({ comment }: { comment: string }) {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: comment
      }}
    />
  );
}
```

This creates an HTML injection boundary.

If rich HTML is genuinely required, use a maintained HTML sanitizer with a restrictive configuration. Do not rely on a homemade regex-based sanitizer.

### **Other common unsafe DOM patterns**

Avoid passing untrusted values directly into:

- `innerHTML`.
- `outerHTML`.
- `document.write`.
- Unsafe URL attributes.
- Dynamic script construction.

For URLs, validate allowed protocols and destinations. For example, an untrusted `javascript:` URL should never become a clickable application link.

### **XSS prevention checklist**

1. Use React's normal text rendering.
2. Avoid unnecessary raw HTML rendering.
3. Sanitize user-authored HTML.
4. Use context-appropriate output encoding.
5. Validate URL schemes and destinations.
6. Deploy a restrictive CSP.
7. Consider Trusted Types for supported applications.
8. Review third-party scripts.

Input validation alone does not prevent XSS. The critical question is how untrusted data is interpreted when rendered.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://cheatsheetseries.owasp.org&sz=32)

OWASP Cheat Sheet Series+1

**Interview question:** Does React automatically prevent every XSS vulnerability?

No. React provides useful default escaping, but unsafe HTML insertion, dangerous URL handling and other DOM injection sinks can still introduce vulnerabilities.

## **6. CSP — Content Security Policy**

CSP tells the browser which sources are permitted to provide different types of resources.

It is an additional layer of protection against XSS and content injection.

### **Example policy**

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-{RANDOM_NONCE}';
  style-src 'self';
  img-src 'self' data: https:;
  connect-src 'self' https://api.example.com;
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none';
  form-action 'self';
  upgrade-insecure-requests;
```

### **Important directives**

| Directive         | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `default-src`     | Fallback source policy                        |
| `script-src`      | Allowed JavaScript sources                    |
| `style-src`       | Allowed stylesheets and styles                |
| `img-src`         | Allowed image sources                         |
| `connect-src`     | Fetch, XHR, WebSocket and similar connections |
| `object-src`      | Controls plugin content                       |
| `base-uri`        | Restricts base URL manipulation               |
| `frame-ancestors` | Controls who can embed the page               |
| `form-action`     | Restricts form submission destinations        |

### **What is a nonce?**

A nonce is a cryptographically random value generated for an individual response.

The server puts it in the CSP header and on approved script elements.

Conceptual HTML:

```html
<script nonce="response-specific-random-value">
  // Approved application bootstrap code
</script>
```

The nonce must be unpredictable and generated per response. A static nonce defeats its purpose.

### **Report-only mode**

Start by observing violations without blocking resources:

```http
Content-Security-Policy-Report-Only:
  default-src 'self';
  script-src 'self';
```

Collect and review violations, fix legitimate dependencies, then move to enforcement.

**Senior-level React consideration:** Development tooling, CSS-in-JS libraries, inline scripts and third-party analytics can complicate CSP. Design the policy around the actual application rather than copying a generic policy blindly.

## **7. Cookie Security**

Cookies are commonly used to maintain browser sessions.

### **Secure cookie example**

```http
Set-Cookie: __Host-session=SESSION_VALUE;
  Secure;
  HttpOnly;
  SameSite=Lax;
  Path=/;
  Max-Age=3600
```

The `__Host-` prefix has additional browser-enforced requirements: Secure, Path `/`, and no Domain attribute.

### **What does each attribute do?**

| Attribute  | Protection                                       |
| ---------- | ------------------------------------------------ |
| `Secure`   | Sends cookie over HTTPS only                     |
| `HttpOnly` | Prevents JavaScript from reading it              |
| `SameSite` | Controls cross-site cookie sending               |
| `Path`     | Restricts request paths where the cookie is sent |
| `Domain`   | Controls domain scope                            |
| `Max-Age`  | Sets cookie lifetime                             |

### **Critical interview question**

**Does HttpOnly prevent XSS?**

No.

It prevents JavaScript from reading the cookie, but injected JavaScript may still perform actions in the user's authenticated browser context.

It reduces session-token exposure; it does not eliminate XSS or CSRF risks.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://cheatsheetseries.owasp.org&sz=32)

OWASP Cheat Sheet Series+1

## **8. JWT Security**

JWT stands for JSON Web Token.

A typical signed JWT has three parts:

```plaintext
HEADER.PAYLOAD.SIGNATURE
```

### **Example structure**

Header:

```json
{
  "alg": "RS256",
  "typ": "JWT"
}
```

Payload:

```json
{
  "sub": "user-123",
  "iss": "https://auth.example.com",
  "aud": "payments-api",
  "exp": 1800000000
}
```

Signature:

```plaintext
Digital signature over encoded header and payload
```

### **Important distinction**

A signed JWT provides integrity and authenticity when verified correctly. Its payload is generally readable by anyone holding the token.

A signed JWT is not automatically encrypted.

Never put passwords, secrets or sensitive personal information into ordinary JWT claims.

### **Backend verification**

A JWT verification implementation should:

- Allowlist expected signing algorithms.
- Verify the signature.
- Validate issuer (`iss`).
- Validate audience (`aud`).
- Validate expiration (`exp`).
- Validate not-before (`nbf`) where used.
- Check appropriate scopes and permissions.
- Handle key rotation.
- Reject malformed or unexpected claims.

Do not merely decode a JWT and trust its contents.

### **Recommended browser architecture**

For many first-party web applications, a Backend-for-Frontend (BFF) architecture is worth considering:

```plaintext
React Browser
     |
     | Secure session cookie
     v
Backend for Frontend
     |
     | Access token held server-side
     v
Resource API
```

The browser does not need to manage long-lived OAuth tokens directly.

For a browser-only public client, OAuth Authorization Code Flow with PKCE is the recommended modern direction. The exact token storage and session architecture depends on the application.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.rfc-editor.org&sz=32)

rfc-editor.org+1

## **9. HTTPS and TLS**

HTTPS uses TLS to protect communication between the browser and server.

It provides:

- Encryption in transit.
- Integrity protection.
- Server authentication through certificate validation.

### **Recommended configuration**

- Use HTTPS throughout the application.
- Redirect HTTP to HTTPS.
- Use modern TLS configurations, generally TLS 1.2 or 1.3.
- Renew certificates before expiration.
- Protect private keys.
- Avoid mixed content.
- Configure HSTS.

Example:

```http
Strict-Transport-Security: max-age=31536000
```

HTTPS does not protect against:

- XSS.
- SQL injection.
- Broken authorization.
- Malicious application code.
- Compromised endpoints.

**Interview takeaway:** TLS protects the transport channel, not the correctness or safety of application logic.

## **10. HSTS — HTTP Strict Transport Security**

HSTS tells browsers to use HTTPS for future requests to a domain.

Example:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

| Directive           | Meaning                                                  |
| ------------------- | -------------------------------------------------------- |
| `max-age`           | Duration in seconds                                      |
| `includeSubDomains` | Applies policy to subdomains                             |
| `preload`           | Indicates intent to participate in browser preload lists |

### **Important caution**

Don't enable `includeSubDomains` or pursue preload until every affected subdomain supports HTTPS reliably. Incorrect configuration can make services inaccessible.

## **11. Clickjacking**

Clickjacking tricks a user into interacting with an embedded page without realizing which interface is receiving the interaction.

### **Example**

A malicious page embeds a trusted application inside an iframe and disguises the frame's appearance.

### **Prevention**

Use CSP:

```http
Content-Security-Policy: frame-ancestors 'none'
```

Or, if embedding by a trusted parent is needed:

```http
Content-Security-Policy: frame-ancestors 'self' https://portal.example.com
```

Older compatibility header:

```http
X-Frame-Options: DENY
```

`frame-ancestors` is the more flexible modern control. Don't use `DENY` if your product legitimately needs to be embedded.

## **12. Iframe Sandbox**

An iframe can execute content with different levels of restriction.

Example:

```html
<iframe
  src="https://trusted.example.com"
  sandbox="allow-scripts"
  title="Embedded application"
></iframe>
```

### **Common sandbox permissions**

| Permission             | Purpose                                                |
| ---------------------- | ------------------------------------------------------ |
| `allow-scripts`        | Allows scripts                                         |
| `allow-same-origin`    | Retains the embedded document's origin                 |
| `allow-forms`          | Allows form submission                                 |
| `allow-popups`         | Allows popups                                          |
| `allow-downloads`      | Allows downloads                                       |
| `allow-top-navigation` | Allows top-level navigation under specified conditions |

### **Important security consideration**

Be very careful combining `allow-scripts` and `allow-same-origin` for same-origin embedded content. In certain same-origin setups, the embedded page can undermine the intended sandbox restrictions.

For cross-origin integrations, use strict origin validation with `postMessage` and grant only necessary sandbox permissions.

## **13. Subresource Integrity (SRI)**

SRI allows the browser to verify that an externally loaded resource matches an expected cryptographic hash.

Example:

```html
<script
  src="https://cdn.example.com/library.js"
  integrity="sha384-EXPECTED_HASH"
  crossorigin="anonymous"
></script>
```

If the fetched resource doesn't match the expected hash, the browser rejects it.

Useful for:

- Static CDN scripts.
- Version-pinned external resources.
- Third-party stylesheets.

SRI is less convenient for frequently changing resources because the expected hash must be updated whenever the file changes.

It complements dependency security; it does not replace dependency review or secure deployment practices.

## **14. OAuth 2.0 Security**

OAuth 2.0 allows applications to obtain delegated authorization to access protected resources.

### **Recommended browser flow**

For modern browser-based applications, use Authorization Code Flow with PKCE.

```plaintext
React Application
       |
       | Authorization request
       v
Authorization Server
       |
       | User authenticates
       v
Redirect with authorization code
       |
       v
Application / BFF
       |
       | Code + PKCE verifier
       v
Authorization Server
       |
       | Tokens
       v
Resource Server
```

### **Important protections**

| Mechanism                                   | Purpose                                                     |
| ------------------------------------------- | ----------------------------------------------------------- |
| Authorization Code                          | Avoids exposing access tokens in the authorization redirect |
| PKCE                                        | Protects authorization code exchange                        |
| `state`                                     | Protects the authorization flow against request forgery     |
| Exact redirect URI validation               | Prevents unauthorized redirect destinations                 |
| `nonce`                                     | Helps protect OIDC authentication responses                 |
| Scopes                                      | Limits requested permissions                                |
| Token expiration                            | Limits token lifetime                                       |
| Refresh-token rotation or sender constraint | Helps reduce refresh-token replay risk                      |

Don't use the deprecated Implicit Flow for new applications.

The current OAuth browser-app guidance discusses different deployment patterns, including a BFF.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.rfc-editor.org&sz=32)

rfc-editor.org+1

## **15. Common web attacks at a glance**

| Attack                | What goes wrong                                       | Main defense                         |
| --------------------- | ----------------------------------------------------- | ------------------------------------ |
| XSS                   | Untrusted content executes as browser code            | Output encoding, sanitization, CSP   |
| CSRF                  | Browser sends unwanted authenticated requests         | CSRF tokens, SameSite, origin checks |
| SQL Injection         | Input changes database query structure                | Parameterized queries                |
| Open Redirect         | Application redirects to untrusted destinations       | Allowlisted redirect URLs            |
| Clickjacking          | User interacts with disguised embedded content        | CSP `frame-ancestors`                |
| Session Hijacking     | Session credentials are misused                       | Secure session management            |
| JWT Manipulation      | Invalid or altered claims are trusted                 | Signature and claim verification     |
| IDOR                  | User accesses another user's resource                 | Object-level authorization           |
| CORS Misconfiguration | Untrusted origins receive protected responses         | Explicit origin allowlist            |
| SSRF                  | Server is tricked into accessing unintended resources | Server-side destination restrictions |

### **Important: IDOR**

Suppose the API exposes:

```http
GET /api/accounts/1001
```

A user changes the account ID to:

```http
GET /api/accounts/1002
```

The backend must verify that the authenticated user is authorized to access account `1002`.

A random ID, hidden button or React route guard does not replace backend authorization.

## **16. Secure storage options**

| Storage         | Typical use                   | Security consideration                          |
| --------------- | ----------------------------- | ----------------------------------------------- |
| HttpOnly cookie | Session or refresh credential | JavaScript cannot read it; protect against CSRF |
| Memory          | Short-lived access token      | Lost on refresh; still exposed to active XSS    |
| localStorage    | Non-sensitive preferences     | Accessible to JavaScript                        |
| sessionStorage  | Temporary non-sensitive state | Accessible to JavaScript                        |
| IndexedDB       | Larger application data       | Accessible to same-origin JavaScript            |

### **Important correction**

The statement "Never store tokens in localStorage" is a useful security rule of thumb, but architecture matters.

For sensitive applications, a BFF with server-managed tokens and a secure browser session cookie can reduce token exposure in JavaScript.

For a public browser client without a BFF, OAuth Authorization Code with PKCE and carefully managed token lifetimes are important.

No browser storage mechanism makes data immune to active XSS.

## **17. Security headers cheat sheet**

These are useful headers to understand and configure at the server, CDN or reverse-proxy layer.

| Header                            | Purpose                                           |
| --------------------------------- | ------------------------------------------------- |
| `Content-Security-Policy`         | Restricts resource loading and script execution   |
| `Strict-Transport-Security`       | Enforces HTTPS after policy is received           |
| `X-Content-Type-Options: nosniff` | Prevents MIME sniffing                            |
| `X-Frame-Options`                 | Controls framing in older browser implementations |
| `Referrer-Policy`                 | Controls referrer information                     |
| `Permissions-Policy`              | Restricts browser capabilities                    |
| `Cross-Origin-Opener-Policy`      | Controls cross-origin opener relationships        |
| `Cross-Origin-Resource-Policy`    | Controls which origins can load a resource        |

Example:

```http
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=()
Cross-Origin-Opener-Policy: same-origin
```

Don't blindly copy every header. For example, COOP can affect popup-based authentication flows, and CORP can break legitimate cross-origin resource loading. Test policies against the actual application's integrations.

# **18. React + Node.js secure application example**

Consider a financial dashboard with these components:

```plaintext
React Application
      |
      | HTTPS
      v
Node.js BFF / API
      |
      +---- Authentication
      |
      +---- Authorization
      |
      +---- CSRF Validation
      |
      +---- Input Validation
      |
      v
Database
```

### **React responsibilities**

- Use normal JSX escaping.
- Avoid unsafe HTML insertion.
- Send CSRF tokens where required.
- Don't expose secrets in frontend bundles.
- Use secure authentication integration.
- Validate input for good user experience.
- Avoid storing sensitive information unnecessarily.

### **Node.js responsibilities**

- Authenticate every protected request.
- Authorize every resource access.
- Validate request bodies.
- Use parameterized SQL queries.
- Enforce CSRF protections for cookie-authenticated state-changing requests.
- Rate-limit sensitive operations.
- Set secure cookies and security headers.
- Keep secrets server-side.
- Log security events without recording credentials or sensitive payloads.

### **Example Express security middleware**

```typescript
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

app.use(helmet());

app.use(
  express.json({
    limit: "100kb",
  }),
);

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    limit: 100,
  }),
);

app.use("/api", apiRouter);
```

This is a starting point, not a complete security configuration. You still need authentication, authorization, validation, suitable CORS configuration and CSRF protection where applicable.

# **19. Secure development checklist**

**Application security review**

0/17 complete

HTTPS and TLS configured correctly

CORS uses explicit trusted origins

Authentication and authorization enforced by backend

CSRF protection enabled where required

React renders untrusted text safely

Unsafe HTML insertion reviewed and sanitized

CSP configured and tested

Session cookies use Secure and HttpOnly

SameSite policy explicitly configured

JWT signature and claims verified

OAuth uses Authorization Code with PKCE

Database queries use parameterization

Object-level authorization prevents IDOR

Security headers reviewed

Dependencies scanned and updated

Sensitive data excluded from logs

Security tests included in CI/CD

Reset checklist

# **20. Tools for security testing**

| Tool                | Main purpose                                                 |
| ------------------- | ------------------------------------------------------------ |
| OWASP ZAP           | Automated and manual web application security testing        |
| Mozilla Observatory | Review HTTP security configuration                           |
| Lighthouse          | Performance, accessibility and selected best-practice audits |
| Snyk                | Dependency vulnerability scanning                            |
| Burp Suite          | HTTP traffic inspection and application testing              |

Useful learning references:

- [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html?utm_source=chatgpt.com)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html?utm_source=chatgpt.com)
- [MDN CORS Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS?utm_source=chatgpt.com)
- [OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/rfc/rfc10017.html?utm_source=chatgpt.com)
- [MDN HTTP Cookies Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies?utm_source=chatgpt.com)

# **21. Fifteen senior-level browser security interview scenarios**

These are the scenarios I would prepare for a senior React + Node.js interview.

1. React runs on `app.example.com`, and the API runs on `api.example.com`. How do you configure CORS with cookie authentication?
2. A developer enables `Access-Control-Allow-Origin: *` and credentials. Why does the browser reject this configuration?
3. A user is logged in, but a malicious website attempts a state-changing request. How do you prevent CSRF?
4. React escapes HTML by default. How can an application still introduce XSS?
5. A third-party script is compromised. How would CSP and SRI reduce the impact?
6. Why doesn't HttpOnly completely prevent session abuse through XSS?
7. An access token expires while multiple API requests are running. How do you coordinate token renewal?
8. A JWT signature is valid, but its audience is incorrect. Should the backend accept it?
9. A user changes an account ID in an API URL and accesses another customer's information. How do you prevent this?
10. A page must be embedded inside an iframe on a trusted domain. How do you configure clickjacking protection?
11. How would you securely integrate OAuth login in a React application?
12. Why is HTTPS insufficient to prevent SQL injection or XSS?
13. How would you protect an application from malicious dependency updates?
14. A CORS configuration works locally but fails in production. How would you debug it?
15. How would you perform a security review of an existing React + Node.js application?

## **Final interview revision**

| Concept        | What you must remember                           |
| -------------- | ------------------------------------------------ |
| SOP            | Browser origin isolation                         |
| CORS           | Controlled cross-origin response access          |
| CSRF           | Protect authenticated state-changing requests    |
| XSS            | Protect browser execution from untrusted content |
| CSP            | Restrict browser resource loading and execution  |
| Cookies        | Secure session management                        |
| JWT            | Verify signatures and claims                     |
| HTTPS          | Protect data in transit                          |
| HSTS           | Enforce HTTPS in browsers                        |
| Clickjacking   | Control page framing                             |
| Iframe sandbox | Restrict embedded content                        |
| SRI            | Verify external resource integrity               |
| OAuth PKCE     | Protect authorization code exchange              |
| IDOR           | Enforce resource-level authorization             |

**The most important senior-level principle:**

Browser security is defense in depth. React protects the presentation layer, the browser enforces browser policies, the network protects data in transit, and the backend enforces identity, authorization and data integrity.

No single header, token or framework makes an application secure.

# **15 Senior Browser Security Interview Scenarios — Answers**

These answers use a **React + TypeScript frontend with a Node.js/Express backend**. For each scenario, focus on the attack, the correct protection layer, implementation and senior-level trade-offs.

## **1. React runs on&#x20;**`app.example.com`**, and the API runs on&#x20;**`api.example.com`**. How do you configure CORS with cookie authentication?**

These are different origins because their hostnames differ, even though they share the same parent domain.

The browser must be configured to send credentials, and the API must explicitly allow the frontend origin.

**React implementation**

```typescript
const response = await fetch("https://api.example.com/api/profile", {
  method: "GET",
  credentials: "include",
});
```

**Express implementation**

```typescript
import cors from "cors";

app.use(
  cors({
    origin: "https://app.example.com",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  }),
);
```

**Session cookie**

```http
Set-Cookie: __Host-session=opaque-session-id;
  HttpOnly;
  Secure;
  SameSite=Lax;
  Path=/
```

Important considerations:

- `credentials: "include"` tells the browser to include eligible cookies.
- `Access-Control-Allow-Credentials: true` permits credentialed CORS access.
- `Access-Control-Allow-Origin` must specify the exact allowed origin, not `*`.
- The API must validate the session on every protected request.
- Cookie `SameSite` behavior depends on whether the request is same-site or cross-site, not merely whether it is same-origin.
- If the application uses cross-site cookies, `SameSite=None; Secure` may be necessary, and CSRF protection becomes particularly important.

**Interview answer:** Configure explicit CORS origins, enable credentials on both sides, use secure session cookies, and independently enforce authentication, authorization and CSRF protection.

## **2. A developer enables&#x20;**`Access-Control-Allow-Origin: *`**&#x20;and credentials. Why does the browser reject this configuration?**

Because credentialed CORS requests cannot use the wildcard origin.

This configuration is invalid:

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Credentials: true
```

The browser requires the server to identify the specific permitted origin.

Correct response:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
Vary: Origin
```

`Vary: Origin` helps prevent shared caches from serving a response with the wrong origin-specific CORS headers.

### **Dynamic origin configuration**

```typescript
const allowedOrigins = new Set([
  "https://app.example.com",
  "https://admin.example.com",
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, origin || false);
      }

      return callback(new Error("Origin not allowed"));
    },
    credentials: true,
  }),
);
```

In production, be careful with requests that don't have an `Origin` header. They can originate from non-browser clients and still need normal authentication and authorization.

**Senior-level point:** Never blindly reflect the incoming `Origin` header. Validate it against an explicit allowlist.

## **3. A user is logged in, but a malicious website attempts a state-changing request. How do you prevent CSRF?**

The problem is that the browser may automatically attach the user's session cookie.

A malicious website may cause a request to reach your API even though it cannot read the response.

### **Defense 1: CSRF token**

The backend provides a CSRF token associated with the user's session. The frontend includes it in state-changing requests.

```typescript
await fetch("/api/profile", {
  method: "PUT",
  credentials: "include",
  headers: {
    "Content-Type": "application/json",
    "X-CSRF-Token": csrfToken,
  },
  body: JSON.stringify({
    displayName: "Updated Name",
  }),
});
```

The backend validates the token before executing the operation.

### **Defense 2: SameSite cookie**

```http
Set-Cookie: session=...;
  HttpOnly;
  Secure;
  SameSite=Lax;
  Path=/
```

### **Defense 3: Origin validation**

For sensitive state-changing requests, verify that the request originates from an expected origin.

### **Additional protections**

- Never change server state using GET.
- Require authorization for every operation.
- Use transaction confirmation or step-up authentication for high-risk actions.
- Consider the double-submit cookie pattern when appropriate.
- Do not assume CORS protects against CSRF.

**Senior-level point:** CSRF protection proves that a request has the expected cross-site request context; it does not prove that the user is authorized to perform the business operation.

## **4. React escapes HTML by default. How can an application still introduce XSS?**

React escapes ordinary text interpolation:

```typescript
function Comment({ text }: { text: string }) {
  return <div>{text}</div>;
}
```

However, developers can bypass this protection.

### **Risk 1:&#x20;**`dangerouslySetInnerHTML`

```typescript
function Comment({ html }: { html: string }) {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: html
      }}
    />
  );
}
```

If `html` contains attacker-controlled content, this creates an XSS risk.

If rich HTML is required, sanitize it using a maintained sanitizer with a restrictive allowlist.

### **Risk 2: Unsafe DOM APIs**

```typescript
element.innerHTML = userInput;
```

Other examples include `outerHTML` and `document.write`.

### **Risk 3: Unsafe URLs**

```typescript
<a href={userProvidedUrl}>Open</a>
```

Validate the URL scheme and destination. Do not allow unsafe schemes such as `javascript:`.

### **Risk 4: Third-party libraries**

A library that directly manipulates the DOM may introduce injection vulnerabilities even when the React component itself uses safe JSX.

### **Prevention**

1. Prefer normal JSX text rendering.
2. Sanitize permitted rich HTML.
3. Validate URL protocols.
4. Avoid unsafe DOM sinks.
5. Use CSP as defense in depth.
6. Review third-party scripts and dependencies.

**Interview answer:** React's escaping protects normal text rendering, not every possible browser execution path. XSS can still occur through unsafe HTML insertion, DOM manipulation, URL handling and third-party code.

## **5. A third-party script is compromised. How would CSP and SRI reduce the impact?**

Suppose an application loads a JavaScript library from a CDN:

```html
<script src="https://cdn.example.com/library.js"></script>
```

If the CDN or hosted file is compromised, the browser may execute malicious code with the privileges of the application page.

Two useful defenses are CSP and SRI.

### **CSP — restrict permitted script sources**

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' https://cdn.example.com;
  object-src 'none';
  base-uri 'self';
```

This restricts which locations can supply scripts, although it does not guarantee that an approved CDN is trustworthy.

A nonce-based policy or carefully managed hashes can provide stronger control over inline scripts.

### **SRI — verify the resource contents**

```html
<script
  src="https://cdn.example.com/library.js"
  integrity="sha384-EXPECTED_HASH"
  crossorigin="anonymous"
></script>
```

The browser checks whether the downloaded file matches the expected hash.

If the file changes unexpectedly, it is rejected.

### **Comparison**

| CSP                                               | SRI                                        |
| ------------------------------------------------- | ------------------------------------------ |
| Controls permitted resource sources and execution | Checks resource integrity                  |
| Helps restrict unexpected scripts                 | Detects unexpected changes to pinned files |
| Usually configured through response headers       | Configured on individual resource elements |

**Senior-level answer:** Use CSP to restrict script execution, SRI for integrity of pinned external resources, dependency review, version pinning and monitoring. Neither protects against malicious code that is already trusted and permitted.

## **6. Why doesn't HttpOnly completely prevent session abuse through XSS?**

`HttpOnly` prevents JavaScript from directly reading a cookie.

Example:

```http
Set-Cookie: session=abc123;
  HttpOnly;
  Secure;
  SameSite=Lax;
```

This JavaScript cannot read the cookie:

```javascript
console.log(document.cookie);
```

However, injected JavaScript may still execute requests using the user's browser session.

For example:

```javascript
fetch("/api/profile", {
  credentials: "include",
});
```

The browser may attach the HttpOnly cookie automatically.

### **What HttpOnly protects**

- Direct JavaScript access to the session cookie.
- One common way of extracting a session credential.

### **What HttpOnly does not protect**

- Authenticated actions performed through the browser.
- Reading data available to the compromised page.
- Manipulating the UI.
- Other forms of malicious JavaScript execution.

### **Defense in depth**

- Prevent XSS through safe rendering and sanitization.
- Configure CSP.
- Use HttpOnly, Secure and appropriate SameSite cookies.
- Validate authorization on the backend.
- Require additional confirmation for sensitive operations.
- Monitor suspicious session activity.

**Interview takeaway:** HttpOnly reduces cookie theft, but it does not make an application immune to XSS.

## **7. An access token expires while multiple API requests are running. How do you coordinate token renewal?**

This is a common senior React interview scenario.

Imagine five requests are running simultaneously. All receive `401 Unauthorized` because the access token has expired.

A naive implementation starts five refresh requests.

That can create:

- Duplicate refresh requests.
- Refresh-token rotation conflicts.
- Multiple logout events.
- Unnecessary API traffic.
- Race conditions.

### **Solution: single-flight refresh**

Allow only one refresh operation at a time. Other requests wait for that same promise.

```typescript
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = fetch("/auth/refresh", {
      method: "POST",
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Session renewal failed");
        }

        const data = await response.json();
        return data.accessToken as string;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

### **Request retry logic**

```typescript
let accessToken: string | null = null;

async function apiFetch(
  url: string,
  init: RequestInit = {},
  retried = false,
): Promise<Response> {
  const headers = new Headers(init.headers);

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(url, {
    ...init,
    headers,
    credentials: "include",
  });

  if (response.status !== 401 || retried) {
    return response;
  }

  const newToken = await refreshAccessToken();
  accessToken = newToken;

  return apiFetch(url, init, true);
}
```

This illustrates the coordination pattern, not a complete production auth client.

### **Production considerations**

1. Only refresh when the response indicates an expired or invalid access token, not for every `401`.
2. Exclude the refresh endpoint from automatic retry.
3. Retry each original request at most once.
4. Preserve the original request body and idempotency key.
5. If refresh fails, transition to an unauthenticated state.
6. Avoid retrying non-idempotent operations unless the backend supports safe idempotency.
7. Handle multiple browser tabs if refresh-token rotation is shared across tabs.

### **What about multiple tabs?**

A single JavaScript promise only coordinates requests inside one tab.

For multiple tabs, consider:

- `BroadcastChannel` for session-state notifications.
- A server-side BFF that owns token renewal.
- Server-side refresh-token rotation and reuse detection.
- A coordinated refresh strategy with appropriate locking.

**Senior-level answer:** Use single-flight token renewal, retry each original request once, handle refresh failures centrally, and account for refresh-token rotation across tabs.

## **8. A JWT signature is valid, but its audience is incorrect. Should the backend accept it?**

No.

A valid signature only proves that the token was signed by a trusted key and has not been altered.

It does not prove that the token was issued for the API receiving it.

### **Example**

A token is issued for:

```json
{
  "iss": "https://auth.example.com",
  "aud": "reports-api",
  "sub": "user-123"
}
```

But the request is sent to:

```plaintext
payments-api
```

The payments API should reject it.

### **Why?**

The audience claim identifies the intended recipient.

Accepting a token intended for another service can create a token-confusion or cross-service authorization vulnerability.

### **Verification example**

Using a JWT library:

```typescript
import jwt from "jsonwebtoken";

const payload = jwt.verify(token, publicKey, {
  algorithms: ["RS256"],
  issuer: "https://auth.example.com",
  audience: "payments-api",
});
```

The library should reject the token if its issuer, audience, signature or time claims fail validation.

After verification, the backend must still check the user's permissions.

### **Remember**

| Claim | Meaning                     |
| ----- | --------------------------- |
| `iss` | Who issued the token        |
| `aud` | Who should accept the token |
| `sub` | Subject or identity         |
| `exp` | Expiration                  |
| `nbf` | Not valid before            |
| `iat` | Issued at                   |

**Interview takeaway:** Signature verification is necessary, but not sufficient. Validate the expected algorithm, issuer, audience, expiration and authorization.

## **9. A user changes an account ID in an API URL and accesses another customer's information. How do you prevent this?**

This is an IDOR/Broken Object Level Authorization vulnerability.

Example:

```http
GET /api/accounts/1001
```

The user changes the identifier:

```http
GET /api/accounts/1002
```

If the backend returns the second account without checking ownership, the application has a serious authorization vulnerability.

### **Incorrect implementation**

```typescript
app.get("/accounts/:id", async (req, res) => {
  const account = await db.account.findUnique({
    where: { id: req.params.id },
  });

  return res.json(account);
});
```

The query looks up the account but doesn't check who owns it.

### **Correct implementation**

```typescript
app.get("/accounts/:id", requireAuth, async (req, res) => {
  const account = await db.account.findFirst({
    where: {
      id: req.params.id,
      ownerId: req.user.id,
    },
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  return res.json(account);
});
```

Here the lookup itself is scoped to the authenticated user.

### **Important considerations**

- Never trust an account ID supplied by React.
- Derive the authenticated identity from the verified session/token.
- Enforce ownership or explicit permissions on every relevant backend operation.
- Apply checks to GET, PUT, PATCH, DELETE and business actions.
- Test access between different users and roles.
- Use database constraints and transaction-level protections where appropriate.

### **React's role**

React can hide inaccessible accounts or disable unauthorized actions, but this is only a user-experience measure.

**Interview takeaway:** Authorization belongs on the server. Every object access must verify that the authenticated principal is permitted to access that particular object.

## **10. A page must be embedded inside an iframe on a trusted domain. How do you configure clickjacking protection?**

The application needs to allow a trusted parent to embed it without allowing arbitrary websites to do so.

Use CSP `frame-ancestors`.

```http
Content-Security-Policy:
  frame-ancestors 'self' https://portal.example.com;
```

This permits embedding by:

- The same origin.
- `https://portal.example.com`.

It rejects embedding by unapproved origins.

### **Why not use this?**

```http
X-Frame-Options: DENY
```

Because `DENY` blocks all framing, including the trusted portal.

### **Why not use this?**

```http
X-Frame-Options: SAMEORIGIN
```

Because it allows same-origin framing, not the specified external portal.

### **Additional considerations**

- Avoid sensitive actions inside embedded pages unless necessary.
- Validate `postMessage` origins.
- Don't trust iframe messages merely because they arrive from a frame.
- Consider iframe sandbox permissions.
- Ensure the authentication and cookie configuration supports the embedding scenario.

**Interview takeaway:** Use CSP `frame-ancestors` with explicit trusted parent origins. Choose cookie and iframe policies together because cross-site embedding may affect cookie delivery.

## **11. How would you securely integrate OAuth login in a React application?**

Use **OAuth 2.0 Authorization Code Flow with PKCE**. For applications with a backend, consider a Backend-for-Frontend (BFF).

### **Recommended architecture**

```plaintext
React Browser
     |
     | 1. Login request
     v
Node.js BFF
     |
     | 2. Authorization redirect
     v
Identity Provider
     |
     | 3. User authenticates
     v
Identity Provider
     |
     | 4. Authorization code
     v
Node.js BFF
     |
     | 5. Code + PKCE verifier
     v
Identity Provider
     |
     | 6. Tokens
     v
Node.js BFF
     |
     | 7. Secure session cookie
     v
React Browser
```

### **Important security mechanisms**

| Mechanism                 | Why it matters                                                    |
| ------------------------- | ----------------------------------------------------------------- |
| PKCE                      | Protects authorization code exchange                              |
| `state`                   | Protects against authorization request forgery                    |
| `nonce`                   | Protects OIDC authentication response against replay/substitution |
| Exact redirect URI        | Prevents untrusted redirect destinations                          |
| HTTPS                     | Protects communication                                            |
| Short-lived access tokens | Limits exposure                                                   |
| Secure session cookie     | Protects browser session credentials                              |

### **React implementation**

The frontend can simply initiate login:

```typescript
function login() {
  window.location.assign("/auth/login");
}
```

The BFF handles the OAuth redirect, callback, code exchange and session creation.

The browser receives a session cookie:

```http
Set-Cookie: __Host-session=opaque-value;
  HttpOnly;
  Secure;
  SameSite=Lax;
  Path=/
```

The React application accesses protected API endpoints using that session.

### **What should you avoid?**

- Storing long-lived access or refresh tokens in localStorage.
- Putting client secrets in React environment variables.
- Accepting arbitrary redirect URLs.
- Skipping `state` or PKCE validation.
- Trusting an unverified identity token.
- Treating authentication as authorization.

**Interview takeaway:** Use Authorization Code with PKCE, validate the OAuth/OIDC response, and consider a BFF to keep OAuth tokens outside browser JavaScript.

## **12. Why is HTTPS insufficient to prevent SQL injection or XSS?**

HTTPS protects data during transmission between the browser and server.

It does not validate the data or guarantee that application code handles it safely.

### **SQL injection example**

Suppose the backend builds SQL using string concatenation:

```typescript
const query = `SELECT * FROM users WHERE email = '${email}'`;
```

Even if the request arrives over HTTPS, unsafe input can alter the SQL query.

**Solution: parameterized queries**

```typescript
const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
```

### **XSS example**

A server receives user-generated content over HTTPS and stores it in the database.

Later, React renders that content unsafely using raw HTML insertion.

The communication was encrypted, but the browser can still execute injected content.

**Solution:** Safe output rendering, sanitization where HTML is required, and CSP.

### **Compare the protections**

| Security mechanism              | Protects against                      |
| ------------------------------- | ------------------------------------- |
| HTTPS/TLS                       | Network interception and tampering    |
| Parameterized SQL               | SQL injection                         |
| React escaping and sanitization | XSS                                   |
| CSRF protection                 | Forged authenticated browser requests |
| Authorization                   | Unauthorized resource access          |

**Interview takeaway:** HTTPS secures the transport channel. Application security requires independent validation, safe rendering, authorization and database protections.

## **13. How would you protect an application from malicious dependency updates?**

This is a software supply-chain security problem.

Imagine your React application depends on a package that gets compromised or publishes a malicious update.

A dependency update could introduce unwanted code into the application bundle or build pipeline.

### **Protection strategy**

**1. Lock dependency versions**

Commit the lockfile:

```plaintext
package-lock.json
```

Use deterministic CI installation:

```bash
npm ci
```

This avoids resolving a different dependency tree unexpectedly.

**2. Scan dependencies**

```bash
npm audit
```

You can also use dependency-scanning platforms such as Snyk or GitHub's dependency security features.

**3. Review dependency updates**

- Review package ownership and maintainers.
- Review changes in pull requests.
- Investigate unusual install scripts.
- Avoid unnecessary dependencies.
- Pin critical tooling versions.
- Use automated update PRs with tests.

**4. Protect the build pipeline**

- Use least-privilege CI credentials.
- Protect deployment secrets.
- Restrict who can publish packages.
- Separate build and deployment permissions.
- Verify package provenance and signatures where available.
- Generate a Software Bill of Materials (SBOM) where appropriate.

**5. Monitor runtime behavior**

Watch for:

- Unexpected network destinations.
- Unusual script execution.
- New browser errors.
- Unexpected bundle changes.
- Suspicious changes after releases.

### **Important distinction**

| Practice            | Benefit                                  |
| ------------------- | ---------------------------------------- |
| Lockfile            | Reproducible dependency resolution       |
| Dependency scanning | Detects known vulnerabilities            |
| Code review         | Identifies suspicious changes            |
| Package provenance  | Helps verify package origin              |
| SRI                 | Verifies pinned browser-loaded resources |
| CI permissions      | Limits build pipeline compromise         |

**Interview takeaway:** Dependency security is not just `npm audit`. It requires controlled updates, provenance verification, lockfiles, CI security, code review and monitoring.

## **14. CORS works locally but fails in production. How would you debug it?**

I would debug this systematically rather than immediately changing CORS to `*`.

### **Step 1: Check the actual origins**

Local:

```plaintext
http://localhost:5173
http://localhost:3000
```

Production:

```plaintext
https://app.example.com
https://api.example.com
```

These are different origins.

Check:

- Scheme.
- Hostname.
- Port.
- Trailing or unexpected origin differences.

### **Step 2: Inspect the browser Network tab**

Check the `OPTIONS` preflight request, if one is sent.

Verify:

```http
Origin: https://app.example.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type,x-csrf-token
```

Then inspect the response:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: Content-Type, X-CSRF-Token
```

### **Step 3: Check cookie behavior**

If authentication uses cookies, verify:

- Frontend uses `credentials: "include"`.
- Backend returns `Access-Control-Allow-Credentials: true`.
- Cookie has appropriate `Secure` and `SameSite` attributes.
- Cookie domain and path are correct.
- Browser privacy restrictions aren't blocking cross-site cookies.

Remember: `app.example.com` and `api.example.com` are cross-origin but normally same-site under the same scheme and registrable domain.

### **Step 4: Check infrastructure**

Sometimes Express is correct but the production infrastructure changes the response.

Check:

- Nginx or API Gateway.
- CDN response headers.
- Load balancer.
- Reverse proxy.
- Redirects.
- Duplicate or conflicting CORS headers.
- Cached responses.

### **Step 5: Test the API separately**

A command-line request can help inspect server headers:

```bash
curl -i \
  -H "Origin: https://app.example.com" \
  https://api.example.com/api/profile
```

For preflight:

```bash
curl -i -X OPTIONS \
  -H "Origin: https://app.example.com" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: content-type" \
  https://api.example.com/api/profile
```

Remember that curl doesn't enforce CORS like a browser does.

### **Debugging decision tree**

**CORS request fails**

Is the preflight failing?

Yes

Check OPTIONS routing, allowed methods and headers.

No

Check actual response CORS headers.

Are credentials required?

Yes

Check exact origin, credentials and cookie policy.

Still failing

Check redirects, CDN, proxy and browser console.

**Interview takeaway:** Debug the actual browser request and response, including preflight, credentials, cookies and infrastructure. Don't solve CORS problems by allowing every origin.

## **15. How would you perform a security review of an existing React + Node.js application?**

I would follow a structured security assessment rather than checking only the React components or HTTP headers.

### **Step 1: Understand the architecture**

Identify:

- React application and hosting.
- Node.js APIs.
- Authentication provider.
- Session/token architecture.
- Database.
- External services.
- CDN and reverse proxy.
- Third-party scripts.
- Deployment pipeline.

Draw the data flow and identify trust boundaries.

### **Step 2: Review authentication and authorization**

Check:

- Session lifecycle.
- Cookie configuration.
- JWT validation.
- OAuth configuration.
- Refresh-token rotation.
- Logout and revocation.
- Role and permission checks.
- Object-level authorization.

Test whether one user can access another user's resources.

### **Step 3: Review browser security**

| Area         | What to inspect                        |
| ------------ | -------------------------------------- |
| SOP/CORS     | Explicit trusted origins               |
| CSRF         | Tokens, SameSite and origin validation |
| XSS          | Raw HTML, DOM sinks, URL handling      |
| CSP          | Script and resource restrictions       |
| Cookies      | Secure, HttpOnly, SameSite             |
| Clickjacking | `frame-ancestors`                      |
| Iframes      | Sandbox and messaging validation       |
| HTTPS        | TLS and HSTS                           |
| SRI          | External pinned resources              |

### **Step 4: Review Node.js backend**

Check:

- Authentication middleware.
- Authorization middleware.
- Input validation.
- Parameterized database queries.
- Rate limiting.
- Request size limits.
- File upload validation.
- Error handling.
- Secret management.
- Audit logging.
- Sensitive data exposure.

### **Step 5: Review dependencies and infrastructure**

Check:

- Dependency vulnerabilities.
- Lockfiles.
- Package provenance.
- CI/CD permissions.
- Environment variables and secrets.
- CDN configuration.
- Security headers.
- Database permissions.
- Logging and monitoring.

### **Step 6: Perform security testing**

Use a combination of:

| Testing level         | Example                                 |
| --------------------- | --------------------------------------- |
| Static analysis       | SAST and code review                    |
| Dependency analysis   | SCA                                     |
| API testing           | Authentication and authorization tests  |
| Browser testing       | XSS, CSRF, cookie and CORS behavior     |
| Dynamic testing       | OWASP ZAP                               |
| Manual testing        | Authorization and business-logic review |
| Infrastructure review | TLS, headers, secrets and permissions   |

Only test systems you are authorized to assess.

### **Step 7: Prioritize and remediate findings**

Classify findings based on:

- Exploitability.
- Potential impact.
- Exposure.
- Data sensitivity.
- Business criticality.

Then fix, retest and document the result.

### **Example security test cases**

| Test                                                   | Expected result                            |
| ------------------------------------------------------ | ------------------------------------------ |
| Unauthenticated request to protected API               | `401 Unauthorized`                         |
| Authenticated user accesses another user's account     | Access denied                              |
| Invalid JWT signature                                  | Token rejected                             |
| Incorrect JWT audience                                 | Token rejected                             |
| Missing CSRF token on protected state-changing request | Request rejected                           |
| Untrusted origin attempts credentialed CORS access     | Browser blocks access                      |
| Untrusted script violates CSP                          | Browser blocks it under enforcement policy |
| Oversized request body                                 | Request rejected                           |
| Repeated abusive requests                              | Rate limit applied                         |

# **Final senior-level revision: What interviewers expect**

| Scenario                  | Core concept              | Senior-level answer                                        |
| ------------------------- | ------------------------- | ---------------------------------------------------------- |
| 1. CORS + cookies         | Credentialed CORS         | Explicit origins, credentials, cookie policy               |
| 2. Wildcard + credentials | CORS restrictions         | Exact origin required                                      |
| 3. CSRF                   | Browser cookie behavior   | CSRF token, SameSite, origin checks                        |
| 4. React XSS              | Unsafe rendering          | Safe JSX, sanitization, CSP                                |
| 5. Third-party compromise | Supply-chain defense      | CSP + SRI + dependency controls                            |
| 6. HttpOnly               | Session protection        | Prevents reading cookie, not authenticated actions         |
| 7. Token expiry           | Concurrency               | Single-flight refresh and bounded retry                    |
| 8. JWT audience           | Token validation          | Verify issuer, audience, signature and claims              |
| 9. IDOR                   | Authorization             | Object-level backend permission checks                     |
| 10. Clickjacking          | Frame restrictions        | CSP `frame-ancestors`                                      |
| 11. OAuth                 | Secure login              | Authorization Code + PKCE, preferably BFF when appropriate |
| 12. HTTPS                 | Transport security        | Does not replace application security                      |
| 13. Dependency attacks    | Supply chain              | Lockfiles, provenance, scanning, CI controls               |
| 14. CORS debugging        | Browser/network debugging | Inspect preflight, headers, cookies and proxies            |
| 15. Security review       | Defense in depth          | Architecture, code, infrastructure, tests and remediation  |

## **Five concepts to explain particularly well**

1. **CORS vs CSRF:** CORS controls browser access to cross-origin responses; CSRF protection prevents unwanted authenticated actions.
2. **XSS vs HttpOnly:** HttpOnly protects cookie confidentiality, but injected scripts may still act through the authenticated browser.
3. **Authentication vs authorization:** A valid identity does not mean permission to access every resource.
4. **JWT signature vs audience:** A valid signature doesn't mean the token is intended for the receiving API.
5. **HTTPS vs application security:** Encryption in transit doesn't prevent unsafe application logic.

**A strong senior interview answer always covers three things: the vulnerability, the protection layer, and the failure scenario.**
