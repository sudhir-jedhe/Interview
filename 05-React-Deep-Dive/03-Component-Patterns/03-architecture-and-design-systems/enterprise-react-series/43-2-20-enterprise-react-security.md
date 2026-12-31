# **2.20 – Enterprise React Security**

**XSS, CSRF, Authentication, Authorization, JWT, Secure Cookies, Content Security Policy, API Security, and Frontend Security Best Practices**

Security is one of the most important responsibilities when developing enterprise React applications, especially in banking, insurance, e-commerce, and financial planning systems.

A React application may handle sensitive information such as:

- Customer personal information.
- Login credentials.
- Account and investment details.
- Financial transactions.
- Insurance policies.
- Payment information.

A security vulnerability can expose customer information, allow unauthorized actions, or compromise the entire application.

For a senior React developer, the important question is:

> How do you protect a React application from common security attacks while ensuring that authentication, authorization, API communication, and sensitive data handling are implemented correctly?

Let's use a real-world banking application as our running example.

## **1. Authentication vs Authorization**

These are two different security concepts.

### **Authentication – Who are you?**

Authentication verifies the identity of a user.

Example:

A customer enters:

- Username.
- Password.
- Multi-factor authentication code.

The backend verifies the credentials and establishes an authenticated session.

### **Authorization – What are you allowed to do?**

Authorization determines what an authenticated user can access or perform.

Example:

A banking application has three roles:

| Role     | Permissions                           |
| -------- | ------------------------------------- |
| Customer | View own accounts and transactions    |
| Advisor  | View assigned customer portfolios     |
| Admin    | Manage users and system configuration |

Even after login, a customer must not be able to access an administrator's functionality.

### **Authentication vs Authorization**

| Authentication                         | Authorization                            |
| -------------------------------------- | ---------------------------------------- |
| Verifies identity                      | Checks permissions                       |
| Happens before authorization           | Happens after identity is established    |
| Login, password, MFA                   | Roles, permissions, policies             |
| Answers "Who are you?"                 | Answers "What can you access?"           |
| Usually establishes a session or token | Enforces access to resources and actions |

### **React implementation example**

```jsx
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

Role-based route protection:

```jsx
function RoleProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
```

Usage:

```jsx
<Route
  path="/admin"
  element={
    <RoleProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </RoleProtectedRoute>
  }
/>
```

Critical security rule

 Frontend route protection only controls the user interface. The backend must independently verify authorization on every protected API request. Never trust a role or permission supplied by the browser.

## **2. Cross-Site Scripting (XSS)**

XSS is a security vulnerability in which an attacker injects malicious JavaScript or HTML into a webpage that is viewed by another user.

The malicious script can execute in the context of the vulnerable website.

### **Real-world scenario**

Imagine a banking application that allows users to add comments to investment transactions.

A user submits this content:

```html
<script>alert("Your account is compromised");</script>
```

If the application renders the content as executable HTML, the script may run in another user's browser.

### **Types of XSS**

There are three commonly discussed types.

#### **A. Stored XSS**

Malicious content is saved on the server and later displayed to other users.

Example:

- Attacker submits malicious content in a customer comment.
- Backend stores the content.
- Another advisor opens the customer profile.
- The malicious script executes if the application renders it unsafely.

[Understanding Stored XSS in Depth - GeeksforGeeks](https://images.openai.com/static-rsc-4/gXlVzjyODMTd4EMsKx17hOVr0QkFVr5B70RPMR4NyzkxPcEorYf5kUu6JXf1O1SW0BYSq74a-0PVGc-XDrxNeMD1qOk19vEWM675Kk2vHN8rSs-jvtiLQLJqWYlnLmNpShxxjZFuUPZoeesnLwZbozYydse_sWzzD-2UTQx2eTA?purpose=inline)

[geeksforgeeks.org](https://www.geeksforgeeks.org/javascript/understanding-stored-xss-in-depth/?utm_source=chatgpt.com)

#### **B. Reflected XSS**

Malicious content comes from a request and is reflected in the server response or rendered page.

Example:

An application displays a search query from a URL without safely handling it.

```text
/search?query=malicious-content
```

If the query is inserted into an unsafe HTML context, it may execute as a script.

#### **C. DOM-Based XSS**

The vulnerability occurs in client-side JavaScript when untrusted data is passed to an unsafe DOM operation.

Example:

```js
const params = new URLSearchParams(window.location.search);

const message = params.get("message");

document.getElementById("result").innerHTML = message;
```

If `message` contains attacker-controlled HTML, it can create an XSS vulnerability.

### **How to prevent XSS in React**

**1. Use normal JSX interpolation**

React escapes strings inserted as text.

```js
function CustomerComment({ comment }) {
  return <p>{comment}</p>;
}
```

If `comment` contains HTML-like text, React displays it as text rather than executing it as HTML.

**2. Avoid dangerouslySetInnerHTML**

Unsafe example:

```js
function CustomerComment({ comment }) {
  return (
    <div dangerouslySetInnerHTML={{ __html: comment }} />
  );
}
```

This can create an XSS vulnerability if `comment` contains untrusted HTML.

If HTML rendering is a genuine requirement, sanitize it with a maintained HTML sanitizer such as DOMPurify.

```js
import DOMPurify from "dompurify";

function CustomerComment({ comment }) {
  const cleanHTML = DOMPurify.sanitize(comment);

  return (
    <div dangerouslySetInnerHTML={{ __html: cleanHTML }} />
  );
}
```

**3. Avoid unsafe DOM APIs**

Avoid inserting untrusted data using:

- `innerHTML`
- `outerHTML`
- `insertAdjacentHTML`
- `document.write`

Prefer safe DOM APIs and React rendering.

**4. Validate and sanitize inputs**

Client-side validation improves user experience, but server-side validation and context-aware output encoding are essential.

**5. Use Content Security Policy**

CSP provides another layer of protection against certain script injection attacks.

### **Important interview point**

React automatically escapes text rendered through JSX, but React does not make an application automatically XSS-proof.

Unsafe HTML rendering, unsafe DOM manipulation, dangerous URL schemes, third-party scripts, and other injection paths still require security controls.

## **3. Cross-Site Request Forgery (CSRF)**

CSRF is an attack in which a malicious website tricks an authenticated user's browser into sending an unwanted request to another website.

It is particularly relevant when an application uses automatically attached credentials, such as session cookies.

### **Real-world banking scenario**

Imagine a customer is logged into:

```text
https://bank.example.com
```

The browser has an authenticated session cookie.

The customer visits an attacker's website in another tab. That website attempts to make the browser submit a money-transfer request to the bank.

If the browser automatically attaches the customer's authentication cookie and the bank does not adequately protect the operation, the request might be accepted.

[Medium](https://images.openai.com/static-rsc-4/jeP9jEFrHn0UShd7OXz1MCaf9Vw1JvXFbhAAMnL95C4tIuQt5YI_pK8bkm_t36HFE6p8yeqdrbnfWVdeSH9Tvlt1U0Aj5WBqAWf4DdLgC68PNPxOdUhcHZzVF_03OtFiuZpwCGVqAUOCna090sO19ZkOWrdp0Vk3qUIHNoUOT64?purpose=inline)

[medium.com](https://medium.com/%40anukajinadasa7/cross-site-request-forgery-csrf-ebbb63b0fe95?utm_source=chatgpt.com)

### **How to prevent CSRF**

**1. CSRF token**

The server generates an unpredictable token associated with the user's session or request context.

The frontend sends the token with state-changing requests, and the backend verifies it.

Example:

```js
async function transferMoney(transferData, csrfToken) {
  const response = await fetch("/api/transfers", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken
    },
    body: JSON.stringify(transferData)
  });

  if (!response.ok) {
    throw new Error("Transfer request failed");
  }

  return response.json();
}
```

The backend must validate the token. Merely adding a header in React does not provide protection by itself.

**2. SameSite cookie attribute**

Cookies support the `SameSite` attribute.

| Value    | Behavior                                                                                       |
| -------- | ---------------------------------------------------------------------------------------------- |
| `Strict` | Cookie is generally withheld on cross-site requests                                            |
| `Lax`    | Cookie is withheld on most cross-site subrequests but allowed in certain top-level navigations |
| `None`   | Cookie can be sent in cross-site contexts; requires `Secure`                                   |

For many applications, `Lax` is a useful default, but the correct setting depends on the authentication flow and application architecture.

**3. Validate Origin and Referer**

For sensitive state-changing requests, the backend can validate the request's `Origin` header and, where appropriate, `Referer`.

**4. Avoid state-changing GET requests**

Use appropriate HTTP methods:

- GET – retrieve data.
- POST – create or perform an operation.
- PUT/PATCH – update data.
- DELETE – remove data.

A money transfer should never be triggered merely by visiting a URL.

### **Important: CSRF vs XSS**

| CSRF                                                               | XSS                                                         |
| ------------------------------------------------------------------ | ----------------------------------------------------------- |
| Tricks a browser into sending an unwanted authenticated request    | Executes attacker-controlled script in a vulnerable page    |
| Often exploits automatically attached cookies                      | Exploits unsafe handling of untrusted content               |
| CSRF tokens and SameSite cookies help                              | Output encoding, sanitization, and CSP help                 |
| Can occur without attacker JavaScript executing in the target site | Involves script or markup injection into the target context |

**Senior-level point:** XSS can undermine many CSRF defenses because an injected script running on the trusted origin may be able to read a CSRF token or perform authenticated actions. Preventing XSS remains essential even when CSRF protection is implemented.

## **4. JWT – JSON Web Token**

JWT is a compact token format commonly used to represent claims between systems.

It is often used in authentication architectures, but JWT itself is not an authentication system. The backend is responsible for issuing and validating tokens.

### **JWT structure**

A signed JWT typically contains three parts:

```text
Header.Payload.Signature
```

**Header**

Algorithm and token type

## **.**

**Payload**

Claims and metadata

## **.**

**Signature**

Integrity verification

Conceptual structure of a signed JWT.

### **Example JWT payload**

```json
{
  "sub": "customer-123",
  "role": "customer",
  "iat": 1790000000,
  "exp": 1790003600,
  "iss": "https://auth.example.com",
  "aud": "banking-api"
}
```

Common claims:

| Claim | Meaning                    |
| ----- | -------------------------- |
| `sub` | Subject or user identifier |
| `iat` | Issued-at time             |
| `exp` | Expiration time            |
| `iss` | Issuer                     |
| `aud` | Intended audience          |
| `nbf` | Not-before time            |

### **How JWT authentication works**

1. **User logs in**

   React sends credentials to the authentication endpoint over HTTPS.
2. **Backend validates credentials**

   The server verifies the user and authentication requirements.
3. **Backend issues tokens or establishes a session**

   It may issue a short-lived access token and a refresh token, or create a server-side session.
4. **Browser stores authentication credentials**

   The application follows the chosen secure cookie or token-storage strategy.
5. **Frontend makes authenticated API requests**

   The credential is sent using the configured authentication mechanism.
6. **Backend validates each request**

   It verifies token integrity, expiry, issuer, audience, and authorization.

### **Important: JWT is not encrypted by default**

A typical signed JWT is encoded, not encrypted.

Anyone who obtains the token can generally decode its header and payload.

Therefore:

- Never put passwords in a JWT.
- Avoid sensitive personal or financial data in its payload.
- Use HTTPS.
- Validate signatures and claims on the backend.
- Use an explicit algorithm allowlist.
- Validate `iss`, `aud`, `exp`, and other relevant claims.
- Do not trust decoded claims in the frontend as proof of authorization.

### **Access token vs Refresh token**

| Access token                  | Refresh token                                               |
| ----------------------------- | ----------------------------------------------------------- |
| Used to access protected APIs | Used to obtain a new access token                           |
| Usually short-lived           | Usually longer-lived                                        |
| Sent with API requests        | Sent only to the refresh endpoint                           |
| Limited scope and lifetime    | Requires strong protection and rotation/revocation strategy |

### **Example: Sending a bearer token**

```js
async function getCustomerProfile(accessToken) {
  const response = await fetch("/api/customer/profile", {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error("Unable to fetch customer profile");
  }

  return response.json();
}
```

This example assumes the application already has a securely obtained access token. It does not recommend storing that token in browser local storage.

## **5. Secure Cookies**

Cookies are commonly used to maintain authenticated sessions.

For browser-based enterprise applications, an `HttpOnly`, `Secure`, appropriately configured `SameSite` cookie is often a good choice for session credentials.

### **Important cookie attributes**

| Attribute             | Purpose                                               |
| --------------------- | ----------------------------------------------------- |
| `HttpOnly`            | Prevents JavaScript from reading the cookie           |
| `Secure`              | Sends the cookie only over secure HTTPS connections   |
| `SameSite`            | Controls when cookies are sent in cross-site contexts |
| `Path`                | Limits the URL paths for which the cookie is sent     |
| `Domain`              | Controls the cookie's domain scope                    |
| `Max-Age` / `Expires` | Controls cookie lifetime                              |

### **Example: Secure session cookie**

A backend might send:

```text
Set-Cookie: __Host-session=opaque-session-id; Path=/; Secure; HttpOnly; SameSite=Lax
```

The `__Host-` prefix requires the cookie to be Secure, have `Path=/`, and omit the Domain attribute in supporting browsers.

The value should be a strong, unpredictable session identifier, not a password or sensitive customer information.

### **Why HttpOnly is important**

Consider:

```js
document.cookie
```

JavaScript cannot read an `HttpOnly` cookie.

This reduces the ability of injected JavaScript to steal the session cookie directly.

However, remember:

**HttpOnly does not prevent XSS from performing actions using the user's authenticated browser session.** An injected script may still make requests to the application even though it cannot read the cookie.

### **localStorage vs sessionStorage vs HttpOnly cookie**

| Storage         | JavaScript accessible? | Persists after tab closes? | Security consideration                        |
| --------------- | ---------------------- | -------------------------- | --------------------------------------------- |
| localStorage    | Yes                    | Yes                        | XSS can read stored tokens                    |
| sessionStorage  | Yes                    | Usually no                 | XSS can read stored tokens                    |
| HttpOnly cookie | No                     | Depends on cookie lifetime | Browser automatically sends it; consider CSRF |

### **Which approach should an enterprise React application use?**

For many first-party browser applications, a strong architecture is:

1. Keep session credentials in appropriately configured HttpOnly cookies.
2. Enforce authentication on the backend.
3. Implement CSRF protection for cookie-authenticated state-changing requests.
4. Use short session lifetimes appropriate to the risk.
5. Rotate session identifiers after login and privilege changes.
6. Invalidate sessions during logout and security-sensitive events.

For OAuth/OIDC browser flows, use a well-designed authorization-code flow with PKCE and a suitable token-handling architecture.

There is no universal storage choice for every architecture. A bearer-token architecture may be appropriate in some systems, but long-lived tokens accessible to JavaScript increase the impact of XSS.

## **6. Content Security Policy (CSP)**

Content Security Policy is a browser security mechanism that allows a website to control which sources are permitted to load or execute resources.

It helps reduce the impact of certain XSS attacks and other content injection vulnerabilities.

### **Real-world scenario**

Suppose an attacker injects a script into a banking application's webpage.

Without an effective CSP, the browser might execute scripts from untrusted sources, depending on the injection point.

With a correctly configured CSP, the browser can restrict script execution to approved sources or scripts carrying valid nonces or hashes.

### **Example CSP header**

```text
Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-randomValue'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
```

### **Understanding CSP directives**

| Directive         | Purpose                                                   |
| ----------------- | --------------------------------------------------------- |
| `default-src`     | Default resource policy                                   |
| `script-src`      | Allowed JavaScript sources                                |
| `style-src`       | Allowed stylesheet sources                                |
| `img-src`         | Allowed image sources                                     |
| `font-src`        | Allowed font sources                                      |
| `connect-src`     | Allowed API, WebSocket, and other connection destinations |
| `object-src`      | Controls plugin-based content                             |
| `base-uri`        | Restricts base URL changes                                |
| `frame-ancestors` | Controls which sites can embed the page                   |
| `form-action`     | Restricts form submission destinations                    |

### **Example: Restrict external scripts**

```text
Content-Security-Policy: script-src 'self'
```

This restricts scripts to the same origin, subject to the other CSP rules and browser behavior.

### **Nonce-based CSP**

A nonce is a cryptographically unpredictable value generated for a particular response.

The server includes it in the CSP header and on approved script elements.

For example:

```text
Content-Security-Policy: script-src 'self' 'nonce-abc123'
```

Approved script:

```html
<script nonce="abc123">
  console.log("Approved script");
</script>
```

The nonce must be generated securely and be unique per response. The example value is illustrative, not a production nonce.

### **Report-only mode**

You can initially test a policy without blocking resources:

```text
Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self'
```

The browser reports violations rather than enforcing the policy.

This helps teams identify required scripts and resources before switching to enforcement.

### **Important CSP interview points**

- Prefer CSP delivered through an HTTP response header.
- Avoid broad policies such as `script-src *`.
- Avoid `'unsafe-inline'` and `'unsafe-eval'` where possible.
- Use nonces or hashes when inline scripts are genuinely required.
- Test policies before enforcing them.
- CSP is defense in depth, not a replacement for safe coding and output encoding.

## **7. API Security**

Frontend security is only one part of application security. The backend must independently protect every API endpoint.

### **Real-world scenario: IDOR vulnerability**

Suppose a customer can access their profile through:

```text
GET /api/customers/1001
```

The frontend displays the customer's own ID.

An attacker changes the URL:

```text
GET /api/customers/1002
```

If the backend checks only whether the user is logged in, the attacker might access another customer's information.

This is an example of an **Insecure Direct Object Reference (IDOR)**, commonly discussed as a form of broken object-level authorization.

### **Correct approach**

The backend must verify whether the authenticated user is allowed to access the requested resource.

Conceptually:

```js
async function getCustomerProfile(req, res) {
  const customerId = req.params.customerId;

  const customer = await customerRepository.findById(customerId);

  if (!customer) {
    return res.status(404).json({
      message: "Customer not found"
    });
  }

  const allowed = await authorizationService.canViewCustomer(
    req.user,
    customer
  );

  if (!allowed) {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  return res.json(customer);
}
```

This is illustrative backend logic. The actual authorization policy must reflect the application's business requirements.

### **Important API security practices**

| Security practice         | Purpose                               |
| ------------------------- | ------------------------------------- |
| HTTPS                     | Protect data in transit               |
| Server-side authorization | Prevent unauthorized access           |
| Input validation          | Reject invalid or unexpected input    |
| Output encoding           | Prevent injection vulnerabilities     |
| Rate limiting             | Reduce abuse and brute-force attempts |
| Request size limits       | Prevent oversized payload abuse       |
| Secure error handling     | Avoid exposing internal details       |
| Audit logging             | Track security-sensitive activity     |
| Token validation          | Verify authentication credentials     |
| API versioning            | Manage changes safely                 |

### **Validate API responses**

React should also handle unexpected responses safely.

```js
async function getInvestments() {
  const response = await fetch("/api/investments", {
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve investments");
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid investment response");
  }

  return data;
}
```

Client-side validation protects the application from unexpected data shapes, but it is not a replacement for backend validation.

### **CORS – Cross-Origin Resource Sharing**

CORS is a browser mechanism that controls whether frontend JavaScript from one origin can access responses from another origin.

Example:

```text
Frontend: https://app.example.com
Backend:  https://api.example.com
```

The backend must configure an appropriate CORS policy.

For a cookie-based frontend:

```text
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
```

The frontend request:

```text
fetch("https://api.example.com/profile", {
  credentials: "include"
});
```

Important rules:

- A credentialed CORS response cannot use `Access-Control-Allow-Origin: *`.
- The server must allow the required request headers and methods.
- Cross-site cookies may also require `SameSite=None; Secure`.
- Browser third-party-cookie restrictions may affect cross-site cookie architectures.

Interview trap

 CORS is not authentication or authorization. It does not prevent attackers from directly calling your backend using tools or their own servers. The backend must enforce access control independently.

## **8. Frontend Security Best Practices**

For a senior React developer, security is not limited to preventing XSS and CSRF. It involves the entire frontend development lifecycle.

### **A. Never expose secrets in frontend code**

Incorrect:

```js
const API_SECRET = "my-super-secret-key";
```

Anything bundled into frontend JavaScript can be inspected by users.

Even environment variables such as:

```text
import.meta.env.VITE_API_KEY
```

are not secret if they are exposed to client-side code.

Use frontend environment variables for public configuration only. Keep private credentials on the server.

### **B. Validate user input**

Example:

```jsx
function InvestmentForm() {
  const [amount, setAmount] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      alert("Enter a valid investment amount");
      return;
    }

    console.log("Valid amount:", value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}
```

This is for user experience. The backend must independently validate the amount, currency, account ownership, and transaction rules.

### **C. Validate URLs before navigation**

Avoid blindly redirecting users to arbitrary URLs supplied through query parameters.

Potentially unsafe:

```js
window.location.href = searchParams.get("redirect");
```

A safer approach is to allow only known destinations:

```js
const allowedPaths = [
  "/dashboard",
  "/profile",
  "/investments"
];

function safeRedirect(path) {
  if (allowedPaths.includes(path)) {
    window.location.assign(path);
  } else {
    window.location.assign("/dashboard");
  }
}
```

For external links, validate allowed origins and schemes. Be particularly careful with `javascript:` URLs.

### **D. Use secure logout**

Logging out should invalidate the server-side session or refresh-token family, not just remove a React state value.

```js
async function logout() {
  const response = await fetch("/api/logout", {
    method: "POST",
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("Logout failed");
  }

  window.location.assign("/login");
}
```

The backend should invalidate the session and expire its cookie. For cookie-authenticated systems, logout is a state-changing operation and should receive the appropriate CSRF protection.

### **E. Avoid sensitive information in URLs**

Avoid:

```text
/profile?password=secret123
```

URLs may be recorded in browser history, server logs, analytics systems, and referrer information.

Use secure request bodies for sensitive operations and avoid exposing sensitive values in logs.

### **F. Handle errors securely**

Incorrect:

```js
catch (error) {
  alert(error.stack);
}
```

This can expose internal implementation details.

Better:

```js
catch (error) {
  console.error("Profile request failed", error);

  setError("Unable to load your profile. Please try again.");
}
```

In production, send appropriately redacted diagnostic information to a secure monitoring system.

### **G. Protect dependencies**

- Regularly audit dependencies.
- Remove unused packages.
- Update vulnerable libraries.
- Use lockfiles.
- Review package installation and supply-chain risks.
- Avoid loading untrusted third-party scripts.

Useful commands:

```bash
npm audit
npm outdated
```

Review audit findings before applying fixes, especially where major version upgrades may introduce breaking changes.

## **9. Complete Enterprise React Security Architecture**

Here is how the security layers work together in a banking application.

**React Frontend**

Safe rendering, input validation, route guards, UI permissions

**Secure Browser Communication**

HTTPS, secure cookies, CSRF protection, CSP

**Backend Authentication and Authorization**

Session or token validation, roles, permissions, resource ownership

**Secure API and Business Logic**

Validation, rate limiting, audit logs, transaction rules

**Database and Protected Resources**

Access controls, encryption, backups, data protection

The frontend contributes important security controls, but the backend and infrastructure enforce the actual security boundaries.

## **10. Common Security Headers**

Security headers are configured primarily by the backend, web server, reverse proxy, or CDN—not by React components.

| Header                            | Purpose                                         |
| --------------------------------- | ----------------------------------------------- |
| `Content-Security-Policy`         | Restricts resource loading and script execution |
| `Strict-Transport-Security`       | Enforces HTTPS                                  |
| `X-Content-Type-Options: nosniff` | Prevents MIME-type sniffing                     |
| `Referrer-Policy`                 | Controls referrer information                   |
| `frame-ancestors` in CSP          | Controls embedding by other websites            |
| `Permissions-Policy`              | Controls access to selected browser features    |

Example:

```text
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
```

HSTS should be enabled only after confirming HTTPS is correctly configured for the relevant domains and subdomains.

## **11. Real-World Enterprise Security Interview Scenario**

**Scenario:** You are developing a banking application in React. Customers can log in, view account balances, transfer money, and download account statements.

The interviewer asks:

*How would you secure this application?*

### **My approach**

| Area                  | Security implementation                                                |
| --------------------- | ---------------------------------------------------------------------- |
| Authentication        | Secure login, session management, MFA where required                   |
| Authorization         | Backend role and resource-level permissions                            |
| XSS                   | Safe JSX rendering, sanitization of permitted HTML, CSP                |
| CSRF                  | CSRF tokens, SameSite cookies, Origin validation                       |
| Token management      | Secure session or carefully designed access/refresh-token architecture |
| Cookies               | HttpOnly, Secure, appropriate SameSite                                 |
| API security          | HTTPS, validation, authorization, rate limiting                        |
| Sensitive information | Avoid exposing secrets and sensitive data in browser storage           |
| Transaction security  | Backend validation, transaction authorization and audit logging        |
| Error handling        | Generic user-facing errors without leaking internal details            |
| Dependency security   | Regular vulnerability audits and dependency updates                    |

### **Money transfer security example**

Consider a transfer request:

```js
async function transferMoney(transferData, csrfToken) {
  const response = await fetch("/api/transfers", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken
    },
    body: JSON.stringify(transferData)
  });

  if (!response.ok) {
    throw new Error("Transfer could not be completed");
  }

  return response.json();
}
```

The backend must independently:

1. Authenticate the customer.
2. Verify that the customer owns or is authorized to use the source account.
3. Validate the destination account.
4. Validate the amount and transaction limits.
5. Verify CSRF protection when applicable.
6. Enforce transaction authorization and any required MFA or step-up authentication.
7. Prevent duplicate processing using appropriate idempotency controls.
8. Record the transaction in an audit trail.

**Important:** Hiding the transfer button in React is not a security control. The backend must enforce all transaction rules.

## **12. Senior React Developer Interview Questions and Answers**

### **Q1. What is the difference between authentication and authorization?**

**Answer:** Authentication verifies the user's identity, whereas authorization determines what resources and operations the authenticated user is permitted to access. In React, I can implement route guards for the user experience, but actual authorization must always be enforced by the backend.

### **Q2. What is XSS, and how do you prevent it in React?**

**Answer:** XSS occurs when attacker-controlled content is executed as script in a vulnerable webpage. React escapes text rendered through JSX by default. I avoid unsafe HTML rendering, sanitize permitted HTML with a trusted sanitizer, validate URLs, and implement CSP as an additional security layer.

### **Q3. What is CSRF?**

**Answer:** CSRF tricks an authenticated browser into sending an unwanted request to another application. I protect cookie-based authentication using CSRF tokens, SameSite cookie settings, Origin validation, and appropriate HTTP methods.

### **Q4. What is the difference between stored, reflected, and DOM-based XSS?**

**Answer:** Stored XSS involves malicious content saved and later displayed. Reflected XSS involves malicious input reflected into a response. DOM-based XSS occurs when client-side JavaScript processes untrusted data through unsafe DOM operations.

### **Q5. What is JWT?**

**Answer:** JWT stands for JSON Web Token. It is a compact token format containing a header, payload, and signature in a typical signed-token implementation. It is commonly used to carry authentication claims, but the backend must validate its signature, expiry, issuer, audience, and permissions.

### **Q6. Is JWT encrypted?**

**Answer:** No, a typical signed JWT is not encrypted. Its payload is Base64URL-encoded and can be decoded. The signature protects integrity, not confidentiality. Sensitive information should not be placed in its payload.

### **Q7. Where should JWT tokens be stored in React?**

**Answer:** For many first-party browser applications, I prefer a backend-managed session using an HttpOnly, Secure cookie with an appropriate SameSite setting. If a token-based architecture is required, I carefully evaluate the storage and refresh-token strategy. I avoid keeping long-lived credentials in localStorage because JavaScript can access them.

### **Q8. What is the difference between HttpOnly and Secure cookies?**

**Answer:** HttpOnly prevents JavaScript from reading the cookie, which reduces direct cookie theft through XSS. Secure ensures that the cookie is sent only over HTTPS connections. They address different risks and are commonly used together.

### **Q9. What is the difference between CORS and CSRF?**

**Answer:** CORS controls whether browser JavaScript from one origin can access responses from another origin. CSRF is an attack that tricks a browser into making unwanted authenticated requests. CORS is not a replacement for CSRF protection or backend authorization.

### **Q10. What is Content Security Policy?**

**Answer:** CSP is a browser security mechanism that restricts which resources can be loaded or executed. It helps mitigate certain XSS attacks by restricting script sources and allowing trusted scripts through nonces or hashes.

### **Q11. How do you protect React routes?**

**Answer:** I implement protected route components that check authentication and optionally user permissions. However, I always enforce access control at the backend because frontend checks can be bypassed.

### **Q12. How do you prevent IDOR vulnerabilities?**

**Answer:** The backend must validate resource ownership or permissions for every requested resource. I never rely on a customer ID, account ID, or role coming from the frontend as proof of access.

### **Q13. Can HttpOnly cookies completely prevent XSS?**

**Answer:** No. They prevent JavaScript from reading the cookie directly, but injected scripts may still perform authenticated actions through the user's browser. We must also prevent XSS through safe rendering, sanitization, and CSP.

### **Q14. How do you secure API calls from React?**

**Answer:** I use HTTPS, an appropriate session or token mechanism, safe request handling, CSRF protection when required, and proper error handling. I also ensure that authorization, input validation, and rate limiting are enforced by the backend.

### **Q15. How would you secure a React application in production?**

**Answer:** I would implement secure authentication, backend authorization, safe rendering, CSP, secure cookies, CSRF protection, HTTPS, dependency auditing, secure error handling, and monitoring. I would also review the complete deployment configuration and test security-sensitive workflows.

## **13. Two-Minute Interview-Ready Answer**

In enterprise React applications, I consider security at multiple levels, including frontend rendering, authentication, authorization, API communication, and browser security.

For XSS prevention, I rely on React's default escaping, avoid unsafe HTML rendering, sanitize HTML when necessary, and use Content Security Policy as an additional protection.

For CSRF, especially when using cookie-based authentication, I consider CSRF tokens, SameSite cookie attributes, and Origin validation.

For authentication, I prefer a secure session or an appropriately designed token-based architecture. Where cookies are used for session credentials, I configure HttpOnly, Secure, and suitable SameSite attributes.

I clearly separate authentication from authorization. React protected routes improve the user experience, but actual role-based and resource-level authorization must be enforced by the backend.

I also ensure API communication uses HTTPS, validate inputs on both frontend and backend, avoid exposing secrets in frontend bundles, and follow secure error-handling practices.

Finally, I regularly review dependencies, security headers, authentication flows, and sensitive user journeys. For financial applications, I pay particular attention to transaction authorization, account ownership, and audit logging.

## **14. Quick Security Revision Notes**

| Concept        | Key takeaway                                   |
| -------------- | ---------------------------------------------- |
| Authentication | Verify user identity                           |
| Authorization  | Verify permissions                             |
| XSS            | Prevent unsafe script injection                |
| Stored XSS     | Malicious content persisted                    |
| Reflected XSS  | Malicious input reflected in response          |
| DOM XSS        | Unsafe client-side DOM handling                |
| CSRF           | Prevent unwanted authenticated requests        |
| JWT            | Signed token format, not necessarily encrypted |
| Access token   | Used to access protected APIs                  |
| Refresh token  | Used to obtain new access tokens               |
| HttpOnly       | JavaScript cannot read cookie                  |
| Secure         | Cookie sent only over HTTPS                    |
| SameSite       | Controls cross-site cookie behavior            |
| CSP            | Restricts resource loading and execution       |
| CORS           | Controls browser cross-origin response access  |
| IDOR           | Prevent unauthorized resource access           |
| HTTPS          | Protects data in transit                       |
| Rate limiting  | Helps control abusive request volume           |

## **15. Test Your Understanding**

**React Security Quiz**

5/5 answered

**1. React automatically protects against which common XSS scenario?**

Every possible XSS attack

Text interpolation through JSX

Unsafe dangerouslySetInnerHTML usage

All third-party scripts

**Correct answer: Text interpolation through JSX**

React escapes text rendered through normal JSX interpolation. Unsafe HTML and DOM operations still need protection.

**2. What is the primary purpose of an HttpOnly cookie?**

Encrypt the cookie value

Prevent JavaScript from reading it

Prevent every CSRF attack

Replace HTTPS

**Correct**

HttpOnly restricts JavaScript access to the cookie. It does not eliminate XSS or CSRF.

**3. Which attack tricks an authenticated browser into making an unwanted request?**

CSRF

SQL injection

Bundle injection

Clickjacking only

**Correct answer: CSRF**

CSRF exploits the browser's authenticated request behavior.

**4. Is a typical signed JWT payload encrypted?**

Yes, always

Only when stored in localStorage

No, it is generally readable after decoding

Only in React applications

**Correct**

A signed JWT provides integrity, not confidentiality. Its claims should not contain secrets.

**5. Where must account ownership and authorization be enforced?**

Only in React routes

Only in CSS

On the backend for every protected operation

Only in localStorage

**Correct answer: On the backend for every protected operation**

Frontend checks can be bypassed. The backend must enforce resource-level authorization.

