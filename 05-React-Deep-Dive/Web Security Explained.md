# **Web Security Explained – Parts 1, 2, 3 and 4 (Detailed Senior Developer Guide)**

This series covers the complete authentication journey in a React + Node.js application, from entering login credentials to protecting authentication tokens against browser-based attacks.

We'll use a financial dashboard as an example, where users can log in, view transactions, and access their account information.

# **Part 1 – What actually happens after you click Login?**

## **1. Understanding the authentication flow**

When a user clicks Login, several things happen behind the scenes.

**1. React Login Form**

User enters email and password

**2. HTTPS Request**

POST /api/auth/login

**3. Node.js Authentication API**

Validate input and find account

**4. Password Verification**

Compare submitted password with stored password hash

**5. Create Authentication Session**

Generate access token and refresh token, or establish a server-side session

**6. User Authenticated**

React navigates to the dashboard

## **2. Step 1: React sends login credentials**

Example React component:

```javascript
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Invalid credentials");
      }

      window.location.href = "/dashboard";
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />

      <button type="submit">Login</button>
    </form>
  );
}
```

Here:

- `POST` sends credentials to the backend.
- `Content-Type` identifies the request body format.
- `credentials: "include"` allows cookies to be sent and received in supported cross-origin cookie scenarios.
- HTTPS protects the credentials during transmission.

**Important:** HTTPS does not encrypt your password before JavaScript sends it. TLS encrypts the HTTP communication between the browser and server.

## **3. Step 2: Backend verifies credentials**

The server receives the login request.

Example using Node.js, Express and bcrypt:

```javascript
import bcrypt from "bcrypt";

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await db.user.findUnique({
    where: { email },
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  // Authentication succeeded.
});
```

### **Why do we store password hashes?**

Never store plain-text passwords.

Example:

| User input               | Stored database value |
| ------------------------ | --------------------- |
| password entered by user | `$2b$12$...`          |
| Actual password          | Not stored            |

A password hashing algorithm such as Argon2id or bcrypt uses a salt and a deliberately expensive computation.

During login, the submitted password is checked against the stored hash.

Unlike encryption, password hashing is designed to be one-way.

## **4. Step 3: Generate a JWT**

After successful authentication, the server can generate an access token.

A JWT consists of three parts:

```plaintext
HEADER.PAYLOAD.SIGNATURE
```

Example decoded header:

```json
{
  "alg": "RS256",
  "typ": "JWT"
}
```

Example payload:

```json
{
  "sub": "user-101",
  "role": "customer",
  "iat": 1798700000,
  "exp": 1798700900
}
```

Explanation:

| Claim | Meaning                 |
| ----- | ----------------------- |
| sub   | Subject/user identifier |
| role  | User role, if included  |
| iat   | Issued at               |
| exp   | Expiration time         |
| iss   | Token issuer            |
| aud   | Intended audience       |

The server signs the token using a secret key or private key, depending on the signing algorithm.

Example:

```javascript
import jwt from "jsonwebtoken";

const accessToken = jwt.sign(
  {
    role: user.role,
  },
  process.env.JWT_PRIVATE_KEY,
  {
    algorithm: "RS256",
    subject: String(user.id),
    issuer: "https://auth.example.com",
    audience: "financial-api",
    expiresIn: "15m",
  },
);
```

### **What does signing mean?**

Imagine the token payload contains:

```json
{
  "sub": "user-101",
  "role": "customer"
}
```

An attacker changes it to:

```json
{
  "sub": "user-101",
  "role": "admin"
}
```

The original signature will no longer match the modified token.

The server rejects it.

**Important:** A JWT signature provides integrity and authenticity, not confidentiality. The payload can be decoded by anyone who has the token.

Never place passwords, bank account details, or other sensitive information in an ordinary signed JWT.

## **5. Step 4: Return authentication credentials**

There are different architectures.

**Architecture A: Access token in memory and refresh token in HttpOnly cookie**

The server can return:

```http
HTTP/1.1 200 OK
Set-Cookie: refreshToken=...;
HttpOnly;
Secure;
SameSite=Lax;
Path=/api/auth
Content-Type: application/json
```

Response:

```json
{
  "accessToken": "eyJhbGciOiJSUzI1NiIs...",
  "expiresIn": 900
}
```

The frontend keeps the access token in memory.

The browser manages the refresh cookie.

**Architecture B: Cookie-based session authentication**

The server creates a server-side session and sends an opaque session identifier in an HttpOnly cookie.

In this architecture, the browser does not need to store a JWT at all.

Both approaches are valid. The best choice depends on the application architecture.

## **6. Step 5: Access protected APIs**

For a bearer-token architecture:

```http
GET /api/transactions
Authorization: Bearer eyJhbGciOi...
```

Backend verification:

```javascript
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.sendStatus(401);
  }

  const token = authHeader.slice(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
      issuer: "https://auth.example.com",
      audience: "financial-api",
    });

    req.user = payload;
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
```

Then authorization must also be checked.

Authentication asks:

_Who are you?_

Authorization asks:

_Are you allowed to access this resource?_

For example, a customer should not be able to retrieve another customer's transactions simply by changing a user ID in the URL.

The backend must verify resource ownership or permission on every relevant request.

## **7. Step 6: Token expiration**

Access tokens should have a limited lifetime.

For example:

```plaintext
Access Token: 15 minutes
Refresh Token: longer-lived, subject to policy
```

When the access token expires, the application can request a new one using the refresh token.

We'll cover the full refresh process in Part 2.

# **Part 2 – Access Token vs Refresh Token**

## **1. Why do we need two tokens?**

Imagine an application uses a single JWT valid for 30 days.

If an attacker obtains that token, they may be able to use it throughout its validity period.

A short-lived access token limits the lifetime of that credential.

A refresh token lets the user obtain new access tokens without entering their password repeatedly.

**Access Token**

# **15 min**

Used frequently for API requests

**Refresh Token**

# **Longer**

Used to obtain new access tokens

Illustrative lifetimes, not universal defaults.

## **2. Access Token**

An access token is a credential that allows access to protected APIs.

Example:

```http
GET /api/profile
Authorization: Bearer ACCESS_TOKEN
```

The resource server validates:

- Signature.
- Expiration.
- Issuer.
- Audience.
- Allowed algorithm.
- Required scopes or permissions.

It then checks whether the authenticated identity has access to the requested resource.

## **3. Refresh Token**

A refresh token is used to obtain a replacement access token.

Unlike an access token, it should normally be accepted only by the authentication server's refresh endpoint.

Example:

```http
POST /api/auth/refresh
Cookie: refreshToken=...
```

The server validates the refresh token and issues a new access token.

## **4. Why refresh token rotation matters**

Suppose the same refresh token is reused repeatedly.

If it gets stolen, an attacker could continue using it until it expires or is revoked.

With refresh token rotation:

1. Client sends refresh token A.
2. Server validates token A.
3. Server issues access token B.
4. Server issues refresh token B.
5. Server invalidates refresh token A.
6. Future refresh requests must use token B.

**Refresh Token A**

Valid

**Refresh endpoint**

Validate and rotate

**Token A**

Revoked

**Token B**

Valid

If an already-rotated refresh token is reused, the server can detect possible token theft.

A common response is to revoke the entire token family and require reauthentication.

## **5. Backend refresh-token implementation**

A production system should generally use opaque, high-entropy refresh tokens stored in a database or a secure token store as hashes.

Simplified model:

```plaintext
RefreshToken
------------
id
userId
tokenHash
familyId
expiresAt
revokedAt
createdAt
replacedByTokenId
```

Example token generation:

```javascript
import crypto from "node:crypto";

function createRefreshToken() {
  return crypto.randomBytes(32).toString("base64url");
}

function hashRefreshToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
```

Store the hash, not the original refresh token.

For refresh rotation, token validation, replacement, and revocation must be coordinated atomically. Concurrent refresh requests need special handling so a legitimate race is not mistaken for token theft.

## **6. Refresh endpoint flow**

```javascript
app.post("/api/auth/refresh", async (req, res) => {
  const oldToken = req.cookies.refreshToken;

  if (!oldToken) {
    return res.sendStatus(401);
  }

  // 1. Hash the supplied token.
  // 2. Find the matching active token record.
  // 3. Check expiration and revocation.
  // 4. Atomically rotate the token.
  // 5. Issue a new access token.
  // 6. Set the replacement refresh cookie.

  res.json({
    accessToken: "new-access-token",
    expiresIn: 900,
  });
});
```

This is flow pseudocode, not a complete production refresh implementation. In particular, the database operation must enforce single-use rotation safely.

## **7. Logout**

When a user logs out:

- Revoke the refresh token or its token family.
- Clear the refresh cookie.
- Clear the in-memory access token.
- Clear relevant client-side authentication state.

Example:

```javascript
res.clearCookie("refreshToken", {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/api/auth",
});

res.sendStatus(204);
```

The clearing cookie attributes must match the original cookie's relevant settings.

**Senior-level point:** A stateless JWT cannot generally be instantly revoked without additional server-side state, such as a denylist, session version, or token-family tracking. Short expiration limits the exposure window.

# **Part 3 – Where should you store JWTs?**

This is one of the most important frontend security questions.

## **1. LocalStorage**

LocalStorage persists data across browser sessions.

Example:

```javascript
localStorage.setItem("accessToken", "eyJhbGciOi...");
```

Reading it:

```javascript
const token = localStorage.getItem("accessToken");
```

Advantages:

- Simple API.
- Data persists after browser restart.
- Accessible across tabs within the same origin.

Disadvantages:

- JavaScript can read it.
- XSS can potentially steal the token.
- It is not automatically protected by cookie security attributes.

Example XSS risk:

```javascript
const token = localStorage.getItem("accessToken");
```

If malicious JavaScript executes in your application's origin, it can potentially access that token.

## **2. SessionStorage**

SessionStorage stores data for the lifetime of a page session, usually isolated to a browser tab.

```javascript
sessionStorage.setItem("accessToken", "eyJhbGciOi...");
```

Advantages:

- Cleared when the tab's page session ends.
- Separate from LocalStorage.
- Convenient for temporary UI data.

Disadvantages:

- JavaScript can read it.
- XSS can potentially steal the token.
- It is not a security boundary against malicious scripts running in the same origin.

## **3. HttpOnly Cookies**

Example:

```http
Set-Cookie: refreshToken=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/api/auth
```

Attributes:

| Attribute | Explanation                                                 |
| --------- | ----------------------------------------------------------- |
| HttpOnly  | JavaScript cannot read the cookie through `document.cookie` |
| Secure    | Cookie is sent only over HTTPS                              |
| SameSite  | Restricts some cross-site cookie sending                    |
| Path      | Limits the URL paths receiving the cookie                   |
| Domain    | Controls eligible hosts                                     |

Advantages:

- JavaScript cannot directly read HttpOnly cookies.
- Browser automatically manages cookie transmission.
- Can reduce token theft through XSS.

Disadvantages:

- Cookies are automatically attached to eligible requests.
- CSRF protection may be necessary.
- Cookie configuration can be complicated across multiple domains.

## **4. Recommended architecture**

A commonly used pattern for browser applications:

**Browser**

**React application**

- Access token: in-memory state
- Refresh token: HttpOnly cookie

**Authentication server**

- Validates refresh token
- Rotates refresh token
- Issues access token

**Resource API**

- Verifies access token
- Checks authorization
- Returns permitted data

Why use this pattern?

- Access tokens aren't persisted in JavaScript-readable storage.
- Refresh tokens are inaccessible to ordinary JavaScript.
- Refresh tokens are not sent to every resource API.
- The refresh endpoint can rotate and revoke credentials.

However, HttpOnly cookies do not eliminate XSS or CSRF risks.

## **5. LocalStorage vs SessionStorage vs Cookies**

| Feature                          | LocalStorage                                     | SessionStorage                                   | HttpOnly Cookie          |
| -------------------------------- | ------------------------------------------------ | ------------------------------------------------ | ------------------------ |
| JavaScript access                | Yes                                              | Yes                                              | No                       |
| Persists after browser restart   | Yes                                              | Usually no                                       | Depends on cookie expiry |
| Automatically sent with requests | No                                               | No                                               | Yes, when eligible       |
| XSS token-reading risk           | Yes                                              | Yes                                              | Reduced                  |
| CSRF considerations              | Usually less for bearer tokens manually attached | Usually less for bearer tokens manually attached | Important                |
| Expiry                           | Application-managed                              | Application-managed                              | Cookie expiration        |

**Important distinction:** A bearer token manually attached in an Authorization header is generally not automatically included in cross-site requests. That reduces traditional CSRF exposure, but does not make the application immune to XSS or other attacks.

# **Part 4 – What is Cross-Site Scripting (XSS)?**

## **1. What is XSS?**

Cross-Site Scripting is a browser security vulnerability in which an attacker causes malicious JavaScript to execute in the context of a trusted website.

Imagine a financial application where users can add comments to transactions.

A user submits:

```html
<script>
  // Malicious JavaScript
</script>
```

If the application stores and later renders that input as executable HTML, a browser may execute it.

The important point:

The script executes with the security privileges of the vulnerable application's origin.

It does not mean the attacker has directly compromised the backend server.

## **2. Three types of XSS**

[XSS vs CSRF - What Is The Difference? Comparison of attacks ⚔️](https://images.openai.com/static-rsc-4/t8K-kCXLRSe8zZ1LEJly7K0jE9hYbxlGkbtMfJqXIePRTQyKSFMMQ43upOZ4sANsOn--n1lfK5vmfgVn988mD9-XI2borSm50V_KcD7cTZybrkSZHrDO3QlMMlQWkGpRuE30LYNYdjobCXxYelI100_Q7uvk85tZ6L4N_Kbbo7o?purpose=inline)

**A. Stored XSS**

Malicious content is stored in a database or another persistent system. When another user views the content, the browser may execute it.

[Node.js Security: Preventing XSS Attacks | Medium](https://images.openai.com/static-rsc-4/WjsTTy1mbCw4NXpQTg-5yfGjb7w8mVFpoaIKIGgmH6ywqofYiAvwe783NOaelCzwFDKESM9_rXKC7BHW19eib-Z_ackp6H6AbZ1rVa9uS-X_z4t9MrJMywbgnnfycOhi4WAsMHy5cxJNNwfAMPLOlmQbUHa-kimZmqWPnjBSiCg?purpose=inline)

**B. Reflected XSS**

Malicious input is included in a request and unsafely reflected in the response. The victim's browser processes the unsafe response.

[Mastering DOM-based XSS: Understanding Sources, Sinks, and Secure DOM Practices | by Ali El-Beltagy | Medium](https://images.openai.com/static-rsc-4/FeIYSS2v3ZkQ-2k_RJe82RSlwpcGIBGpsmm1fJIYev4o6G8FXGrJrpOFM6hnwMrmHTteiJF7Ji8EwPtKxIRXvXT-NeF9QzUoRChck5d1bZnr5xhHpTLFfoMF0FDPhtfGxG_-fBtJu7xi23kR2MoDTK74PHxJSQ84Gk0-g9uQm_M?purpose=inline)

**C. DOM-based XSS**

Client-side JavaScript reads untrusted data and sends it to an unsafe DOM operation, potentially causing script execution.

### **A. Stored XSS**

Example vulnerable React application:

```javascript
function Comment({ comment }) {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: comment,
      }}
    />
  );
}
```

If `comment` contains untrusted HTML, it may introduce executable content.

The risk depends on the actual HTML, browser behavior, and sanitization.

### **B. Reflected XSS**

Imagine an application takes a search query and inserts it into an HTML response without correct output encoding.

```plaintext
/search?q=user-input
```

If that value is reflected unsafely, an attacker could craft a URL that causes a victim's browser to process malicious content.

### **C. DOM-based XSS**

Example of unsafe JavaScript:

```javascript
const params = new URLSearchParams(window.location.search);

const search = params.get("search");

document.getElementById("result").innerHTML = search;
```

The issue is not that query parameters are automatically dangerous. The issue is passing untrusted input into an HTML-parsing sink.

Safer:

```javascript
document.getElementById("result").textContent = search;
```

`textContent` inserts text rather than interpreting the value as HTML.

## **3. How does XSS steal JWTs?**

Consider this architecture:

```plaintext
Browser
  |
  |-- React Application
  |
  |-- LocalStorage
       |
       |-- Access Token
```

If malicious JavaScript executes in the application's origin, it may access LocalStorage.

That creates a token theft risk.

The attacker could then potentially use the stolen token outside the victim's browser until it expires or is otherwise invalidated.

With an HttpOnly cookie, ordinary JavaScript cannot read the cookie value. However, injected JavaScript might still send authenticated requests from the victim's browser.

Therefore:

- HttpOnly helps protect cookie confidentiality.
- It does not prevent malicious scripts from executing.
- XSS prevention is still essential.

## **4. How do you prevent XSS in React?**

### **A. Avoid unsafe HTML rendering**

Prefer:

```javascript
function Comment({ comment }) {
  return <p>{comment}</p>;
}
```

React escapes text interpolated in normal JSX text and attribute contexts.

Avoid using `dangerouslySetInnerHTML` with untrusted content.

### **B. Sanitize HTML when HTML is genuinely required**

For rich-text content, use a maintained HTML sanitizer such as DOMPurify.

```javascript
import DOMPurify from "dompurify";

function RichText({ html }) {
  const safeHTML = DOMPurify.sanitize(html);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: safeHTML,
      }}
    />
  );
}
```

The sanitizer must be correctly configured for the application's requirements. Sanitization should not be replaced by simple string filtering.

### **C. Use Content Security Policy (CSP)**

CSP lets the server define which sources are permitted to provide scripts and other resources.

Example policy:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-random-value';
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none';
```

This is an illustrative policy. Real applications need to account for their scripts, styles, APIs, and third-party integrations.

Prefer nonces or hashes rather than broadly allowing inline scripts with `'unsafe-inline'`.

### **D. Validate input**

Use schema validation on the backend.

Example with Zod:

```javascript
import { z } from "zod";

const commentSchema = z.object({
  comment: z.string().max(1000),
});

app.post("/api/comments", (req, res) => {
  const result = commentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid comment",
    });
  }

  // Save validated data.
});
```

Remember: input validation is useful, but output encoding and context-aware sanitization are also necessary.

### **E. Keep dependencies updated**

Third-party libraries can introduce security vulnerabilities.

Use dependency scanning and keep frameworks, sanitizers, and packages updated.

## **5. How XSS and CSRF are different**

| Area                                              | XSS                         | CSRF                                 |
| ------------------------------------------------- | --------------------------- | ------------------------------------ |
| Full form                                         | Cross-Site Scripting        | Cross-Site Request Forgery           |
| Main vulnerability                                | Unsafe content execution    | Unwanted authenticated request       |
| Attacker needs script execution in target origin? | Yes, for XSS                | No                                   |
| Can access LocalStorage?                          | Potentially                 | Not normally                         |
| Can read HttpOnly cookie?                         | No, through normal JS APIs  | No                                   |
| Can perform authenticated actions?                | Potentially                 | Potentially                          |
| Main defenses                                     | Encoding, sanitization, CSP | SameSite, CSRF tokens, Origin checks |

# **Part 5 – Putting everything together: Production authentication architecture**

For a React + Node.js financial application, a reasonable architecture could look like this:

## **Browser security architecture**

**React frontend**

- Login form
- In-memory access token
- CSRF token handling
- Protected routes
- XSS prevention

**Node.js API / Authentication service**

- Credential validation
- Password hashing verification
- JWT verification
- Refresh-token rotation
- CSRF validation
- Rate limiting
- Authorization

**Database**

Users, password hashes, refresh-token hashes, sessions

**Redis**

Optional session state, rate limits, revocation data

## **Production security checklist**

- Always use HTTPS.
- Store passwords using Argon2id or bcrypt.
- Use short-lived access tokens.
- Rotate and revoke refresh tokens.
- Protect refresh tokens using secure cookie settings.
- Verify JWT signature, algorithm, issuer and audience.
- Validate authorization on the backend.
- Protect cookie-authenticated state-changing requests against CSRF.
- Prevent XSS using safe rendering and output encoding.
- Use CSP.
- Rate-limit authentication endpoints.
- Avoid logging passwords, tokens and sensitive data.
- Monitor authentication failures and suspicious activity.

# **Part 6 – Senior React + Node.js interview questions**

These are useful follow-up questions to test whether you understand the complete security flow.

**Interview revision**

8/8 answered

**1. Why should passwords be hashed instead of encrypted?**

Passwords should be stored using a slow, salted password-hashing algorithm such as Argon2id or bcrypt. Authentication verifies the submitted password against the stored hash without needing to recover the original password.

**2. Can someone decode a JWT without knowing the signing secret?**

Yes. Ordinary signed JWT payloads are Base64URL encoded, not encrypted. Anyone with the token can decode its header and payload. The signature prevents undetected modification, not reading.

**3. Why is storing refresh tokens in LocalStorage risky?**

JavaScript can read LocalStorage. An XSS vulnerability could expose the refresh token, which may allow an attacker to obtain new access tokens. An HttpOnly cookie reduces this direct token-reading risk.

**4. Does HttpOnly completely protect against XSS?**

No. It prevents JavaScript from reading the cookie, but malicious scripts can still potentially perform authenticated actions through the browser.

**5. Why is JWT expiration not enough for logout?**

A valid stateless JWT usually remains valid until expiry unless the server uses additional revocation state, such as a denylist, session version or token-family mechanism.

**6. Does CORS prevent XSS and CSRF?**

No. CORS governs cross-origin browser access to responses and certain requests. It is not a substitute for XSS prevention or CSRF protection.

**7. What happens if two API calls attempt to refresh the same token simultaneously?**

Both can race to rotate the same refresh token. The server needs atomic single-use rotation and a deliberate concurrency strategy, such as client-side refresh coordination, to avoid incorrectly treating legitimate concurrency as token theft.

**8. Why should the backend verify user permissions even when the JWT contains a role?**

A valid token establishes identity and carries claims, but it does not automatically authorize access to every resource. The backend must check permissions, ownership, tenant boundaries and relevant current policy.

Reset revision

## **Final senior developer takeaway**

The most important thing to understand is that authentication is not simply about generating a JWT.

A secure authentication architecture must handle the entire lifecycle:

1. Secure credential collection.
2. Password verification.
3. Token or session creation.
4. Secure credential storage.
5. Authentication of API requests.
6. Authorization of individual resources.
7. Token refresh and rotation.
8. Logout and revocation.
9. XSS and CSRF protection.
10. Monitoring and incident response.

**For senior React interviews, be ready to explain not only how authentication works, but also what happens when tokens expire, refresh requests race, a user changes roles, a session is revoked, or an XSS vulnerability is discovered.**

# **Web Security Explained — Part 5**

## **What is CSRF, and why are HttpOnly Cookies still vulnerable?**

In Part 3, we learned that HttpOnly Cookies help protect authentication tokens from JavaScript access.

But there is another security risk developers must understand: **CSRF (Cross-Site Request Forgery).**

Let's understand it with a real-world example.

## **1. What is CSRF?**

CSRF is an attack where an attacker tricks an authenticated user's browser into sending an unwanted request to a trusted website.

Imagine:

1. You log in to your banking application.
2. The server creates an authentication cookie.
3. Your browser stores that cookie.
4. You visit another website while still logged in.
5. That website causes your browser to send an unwanted request to the banking application.

Because the browser automatically attaches eligible cookies to requests, the banking application might receive the request with your authenticated session.

Security risk

&#x20;The application may mistakenly treat the request as legitimate.

## **2. How does a CSRF attack work?**

Consider this simplified example.

You are logged in to:

`https://bank.example`

Your browser has an authentication cookie:

```http
Cookie: session=abc123
```

An attacker-controlled website causes your browser to submit a request to:

```http
POST https://bank.example/update-email
```

The browser may automatically attach the bank's authentication cookie, depending on cookie settings and browser policies.

If the server doesn't validate the request's authenticity, it could process an action the user never intended.

**Important:** The attacker doesn't need to know or read the authentication cookie.

That's the key difference between CSRF and token theft through XSS.

## **3. Why are HttpOnly Cookies still vulnerable?**

Because `HttpOnly` controls JavaScript access to cookies. It does not prevent the browser from automatically sending those cookies with eligible HTTP requests.

Understand these cookie attributes:

| Attribute | Purpose                                          |
| --------- | ------------------------------------------------ |
| HttpOnly  | Prevents JavaScript from reading the cookie      |
| Secure    | Sends the cookie only over HTTPS                 |
| SameSite  | Controls cross-site cookie sending               |
| Path      | Restricts the URL paths where the cookie is sent |
| Domain    | Controls which hosts receive the cookie          |

For example:

```http
Set-Cookie: session=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

HttpOnly helps against cookie theft through JavaScript, but CSRF protection requires additional controls.

## **4. How do you prevent CSRF?**

### **A. SameSite Cookies**

SameSite controls when browsers attach cookies to cross-site requests.

| Setting | Behavior                                                                                      |
| ------- | --------------------------------------------------------------------------------------------- |
| Strict  | Cookies are generally not sent on cross-site requests                                         |
| Lax     | Cookies are generally sent on same-site requests and certain top-level cross-site navigations |
| None    | Allows cross-site cookie sending; requires Secure                                             |

For many applications, `SameSite=Lax` or `Strict` provides useful protection.

However, SameSite alone is not a complete defense for every application architecture.

### **B. CSRF Token**

A CSRF token is a unique value that the server expects on state-changing requests.

Typical flow:

1. User authenticates.
2. Server provides a CSRF token.
3. Frontend reads the token through an approved mechanism.
4. Frontend sends it in a custom request header.
5. Server validates it before processing the request.

Example:

```http
POST /api/update-profile
Cookie: session=abc123
X-CSRF-Token: random-csrf-token
Content-Type: application/json
```

The attacker generally cannot read the legitimate application's CSRF token from another origin because of browser same-origin protections.

### **C. Validate Origin and Referer**

For state-changing requests, validate the request's `Origin` header against your trusted application origins.

Where appropriate, also validate `Referer` as a fallback.

Do not rely on these headers as your only protection.

### **D. Avoid GET for State-Changing Operations**

Bad design:

```http
GET /api/delete-account
```

Better design:

```http
POST /api/delete-account
```

Use HTTP methods according to their intended semantics. GET should not perform state-changing operations.

## **5. CSRF vs XSS**

This is a very common interview question.

| Feature             | XSS                                | CSRF                                         |
| ------------------- | ---------------------------------- | -------------------------------------------- |
| Full form           | Cross-Site Scripting               | Cross-Site Request Forgery                   |
| Main attack         | Inject malicious JavaScript        | Trick browser into sending unwanted requests |
| Target              | Application running in browser     | Authenticated user session                   |
| Cookie access       | Can read non-HttpOnly cookies      | Does not need to read cookies                |
| HttpOnly protection | Helps protect cookies              | Does not prevent CSRF                        |
| Main defense        | Output encoding, sanitization, CSP | SameSite, CSRF tokens, Origin validation     |

**Remember:**

- XSS abuses trust in application content.
- CSRF abuses trust in the user's authenticated browser session.

## **6. How would you implement CSRF protection in Node.js?**

Example using Express and the `csrf-csrf` middleware package:

```javascript
import express from "express";
import cookieParser from "cookie-parser";
import { doubleCsrf } from "csrf-csrf";

const app = express();

app.use(express.json());
app.use(cookieParser());

const { generateToken, doubleCsrfProtection } = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET,
  getSessionIdentifier: (req) => req.cookies.session,
  cookieName: "__Host-psifi.x-csrf",
  cookieOptions: {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
  },
  getCsrfTokenFromRequest: (req) => req.headers["x-csrf-token"],
});

app.get("/api/csrf-token", (req, res) => {
  res.json({
    csrfToken: generateToken(req, res),
  });
});

app.post("/api/update-profile", doubleCsrfProtection, (req, res) => {
  res.json({ message: "Profile updated" });
});
```

This is an illustrative setup. In production, configure the session identifier, cookie domain/origin strategy, and frontend integration to match your architecture. The session must be authenticated before protected operations are processed.

## **7. Senior-level interview scenarios**

**Q1. Does HttpOnly prevent XSS?**

No. It prevents JavaScript from reading the cookie, but injected JavaScript may still perform authenticated actions through the browser.

**Q2. Does HTTPS prevent CSRF?**

No. HTTPS encrypts communication; it does not prove that a user intentionally initiated a request.

**Q3. Does CORS prevent CSRF?**

Not reliably. CORS primarily controls cross-origin access to responses and certain cross-origin requests. Some cross-origin requests can be sent even when the attacker cannot read the response.

**Q4. Is SameSite=Strict always the best choice?**

No. It can interfere with legitimate cross-site navigation and authentication flows. Choose based on application requirements.

**Q5. Should CSRF protection be applied to GET requests?**

GET endpoints should be safe and should not change application state. Protect state-changing operations with appropriate CSRF defenses.

## **8. Complete authentication security flow**

**User logs in**

HTTPS + password verification

**Server creates session**

Secure, HttpOnly authentication cookie

**Frontend requests protected API**

Browser attaches eligible cookie

**Server validates request**

Session + CSRF token + Origin checks

**Authorized operation**

Process only after authentication, authorization and request validation.

**Final interview takeaway:**

HttpOnly protects cookies from being read by JavaScript, but browsers still attach eligible cookies automatically. CSRF exploits that behavior. Protect cookie-authenticated state-changing requests using SameSite cookies, CSRF tokens, and Origin validation. Also remember that XSS prevention remains essential because malicious scripts can potentially perform actions as the logged-in user.
