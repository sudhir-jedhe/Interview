# **JWT.md – Senior React / Node.js interview review**

Your JWT guide covers the major topics, but there are several important production-level corrections. The biggest areas to improve are **refresh-token rotation, concurrent refresh requests, authorization revocation, and cookie security**.

I'll separate the corrections from the interview scenarios.

## **1. Important corrections in your JWT implementation**

| Topic              | Issue                                     | Recommended correction                                                                |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------- |
| Stateless JWT      | Saying the server never checks a database | True only if there is no revocation, session, permission-version or other state check |
| JWT signature      | Saying it guarantees the token is safe    | It guarantees integrity, not confidentiality; payloads are readable                   |
| Access token       | Storing it in `localStorage`              | Prefer in-memory storage for browser apps                                             |
| Refresh token      | Storing raw JWT in database               | Store a cryptographic hash and session/token-family metadata                          |
| Refresh endpoint   | Reusing the same refresh token            | Rotate it on every successful refresh                                                 |
| Axios interceptor  | Refreshing on `403`                       | Refresh on an appropriate `401`, not authorization failures                           |
| Permission changes | Relying on JWT role claims                | Check current authorization server-side for sensitive operations                      |
| Logout             | Clearing only the frontend token          | Revoke the server-side refresh session/token family too                               |

### **Important distinction: JWT is signed, not encrypted**

For example:

```json
{
  "sub": "101",
  "role": "admin",
  "exp": 1800000000
}
```

Anyone who possesses the JWT can generally decode its payload.

Never put passwords, password hashes, bank account details, or other confidential information in JWT claims.

The signature prevents unauthorized modification; it does not hide the payload.

## **2. Backend implementation issues**

### **A. Refresh-token rotation must be atomic**

Your current implementation:

```javascript
user.refreshToken = refreshToken;
await user.save();
```

has two limitations:

- It stores the raw refresh token.
- It supports only one refresh token per user, which can unintentionally log out other devices.

A better design stores a hashed refresh token against a session or token family.

Example database structure:

```javascript
{
  userId: "101",
  sessionId: "session-123",
  tokenHash: "sha256-hash-value",
  expiresAt: Date,
  revokedAt: null,
  replacedByTokenId: null
}
```

A secure rotation flow:

1. Receive the refresh token from the HttpOnly cookie.
2. Hash it and locate the matching active session record.
3. Validate its expiry and revocation status.
4. Generate a new refresh token.
5. Atomically invalidate the old token and store the new token hash.
6. Set the new token in the HttpOnly cookie.
7. Return a new access token.

The old token must not remain valid after successful rotation.

**Important:** The database operation must be atomic. Otherwise, two simultaneous refresh requests could both accept the same old token.

### **B. Use a separate refresh endpoint and correct HTTP method**

Your examples use both `GET` and `POST` for refresh.

Prefer:

```http
POST /api/auth/refresh
```

Refreshing changes authentication state, especially when rotating refresh tokens.

For cookie-based authentication, protect the refresh endpoint against CSRF. Use appropriate SameSite settings, Origin validation and, where needed, a CSRF token.

### **C. Improve JWT verification**

Your strict verification example is good, but production verification should consistently validate:

```javascript
const decoded = jwt.verify(
  token,
  process.env.ACCESS_PUBLIC_KEY,
  {
    algorithms: ["RS256"],
    issuer: "https://auth.company.com",
    audience: "banking-api",
    clockTolerance: 30
  }
);
```

Also validate application-specific claims such as:

- `sub`: expected user identity.
- `exp`: token expiry.
- `nbf`: not-before time, if used.
- `jti`: unique token identifier, when required.

For asymmetric signing, only the authentication service should possess the private key. Resource services should receive the public key.

### **D. Avoid leaking backend errors**

Your login example contains:

```javascript
res.status(500).json({ error: error.message });
```

Don't expose internal database errors, stack traces or implementation details to clients.

Prefer a generic response:

```javascript
res.status(500).json({
  message: "An unexpected error occurred"
});
```

Log the detailed exception securely on the server with a correlation ID.

## **3. Correct Axios refresh architecture**

Your single-flight queue is the right idea: when five requests receive `401` together, only one refresh operation should execute.

However, it needs additional protections:

- Exclude login and refresh endpoints from automatic refresh.
- Do not refresh on `403`.
- Use a separate refresh client to avoid interceptor recursion.
- Reset `isRefreshing` in `finally`.
- Reject all queued requests if refresh fails.
- Retry each original request only once.
- Coordinate refresh across browser tabs if refresh-token rotation is enabled.

A simplified implementation:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true
});

const refreshClient = axios.create({
  baseURL: "/api",
  withCredentials: true
});

let accessToken = null;
let refreshPromise = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401 ||
        !originalRequest ||
        originalRequest._retry ||
        originalRequest.url?.includes("/auth/refresh") ||
        originalRequest.url?.includes("/auth/login")) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshClient
          .post("/auth/refresh")
          .then(({ data }) => {
            setAccessToken(data.accessToken);
            return data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers =
        originalRequest.headers || {};

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return api(originalRequest);

    } catch (refreshError) {
      setAccessToken(null);
      return Promise.reject(refreshError);
    }
  }
);

export default api;
```

This provides **single-flight refresh within one JavaScript runtime**, not across multiple tabs.

For multiple tabs, coordinate refresh operations using `BroadcastChannel` or another cross-tab mechanism. The backend must still handle rotation races safely because browser coordination can fail.

A production application should also centralize logout and redirect behavior when refresh fails.

## **4. Important JWT interview distinctions**

| Question                                 | Strong senior-level answer                                                                               |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Is JWT encrypted?                        | Not by default. It is usually signed and encoded.                                                        |
| Is JWT always stateless?                 | No. Revocation, session tracking and permission checks introduce server-side state.                      |
| Does logout invalidate an access JWT?    | Not automatically. It remains usable until expiry unless the backend checks revocation or session state. |
| Can React enforce authorization?         | It can control UI visibility, but the backend must enforce access.                                       |
| Is RS256 always more secure than HS256?  | Not inherently. They have different key-distribution and operational trade-offs.                         |
| Does HttpOnly prevent XSS?               | No. It prevents JavaScript from reading the cookie, but XSS can still perform authenticated actions.     |
| Does SameSite eliminate every CSRF risk? | No. Use defense-in-depth, especially with cross-origin deployments.                                      |
| Does `jti` automatically prevent replay? | No. The server must track and atomically consume it for one-time-use operations.                         |

### **Two particularly important code corrections**

**Redis replay prevention**

Your `GET` followed by `SET` is vulnerable to concurrent requests. Two requests can both see that the identifier is unused.

Use an atomic Redis operation:

```javascript
const result = await redis.set(
  `jti:${tokenJti}`,
  "consumed",
  {
    NX: true,
    EX: ttl
  }
);

if (result !== "OK") {
  return res.status(403).json({
    message: "Token already used"
  });
}
```

Also verify the JWT and validate that its `jti` is present before consuming it. This pattern is appropriate for genuinely one-time tokens, not ordinary access tokens used for multiple API requests.

**Secret rotation**

Your current fallback to the previous secret is a useful basic illustration, but a production key-management design should use a controlled key ring:

- Sign new tokens using the current key.
- Identify verification keys using `kid`.
- Accept the current and approved previous keys.
- Reject unknown key IDs.
- Remove old verification keys after the maximum lifetime of tokens signed with them.

This is particularly important when multiple authentication services are deployed.

## **5. Banking-specific JWT architecture**

Your previous permission-revocation scenarios connect directly to JWT design.

Consider this JWT:

```json
{
  "sub": "101",
  "role": "customer",
  "permissions": ["TRANSFER_INITIATE"],
  "exp": 1800000000
}
```

An administrator revokes `TRANSFER_INITIATE`, but the access token remains valid.

The permission claim inside the token is now stale.

For a banking application, I would use:

1. Short-lived access tokens.
2. Refresh-token rotation and server-side session tracking.
3. Current permission validation for sensitive operations.
4. Permission or session versioning, optionally cached with a short TTL.
5. Real-time notifications to update the frontend.
6. Backend authorization immediately before sensitive business operations.

For example:

```javascript
const authorizeTransfer = async (req, res, next) => {
  const userId = req.user.sub;

  const permission = await Permission.findOne({
    userId,
    permission: "TRANSFER_INITIATE",
    active: true
  });

  if (!permission) {
    return res.status(403).json({
      message: "Transfer permission revoked"
    });
  }

  next();
};
```

For high-value transfers, this middleware alone is not enough: authorization must also be coordinated with the financial transaction's commit process, as discussed in the previous scenarios.

## **6. Session-based authentication: additional corrections**

Your session-based implementation is a reasonable starting point, but there are three things to improve:

- Call `req.session.regenerate()` after successful login to prevent session fixation.
- Avoid Redis `KEYS` for finding user sessions; maintain a per-user session index or use `SCAN`.
- Configure CSRF protection for cookie-authenticated state-changing requests.

Also, deleting a Redis session provides immediate rejection on the next request that checks the session store. It does not automatically erase data already loaded into an open browser tab or cancel an operation already authorized and committed.

## **7. My recommended learning priority for your senior interview**

| Priority | Topic                                      | Importance |
| -------- | ------------------------------------------ | ---------- |
| 1        | Access token vs refresh token              | Very high  |
| 2        | Refresh rotation and reuse detection       | Very high  |
| 3        | Concurrent refresh race conditions         | Very high  |
| 4        | JWT vs session authentication              | Very high  |
| 5        | `401` vs `403`                             | Very high  |
| 6        | RBAC and permission revocation             | Very high  |
| 7        | CSRF, XSS and HttpOnly cookies             | Very high  |
| 8        | RS256, key rotation and `kid`              | High       |
| 9        | Redis token revocation and `jti`           | High       |
| 10       | Clock skew, issuer and audience validation | High       |

## **Next senior-level challenge: Refresh token reuse detection**

**Scenario: Stolen refresh token**

A banking application uses refresh-token rotation.

1. User logs in and receives refresh token `RT1`.
2. The user refreshes successfully; the backend issues `RT2` and invalidates `RT1`.
3. An attacker previously stole `RT1`.
4. The attacker submits `RT1` after the legitimate user has already received `RT2`.
5. The backend detects that `RT1` has already been used.

**Questions:**

1. How would you detect refresh-token reuse?
2. Should you revoke only `RT1` or the entire token family?
3. How would you handle legitimate concurrent refresh requests from two browser tabs?
4. How would you prevent a stolen token from invalidating a legitimate user's active session unnecessarily?
5. How would you design the database schema and Redis strategy?

This is an excellent senior-level authentication and security scenario because it tests the difference between basic JWT implementation and production-grade session security.

