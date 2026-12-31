***Access Token vs Refresh Token.md***

Access Token vs Refresh Token
If a JWT proves that you're authenticated, why do modern applications use two tokens instead of one?

The answer is security.

Let's understand it.
Imagine you check into a hotel.

At reception, you're given:

* A room key card.
* Your identity proof remains with you.

The room key lets you enter your room, but if you lose it, the hotel can deactivate it and issue a new one.

Modern authentication works in a similar way.

Access Token

An Access Token is your temporary identity card.

Every time your application calls a protected API, it sends the Access Token.

Authorization: Bearer <Access Token>

The server verifies the token and, if it's valid, allows the request.

Access Tokens are intentionally short-lived.

Most applications keep them valid for only a few minutes to a few hours.

Why?
Because if an attacker steals an Access Token, they can only misuse it for a limited time.

Refresh Token
Now imagine you're still staying at the hotel after your room key expires.

Instead of going through the entire check-in process again, you visit reception and receive a new room key.

That's exactly what a Refresh Token does.

When your Access Token expires:

* The application sends the Refresh Token to the authentication server.
* The server verifies it.
* If it's valid, the server issues a brand-new Access Token.
* The user continues working without logging in again.

This creates a much smoother user experience.

Why not use a Refresh Token for every request?

Because Refresh Tokens are much more powerful.

If someone steals a Refresh Token, they can continue generating new Access Tokens.

That's why Refresh Tokens should never be sent with every API request.

Instead, they're stored securely and used only when the Access Token expires.

Best practices

* Keep Access Tokens short-lived.
* Rotate Refresh Tokens whenever possible.
* Store Refresh Tokens securely.
* Revoke Refresh Tokens when a user logs out or changes their password.
* Always use HTTPS to protect tokens during transmission.

Key takeaway
Think of it this way:
Access Token = Your temporary room key.
Refresh Token = Reception's authority to issue a new room key.
One is used frequently.
The other is used sparingly and protected much more carefully.

Here is a recreated, highly structured, and visually engaging breakdown of **Access Token vs. Refresh Token**.

---

# Access Token vs. Refresh Token 🔑

If a JWT proves that you're authenticated, why do modern applications use **two tokens** instead of just one?

The answer comes down to a fundamental trade-off: **Security vs. User Experience**.

---

### The Hotel Analogy 🏨

Imagine checking into a hotel:

* **Access Token = Your Room Key Card:** You swipe it frequently to enter your room or access the gym. If you drop it in the hallway, it expires quickly so a stranger can't use it for long.
* **Refresh Token = Your ID / Booking Confirmation:** You keep this stored safely in your wallet. You only show it at reception when your key card expires so they can issue you a fresh one—without making you register from scratch.

---

### 1. The Access Token (The Temporary Key)

The **Access Token** is sent with **every API request** to access protected routes.

```http
GET /api/user/profile
Authorization: Bearer <Access_Token>

```

* **Purpose:** Grants immediate, stateless authorization to backend resources.
* **Lifespan:** Intentionally **short-lived** (e.g., 5 to 15 minutes).
* **Storage Location:** Kept in memory (application state) or an `HttpOnly` cookie.
* **Why keep it short-lived?** If an attacker intercepts or steals an Access Token via an XSS vulnerability, the blast radius is strictly limited to a few minutes before the token becomes useless.

---

### 2. The Refresh Token (The Authority Key)

The **Refresh Token** is used **only** when the current Access Token expires.

```text
 Client                                                Auth Server
   │                                                        │
   │─── 1. POST /auth/refresh (Sends Refresh Token) ───────►│
   │                                                        │
   │◄── 2. Returns New Access Token + New Refresh Token ────│

```

* **Purpose:** Obtains a new Access Token without forcing the user to type their username and password again.
* **Lifespan:** **Long-lived** (e.g., 7 days, 30 days, or several months).
* **Storage Location:** Stored with maximum security—typically inside a secure, `HttpOnly`, `SameSite=Strict` cookie, or encrypted mobile storage (iOS Keychain / Android Keystore).
* **Why not send it with every request?** Because a Refresh Token has long-term power. Minimizing its network exposure drastically reduces the chance of interception.

---

### Comparison Matrix

| Feature                    | Access Token                       | Refresh Token                              |
| -------------------------- | ---------------------------------- | ------------------------------------------ |
| **Primary Role**           | Accesses protected resources/APIs  | Generates new Access Tokens                |
| **Transmission Frequency** | Sent with **every** HTTP request   | Sent **only** when renewing expired access |
| **Lifespan**               | Very Short (5 – 15 minutes)        | Long (Days to Months)                      |
| **Stored Where**           | In-Memory (State) or Cookie        | Secure `HttpOnly` Cookie / OS Keyring      |
| **Database Lookup**        | Stateless (Verified via Signature) | Stateful (Checked/Revoked in DB/Redis)     |

---

### Production Best Practices 🛡️

1. **Implement Refresh Token Rotation (RTR):** Every time a Refresh Token is used, invalidate it and issue a *new* Refresh Token alongside the new Access Token. If an old Refresh Token is re-used, revoke the entire token family immediately—this signals a potential token theft attempt!
2. **Revocation & Logout:** Maintain a blacklist or token family state in Redis so that when a user clicks "Logout" or changes their password, all active Refresh Tokens are revoked immediately.
3. **Strict HTTPS:** Always enforce TLS 1.3 across all endpoints to ensure tokens can never be sniffed over public Wi-Fi networks.

---

### Key Takeaway

> **Access Token** = Used **frequently**, carries **low trust**, and expires **quickly**.
> **Refresh Token** = Used **sparingly**, carries **high trust**, and is protected **strictly**.

Here is a complete, production-ready **JWT Authentication & Refresh Token Rotation (RTR)** implementation using **Express.js**, **TypeScript**, **Mongoose**, and **Redis** (for instant token revocation).

---

### Key Production Features Included

1. **Refresh Token Rotation (RTR):** Every refresh request invalidates the used refresh token and issues a new pair.
2. **Reuse Detection & Automatic Revocation:** If a previously used refresh token is presented (indicating a stolen token replay attack), the entire token family for that user is immediately revoked from Redis.
3. **`HttpOnly` Cookie Storage:** Refresh tokens are stored in `HttpOnly`, `Secure`, `SameSite` cookies to protect against XSS exfiltration.
4. **Strong Typing:** Express `Request` interface is extended to include strongly-typed `req.user`.

---

### Folder Structure

```text
src/
├── config/
│   ├── env.ts
│   └── redis.ts
├── middleware/
│   └── auth.middleware.ts
├── models/
│   └── user.model.ts
├── services/
│   └── token.service.ts
├── controllers/
│   └── auth.controller.ts
├── routes/
│   └── auth.routes.ts
└── types/
    └── express.d.ts

```

---

### 1. Express Type Declarations (`src/types/express.d.ts`)

```typescript
import { JwtPayload } from '../services/token.service';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

```

---

### 2. Token Service (`src/services/token.service.ts`)

```typescript
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { redisClient } from '../config/redis';

export interface JwtPayload {
  userId: string;
  role: string;
  tokenId?: string; // Unique identifier for refresh token
}

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'super-access-secret';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'super-refresh-secret';

const ACCESS_TOKEN_EXP = '15m'; // Short-lived access token
const REFRESH_TOKEN_EXP_SECONDS = 7 * 24 * 60 * 60; // 7 Days in seconds

export class TokenService {
  // Generate Access Token (15 Minutes)
  static generateAccessToken(payload: Omit<JwtPayload, 'tokenId'>): string {
    return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXP });
  }

  // Generate Refresh Token and store metadata in Redis (7 Days)
  static async generateRefreshToken(userId: string, role: string): Promise<string> {
    const tokenId = uuidv4();
    const token = jwt.sign({ userId, role, tokenId }, REFRESH_TOKEN_SECRET, {
      expiresIn: `${REFRESH_TOKEN_EXP_SECONDS}s`,
    });

    // Store token validity in Redis: key = user:refresh:<userId>:<tokenId>
    const redisKey = `user:refresh:${userId}:${tokenId}`;
    await redisClient.set(redisKey, 'valid', { EX: REFRESH_TOKEN_EXP_SECONDS });

    return token;
  }

  // Verify Access Token
  static verifyAccessToken(token: string): JwtPayload {
    return jwt.verify(token, ACCESS_TOKEN_SECRET) as JwtPayload;
  }

  // Verify Refresh Token with Rotation & Reuse Detection
  static async rotateRefreshToken(oldRefreshToken: string): Promise<{ newAccessToken: string; newRefreshToken: string }> {
    let decoded: JwtPayload;

    try {
      decoded = jwt.verify(oldRefreshToken, REFRESH_TOKEN_SECRET) as JwtPayload;
    } catch (err) {
      throw new Error('UNAUTHORIZED: Invalid or expired refresh token');
    }

    const { userId, role, tokenId } = decoded;
    if (!tokenId) throw new Error('UNAUTHORIZED: Malformed refresh token');

    const redisKey = `user:refresh:${userId}:${tokenId}`;
    const tokenStatus = await redisClient.get(redisKey);

    // REUSE DETECTION / REPLAY ATTACK SAFEGUARD
    if (!tokenStatus) {
      // Token was either already used/deleted or never existed!
      // Revoke ALL active refresh tokens for this user family to contain breach
      await this.revokeAllUserTokens(userId);
      throw new Error('SECURITY_ALERT: Refresh token reuse detected! All active sessions revoked.');
    }

    // Step 1: Invalidate the used refresh token immediately
    await redisClient.del(redisKey);

    // Step 2: Issue fresh token pair
    const newAccessToken = this.generateAccessToken({ userId, role });
    const newRefreshToken = await this.generateRefreshToken(userId, role);

    return { newAccessToken, newRefreshToken };
  }

  // Revoke all tokens for a user (e.g. on reuse detection or full logout)
  static async revokeAllUserTokens(userId: string): Promise<void> {
    const keys = await redisClient.keys(`user:refresh:${userId}:*`);
    if (keys.length > 0) {
      await redisClient.del(keys);
    }
  }

  // Revoke a single token (standard logout)
  static async revokeSingleToken(refreshToken: string): Promise<void> {
    try {
      const decoded = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET) as JwtPayload;
      if (decoded.tokenId) {
        await redisClient.del(`user:refresh:${decoded.userId}:${decoded.tokenId}`);
      }
    } catch {
      // Token already invalid or expired
    }
  }
}

```

---

### 3. Authentication Middleware (`src/middleware/auth.middleware.ts`)

```typescript
import { Request, Response, NextFunction } from 'express';
import { TokenService } from '../services/token.service';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required: No bearer token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = TokenService.verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired access token', code: 'TOKEN_EXPIRED' });
  }
};

export const authorize = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access forbidden: Insufficient permissions' });
    }
    next();
  };
};

```

---

### 4. Auth Controller (`src/controllers/auth.controller.ts`)

```typescript
import { Request, Response } from 'express';
import { TokenService } from '../services/token.service';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Days
};

export class AuthController {
  // Login Handler
  static async login(req: Request, res: Response) {
    // ... Validate user credentials from database ...
    const mockUser = { _id: 'usr_102030', role: 'admin' }; // Example user

    const accessToken = TokenService.generateAccessToken({
      userId: mockUser._id,
      role: mockUser.role,
    });

    const refreshToken = await TokenService.generateRefreshToken(mockUser._id, mockUser.role);

    // Attach Refresh Token as HttpOnly Cookie
    res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);

    return res.json({
      accessToken,
      user: { id: mockUser._id, role: mockUser.role },
    });
  }

  // Refresh Token Rotation Handler
  static async refresh(req: Request, res: Response) {
    const oldRefreshToken = req.cookies.refreshToken;

    if (!oldRefreshToken) {
      return res.status(401).json({ message: 'Refresh token cookie missing' });
    }

    try {
      const { newAccessToken, newRefreshToken } = await TokenService.rotateRefreshToken(oldRefreshToken);

      // Set rotated refresh token in HttpOnly cookie
      res.cookie('refreshToken', newRefreshToken, COOKIE_OPTIONS);

      return res.json({ accessToken: newAccessToken });
    } catch (error: any) {
      // Clear cookie if rotation failed or token reuse detected
      res.clearCookie('refreshToken', COOKIE_OPTIONS);
      return res.status(401).json({ message: error.message || 'Token refresh failed' });
    }
  }

  // Logout Handler
  static async logout(req: Request, res: Response) {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      await TokenService.revokeSingleToken(refreshToken);
    }

    res.clearCookie('refreshToken', COOKIE_OPTIONS);
    return res.json({ message: 'Logged out successfully' });
  }
}

```

---

### 5. Express Routes (`src/routes/auth.routes.ts`)

```typescript
import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// Public Routes
router.post('/login', AuthController.login);
router.post('/refresh', AuthController.refresh);
router.post('/logout', AuthController.logout);

// Protected Routes
router.get('/profile', authenticate, (req, res) => {
  res.json({ message: 'Access granted to profile', user: req.user });
});

router.get('/admin-dashboard', authenticate, authorize('admin'), (req, res) => {
  res.json({ message: 'Welcome Admin!' });
});

export default router;

```

---

### Client Integration Pattern (Axios Interceptor)

On the React/Frontend side, use an Axios interceptor to catch `401` errors and silently request a new access token using the HttpOnly cookie:

```typescript
import axios from 'axios';

const api = axios.create({ baseURL: 'https://api.yourdomain.com' });

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Send refresh request (Cookie automatically included via withCredentials)
        const res = await axios.post('/api/auth/refresh', {}, { withCredentials: true });
        const { accessToken } = res.data;

        // Attach new token to original request and retry
        api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        // Redirect user to login page
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

```

************************

Your explanation of Access Tokens and Refresh Tokens is fundamentally correct, and the Express + Redis + React/Axios example is a useful senior-level authentication scenario.

However, I would **not call the implementation production-ready yet**. There are several security and concurrency issues that are important in real banking, insurance, and enterprise applications.

The biggest ones are:

1. Refresh-token rotation is not atomic.
2. Concurrent refresh requests can incorrectly revoke a valid session.
3. Redis `KEYS` is unsuitable for production-wide revocation.
4. The refresh endpoint needs CSRF protection when using cookies.
5. The Axios interceptor needs to handle multiple simultaneous 401 responses.
6. The implementation doesn't distinguish expired access tokens from other authentication failures.

Let's review the concepts and code.

# **1. Access Token vs Refresh Token — corrections**

Your hotel analogy is useful, but one detail needs correction:

A refresh token is not necessarily a JWT. It can be an opaque, cryptographically random string.

Both designs are possible:

| Feature    | Access Token                           | Refresh Token                        |
| ---------- | -------------------------------------- | ------------------------------------ |
| Purpose    | Access protected resources             | Obtain new access tokens             |
| Lifetime   | Usually short                          | Usually longer                       |
| Format     | Often JWT                              | JWT or opaque random value           |
| Sent to    | Resource/API server                    | Authorization server                 |
| Validation | Signature, expiry, claims              | Server-side session/token validation |
| Revocation | More difficult for self-contained JWTs | Easier with server-side state        |
| Frequency  | API requests                           | Token renewal only                   |

**Important distinction:** JWT is a token format, not an authentication strategy by itself.

Also, short-lived access tokens reduce the window of misuse after theft, but do not eliminate the risk. An attacker can still use a stolen token until it expires or is otherwise rejected.

# **2. Correct authentication flow**

## **Login and API access**

**React application**

User submits credentials

POST /auth/login

**Authentication server**

Validates credentials and creates token pair

**Access Token**

Short-lived

Returned to application; held in memory

**Refresh Token**

Longer-lived

Stored in Secure, HttpOnly cookie

## **Protected API request**

**React application**

Authorization: Bearer access_token

**API server**

Verifies access token and authorizes request

## **Access token expires**

**React application**

POST /auth/refresh with refresh cookie

**Authentication server**

Validates, rotates and replaces refresh token

**New access token + new refresh cookie**

Application retries the original request

One architecture distinction: the resource API and authentication server can be separate services, but they can also be implemented within the same backend.

# **3. Critical backend problems**

## **Problem A: Refresh-token rotation is not atomic**

Your implementation does:

```typescript
const tokenStatus = await redisClient.get(redisKey);

if (!tokenStatus) {
  await this.revokeAllUserTokens(userId);
}

await redisClient.del(redisKey);

const newRefreshToken = await this.generateRefreshToken(userId, role);
```

Consider two requests arriving at nearly the same time:

| Request A              | Request B              |
| ---------------------- | ---------------------- |
| Reads old token: valid |                        |
|                        | Reads old token: valid |
| Deletes old token      |                        |
|                        | Deletes old token      |
| Creates new token A    |                        |
|                        | Creates new token B    |

Both requests can succeed.

This defeats single-use rotation.

**Correction:** Make token consumption atomic. Redis Lua scripting or an appropriate Redis transaction can ensure only one request successfully consumes a particular refresh token.

Conceptually:

```plaintext
Atomic operation:

1. Check whether token exists.
2. Delete token if valid.
3. Return success/failure.

Only one request can succeed.
```

Also, a duplicate refresh request caused by legitimate concurrent browser activity should not automatically be interpreted as definitive proof of theft without considering the session and rotation policy.

## **Problem B:&#x20;**`KEYS`**&#x20;is dangerous in production**

Your implementation:

```typescript
const keys = await redisClient.keys(
  `user:refresh:${userId}:*`
);
```

Redis `KEYS` can block Redis while scanning a large keyspace.

Use a session index, a Redis set, or a database-backed session table instead.

For example:

```plaintext
user:sessions:<userId>
    |
    ├── session-101
    ├── session-102
    └── session-103
```

On logout-all:

1. Retrieve the user's active session identifiers.
2. Revoke those sessions.
3. Remove the index entries.

For large deployments, use bounded operations and appropriate expiration policies.

## **Problem C: Hardcoded fallback secrets**

This is unsafe:

```typescript
const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "super-access-secret";
```

If the environment variable is missing, the application silently starts with a predictable secret.

Instead, fail during startup:

```typescript
function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

const ACCESS_TOKEN_SECRET = requireEnv("ACCESS_TOKEN_SECRET");
const REFRESH_TOKEN_SECRET = requireEnv("REFRESH_TOKEN_SECRET");
```

In production, secrets should be generated securely and managed using an appropriate secret-management system.

## **Problem D: Refresh token reuse detection is too broad**

Your code says:

```typescript
if (!tokenStatus) {
  await this.revokeAllUserTokens(userId);
}
```

There are several possible reasons a token might be missing:

* It was already rotated.
* It expired.
* The user logged out.
* Its session was revoked.
* It was replayed by an attacker.

These situations should not automatically have identical handling.

A stronger design uses a **refresh-token family** for each login session:

```plaintext
User 101
  |
  ├── Browser session A
  │     └── Token family A
  │           ├── Refresh token 1 (consumed)
  │           └── Refresh token 2 (active)
  │
  └── Mobile session B
        └── Token family B
              └── Refresh token 1 (active)
```

If reuse of a previously consumed token is confirmed, revoke the affected token family. This avoids unnecessarily logging the user out of unrelated devices.

Also, the server needs to distinguish a consumed token from an unknown or expired token. Store rotation history or a consumed-token marker for the relevant retention period.

## **Problem E: JWT validation needs stronger claim checks**

Your current verification:

```typescript
jwt.verify(token, ACCESS_TOKEN_SECRET);
```

should also enforce the expected token type, issuer, audience, and allowed signing algorithm.

For example:

```typescript
const payload = jwt.verify(
  token,
  ACCESS_TOKEN_SECRET,
  {
    algorithms: ["HS256"],
    issuer: "your-auth-server",
    audience: "your-api",
  }
);
```

The token should also contain claims that identify its intended purpose.

For example:

```typescript
{
  sub: "user-101",
  iss: "your-auth-server",
  aud: "your-api",
  tokenType: "access",
  exp: 1234567890
}
```

Do not accept a refresh token as an access token, or vice versa. Use separate validation rules and signing keys, and explicitly validate the token purpose.

Also, consider whether `role` should be trusted from the JWT indefinitely. If a user's permissions change, an existing token can retain stale authorization claims until it expires or is otherwise invalidated.

## **Problem F: Access-token error responses are misleading**

Your middleware currently returns:

```typescript
{
  message: "Invalid or expired access token",
  code: "TOKEN_EXPIRED"
}
```

for every verification failure.

But the token could be:

* Expired.
* Malformed.
* Incorrectly signed.
* Signed with an unexpected algorithm.
* Issued for another audience.

These should not all be described as expired.

Use consistent authentication error codes and log the detailed reason securely on the server. Avoid exposing sensitive verification details to clients.

# **4. Cookie security and CSRF**

Your cookie configuration:

```typescript
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};
```

is a good starting point, but it needs context.

| Cookie setting | Purpose                                      |
| -------------- | -------------------------------------------- |
| `httpOnly`     | Prevents JavaScript from reading the cookie  |
| `secure`       | Sends the cookie only over HTTPS             |
| `sameSite`     | Restricts cross-site cookie sending          |
| `maxAge`       | Sets cookie lifetime                         |
| `path`         | Limits the URL path where the cookie is sent |

### **Important: HttpOnly does not prevent CSRF**

An `HttpOnly` cookie protects the cookie value from direct JavaScript access. But the browser can still automatically attach it to qualifying requests.

Therefore, an attacker may attempt to trigger a request using the victim's authenticated browser session.

For cookie-authenticated refresh and other state-changing endpoints, consider:

* CSRF tokens.
* Origin and Referer validation.
* Appropriate `SameSite` policy.
* Restricting accepted content types and request origins.

### **SameSite depends on your deployment**

For a frontend and backend on different sites, `SameSite=None; Secure` may be necessary, along with correct credentialed CORS configuration.

For same-site deployments, `Lax` or `Strict` may be appropriate depending on the login and navigation flows.

Do not blindly select `Strict` without checking the actual deployment architecture.

Also, ensure the cookie's `path` and `domain` are configured intentionally. When clearing a cookie, use matching cookie scope options; don't pass the original `maxAge` or `expires` values to `clearCookie`.

# **5. React + Axios interceptor: important concurrency problem**

Your interceptor handles one 401 response correctly, but consider this real-world scenario:

A dashboard loads five APIs simultaneously.

```plaintext
GET /profile       → 401
GET /accounts      → 401
GET /transactions  → 401
GET /notifications → 401
GET /settings      → 401
```

All five requests might attempt to refresh the token simultaneously.

This can cause:

* Multiple refresh requests.
* Refresh-token rotation conflicts.
* One request invalidating another request's newly issued token.
* Unexpected logout.

**Solution: Use a single refresh operation and queue other failed requests behind it.**

### **Improved Axios pattern**

```typescript

import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const api = axios.create({
  baseURL: "https://api.example.com",
  withCredentials: true,
});

const authClient = axios.create({
  baseURL: "https://api.example.com",
  withCredentials: true,
});

// Access token is held in application memory.
let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

let refreshPromise: Promise<string> | null = null;

// Attach access token to requests.
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as RetryConfig;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Reuse an existing refresh operation.
      if (!refreshPromise) {
        refreshPromise = authClient
          .post("/auth/refresh")
          .then((response) => {
            const token = response.data.accessToken;
            setAccessToken(token);
            return token;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return api(originalRequest);

    } catch (refreshError) {
      setAccessToken(null);

      // Application should clear authenticated user state
      // and navigate to login.
      return Promise.reject(refreshError);
    }
  }
);

export default api;

```

This pattern uses a shared refresh promise rather than making every failed request independently refresh the token.

**Production caveat:** This coordinates refreshes within one JavaScript application instance or browser tab. Multiple tabs can still race. Cross-tab coordination or server-side rotation grace/concurrency handling may be necessary.

Also, the application should distinguish a genuine expired access token from other 401 conditions. Do not blindly refresh on every possible 401 response.

# **6. Where should tokens be stored in React?**

This is a frequently asked senior-level interview question.

| Storage               | Access Token                       | Refresh Token                          |
| --------------------- | ---------------------------------- | -------------------------------------- |
| React state           | Suitable for in-memory use         | Not suitable for long-term persistence |
| `useRef`              | Possible for in-memory use         | Not persistent                         |
| `localStorage`        | Avoid for sensitive bearer tokens  | Avoid                                  |
| `sessionStorage`      | Avoid for sensitive bearer tokens  | Avoid                                  |
| HttpOnly cookie       | Possible, with CSRF considerations | Common browser approach                |
| Mobile secure storage | Suitable                           | Suitable                               |

A commonly used browser architecture is:

```plaintext
Access Token
    |
    ▼
JavaScript memory

Refresh Token
    |
    ▼
Secure + HttpOnly Cookie
```

This reduces direct token theft through JavaScript access, but it does not make an application immune to XSS. Malicious scripts may still perform authenticated actions through the user's browser.

# **7. Additional problems in your backend example**

Your implementation is an educational skeleton, not a complete production authentication system.

| Area             | Missing consideration                                    |
| ---------------- | -------------------------------------------------------- |
| Login            | Actual credential verification and password hashing      |
| Cookie parsing   | `cookie-parser` or equivalent middleware                 |
| Refresh endpoint | CSRF protection and origin validation                    |
| Redis            | Atomic token consumption                                 |
| Token storage    | Session and token-family management                      |
| Logout           | Session-specific and all-device logout policies          |
| JWT              | Issuer, audience, algorithm and token-purpose validation |
| Authorization    | Permission changes and stale role claims                 |
| Security         | Login/refresh rate limiting                              |
| Monitoring       | Refresh reuse and suspicious activity logging            |
| Deployment       | Secret management and key rotation                       |
| CORS             | Exact allowed origins and credentials configuration      |

One more correction: your comparison table says access-token verification is stateless. That is true for a self-contained JWT when verification only checks its signature and claims. It is not universally true. Applications may additionally check revocation, user status, or permissions in a database or cache.

And TLS 1.3 is a good modern choice, but TLS 1.2 with secure configuration is also commonly accepted. The important requirement is correctly configured HTTPS/TLS.

# **8. Recommended production architecture**

For an enterprise React application, I would organize authentication like this:

**React Authentication Layer**

AuthContext / AuthProvider / Axios client

**API Gateway / Backend**

Authentication and authorization middleware

**Authentication Service**

Login, refresh, rotation, logout, session management

**Database**

Users and session records

**Redis**

Session state and revocation data

# **9. Senior React interview scenarios**

| Scenario                                   | Expected answer                                                           |
| ------------------------------------------ | ------------------------------------------------------------------------- |
| Access token expires while user is working | Refresh token obtains a new access token                                  |
| Refresh token is stolen                    | Rotation, reuse detection and session revocation                          |
| Five APIs return 401 simultaneously        | Shared refresh promise / request queue                                    |
| User logs out                              | Revoke refresh session and clear cookie and client state                  |
| User changes password                      | Revoke relevant active sessions according to security policy              |
| User changes role                          | Update authorization state; avoid trusting stale role claims indefinitely |
| XSS attack occurs                          | HttpOnly helps protect cookie confidentiality; apply XSS defenses         |
| CSRF attack occurs                         | SameSite policy, CSRF token and origin validation                         |
| Refresh token is reused                    | Detect replay and revoke the affected token family                        |
| User opens application in another tab      | Coordinate token renewal and session state                                |
| Redis is unavailable                       | Fail safely; do not silently accept an unverified refresh                 |
| Access token is invalid                    | Return appropriate 401; do not assume every 401 means expiration          |

# **10. Interview-ready answer**

**Question: Why do modern applications use Access Tokens and Refresh Tokens instead of a single JWT?**

> Access Tokens are short-lived credentials used to access protected APIs. Refresh Tokens are longer-lived credentials used to obtain new Access Tokens without asking the user to log in repeatedly.
>
> Keeping the Access Token short-lived limits the period during which a stolen token can be misused. Refresh Tokens are stored more securely, typically in Secure, HttpOnly cookies in browser applications.
>
> In production, I would implement refresh-token rotation, token-family reuse detection, server-side session revocation, CSRF protection, and a shared Axios refresh mechanism to handle concurrent API failures.
>
> This provides a balance between application security and user experience.

**The five concepts to remember:**

1. Access Token = API authorization.
2. Refresh Token = Renew authentication credentials.
3. Rotation = Replace refresh token after use.
4. Reuse Detection = Detect replay of consumed refresh tokens.
5. Single-flight Refresh = Prevent concurrent API requests from creating multiple refresh operations.

For further interview preparation, the next closely related topic is **JWT vs opaque tokens, session-based authentication, OAuth 2.0, and OpenID Connect**.
