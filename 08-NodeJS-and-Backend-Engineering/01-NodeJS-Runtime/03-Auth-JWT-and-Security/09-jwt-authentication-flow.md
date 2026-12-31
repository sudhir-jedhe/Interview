**_JWT Authentication Flow .md_**

JWT (JSON Web Token) is one of the most widely used authentication mechanisms in modern web applications. Here’s how it works:

✅ 1. User Login
The user submits credentials (email & password).

✅ 2. Credential Validation
The server verifies the credentials against the database.

✅ 3. JWT Generation
If authentication succeeds, the server generates a JWT containing:

- Header
- Payload (user information/claims)
- Signature

✅ 4. Token Storage
The client stores the token securely (preferably in HttpOnly Cookies).

✅ 5. Authenticated Requests
The token is sent with every request using the Authorization header:

✅ 6. Token Verification
The server validates:

- Token signature
- Expiration time
- User claims/permissions

✅ 7. Access Protected Resources
If the token is valid, the user gains access to secured APIs and resources.

💡 Why JWT?
✔ Stateless Authentication
✔ Scalable for Microservices
✔ Reduced Server-Side Session Management
✔ Works seamlessly with REST APIs

⚠️ Best Practices

- Use HTTPS only
- Keep token expiration short
- Implement Refresh Tokens
- Avoid storing sensitive data in JWT payloads
- Prefer HttpOnly Secure Cookies over localStorage

![alt text](../../../Assets/images/image-11.png)

# **JWT Authentication – Complete Flow with Node.js, Express & React**

JWT (JSON Web Token) is a token-based authentication mechanism used to verify a user's identity when accessing protected APIs.

Let's understand the complete production-style authentication flow.

## **1. Overall JWT authentication architecture**

**React Frontend**

Login form · Protected routes

**Node.js Authentication API**

Validate credentials · Issue tokens

**PostgreSQL**

Users · Password hashes

**Redis**

Refresh token sessions · Revocation

**Protected APIs**

Verify access token · Check authorization

## **2. Step 1 – User login**

The user enters their email and password.

React example:

```typescript
async function login(email: string, password: string) {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}
```

The browser sends the credentials to the backend over HTTPS.

## **3. Step 2 – Validate credentials**

The backend finds the user and compares the submitted password with the stored password hash.

Never store plain-text passwords.

Install:

```bash
npm install bcryptjs jsonwebtoken express cookie-parser
npm install -D @types/jsonwebtoken
```

Example:

```typescript
import bcrypt from "bcryptjs";

async function validateUser(email: string, password: string) {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    return null;
  }

  return user;
}
```

In production, use generic login errors to avoid revealing whether an account exists.

## **4. Step 3 – Generate JWT**

A JWT consists of three Base64URL-encoded sections:

```plaintext
HEADER.PAYLOAD.SIGNATURE
```

Example:

**HEADER**

```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**PAYLOAD**

```json
{
  "sub": "user-123",
  "role": "customer",
  "iat": 1798700000,
  "exp": 1798700900
}
```

**SIGNATURE**

```plaintext
HMACSHA256(
  base64url(header) + "." +
  base64url(payload),
  SECRET_KEY
)
```

Generate a token:

```typescript
import jwt from "jsonwebtoken";

const accessToken = jwt.sign(
  {
    role: user.role,
  },
  process.env.JWT_ACCESS_SECRET!,
  {
    subject: user.id,
    expiresIn: "15m",
    issuer: "my-app",
    audience: "my-app-api",
    algorithm: "HS256",
  },
);
```

Important:

- JWT payloads are encoded, not encrypted.
- Anyone possessing a token can generally decode its payload.
- Never put passwords, payment details, or sensitive personal information in it.
- Use strong, securely stored signing keys.

## **5. Step 4 – Store the token securely**

A common production design is:

| Token         | Storage                | Lifetime        |
| ------------- | ---------------------- | --------------- |
| Access token  | In-memory client state | Short           |
| Refresh token | HttpOnly Secure cookie | Longer, rotated |

Set cookies from the backend:

```typescript
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
```

`HttpOnly` prevents JavaScript from reading the cookie. `Secure` requires HTTPS.

Cookies are automatically attached by the browser under applicable cookie rules, so protect cookie-authenticated state-changing endpoints against CSRF using appropriate SameSite settings, Origin checks, and CSRF tokens where needed.

## **6. Step 5 – Send authenticated requests**

The React application keeps the access token in memory and sends it in the Authorization header.

```typescript
async function getProfile(accessToken: string) {
  return fetch("/api/users/profile", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
```

The server receives:

```http
GET /api/users/profile HTTP/1.1
Authorization: Bearer eyJhbGciOi...
```

## **7. Step 6 – Verify JWT in Node.js**

Create authentication middleware.

```typescript
import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

function authenticateToken(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET!, {
      algorithms: ["HS256"],
      issuer: "my-app",
      audience: "my-app-api",
    }) as jwt.JwtPayload;

    if (typeof payload.sub !== "string" || typeof payload.role !== "string") {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    req.user = {
      id: payload.sub,
      role: payload.role,
    };

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
```

JWT verification checks the signature, expiry, issuer, audience and allowed algorithm.

Authentication alone does not establish permission to access a particular resource.

## **8. Step 7 – Access protected APIs**

```typescript
app.get(
  "/api/users/profile",
  authenticateToken,
  async (req: AuthRequest, res) => {
    const user = await userRepository.findById(req.user!.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      id: user.id,
      email: user.email,
      role: user.role,
    });
  },
);
```

For authorization, add role or resource-level checks:

```typescript
function allowRoles(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
}
```

Usage:

```typescript
app.get(
  "/api/admin/reports",
  authenticateToken,
  allowRoles("admin"),
  getAdminReports,
);
```

## **9. Access token vs Refresh token**

This is one of the most important senior-level interview topics.

**Access token**

Short-lived

Used to access protected APIs.

Example lifetime: 15 minutes.

**Refresh token**

Longer-lived

Used to obtain a new access token.

Example lifetime: 7 days.

### **Refresh token flow**

```plaintext
React Application
       |
       | Access token expired
       v
POST /api/auth/refresh
       |
       | HttpOnly refresh cookie
       v
Node.js Authentication API
       |
       v
Validate refresh session
       |
       v
Rotate refresh token
       |
       +------> New access token
       |
       +------> New refresh cookie
```

Refresh tokens should be rotated and stored server-side as hashed values or securely managed session records.

If an old rotated token is reused, the server should detect the reuse and revoke the affected token family/session according to its security policy.

### **Example refresh endpoint concept**

```typescript
app.post("/api/auth/refresh", async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.sendStatus(401);
  }

  // 1. Verify token signature and expiry.
  // 2. Check session record in database/Redis.
  // 3. Ensure token has not already been rotated.
  // 4. Atomically rotate refresh token.
  // 5. Issue new access token.
  // 6. Set new refresh cookie.

  res.json({
    accessToken: "new-short-lived-access-token",
  });
});
```

This is an outline, not a complete secure refresh implementation. In production, rotation and reuse detection must be atomic to handle concurrent refresh requests correctly.

## **10. Complete React API request flow**

A simple in-memory access token example:

```typescript
let accessToken: string | null = null;

export function setAccessToken(token: string) {
  accessToken = token;
}

export async function apiFetch(url: string) {
  const response = await fetch(url, {
    headers: {
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    credentials: "include",
  });

  if (response.status === 401) {
    // Call refresh flow once, then retry the request.
  }

  return response;
}
```

For a production API client, also handle concurrent 401 responses through a single shared refresh operation, retry requests only once, and avoid infinite refresh loops.

## **11. JWT vs Session-based Authentication**

| Feature              | JWT                         | Session                      |
| -------------------- | --------------------------- | ---------------------------- |
| Authentication state | Token claims                | Server-side session          |
| Server storage       | May be stateless for access | Session record required      |
| Revocation           | More involved               | Usually straightforward      |
| Scaling              | Verify using shared keys    | Shared session store         |
| Browser storage      | Header or cookie            | Usually cookie               |
| Best use             | Distributed API systems     | Traditional web applications |

**Important:** JWT does not automatically make an application more scalable. Session-based authentication with Redis can scale very well too.

## **12. Senior-level JWT interview questions**

**Test your understanding**

**Q1. If a JWT is not expired, can the user still be logged out?**

Yes. Revoke the refresh session, denylist a token identifier when necessary, or use short access-token lifetimes. Stateless access tokens otherwise remain valid until expiry.

**Q2. What happens if someone steals an access token?**

They may impersonate its owner until it expires or is otherwise rejected. Use HTTPS, short lifetimes, secure storage and appropriate revocation controls.

**Q3. Why is HttpOnly not a complete XSS solution?**

It prevents JavaScript from reading the cookie, but injected scripts may still perform actions through the authenticated browser.

**Q4. Why do we need CSRF protection with cookies?**

Browsers can automatically attach cookies to requests. A malicious site may try to trigger authenticated state-changing requests.

**Q5. What happens if two refresh requests arrive simultaneously?**

Naive rotation can cause one request to invalidate the other's token. Coordinate refresh operations and perform rotation atomically.

**Q6. Should JWT contain user permissions?**

It can contain coarse-grained claims, but sensitive or frequently changing permissions should be checked against current authoritative data.

**Q7. Difference between 401 and 403?**

401 means valid authentication is missing or failed. 403 means the authenticated identity lacks permission.

**Senior developer takeaway:** JWT authentication is not just generating and verifying a token. A production authentication system needs secure credential validation, token lifecycle management, refresh rotation, revocation, CSRF protection, authorization, and reliable handling of concurrent requests.
