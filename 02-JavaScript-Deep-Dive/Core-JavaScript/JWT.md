This is a good beginner-level JWT explanation. However, for a **senior React / Node.js interview**, I would make a few technical corrections and explain the actual authentication flow.

# **1. What is JWT and why is it used?**

JWT stands for **JSON Web Token**.

It is a compact, URL-safe token format used to securely transmit claims between two parties.

JWT is commonly used for:

- Authentication.
- Authorization.
- Single Sign-On (SSO).
- Secure communication between services.

### **Real-world example**

Imagine a user logs into a banking application.

1. User enters their username and password.
2. Backend validates the credentials.
3. Backend generates an access token.
4. Frontend sends the token with subsequent API requests.
5. Backend validates the token.
6. If valid, the backend checks the user's permissions and processes the request.

```plaintext

User
  |
  | 1. Login credentials
  v
React Application
  |
  | 2. POST /api/login
  v
Node.js Backend
  |
  | 3. Validate credentials
  v
Database
  |
  | 4. User verified
  v
Node.js Backend
  |
  | 5. Generate JWT
  v
React Application
  |
  | 6. Send access token with API request
  v
Node.js Middleware
  |
  | 7. Verify JWT and permissions
  v
Protected API

```

**Important:** JWT is not automatically encrypted. A typical signed JWT protects integrity, not confidentiality. Anyone who obtains a normal JWT can decode its header and payload.

# **2. Explain the structure of a JWT token**

A standard signed JWT (JWS compact serialization) contains three parts separated by dots.

## **JWT structure**

**Header**

## **.**

**Payload**

## **.**

**Signature**

Illustrative colors distinguish the three encoded sections.

### **Part 1: Header**

Contains metadata about the token.

```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

- `alg`: Signing algorithm.
- `typ`: Token type.

### **Part 2: Payload**

Contains claims (statements about the user or token).

```json
{
  "sub": "12345",
  "name": "John",
  "role": "admin",
  "iat": 1798700000,
  "exp": 1798700900
}
```

Important claims:

| Claim | Meaning                   |
| ----- | ------------------------- |
| `sub` | Subject / user identifier |
| `iss` | Token issuer              |
| `aud` | Intended audience         |
| `exp` | Expiration time           |
| `iat` | Issued-at time            |
| `nbf` | Not valid before          |
| `jti` | Unique token identifier   |

Avoid storing passwords, secrets, or sensitive personal information in a readable JWT payload.

### **Part 3: Signature**

The signature protects the integrity of the token.

For HS256, conceptually:

```javascript
signature = HMAC_SHA256(
  base64Url(header) + "." + base64Url(payload),
  secretKey,
);
```

If somebody changes the payload, signature verification fails.

**Important correction to the original explanation:** The secret key is not simply appended to the encoded header and payload. HS256 uses an HMAC cryptographic operation.

### **JWT example**

```plaintext
xxxxx.yyyyy.zzzzz
```

- First section: Header.
- Second section: Payload.
- Third section: Signature.

# **3. How does JWT authentication work in a real-world application?**

Let's understand this using React + Node.js.

### **Step 1: User login**

React sends credentials to the backend.

```javascript
async function login(email, password) {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}
```

### **Step 2: Backend validates credentials and generates JWT**

Example using Node.js and Express:

```javascript
import jwt from "jsonwebtoken";

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const validPassword = await verifyPassword(password, user.passwordHash);

  if (!validPassword) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const accessToken = jwt.sign(
    {
      sub: String(user.id),
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: "15m",
      issuer: "my-api",
      audience: "my-app",
    },
  );

  res.json({ accessToken });
});
```

This is an illustrative implementation; production systems also need rate limiting, secure credential handling, key management, and a refresh strategy.

### **Step 3: Frontend sends the access token**

```javascript
async function getProfile(accessToken) {
  const response = await fetch("/api/profile", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}
```

### **Step 4: Backend verifies JWT**

```javascript
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.sendStatus(401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: "my-api",
      audience: "my-app",
    });

    req.user = decoded;
    next();
  } catch {
    return res.sendStatus(401);
  }
}
```

### **Step 5: Authorization**

Authentication answers: Who are you?

Authorization answers: What are you allowed to do?

```javascript
function authorizeRole(requiredRole) {
  return (req, res, next) => {
    if (req.user.role !== requiredRole) {
      return res.sendStatus(403);
    }

    next();
  };
}

app.get("/api/admin", authenticateToken, authorizeRole("admin"), (req, res) => {
  res.json({ message: "Welcome admin" });
});
```

For sensitive operations, also check resource ownership and permissions against trusted server-side data. A role claim alone is not sufficient authorization.

# **4. JWT vs Session-based authentication**

This is a very common senior-level interview question.

| Feature        | JWT authentication                                             | Session authentication                                 |
| -------------- | -------------------------------------------------------------- | ------------------------------------------------------ |
| State          | Often stateless access-token validation                        | Server maintains session state                         |
| Storage        | Token held by client                                           | Session ID held by client                              |
| Server storage | Not required for basic JWT verification                        | Session data stored server-side                        |
| Revocation     | Requires additional strategy                                   | Usually straightforward                                |
| Scalability    | Easy to verify across services with shared keys or public keys | Requires shared session storage in distributed systems |
| Payload        | Can contain claims                                             | Session data remains server-side                       |
| Common use     | APIs and distributed services                                  | Traditional web applications                           |

**Important:** JWT systems are not necessarily stateless. You can maintain a token denylist, refresh-token records, or session state in Redis.

# **5. HS256 vs RS256**

Another important interview topic.

| Feature          | HS256                             | RS256                                       |
| ---------------- | --------------------------------- | ------------------------------------------- |
| Algorithm        | Symmetric                         | Asymmetric                                  |
| Keys             | Same secret signs and verifies    | Private key signs, public key verifies      |
| Key distribution | Secret must remain shared         | Public key can be distributed               |
| Typical use      | Services sharing a trusted secret | Distributed services and identity providers |

For distributed architectures, RS256 can be useful because resource servers can verify tokens without possessing the private signing key.

# **6. Access token vs Refresh token**

A common architecture uses two tokens.

## **Token lifecycle**

**Access token**

- Short-lived, for example 5–15 minutes.
- Used to access protected APIs.
- Sent with API requests.

When access token expires

**Refresh token**

- Longer-lived.
- Used to obtain a new access token.
- Stored and managed securely by the backend.

Refresh endpoint validates token

**New access token**

- Returned after successful refresh.
- Client continues making authorized requests.

Recommended browser architecture:

- Keep access tokens in memory where practical.
- Store refresh tokens in `HttpOnly`, `Secure`, appropriately configured `SameSite` cookies.
- Implement refresh-token rotation and reuse detection.
- Protect cookie-authenticated state-changing requests against CSRF.
- Use HTTPS.

# **7. Senior-level JWT interview questions**

1. Can JWT tokens be decoded without a secret key?
2. What happens when a JWT expires?
3. How do you invalidate a JWT before expiration?
4. What is the difference between JWT signing and encryption?
5. Where should JWT tokens be stored in React applications?
6. What happens if an access token is stolen?
7. How does refresh-token rotation work?
8. What is the difference between HS256 and RS256?
9. How do you prevent JWT replay attacks?
10. What is the difference between authentication and authorization?
11. How do you handle concurrent API requests when the access token expires?
12. How do you implement logout in JWT authentication?

## **Interview-ready answer**

If the interviewer asks you to explain JWT in 60 seconds, you can say:

> JWT stands for JSON Web Token. It is a compact, URL-safe token format commonly used for authentication and authorization in web applications.
>
> A JWT typically contains three parts: header, payload, and signature. The header contains the signing algorithm, the payload contains claims such as the user ID and expiration time, and the signature ensures the token's integrity.
>
> In a typical authentication flow, the user logs in, the backend validates the credentials and issues an access token. The frontend sends that token with subsequent API requests, and backend middleware verifies its signature, expiration, issuer, and audience before allowing access.
>
> For production applications, I prefer short-lived access tokens combined with securely stored refresh tokens, token rotation, and proper authorization checks.

**My recommendation for interview preparation:** The next topic to master is JWT security: token storage, XSS, CSRF, refresh-token rotation, Redis-based revocation, and concurrent refresh requests. These are the areas where senior-level interviewers usually go beyond the basic JWT definition.

# **12 Senior-Level JWT Interview Questions and Answers**

These questions are especially important when designing authentication for React + Node.js applications.

Let's use a banking application as our running example.

## **1. Can JWT tokens be decoded without a secret key?**

**Yes. A standard signed JWT can be decoded without a secret key.**

A JWT consists of three Base64URL-encoded sections:

```plaintext
header.payload.signature
```

The header and payload can be decoded by anyone who possesses the token.

### **Example**

```javascript
const token = "header.payload.signature";

function decodePayload(token) {
  const payload = token.split(".")[1];

  const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");

  return JSON.parse(atob(base64));
}
```

For a real application, account for Base64 padding and UTF-8 decoding; a JWT library is preferable.

Example decoded payload:

```json
{
  "sub": "12345",
  "role": "admin",
  "exp": 1798700900
}
```

### **Important distinction**

| Operation                   | Secret key required?            |
| --------------------------- | ------------------------------- |
| Decode header               | No                              |
| Decode payload              | No                              |
| Verify HS256 signature      | Yes, shared secret              |
| Verify RS256 signature      | Yes, public key                 |
| Decrypt encrypted JWT (JWE) | Yes, appropriate decryption key |

**Interview takeaway:** Never store passwords, API secrets, or sensitive personal information in a normal signed JWT payload. Base64URL encoding is not encryption.

## **2. What happens when a JWT expires?**

JWT expiration is usually represented by the `exp` claim.

Example:

```json
{
  "sub": "12345",
  "exp": 1798700900
}
```

The `exp` value represents a Unix timestamp in seconds.

When the token expires:

1. Client sends the token to the backend.
2. Backend verifies the signature.
3. Backend checks the expiration claim.
4. Token is rejected if expired.
5. Backend generally returns HTTP `401 Unauthorized`.
6. Client may attempt to obtain a new access token using a valid refresh token.

### **Node.js example**

```javascript
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  console.log(decoded);
} catch (error) {
  if (error.name === "TokenExpiredError") {
    console.log("JWT expired");
  }
}
```

### **What should React do?**

```javascript
if (response.status === 401) {
  // Attempt refresh through the authentication layer,
  // or redirect to login if refresh fails.
}
```

Do not automatically treat every `401` as an expired access token. It can also mean missing or invalid credentials.

## **3. How do you invalidate a JWT before expiration?**

A standard signed JWT is self-contained. Once issued, it remains cryptographically valid until expiration unless the verification system checks additional revocation state.

There are several approaches.

### **Approach 1: Token blacklist using Redis**

When a user logs out, store the token identifier (`jti`) in Redis until the token expires.

JWT payload:

```json
{
  "sub": "12345",
  "jti": "unique-token-id",
  "exp": 1798700900
}
```

Logout:

```javascript
await redis.set(`revoked:${decoded.jti}`, "1", {
  EX: Math.max(1, decoded.exp - Math.floor(Date.now() / 1000)),
});
```

Authentication middleware:

```javascript
const decoded = jwt.verify(token, secret);

const isRevoked = await redis.exists(`revoked:${decoded.jti}`);

if (isRevoked) {
  return res.sendStatus(401);
}

req.user = decoded;
next();
```

This is illustrative; use a verified token and validated `jti`, and ensure Redis failures have a deliberate security policy.

### **Approach 2: Token version**

Store a token version for each user in the database.

JWT:

```json
{
  "sub": "12345",
  "tokenVersion": 2
}
```

On logout-all-devices or a security event:

```javascript
await User.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });
```

During verification, compare the JWT's version against the current database value.

### **Approach 3: Short-lived access tokens**

Use short-lived access tokens and refresh-token revocation.

This limits the time a stolen access token remains usable.

| Strategy                 | Main purpose                        |
| ------------------------ | ----------------------------------- |
| Redis denylist           | Revoke individual tokens            |
| Token version            | Invalidate a user's existing tokens |
| Refresh-token revocation | Prevent future access-token renewal |
| Short expiry             | Reduce exposure window              |

**Senior takeaway:** JWT does not automatically provide immediate revocation. You must design revocation explicitly.

## **4. What is the difference between JWT signing and encryption?**

These are different security mechanisms.

### **Signing**

Signing ensures:

- Integrity.
- Authenticity of the issuer, assuming the signing key is trusted.

It does not hide the payload.

Example:

```plaintext
header.payload.signature
```

### **Encryption**

Encryption provides confidentiality.

The encrypted JWT format is called JWE (JSON Web Encryption).

It prevents someone without the decryption key from reading the protected content.

### **Comparison**

| Feature          | JWS signing                       | JWE encryption                        |
| ---------------- | --------------------------------- | ------------------------------------- |
| Integrity        | Yes                               | Yes, through authenticated encryption |
| Confidentiality  | No                                | Yes                                   |
| Payload readable | Normally yes                      | No, without decryption                |
| Purpose          | Verify authenticity and integrity | Protect data confidentiality          |

**Interview takeaway:** A signed JWT is not an encrypted JWT. Most authentication access tokens are signed, not encrypted.

## **5. Where should JWT tokens be stored in React applications?**

This is one of the most important frontend security interview questions.

There are several storage options.

| Storage           | Accessible by JavaScript? | Main concern                              |
| ----------------- | ------------------------- | ----------------------------------------- |
| `localStorage`    | Yes                       | Persistent XSS exposure                   |
| `sessionStorage`  | Yes                       | XSS exposure                              |
| JavaScript memory | Yes                       | Lost on page reload; still exposed to XSS |
| HttpOnly cookie   | No                        | CSRF considerations                       |

### **Recommended architecture**

For a React + Node.js application:

- Keep short-lived access tokens in memory.
- Store refresh tokens in `HttpOnly`, `Secure` cookies.
- Use appropriate `SameSite` settings.
- Implement CSRF protection for cookie-authenticated state-changing requests.
- Always use HTTPS.

### **Example: Access token in memory**

```javascript
let accessToken = null;

export function setAccessToken(token) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

export function clearAccessToken() {
  accessToken = null;
}
```

React can use this through an authentication context or a dedicated authentication service.

### **Backend refresh cookie**

```javascript
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  path: "/api/auth/refresh",
});
```

The exact `SameSite` setting depends on your frontend/backend deployment and cross-site requirements. Cross-site cookie scenarios generally require `SameSite=None; Secure`, together with CSRF defenses.

### **Why avoid localStorage for sensitive tokens?**

```javascript
localStorage.setItem("accessToken", token);
```

If malicious JavaScript executes in your application's origin, it can read localStorage and potentially steal the token.

HttpOnly cookies prevent JavaScript from directly reading the cookie, although they do not prevent XSS from performing actions through the user's authenticated browser.

**Interview takeaway:** There is no universally perfect storage mechanism. Choose based on your architecture, threat model, XSS exposure, and CSRF protections.

## **6. What happens if an access token is stolen?**

Suppose a user logs into a banking application and an attacker obtains their valid access token.

The attacker may be able to:

1. Send requests using that token.
2. Access protected endpoints.
3. Read data permitted by the token and server-side authorization.
4. Perform actions allowed by the account's permissions.

The attacker can potentially use the token until it expires or is revoked.

### **How do you reduce the risk?**

| Security measure          | Purpose                               |
| ------------------------- | ------------------------------------- |
| Short-lived access token  | Limits exposure time                  |
| HTTPS                     | Protects tokens in transit            |
| HttpOnly refresh cookie   | Prevents direct JavaScript access     |
| Refresh-token rotation    | Detects suspicious token reuse        |
| Redis revocation          | Blocks revoked tokens                 |
| Rate limiting             | Limits abusive requests               |
| Server-side authorization | Prevents unauthorized resource access |
| Audit logging             | Helps detect suspicious activity      |

### **Example: Token expiration**

```javascript
const accessToken = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
  expiresIn: "10m",
});
```

An attacker who obtains this token has a limited validity window, assuming the backend checks expiration correctly.

**Important:** Short expiration does not prevent token theft. It reduces the time available for misuse.

## **7. How does refresh-token rotation work?**

Refresh-token rotation means issuing a new refresh token whenever an existing refresh token is successfully used.

The previous token is invalidated.

### **Flow**

```plaintext

Initial Login
    |
    v
Access Token A1 + Refresh Token R1
    |
    v
Access Token Expires
    |
    v
Client sends R1 to refresh endpoint
    |
    v
Backend validates R1
    |
    v
Backend invalidates R1
    |
    v
Backend issues A2 + R2
    |
    v
Client uses A2
    |
    v
If R1 is reused later:
    |
    v
Detect possible token theft
    |
    v
Revoke the affected token family

```

### **Example implementation concept**

Store refresh-token records server-side:

```javascript
{
  userId: "12345",
  tokenHash: "hashed-refresh-token",
  familyId: "family-abc",
  expiresAt: new Date(),
  revokedAt: null
}
```

On refresh:

1. Read the refresh token from the HttpOnly cookie.
2. Hash it and locate its server-side record.
3. Validate expiration and revocation status.
4. Generate a new access token.
5. Generate a new refresh token.
6. Invalidate the previous refresh token.
7. Store the new refresh-token hash.
8. Set the new refresh cookie.

### **Why store a hash?**

A refresh token is a credential. Storing only its cryptographic hash reduces the impact of a database leak.

### **What is refresh-token reuse detection?**

Suppose:

```plaintext
R1 → R2 → R3
```

If someone attempts to use `R1` again after it was rotated, the backend recognizes that a previously consumed token was reused.

This may indicate that the token was copied or stolen.

The backend can revoke the associated token family and require the user to authenticate again.

**Senior-level point:** Rotation must be atomic. Two concurrent refresh requests must not independently rotate the same token and create inconsistent sessions.

## **8. What is the difference between HS256 and RS256?**

Both are JWT signing algorithms.

### **HS256 — Symmetric signing**

Uses the same secret key to sign and verify the JWT.

```javascript
const token = jwt.sign({ sub: "12345" }, secret, { algorithm: "HS256" });
```

Verification:

```javascript
const decoded = jwt.verify(token, secret, { algorithms: ["HS256"] });
```

### **RS256 — Asymmetric signing**

Uses:

- Private key to sign.
- Public key to verify.

Signing:

```javascript
const token = jwt.sign({ sub: "12345" }, privateKey, { algorithm: "RS256" });
```

Verification:

```javascript
const decoded = jwt.verify(token, publicKey, { algorithms: ["RS256"] });
```

### **Comparison**

| Feature          | HS256                            | RS256                                      |
| ---------------- | -------------------------------- | ------------------------------------------ |
| Cryptography     | HMAC                             | RSA                                        |
| Signing key      | Shared secret                    | Private key                                |
| Verification key | Same secret                      | Public key                                 |
| Key sharing      | Secret distribution required     | Public key distribution                    |
| Common use       | Trusted systems sharing a secret | Distributed systems and identity providers |

### **Real-world scenario**

Imagine an architecture with:

```plaintext
Authentication Service
       |
       | Signs JWT with private key
       v
     JWT Token
       |
       +----------> User Service
       |
       +----------> Payment Service
       |
       +----------> Order Service
```

Each service can verify the token using the public key without possessing the private signing key.

**Interview takeaway:** RS256 is useful when many services need to verify tokens but only the authentication service should be able to issue them.

## **9. How do you prevent JWT replay attacks?**

A replay attack occurs when an attacker obtains a valid token or request and attempts to reuse it.

For example:

```plaintext
Original request:
POST /api/transfer
Authorization: Bearer <token>

Attacker reuses the same request.
```

A normal bearer access token can be reused by anyone who possesses it until it expires or is revoked.

### **Prevention strategies**

**1. Short-lived access tokens**

Reduce the token's useful lifetime.

**2. Token revocation**

Use `jti` and a Redis denylist when individual token revocation is required.

**3. Refresh-token rotation**

Detect reuse of previously rotated refresh tokens.

**4. Idempotency keys**

For operations such as payments, prevent duplicate processing.

```javascript
await fetch("/api/payment", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${accessToken}`,
    "Idempotency-Key": crypto.randomUUID(),
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    amount: 1000,
  }),
});
```

The backend must store and enforce idempotency keys. Simply sending the header does not provide protection.

**5. Sender-constrained tokens**

Technologies such as DPoP can bind tokens to a client-held key, making straightforward token theft and reuse harder.

**6. TLS**

Use HTTPS to protect credentials during transmission.

### **Important distinction**

| Mechanism        | What it prevents                                |
| ---------------- | ----------------------------------------------- |
| JWT expiration   | Use after expiration                            |
| Token revocation | Use of revoked tokens                           |
| Idempotency key  | Duplicate processing of the same operation      |
| DPoP             | Some unauthorized reuse of stolen bearer tokens |
| HTTPS            | Network interception of credentials             |

**Senior takeaway:** JWT alone does not prevent replay attacks. Combine token lifecycle controls with request-level protections.

## **10. What is the difference between authentication and authorization?**

These are two different security concepts.

### **Authentication**

Authentication answers:

**Who are you?**

Example:

A user logs in using valid credentials. The backend verifies the user's identity.

### **Authorization**

Authorization answers:

**What are you allowed to do?**

Example:

A normal user can view their own account but cannot access another user's account.

### **Node.js example**

Authentication middleware:

```javascript
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.sendStatus(401);
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);

    next();
  } catch {
    res.sendStatus(401);
  }
}
```

Authorization middleware:

```javascript
function authorizeAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.sendStatus(403);
  }

  next();
}
```

Route:

```javascript
app.get("/api/admin/users", authenticate, authorizeAdmin, getAllUsers);
```

### **HTTP status codes**

| Status | Meaning                              |
| ------ | ------------------------------------ |
| `401`  | Authentication is missing or invalid |
| `403`  | Authenticated but not permitted      |

### **Real-world example**

| User                 | Action                      | Result  |
| -------------------- | --------------------------- | ------- |
| Admin                | View all users              | Allowed |
| Normal user          | View own profile            | Allowed |
| Normal user          | View another user's profile | Denied  |
| Unauthenticated user | View protected profile      | Denied  |

**Senior takeaway:** Never rely only on frontend route guards. Authorization must be enforced by the backend on every protected resource and operation.

## **11. How do you handle concurrent API requests when the access token expires?**

This is a very common senior React interview scenario.

### **Problem**

Imagine a dashboard makes five API requests simultaneously.

```plaintext
Request 1 → 401 Unauthorized
Request 2 → 401 Unauthorized
Request 3 → 401 Unauthorized
Request 4 → 401 Unauthorized
Request 5 → 401 Unauthorized
```

If every request independently calls the refresh endpoint, five refresh requests may execute simultaneously.

This can cause:

- Duplicate refresh requests.
- Refresh-token rotation conflicts.
- Invalid refresh tokens.
- Unexpected logout.
- Unnecessary network traffic.

### **Solution: Single-flight refresh mechanism**

The idea is:

**Only one refresh request should execute at a time. Other requests should wait for its result.**

### **Implementation using JavaScript**

```javascript
let accessToken = null;
let refreshPromise = null;

function setAccessToken(token) {
  accessToken = token;
}

async function refreshAccessToken() {
  // Reuse an existing refresh request.
  if (!refreshPromise) {
    refreshPromise = fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Refresh failed");
        }

        return response.json();
      })
      .then((data) => {
        setAccessToken(data.accessToken);
        return data.accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

### **API request wrapper**

```javascript
async function apiFetch(url, options = {}) {
  const makeRequest = (token) => {
    const headers = new Headers(options.headers);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  };

  let response = await makeRequest(accessToken);

  if (response.status !== 401) {
    return response;
  }

  try {
    const newToken = await refreshAccessToken();

    // Retry only once.
    response = await makeRequest(newToken);

    return response;
  } catch (error) {
    setAccessToken(null);
    throw error;
  }
}
```

### **Execution flow**

```plaintext

5 API requests start
        |
        v
5 requests receive 401
        |
        v
Request 1 starts refresh
        |
        v
Requests 2, 3, 4, 5 wait
        |
        v
Refresh succeeds
        |
        v
New access token stored
        |
        v
All 5 requests retry once
        |
        v
API responses returned

```

### **Important production edge cases**

1. Never retry a failed request indefinitely.
2. Do not call refresh recursively from the refresh endpoint.
3. Handle refresh failure by clearing authentication state.
4. Retry only requests that are safe to retry.
5. For POST operations, use idempotency keys where appropriate.
6. Preserve request bodies correctly, especially for streams and non-replayable bodies.
7. Coordinate refresh across browser tabs if they share a refresh-token cookie.

**Senior-level point:** With refresh-token rotation, single-flight within one JavaScript application is not enough if multiple browser tabs can refresh simultaneously. Consider cross-tab coordination and server-side atomic rotation.

## **12. How do you implement logout in JWT authentication?**

JWT logout is slightly different from traditional session logout.

With a traditional session, the server can invalidate the session.

With a self-contained JWT, the token may remain valid until expiration unless the backend implements revocation.

### **Recommended logout flow**

1. User clicks Logout.
2. Frontend calls the logout API.
3. Backend revokes the refresh token or token family.
4. Backend clears the refresh-token cookie.
5. Frontend clears the in-memory access token.
6. Frontend clears user authentication state.
7. User is redirected to the login page.

### **React frontend**

```javascript
async function logout() {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
  } finally {
    // Clear access token from memory.
    setAccessToken(null);

    // Clear application authentication state.
    setUser(null);

    // Redirect to login.
    window.location.replace("/login");
  }
}
```

The logout endpoint should be protected against CSRF when using cookie-based authentication.

### **Node.js backend**

```javascript
app.post("/api/auth/logout", async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (refreshToken) {
    // Hash token and revoke its server-side record.
    await revokeRefreshToken(refreshToken);
  }

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/api/auth/refresh",
  });

  return res.status(200).json({
    message: "Logged out successfully",
  });
});
```

The cookie-clearing options must match the original cookie's relevant path and domain settings.

### **What about the access token?**

If the access token is still valid, clearing it from the frontend does not invalidate a copy already stolen by someone else.

For stronger logout guarantees:

- Revoke refresh tokens.
- Use short-lived access tokens.
- Maintain an access-token denylist or session-version mechanism when immediate revocation is required.
- Clear authentication state across browser tabs.

### **Logout from all devices**

For example, store refresh-token sessions by user:

```javascript
{
  userId: "12345",
  sessions: [
    {
      tokenHash: "hash-1",
      device: "Laptop",
      revoked: false
    },
    {
      tokenHash: "hash-2",
      device: "Mobile",
      revoked: false
    }
  ]
}
```

When the user selects Logout from all devices:

```javascript
await RefreshToken.updateMany({ userId }, { $set: { revoked: true } });
```

If immediate access-token revocation is required, also invalidate the relevant access-token sessions or token versions.

# **Final senior-level JWT revision**

| #   | Question                           | Key concept                                  |
| --- | ---------------------------------- | -------------------------------------------- |
| 1   | Can JWT be decoded without secret? | Base64URL decoding vs signature verification |
| 2   | What happens when JWT expires?     | `exp` claim and refresh                      |
| 3   | How to invalidate JWT?             | Redis blacklist, token version               |
| 4   | Signing vs encryption?             | JWS vs JWE                                   |
| 5   | Where to store JWT?                | Memory, HttpOnly cookies                     |
| 6   | What if access token is stolen?    | Short expiry, revocation                     |
| 7   | Refresh-token rotation?            | Replace old token and detect reuse           |
| 8   | HS256 vs RS256?                    | Symmetric vs asymmetric                      |
| 9   | Prevent replay attacks?            | DPoP, idempotency, token lifecycle           |
| 10  | Authentication vs authorization?   | Identity vs permissions                      |
| 11  | Concurrent refresh requests?       | Single-flight refresh                        |
| 12  | JWT logout?                        | Revoke refresh token and clear client state  |

## **Recommended architecture for a React + Node.js application**

## **Production authentication architecture**

**React frontend**

Access token held in memory

HTTPS API requests

**Node.js authentication middleware**

Signature, expiration, issuer, audience and authorization checks

**Redis**

Refresh-token records, rotation, revocation

**Database**

Users, roles, permissions, ownership

**Refresh-token cookie**

HttpOnly + Secure + appropriate SameSite + CSRF protection

### **What I would expect a senior React developer to explain**

The most important practical scenario is:

**"A user has opened a banking dashboard in three browser tabs. Their access token expires, multiple API calls return 401, and the refresh token is rotated. How would you prevent duplicate refresh calls, handle concurrent requests, synchronize authentication across tabs, and avoid duplicate financial transactions?"**

This single scenario tests JWT knowledge, React architecture, JavaScript promises, concurrency, browser APIs, security, and backend design.

# **Senior-Level System Design: JWT Refresh Across Three Browser Tabs**

This is a realistic banking application scenario because it combines **authentication, concurrency, cross-tab communication, refresh-token rotation, and transaction safety**.

The key design principle is:

> Coordinate refresh operations across tabs, make token rotation atomic on the backend, and make financial operations independently idempotent.

A browser-side lock alone is not enough. The backend must protect against concurrent refresh requests too.

## **1. Understand the problem**

Assume the user opens three tabs:

```plaintext
Tab A                 Tab B                 Tab C
  |                     |                     |
  | API request         | API request         | API request
  |                     |                     |
  v                     v                     v
  401                   401                   401
  |                     |                     |
  +---------------------+---------------------+
                        |
                        v
             Access token expired
                        |
                        v
             Refresh token R1 available
                        |
                        v
             Three refresh requests?
                        |
                        v
             Rotation conflict!
```

Suppose all three tabs attempt to refresh `R1`:

- Tab A successfully exchanges `R1` for `R2`.
- Tab B sends `R1` after it has been consumed.
- Tab C also sends `R1`.

With strict refresh-token reuse detection, requests from B and C could trigger revocation of the entire token family.

This is why we need coordination at two levels:

1. Browser-level coordination between tabs.
2. Backend-level atomic refresh-token rotation.

## **2. Proposed architecture**

## **Authentication architecture**

**Tab A**

React app

**Tab B**

React app

**Tab C**

React app

**Cross-tab coordination**

Web Locks API + BroadcastChannel

**Node.js Authentication API**

Refresh endpoint + authentication middleware

**Redis / Database**

Atomic token rotation and session state

**Transaction service**

Idempotency and transaction records

The refresh token is stored in a secure HttpOnly cookie shared by the tabs for the same cookie scope. Each tab keeps its access token in memory.

## **3. Prevent duplicate refresh calls across tabs**

There are two browser APIs worth knowing:

- **Web Locks API:** coordinates exclusive access to a named lock across same-origin tabs.
- **BroadcastChannel:** sends messages between same-origin tabs.

We can use them together.

### **Step A: Create a shared authentication channel**

```javascript
// authChannel.js

export const authChannel = new BroadcastChannel("app-auth");

export function broadcastAuthRefresh(accessToken) {
  authChannel.postMessage({
    type: "TOKEN_REFRESHED",
    accessToken,
  });
}

export function broadcastLogout() {
  authChannel.postMessage({
    type: "LOGOUT",
  });
}
```

Each tab listens for updates:

```javascript
// authState.js

import { authChannel } from "./authChannel";

let accessToken = null;
const listeners = new Set();

export function setAccessToken(token) {
  accessToken = token;

  listeners.forEach((listener) => listener(token));
}

export function getAccessToken() {
  return accessToken;
}

export function subscribeToAuth(listener) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

authChannel.addEventListener("message", (event) => {
  if (event.data?.type === "TOKEN_REFRESHED") {
    setAccessToken(event.data.accessToken);
  }

  if (event.data?.type === "LOGOUT") {
    setAccessToken(null);
    window.dispatchEvent(new Event("auth:logout"));
  }
});
```

The other tabs receive the new access token without independently rotating the refresh token.

**Security consideration:** Only broadcast to trusted same-origin application contexts. Do not put refresh tokens, passwords, or other long-lived credentials in these messages. If you prefer not to broadcast access tokens, use a SharedWorker to centralize token handling or a backend access-token bootstrap endpoint.

### **Step B: Use Web Locks to serialize refresh**

```javascript
// refreshAccessToken.js

import { getAccessToken, setAccessToken } from "./authState";

import { authChannel, broadcastAuthRefresh } from "./authChannel";

export async function refreshAccessToken() {
  if (!navigator.locks) {
    throw new Error("Cross-tab locking is unavailable");
  }

  return navigator.locks.request(
    "app-token-refresh",
    { mode: "exclusive" },
    async () => {
      // Another tab may already have refreshed
      // while this tab was waiting for the lock.
      const currentToken = getAccessToken();

      if (currentToken && !isTokenExpired(currentToken)) {
        return currentToken;
      }

      const result = await fetch("/api/auth/refresh", {
        method: "POST",
        credentials: "include",
      });

      if (!result.ok) {
        throw new Error("Refresh failed");
      }

      const data = await result.json();

      setAccessToken(data.accessToken);
      broadcastAuthRefresh(data.accessToken);

      return data.accessToken;
    },
  );
}
```

This illustrates the locking concept, but has an important limitation: a tab that missed the BroadcastChannel event may still have no token after acquiring the lock. Also, a tab's in-memory token is not automatically shared with other tabs.

A more robust implementation uses a **session bootstrap endpoint** after acquiring the lock.

For example:

```plaintext
Tab A acquires lock
    |
    v
Refresh R1 → R2
    |
    v
Tab A releases lock

Tab B acquires lock
    |
    v
GET /api/auth/access-token
    |
    v
Backend validates current R2 cookie
    |
    v
Returns a new short-lived access token
```

The bootstrap endpoint must not rotate the refresh token. It should validate the current session and issue an access token. Protect it with the same cookie and CSRF security considerations as the refresh endpoint.

This approach avoids rotating `R2` to `R3` just because another tab needs an access token.

### **Step C: Handle browsers without Web Locks**

Possible fallback strategies:

- Use a SharedWorker as the single authentication coordinator where supported.
- Use a carefully designed `localStorage` lease lock with an owner ID, expiration, and recovery from abandoned locks.
- Rely on backend atomicity as the final safety boundary.

A `localStorage` lock is not automatically safe: tabs can crash, leases can expire, and two tabs can race to acquire it. Never rely on it instead of backend protection.

## **4. Handle concurrent API requests inside each tab**

Cross-tab locking prevents multiple tabs from independently rotating the same refresh token. Within one tab, use a single-flight promise so many failed API requests share one refresh operation.

```javascript
// apiClient.js

import { getAccessToken, setAccessToken } from "./authState";

import { refreshAccessToken } from "./refreshAccessToken";

let refreshPromise = null;

async function getNewAccessToken() {
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

export async function apiFetch(url, options = {}) {
  const sendRequest = (token) => {
    const headers = new Headers(options.headers);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  };

  let response = await sendRequest(getAccessToken());

  if (response.status !== 401) {
    return response;
  }

  const newToken = await getNewAccessToken();

  // Retry once, never recursively.
  response = await sendRequest(newToken);

  return response;
}
```

### **What happens with five simultaneous requests?**

```plaintext

Request 1 ─┐
Request 2 ─┤
Request 3 ─┼──> 401 responses
Request 4 ─┤
Request 5 ─┘
             |
             v
      Single refresh promise
             |
             v
      One refresh operation
             |
             v
      New access token
             |
      +------+------+------+------+
      |      |      |      |      |
      v      v      v      v      v
     R1     R2     R3     R4     R5
      |      |      |      |      |
      +------+------+------+------+
             |
             v
        API responses

```

In this example, `R1` through `R5` mean the original requests being retried, not refresh tokens.

**Important edge cases:**

- If refresh fails, clear authentication state and require login.
- If the retried request also returns `401`, do not refresh again.
- Do not refresh recursively when the failed endpoint itself is `/api/auth/refresh`.
- Do not retry non-replayable request bodies without reconstructing them.
- A `403` should normally not trigger a token refresh.
- Handle network errors separately from authentication errors.

## **5. Synchronize logout across all tabs**

Suppose the user logs out from Tab A.

Tabs B and C should not remain visually authenticated.

Use BroadcastChannel:

```javascript
// logout.js

import { setAccessToken } from "./authState";

import { broadcastLogout } from "./authChannel";

export async function logout() {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
  } finally {
    setAccessToken(null);

    broadcastLogout();

    window.location.replace("/login");
  }
}
```

Other tabs receive the message:

```javascript
authChannel.addEventListener("message", (event) => {
  if (event.data?.type === "LOGOUT") {
    setAccessToken(null);

    // Clear user state and protected cached data.
    window.location.replace("/login");
  }
});
```

The backend must revoke the refresh-token session. Clearing frontend state alone does not invalidate a stolen token.

For applications with multiple tabs and cached financial data, also clear user-specific query caches when logging out.

## **6. Implement atomic refresh-token rotation on Node.js**

Frontend coordination is useful, but the backend must remain the source of truth.

Consider two refresh requests arriving almost simultaneously because of a browser race, network retry, or another client.

The backend must guarantee that a refresh token cannot be consumed twice.

### **Refresh-token database model**

```javascript
{
  userId: "user-123",
  tokenHash: "sha256-hash",
  familyId: "family-abc",
  expiresAt: Date,
  revokedAt: null,
  replacedBy: null
}
```

### **Rotation logic**

```javascript
async function rotateRefreshToken(oldToken) {
  const oldHash = hashToken(oldToken);

  return database.transaction(async (tx) => {
    const record = await tx.refreshTokens.findOne({
      tokenHash: oldHash,
    });

    if (!record) {
      throw new Error("Invalid refresh token");
    }

    if (record.revokedAt) {
      throw new Error("Refresh token already used");
    }

    if (record.expiresAt <= new Date()) {
      throw new Error("Refresh token expired");
    }

    const newToken = generateSecureRandomToken();
    const newHash = hashToken(newToken);

    // Conditional update: only one request can consume it.
    const updated = await tx.refreshTokens.updateWhere(
      {
        id: record.id,
        revokedAt: null,
      },
      {
        revokedAt: new Date(),
        replacedBy: newHash,
      },
    );

    if (updated !== 1) {
      throw new Error("Refresh token already consumed");
    }

    await tx.refreshTokens.insert({
      userId: record.userId,
      familyId: record.familyId,
      tokenHash: newHash,
      expiresAt: calculateRefreshExpiry(),
      revokedAt: null,
    });

    return {
      userId: record.userId,
      refreshToken: newToken,
    };
  });
}
```

This is illustrative pseudocode: `updateWhere` must be an atomic conditional database update, and the transaction must roll back if inserting the replacement fails.

### **Important production consideration: Reuse detection**

If an already-consumed refresh token appears again, the backend should investigate whether it represents token theft or a legitimate duplicate request.

A robust design can use:

- Atomic rotation.
- A unique refresh-token record.
- Refresh request identifiers.
- A narrowly bounded idempotency/retry policy.
- Token-family revocation when reuse is confirmed.

Do not blindly allow unlimited reuse during a grace period. That would weaken theft detection.

## **7. Prevent duplicate financial transactions**

This is a separate problem from JWT refresh.

Imagine a user submits a transfer request:

```plaintext
POST /api/transfers

{
  "fromAccount": "A100",
  "toAccount": "A200",
  "amount": 5000
}
```

The request reaches the backend, but the response is delayed.

The browser retries the request.

Without protection, the user might accidentally create two transfers.

### **Solution: Idempotency keys**

Generate one unique idempotency key per logical transaction.

```javascript
const idempotencyKey = crypto.randomUUID();

async function createTransfer(transferData) {
  return apiFetch("/api/transfers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(transferData),
  });
}
```

**Critical:** Generate the key once for the user's transaction attempt, not once per network retry.

If the request gets a `401` and the API client retries it after refreshing the token, it must retain the same key.

### **Backend idempotency record**

```javascript
{
  userId: "user-123",
  idempotencyKey: "unique-key",
  requestHash: "request-payload-hash",
  status: "COMPLETED",
  response: {
    transferId: "TRX-1001",
    status: "SUCCESS"
  }
}
```

Create a unique database constraint:

```sql
CREATE UNIQUE INDEX unique_user_idempotency
ON idempotency_records(user_id, idempotency_key);
```

### **Transaction processing**

```javascript
async function createTransfer(req, res) {
  const userId = req.user.sub;
  const key = req.headers["idempotency-key"];

  if (!key) {
    return res.status(400).json({
      message: "Idempotency key required",
    });
  }

  const requestHash = hashTransferPayload(req.body);

  try {
    const result = await database.transaction(async (tx) => {
      const existing = await tx.idempotency.findOne({
        userId,
        key,
      });

      if (existing) {
        if (existing.requestHash !== requestHash) {
          throw new Error("IDEMPOTENCY_KEY_CONFLICT");
        }

        return existing.response;
      }

      const transfer = await tx.transfers.create({
        userId,
        ...validateTransfer(req.body),
      });

      await tx.idempotency.create({
        userId,
        key,
        requestHash,
        response: {
          transferId: transfer.id,
          status: "PENDING",
        },
      });

      return {
        transferId: transfer.id,
        status: "PENDING",
      };
    });

    return res.status(202).json(result);
  } catch (error) {
    if (error.message === "IDEMPOTENCY_KEY_CONFLICT") {
      return res.status(409).json({
        message: "Key reused with different request data",
      });
    }

    throw error;
  }
}
```

This example demonstrates the concept, not a complete payment implementation. In production, the unique-key insertion must be concurrency-safe, and the idempotency record and transaction creation must be committed atomically. A duplicate concurrent request should wait for or return the existing operation's result rather than execute it again.

For an external payment provider, use its idempotency mechanism as well. A database transaction alone cannot guarantee exactly-once execution across an external system.

### **What if the server crashes?**

Consider:

```plaintext
Request received
     |
     v
Transaction record created
     |
     v
Server crashes before response
     |
     v
Client retries same idempotency key
     |
     v
Backend finds existing transaction
     |
     v
Returns existing transaction status
```

This is why the idempotency record must survive beyond the HTTP request.

## **8. Complete end-to-end execution**

Let's combine everything.

```plaintext

USER OPENS THREE TABS
          |
          v
Tab A          Tab B          Tab C
  |              |              |
  +--------------+--------------+
                 |
                 v
       Multiple API requests
                 |
                 v
          Access token expires
                 |
                 v
           API returns 401
                 |
                 v
      Single-flight per tab
                 |
                 v
       Acquire cross-tab lock
                 |
                 v
       Check current session
                 |
         +-------+-------+
         |               |
    Token refreshed?    No
         |               |
        Yes              v
         |         Refresh endpoint
         |               |
         |               v
         |       Backend atomic rotation
         |               |
         |               v
         |         R1 becomes R2
         |               |
         +-------+-------+
                 |
                 v
       Broadcast new access token
                 |
                 v
       All tabs update auth state
                 |
                 v
       Retry original API requests
                 |
                 v
       Transfer request retains
       original idempotency key
                 |
                 v
       Backend checks idempotency
                 |
          +------+------+
          |             |
       Existing       New key
          |             |
       Return         Process
       result         transfer
          |             |
          +------+------+
                 |
                 v
        No duplicate transfer

```

## **9. What can go wrong? Senior-level edge cases**

| Scenario                                     | Expected solution                                            |
| -------------------------------------------- | ------------------------------------------------------------ |
| Three tabs refresh simultaneously            | Web Locks + backend atomic rotation                          |
| Tab crashes while holding coordination state | Lock release or lease recovery                               |
| Tab misses BroadcastChannel message          | Session bootstrap endpoint                                   |
| Refresh request times out                    | Resolve outcome safely; don't blindly reuse a consumed token |
| Refresh token is reused                      | Detect and handle token-family compromise                    |
| Two API calls get 401                        | Single-flight promise                                        |
| Retried API request gets 401                 | Stop retrying and handle authentication failure              |
| Transfer request is retried                  | Same idempotency key                                         |
| Same idempotency key, different payload      | Return conflict                                              |
| User logs out in another tab                 | Broadcast logout and revoke session                          |
| User opens a new tab                         | Bootstrap access token from the existing valid session       |
| Server crashes during transfer               | Durable transaction state and idempotent recovery            |

## **10. Interview answer: How I would explain this in 2 minutes**

Here is a concise senior-level response you can use in an interview.

I would solve this at three levels: frontend request coordination, cross-tab authentication synchronization, and backend concurrency protection.

**First, within each React tab**, I would implement a single-flight refresh mechanism using a shared Promise. If multiple API requests return 401 simultaneously, they all wait for the same refresh operation instead of independently calling the refresh endpoint.

**Second, across browser tabs**, I would use the Web Locks API to coordinate refresh operations and BroadcastChannel to distribute authentication-state changes. The tab that acquires the lock checks whether a valid token is already available, refreshes only when necessary, and broadcasts the new short-lived access token. A session bootstrap endpoint can handle tabs that miss the broadcast.

**Third, on the backend**, I would implement atomic refresh-token rotation using a database transaction or Redis atomic operation. The old refresh token must be consumed only once. I would also implement token-family tracking and reuse detection to identify suspicious refresh-token reuse.

For financial transactions, I would use idempotency keys. The frontend generates one key per logical transaction and preserves it across retries. The backend enforces a unique constraint and stores the transaction result so duplicate requests return the original result rather than processing the transaction again.

Finally, I would synchronize logout across tabs, revoke refresh sessions on the backend, clear in-memory authentication state, and handle refresh failures gracefully.

The important distinction is that frontend locks improve coordination, but backend atomicity and idempotency provide the actual correctness and safety guarantees.

## **11. What to practice next**

For a senior React interview, I would implement this in the following order:

1. Axios/fetch interceptor with single-flight refresh.
2. Cross-tab synchronization using BroadcastChannel.
3. Web Locks API integration.
4. Node.js refresh-token rotation with Redis or a database transaction.
5. Refresh-token reuse detection.
6. Idempotent transfer API with database uniqueness constraints.
7. Multi-tab logout and session recovery.

The most challenging implementation is **refresh-token rotation with concurrent tabs and network failures**. It tests whether you understand the difference between client-side coordination and server-side correctness.
