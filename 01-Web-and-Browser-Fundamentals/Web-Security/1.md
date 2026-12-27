# **Web Security: XSS, Cookies, CSRF and Content Security Policy**

These are important topics for a Senior React Developer interview, especially when building banking, insurance or financial applications.

First, understand how they are connected:

| Security concept | What does it protect against?                                   |
| ---------------- | --------------------------------------------------------------- |
| XSS              | Malicious JavaScript executing in a user's browser              |
| Cookies          | Securely managing browser-based sessions                        |
| CSRF             | Unauthorized requests made using a user's authenticated session |
| CSP              | Restricting which resources and scripts the browser can execute |

Let's understand each with real-world examples.

# **1. XSS (Cross-Site Scripting)**

**Definition:** XSS is a security vulnerability where an attacker injects malicious JavaScript into a trusted website, and that script executes in another user's browser.

### **Real-world example**

Imagine a banking application has a comment section.

A user enters:

```html
<script>
  alert("Your account is hacked!");
</script>
```

If the application directly renders this input as HTML, the browser may execute the script.

**How XSS happens**

1. Attacker submits malicious JavaScript.
2. Application stores or reflects the input without safe handling.
3. Victim opens the affected page.
4. Browser executes the malicious script.

Security risk

Attacker may steal accessible data, perform actions as the user or manipulate the page.

### **Types of XSS**

| Type          | Explanation                                                                   |
| ------------- | ----------------------------------------------------------------------------- |
| Stored XSS    | Malicious script is saved in the database and served to users.                |
| Reflected XSS | Malicious input is reflected in an immediate server response.                 |
| DOM-based XSS | Client-side JavaScript handles untrusted input unsafely and modifies the DOM. |

### **How to prevent XSS in React?**

React escapes text values by default.

**Safe approach:**

```typescript
function Comment({ comment }) {
  return <div>{comment}</div>;
}
```

React renders the input as text rather than interpreting it as HTML.

**Unsafe approach:**

```typescript
function Comment({ comment }) {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: comment
      }}
    />
  );
}
```

If `comment` contains malicious HTML, this can introduce XSS.

If HTML rendering is genuinely required, sanitize it using a trusted HTML sanitizer such as DOMPurify.

```typescript
import DOMPurify from "dompurify";

function Comment({ comment }) {
  const safeHTML = DOMPurify.sanitize(comment);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: safeHTML
      }}
    />
  );
}
```

Other prevention techniques:

- Validate and sanitize untrusted input appropriately.
- Avoid `eval()` and unsafe DOM manipulation.
- Use secure cookie settings.
- Implement Content Security Policy.
- Keep dependencies updated.

# **2. Cookies — Why do we need them?**

A cookie is a small piece of data stored by the browser and associated with a website.

The important thing to understand is that **HTTP is stateless**.

For example:

1. User logs in.
2. Server validates credentials.
3. Server creates an authenticated session.
4. Browser receives a session cookie.
5. Browser automatically sends that cookie with subsequent matching requests.
6. Server identifies the authenticated user using the session.

[Session-Cookie Authentication](https://images.openai.com/static-rsc-4/mJh7_opf9cna-5Twsfx5eg6PZ1Maak3iU8v8eM62c5IOILuvztQhB94DohaHPAyRnEigLY3PBURx1XcEEOyGVG2GQE5Bril5OCH3DlGUhD348hR-1UsA6L8zmXmIgbBOyXUnBOJjtGBlyc8yhp3GpNE6WZaq9G2NQQ-PYopmp2M?purpose=inline)

[notes.yxy.ninja](https://notes.yxy.ninja/Security/Authentication/Session-Cookie-Authentication?utm_source=chatgpt.com)

### **Example**

Server sends:

```http
Set-Cookie: sessionId=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

Browser automatically sends:

```http
Cookie: sessionId=abc123
```

### **Why use HttpOnly cookies?**

This is particularly important for XSS prevention.

Consider two approaches:

| Storage         | Can JavaScript read it? | XSS risk                                    |
| --------------- | ----------------------- | ------------------------------------------- |
| localStorage    | Yes                     | Malicious scripts can read stored tokens.   |
| sessionStorage  | Yes                     | Malicious scripts can read stored tokens.   |
| HttpOnly cookie | No                      | JavaScript cannot directly read the cookie. |

For example:

```javascript
localStorage.getItem("token");
```

JavaScript can access this token.

But with an HttpOnly cookie:

```javascript
document.cookie;
```

JavaScript cannot read that cookie.

**Important:** HttpOnly cookies reduce token theft through JavaScript, but they do not prevent XSS itself. An injected script may still make authenticated requests from the victim's browser.

### **Important cookie attributes**

| Attribute         | Purpose                                               |
| ----------------- | ----------------------------------------------------- |
| HttpOnly          | Prevents JavaScript access to the cookie.             |
| Secure            | Sends the cookie only over HTTPS.                     |
| SameSite          | Controls cross-site cookie sending.                   |
| Expires / Max-Age | Controls cookie lifetime.                             |
| Path              | Restricts the request paths where the cookie is sent. |
| Domain            | Controls the cookie's domain scope.                   |

# **3. CSRF (Cross-Site Request Forgery)**

**Definition:** CSRF is an attack where an attacker tricks an authenticated user's browser into sending an unwanted request to a website where the user is already logged in.

### **Real-world banking example**

Imagine:

- You are logged in to your banking application.
- Your browser has a valid authentication cookie.
- You visit a malicious website in another tab.
- That website tries to submit a money-transfer request to your bank.

If the browser sends your bank's authentication cookie with that request and the bank does not properly protect the endpoint, the request may be accepted.

**How CSRF happens**

1. User logs in to the banking application.
2. Browser stores the authentication cookie.
3. User visits an attacker's website.
4. Attacker's website triggers a request to the banking application.
5. Browser may automatically attach the authentication cookie.
6. Banking server receives the request.

Potential unauthorized action

### **Why are cookies related to CSRF?**

Because browsers automatically attach matching cookies to requests.

This is convenient for authentication, but it also creates a CSRF risk.

### **How to prevent CSRF?**

**1. SameSite cookie attribute**

```http
Set-Cookie: sessionId=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

SameSite controls when cookies are sent with cross-site requests.

| Value  | Behavior                                                                                                |
| ------ | ------------------------------------------------------------------------------------------------------- |
| Strict | Cookie is generally not sent on cross-site requests.                                                    |
| Lax    | Cookie is sent in certain top-level cross-site navigations, but generally not cross-site POST requests. |
| None   | Cookie can be sent cross-site; requires Secure.                                                         |

**2. CSRF token**

The server generates a unique token and the application includes it in state-changing requests.

Example:

```http
POST /api/transfer
Content-Type: application/json
X-CSRF-Token: unique-token-value
```

The server validates the token before processing the request.

**3. Validate Origin / Referer**

The backend can validate the request's Origin header against trusted origins.

**4. Avoid state-changing GET requests**

Do not perform transactions, delete records or update account details through GET requests.

### **CSRF vs XSS**

| XSS                                                                | CSRF                                                          |
| ------------------------------------------------------------------ | ------------------------------------------------------------- |
| Attacker executes malicious script in a trusted website's context. | Attacker tricks the browser into sending an unwanted request. |
| Targets the browser's execution context.                           | Exploits automatically attached authentication credentials.   |
| Can steal accessible data and perform actions.                     | Can perform actions using the victim's session.               |
| Prevent using output encoding, sanitization and CSP.               | Prevent using SameSite, CSRF tokens and Origin validation.    |

**Important interview point:** CSRF tokens do not generally solve XSS. If an attacker can execute JavaScript in your application, they may be able to access a CSRF token exposed to that application.

# **4. Content Security Policy (CSP)**

**Definition:** Content Security Policy is a browser security mechanism that controls which sources are allowed to load or execute resources on a website.

It helps protect against XSS and other injection attacks.

### **Real-world example**

Suppose your banking application loads scripts from:

- Your own application domain.
- A trusted payment provider.
- An attacker-controlled domain.

You want to allow scripts only from trusted sources.

CSP helps enforce this restriction.

### **Example CSP header**

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' https://trusted-cdn.com;
  style-src 'self';
  img-src 'self' https: data:;
  connect-src 'self' https://api.bank.com;
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none';
```

### **What do these directives mean?**

| Directive         | Purpose                                                    |
| ----------------- | ---------------------------------------------------------- |
| `default-src`     | Default resource loading policy.                           |
| `script-src`      | Controls JavaScript sources.                               |
| `style-src`       | Controls CSS sources.                                      |
| `img-src`         | Controls image sources.                                    |
| `connect-src`     | Controls fetch, XMLHttpRequest and WebSocket destinations. |
| `object-src`      | Controls plugins such as embedded objects.                 |
| `base-uri`        | Restricts the document's base URL.                         |
| `frame-ancestors` | Controls which sites can embed your application in frames. |

### **How does CSP prevent XSS?**

Suppose an attacker injects:

```html
<script src="https://attacker.com/malicious.js"></script>
```

If your CSP only allows scripts from your own domain and trusted CDN, the browser blocks the attacker's script.

**CSP execution decision**

**Script from trusted source**

Allowed

**Script from attacker.com**

Blocked

### **Nonce-based CSP**

For applications that need specific inline scripts, a nonce can be used.

Server generates a unique unpredictable nonce for each response.

```http
Content-Security-Policy:
  script-src 'self' 'nonce-randomValue123';
```

HTML:

```html
<script nonce="randomValue123">
  console.log("Trusted script");
</script>
```

The browser executes inline scripts only when their nonce matches the policy.

In production, use a securely generated per-response nonce and apply it consistently. Avoid relying on `'unsafe-inline'` because it weakens CSP protection.

### **Report-only mode**

Before enforcing CSP, you can test it using:

```http
Content-Security-Policy-Report-Only:
  default-src 'self';
  script-src 'self';
```

This reports policy violations without blocking resources. It is useful when introducing CSP into an existing React application.

# **5. How these four concepts work together**

Consider a banking application with login, account details and money transfers.

**React Banking Application**

Login, dashboard and transactions

**XSS Protection**

Safe rendering and sanitization

**CSP**

Restrict script sources

**Secure Cookies**

HttpOnly, Secure, SameSite

**CSRF Protection**

Tokens and Origin validation

**Backend Security**

Authentication, authorization and request validation

## **6. Senior React interview scenario**

**Interviewer:** You are developing a banking application. How would you protect it against XSS, CSRF and other browser security attacks?

A good answer:

In my React application, I would follow multiple layers of security.

1. For XSS prevention, I would rely on React's default escaping, avoid unsafe HTML rendering and sanitize user-generated HTML using a trusted library such as DOMPurify.
2. For authentication, I would prefer server-managed sessions using HttpOnly, Secure and appropriately configured SameSite cookies rather than storing sensitive authentication tokens in localStorage.
3. For CSRF protection, I would use SameSite cookies, CSRF tokens where appropriate and validate the Origin header on state-changing requests.
4. I would configure Content Security Policy to restrict JavaScript, stylesheets, images and API connections to trusted sources.
5. On the backend, I would independently validate authentication, authorization, input and business rules because frontend security checks can be bypassed.

I would also enforce HTTPS, implement appropriate session expiration and keep third-party dependencies updated.

My approach would be defense in depth rather than depending on a single security mechanism.

## **7. Quick interview revision**

| Question                     | One-line answer                                                         |
| ---------------------------- | ----------------------------------------------------------------------- |
| What is XSS?                 | Injecting malicious scripts into a trusted website.                     |
| What is CSRF?                | Tricking an authenticated browser into making an unwanted request.      |
| Why HttpOnly?                | Prevents JavaScript from reading the cookie.                            |
| Why Secure?                  | Sends cookies only over HTTPS.                                          |
| Why SameSite?                | Controls cookie sending in cross-site contexts.                         |
| Does HttpOnly prevent XSS?   | No, it limits cookie theft through JavaScript.                          |
| Does CSP prevent all XSS?    | No, it is an additional defense layer.                                  |
| What is a CSRF token?        | A secret or unpredictable token validated with state-changing requests. |
| What is CSP?                 | A browser policy restricting resource sources and execution.            |
| Can React alone prevent XSS? | No, unsafe HTML and DOM APIs can still introduce vulnerabilities.       |

**My recommendation for your senior interview:** Pay special attention to the difference between XSS and CSRF, why HttpOnly cookies are useful, and why SameSite cookies alone may not be sufficient for every CSRF scenario. These are common follow-up questions.
