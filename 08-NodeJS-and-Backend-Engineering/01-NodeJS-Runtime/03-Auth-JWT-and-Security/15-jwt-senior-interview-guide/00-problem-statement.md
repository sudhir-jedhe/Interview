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

