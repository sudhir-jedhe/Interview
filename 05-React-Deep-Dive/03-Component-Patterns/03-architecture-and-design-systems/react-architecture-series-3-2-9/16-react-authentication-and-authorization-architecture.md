# **React Authentication and Authorization Architecture**

**Topics:** JWT, OAuth 2.0, OpenID Connect (OIDC), Access Tokens, Refresh Tokens, RBAC, ABAC, Protected Routes, Session Management, Token Rotation, and Secure Authentication Flows.

Authentication and authorization are fundamental parts of enterprise React applications, particularly in banking, insurance, wealth management, and e-commerce.

Consider a banking application where a customer can:

- Log in using email and password.
- Authenticate using multi-factor authentication (MFA).
- View personal bank accounts.
- Transfer money.
- Download account statements.
- Manage beneficiaries.

An administrator may have additional permissions to manage customers, review transactions, or configure application settings.

The application must establish **who the user is**, determine **what the user is allowed to do**, and protect access to sensitive resources.

## **1. Authentication vs Authorization**

These concepts are related but solve different problems.

**Authentication (AuthN):** Verifies the identity of a user.

Example: Is this person really the customer associated with this account?

**Authorization (AuthZ):** Determines what an authenticated user is permitted to access or perform.

Example: Can this customer transfer money, view another customer's account, or approve a transaction?

| Feature             | Authentication                         | Authorization                      |
| ------------------- | -------------------------------------- | ---------------------------------- |
| Purpose             | Verify identity                        | Verify permissions                 |
| Question            | Who are you?                           | What can you do?                   |
| Happens             | During login and identity verification | When accessing protected resources |
| Example             | Password, MFA, passkey                 | Role, permission, policy           |
| Common technologies | OAuth 2.0, OIDC, sessions              | RBAC, ABAC, policy engines         |

**Important interview point:** Hiding a button in React is not authorization. The backend must independently verify the user's permissions for every protected operation.

## **2. High-level authentication architecture**

A typical enterprise React authentication architecture looks like this:

**React Application**

Login, logout, protected routes, UI permissions

**Authentication Client**

OIDC SDK / Authentication service

**Identity Provider**

Login, MFA, identity verification, token issuance

**Backend API / API Gateway**

Token verification, authorization, session checks

**Application Services**

Accounts, payments, customers, transactions

The React application manages the user experience. The identity provider establishes identity, and the backend enforces access to protected resources.

## **3. JWT (JSON Web Token)**

JWT is a compact token format commonly used to represent claims between parties.

A JWT often contains information such as:

- User identifier.
- Issuer.
- Audience.
- Expiration time.
- Roles or scopes, depending on the architecture.

A signed JWT typically contains three parts:

```text
xxxxx.yyyyy.zzzzz
  |      |     |
Header Payload Signature
```

### **A. JWT structure**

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
  "sub": "user-123",
  "name": "John",
  "role": "CUSTOMER",
  "iss": "https://identity.example.com",
  "aud": "banking-api",
  "iat": 1797960000,
  "exp": 1797963600
}
```

Example claims:

| Claim | Meaning                   |
| ----- | ------------------------- |
| `sub` | Subject / user identifier |
| `iss` | Token issuer              |
| `aud` | Intended audience         |
| `exp` | Expiration time           |
| `iat` | Issued-at time            |
| `nbf` | Not-before time           |
| `jti` | Token identifier          |

### **B. How JWT works**

1. User submits login credentials.
2. Identity provider verifies credentials.
3. Identity provider issues a signed token.
4. Client obtains the token through the authentication flow.
5. Client sends the token with API requests when using bearer-token authentication.
6. Backend validates the signature and relevant claims.
7. Backend authorizes the requested operation.

Example request:

```text
GET /api/accounts
Authorization: Bearer <access_token>
```

### **C. Is JWT encrypted?**

No. A normal signed JWT (JWS) is not encrypted.

Its payload is Base64URL-encoded, not confidential.

Anyone who obtains the token can generally decode its header and payload.

A signed JWT provides integrity and authenticity when correctly verified, not confidentiality.

JWT encryption is a separate format, JWE.

**Never store passwords, secrets, or sensitive personal information in ordinary JWT claims.**

### **D. JWT signature verification**

A backend must verify more than the token's existence.

It should validate:

- Cryptographic signature.
- Allowed signing algorithm.
- Issuer (`iss`).
- Audience (`aud`).
- Expiration (`exp`).
- Not-before (`nbf`), when present.
- Relevant token type and intended usage.
- Required scopes or permissions.

Do not trust a token merely because its payload can be decoded.

## **4. OAuth 2.0 vs OpenID Connect**

These are frequently confused in React interviews.

**OAuth 2.0** is an authorization framework. It allows a client to obtain limited access to protected resources.

**OpenID Connect (OIDC)** is an identity layer built on OAuth 2.0. It provides a standard way for a client to authenticate a user and obtain identity information.

| Feature              | OAuth 2.0                                | OpenID Connect                             |
| -------------------- | ---------------------------------------- | ------------------------------------------ |
| Main purpose         | Authorization                            | Authentication and identity                |
| Answers              | What can this client access?             | Who is the user?                           |
| Main token           | Access token                             | ID token, and often access token           |
| Identity information | Not standardized as an identity protocol | Standardized through ID token and UserInfo |
| Common use           | API access                               | Login and identity verification            |

### **Example: Login with an identity provider**

Imagine a customer clicks:

**Continue with Google**

A typical OIDC authorization-code flow works as follows:

1. React redirects the browser to the identity provider.
2. User authenticates.
3. Identity provider performs MFA if required.
4. Identity provider redirects the browser to the registered callback URL with an authorization code.
5. The client or backend exchanges the code for tokens.
6. The application establishes an authenticated session.
7. The user accesses protected application features.

### **Authorization Code Flow with PKCE**

For browser-based applications, Authorization Code Flow with Proof Key for Code Exchange (PKCE) is the standard approach when implementing OAuth through a public client.

PKCE protects the authorization-code exchange against code interception.

Conceptually:

```text
React Application
      |
      | Generate code_verifier
      | Generate code_challenge
      |
      v
Identity Provider
      |
      | Authorization request + challenge
      |
      v
User Login + MFA
      |
      v
Authorization Code
      |
      v
Token Exchange + code_verifier
      |
      v
Tokens / Application Session
```

Use an established OIDC client or identity-provider SDK rather than implementing protocol details manually.

## **5. Access tokens vs refresh tokens vs ID tokens**

These three tokens have different responsibilities.

| Token         | Purpose                                            | Used by               |
| ------------- | -------------------------------------------------- | --------------------- |
| Access token  | Grants access to protected APIs                    | Resource server / API |
| Refresh token | Obtains a new access token                         | Authorization server  |
| ID token      | Provides authentication information about the user | OIDC client           |

### **A. Access token**

An access token represents authorization to access a resource.

Example:

```json
{
  "sub": "customer-123",
  "scope": "accounts:read payments:create",
  "aud": "banking-api",
  "exp": 1797963600
}
```

The backend checks whether the token is valid and whether it grants the requested access.

### **B. Refresh token**

An access token usually has a shorter lifetime. A refresh token can be used to obtain a replacement access token without asking the user to log in again.

Example:

```text
Access token expires
       |
       v
Client requests token refresh
       |
       v
Authorization server validates refresh token
       |
       v
New access token issued
       |
       v
Client retries eligible API request
```

Refresh tokens are highly sensitive credentials. They need stronger protection than ordinary application data.

### **C. ID token**

An ID token is an OIDC token that communicates authentication information to the client.

Example claims:

```json
{
  "iss": "https://identity.example.com",
  "sub": "customer-123",
  "aud": "react-client",
  "exp": 1797963600,
  "email": "customer@example.com"
}
```

**Important:** Do not use an ID token as an API access token. The API should receive an access token intended for that API, with the correct audience.

### **Token lifetime strategy**

An illustrative configuration:

| Token          | Example lifetime                   | Purpose                                    |
| -------------- | ---------------------------------- | ------------------------------------------ |
| Access token   | 5–15 minutes                       | Short-lived API access                     |
| Refresh token  | Hours or days, depending on policy | Obtain replacement access tokens           |
| Server session | Based on idle and absolute limits  | Maintain authenticated application session |

These are examples, not universal security requirements. Actual lifetimes should be determined by risk, application requirements, and identity-provider policy.

## **6. Where should tokens be stored in React?**

This is one of the most important senior React interview questions.

Common storage choices:

| Storage            | Accessible by JavaScript?  | Main security concern                                  |
| ------------------ | -------------------------- | ------------------------------------------------------ |
| Local storage      | Yes                        | XSS can steal stored tokens                            |
| Session storage    | Yes                        | XSS can steal tokens during the session                |
| Regular cookie     | Yes, if not HttpOnly       | JavaScript access and CSRF considerations              |
| HttpOnly cookie    | No, not through JavaScript | Browser automatically sends it; CSRF must be addressed |
| In-memory variable | Yes, while running         | XSS can potentially access or use application memory   |

### **Recommended approaches**

There are two common architectures.

**Approach 1: Backend for Frontend (BFF)**

For sensitive enterprise applications, a BFF is often a strong choice.

```text
React Browser
     |
     | HttpOnly session cookie
     v
Backend for Frontend
     |
     | Server-side access token
     v
Identity Provider / API
```

The browser holds an opaque session cookie. The BFF manages OAuth tokens server-side and communicates with backend APIs.

Advantages:

- OAuth tokens are not exposed to browser JavaScript.
- Centralized session management.
- Easier server-side token refresh.
- Reduced risk of token theft through browser storage.

Cookie-based authentication still needs CSRF defenses.

**Approach 2: Browser-based OAuth client**

For a pure SPA:

- Use Authorization Code Flow with PKCE.
- Keep access tokens in memory where practical.
- Avoid persisting long-lived tokens in localStorage.
- Use refresh-token rotation or sender-constrained tokens if refresh tokens are issued.
- Apply strict XSS protection.

A browser-based application is a public client. It cannot safely keep a client secret in its JavaScript bundle.

The current OAuth security guidance emphasizes PKCE, protection against token replay, and secure refresh-token handling. 

[image](https://www.google.com/s2/favicons?domain=https://www.rfc-editor.org\&sz=32)

rfc-editor.org+1

**Important correction:** An HttpOnly refresh-token cookie plus an in-memory access token can be a valid architecture, but it is not automatically secure. Cookie scope, CSRF protection, CORS, refresh rotation, and session invalidation must all be designed correctly.

## **7. Authentication using React Context**

React Context can expose authentication state to components.

For example:

- Is the user authenticated?
- What is the current user?
- What roles does the user have?
- Is authentication still loading?
- How can the user log out?

### **AuthContext example**

```jsx
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      try {
        const response = await fetch("/api/session", {
          credentials: "include"
        });

        if (!response.ok) {
          if (response.status !== 401) {
            throw new Error("Unable to load session");
          }

          if (active) setUser(null);
          return;
        }

        const data = await response.json();

        if (active) {
          setUser(data.user);
        }
      } catch (error) {
        console.error("Session initialization failed", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSession();

    return () => {
      active = false;
    };
  }, []);

  async function logout() {
    await fetch("/api/logout", {
      method: "POST",
      credentials: "include"
    });

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
```

This example assumes a cookie-based BFF or server session architecture.

Notice that the application calls `/api/session` to discover whether a valid session exists. It does not need to read the HttpOnly cookie.

For production, the logout endpoint should invalidate the server-side session and expire the cookie. The client should also clear user-specific cached data.

## **8. Protected routes in React Router**

A protected route restricts access to a page when the user is not authenticated.

Example:

- `/dashboard` requires authentication.
- `/accounts` requires authentication.
- `/admin` requires an administrator role.
- `/login` is available to unauthenticated users.

### **ProtectedRoute component**

```jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
```

### **Route configuration**

```jsx
import { Routes, Route } from "react-router-dom";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/payments" element={<Payments />} />
      </Route>
    </Routes>
  );
}
```

### **Redirect after login**

If the user originally requested `/accounts`, redirect them there after successful login instead of always sending them to the dashboard.

```jsx
import { useLocation, useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  async function handleLogin(credentials) {
    await authService.login(credentials);

    const destination = location.state?.from?.pathname;

    navigate(destination || "/dashboard", {
      replace: true
    });
  }

  return <LoginForm onSubmit={handleLogin} />;
}
```

In a production application, validate any redirect destination as an allowed internal route. Do not blindly navigate to an arbitrary URL supplied through query parameters or untrusted state.

**Interview point:** Protected routes provide frontend navigation control. They do not secure backend APIs.

## **9. Authorization: RBAC vs ABAC**

Authentication establishes identity. Authorization decides what an authenticated identity can do.

Two common authorization models are RBAC and ABAC.

### **A. RBAC — Role-Based Access Control**

RBAC grants permissions based on user roles.

Example:

| Role     | Permissions                                |
| -------- | ------------------------------------------ |
| CUSTOMER | View own accounts, create payment          |
| SUPPORT  | View permitted customer information        |
| MANAGER  | Approve eligible transactions              |
| ADMIN    | Manage users and application configuration |

A simple role-based configuration:

```js
const rolePermissions = {
  CUSTOMER: [
    "accounts:read",
    "payments:create"
  ],

  SUPPORT: [
    "customers:read"
  ],

  MANAGER: [
    "transactions:read",
    "transactions:approve"
  ],

  ADMIN: [
    "users:read",
    "users:manage",
    "settings:manage"
  ]
};
```

Create a permission helper:

```js
function hasPermission(user, permission) {
  return user?.permissions?.includes(permission) ?? false;
}
```

Usage:

```js
function PaymentButton() {
  const { user } = useAuth();

  if (!hasPermission(user, "payments:create")) {
    return null;
  }

  return <button>Create Payment</button>;
}
```

For larger applications, checking explicit permissions is usually more flexible than hardcoding role names into every component.

### **B. ABAC — Attribute-Based Access Control**

ABAC evaluates attributes of the user, resource, action, and environment.

Example:

A bank manager can approve a transaction only if:

- The user has the manager role.
- The transaction belongs to the manager's assigned branch.
- The transaction amount is below the manager's approval limit.
- The transaction is in a pending state.

```js
function canApproveTransaction(user, transaction) {
  return (
    user?.role === "MANAGER" &&
    user.branchId === transaction.branchId &&
    transaction.amount <= user.approvalLimit &&
    transaction.status === "PENDING"
  );
}
```

This is an illustrative frontend policy check. The backend must enforce the actual policy against trusted data.

### **RBAC vs ABAC comparison**

| Feature         | RBAC                             | ABAC                                                            |
| --------------- | -------------------------------- | --------------------------------------------------------------- |
| Decision basis  | User roles and permissions       | Attributes and policies                                         |
| Complexity      | Usually simpler                  | More expressive                                                 |
| Best suited for | Standard role-based applications | Fine-grained access control                                     |
| Example         | Admin can manage users           | Manager can approve transactions only within their branch limit |
| Maintenance     | Role-permission mapping          | Policy and attribute management                                 |

Many enterprise systems use a combination of RBAC and ABAC.

## **10. Role-based protected components**

For reusable enterprise components, authorization checks should not be repeated throughout the application.

Create a permission-based component.

```js
function Can({ permission, user, children, fallback = null }) {
  const allowed = user?.permissions?.includes(permission);

  return allowed ? children : fallback;
}
```

Usage:

```jsx
function TransactionPage() {
  const { user } = useAuth();

  return (
    <div>
      <h2>Transactions</h2>

      <Can permission="transactions:approve" user={user}>
        <button>Approve Transaction</button>
      </Can>

      <Can
        permission="transactions:export"
        user={user}
        fallback={<p>Export permission required.</p>}
      >
        <button>Export Transactions</button>
      </Can>
    </div>
  );
}
```

### **Suggested permission architecture**

```text
src/
├── auth/
│   ├── AuthProvider.jsx
│   ├── useAuth.js
│   ├── authService.js
│   └── ProtectedRoute.jsx
│
├── authorization/
│   ├── permissions.js
│   ├── accessControl.js
│   ├── Can.jsx
│   └── policies.js
│
├── features/
│   ├── accounts/
│   ├── payments/
│   └── transactions/
│
└── api/
    └── httpClient.js
```

Keep authentication and authorization separate:

- Authentication determines the current identity.
- Authorization evaluates whether that identity can perform an action.
- The backend independently enforces the same security policy.

## **11. Axios authentication interceptor**

In a browser-based token architecture, an Axios interceptor can attach the current access token to outgoing requests.

Install:

```bash
npm install axios
```

### **Centralized Axios client**

```js
import axios from "axios";

export const apiClient = axios.create({
  baseURL: "/api",
  timeout: 15000
});
```

### **In-memory access token store**

```js
let accessToken = null;

export const tokenStore = {
  get() {
    return accessToken;
  },

  set(token) {
    accessToken = token;
  },

  clear() {
    accessToken = null;
  }
};
```

### **Request interceptor**

```js
import { apiClient } from "./apiClient";
import { tokenStore } from "./tokenStore";

apiClient.interceptors.request.use((config) => {
  const token = tokenStore.get();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
```

Now all requests made through `apiClient` can include the access token.

Example:

```js
const response = await apiClient.get("/accounts");
```

This approach is for a direct browser-to-API bearer-token architecture. A BFF using cookie-based sessions generally does not need browser JavaScript to attach an OAuth access token.

## **12. Access token expiration and refresh-token rotation**

Suppose a customer is using a banking application.

The access token expires while the customer is viewing their account.

The application should ideally renew the session without forcing the customer to log in again.

### **Basic refresh flow**

```text
React Application
       |
       v
API Request
       |
       v
Backend returns 401
       |
       v
Refresh session / token
       |
       v
Authorization server validates refresh credential
       |
       v
New access token issued
       |
       v
Retry original request once
       |
       v
Success or handle authentication failure
```

### **What is refresh-token rotation?**

In refresh-token rotation, the authorization server issues a new refresh token whenever the previous refresh token is successfully used.

Example:

```text
Initial login
    |
    v
Refresh Token R1
    |
    v
Refresh R1
    |
    v
Access Token A2 + Refresh Token R2
    |
    v
Refresh R2
    |
    v
Access Token A3 + Refresh Token R3
```

The previous refresh token is invalidated according to the provider's rotation policy.

If an old refresh token is reused, the authorization server can detect potential token theft and revoke the associated token family or session, depending on its policy.

RFC 9700 requires refresh-token protection for public clients through sender-constraining or rotation. 

[image](https://www.google.com/s2/favicons?domain=https://www.rfc-editor.org\&sz=32)

rfc-editor.org+1

### **Why is rotation important?**

Consider this situation:

1. An attacker steals refresh token R1.
2. The legitimate user refreshes R1 and receives R2.
3. The attacker attempts to use the old R1.
4. The authorization server detects reuse.
5. The server can revoke the affected token family or session.

Rotation reduces the usefulness of a stolen, already-used refresh token.

### **Handling multiple simultaneous 401 responses**

A common production problem:

Imagine the dashboard fires five API requests simultaneously.

All five receive 401 because the access token has expired.

Without coordination, the application might send five refresh requests.

This can create refresh-token rotation races.

The solution is a **single-flight refresh mechanism**: only one refresh operation runs at a time, and other failed requests wait for its result.

```js
import { apiClient } from "./apiClient";
import { tokenStore } from "./tokenStore";

let refreshPromise = null;

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = apiClient
      .post("/auth/refresh", {}, {
        withCredentials: true
      })
      .then((response) => {
        const token = response.data.accessToken;

        tokenStore.set(token);

        return token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

The refresh endpoint in this example uses a cookie-based refresh credential. It must have appropriate CSRF protection.

### **Response interceptor**

```js
apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();

        originalRequest.headers.Authorization =
          `Bearer ${newToken}`;

        return apiClient(originalRequest);
      } catch (refreshError) {
        tokenStore.clear();

        window.dispatchEvent(
          new Event("auth:session-expired")
        );

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
```

This is an architectural example, not a complete production interceptor.

A production implementation must also:

- Exclude login and refresh endpoints explicitly.
- Retry an original request no more than once.
- Distinguish an expired access token from other 401 conditions.
- Coordinate refreshes across browser tabs where required.
- Handle cancellation while requests are waiting.
- Handle refresh-token reuse and session revocation.
- Clear user-specific cached data after session expiration.
- Ensure the refresh endpoint cannot recursively trigger refresh logic.

For TypeScript, `_retry` also needs an Axios request-config type extension.

**Important:** Never blindly refresh on every 403. A 403 generally indicates that the user is authenticated but lacks permission. Refreshing the token does not normally solve an authorization failure.

## **13. Session management**

Session management determines how long users remain authenticated and how sessions are created, maintained, renewed, and terminated.

### **Common session lifecycle**

1. **Login**

   Credentials, MFA, or federated identity
2. **Session creation**

   Server creates a session or issues tokens
3. **Authenticated usage**

   Requests are authenticated and authorized
4. **Session renewal**

   Refresh token or session renewal, when permitted
5. **Session expiration**

   Idle timeout, absolute timeout, or revocation
6. **Logout**

   Invalidate server session and clear client state

### **Important session-management concepts**

| Concept                     | Meaning                                                          |
| --------------------------- | ---------------------------------------------------------------- |
| Idle timeout                | Session expires after inactivity                                 |
| Absolute timeout            | Session expires after a maximum lifetime                         |
| Session renewal             | Valid session is renewed according to policy                     |
| Session invalidation        | Server makes the session unusable                                |
| Concurrent session control  | Controls simultaneous active sessions                            |
| Session fixation protection | Regenerates session identifiers after authentication             |
| Reauthentication            | Requires the user to authenticate again for sensitive operations |

For high-value banking operations, you may require step-up authentication before a transaction, even when the user already has an active session.

### **Logout implementation**

```js
async function logout() {
  try {
    await fetch("/api/logout", {
      method: "POST",
      credentials: "include"
    });
  } finally {
    tokenStore.clear();

    queryClient.clear();

    window.location.replace("/login");
  }
}
```

`queryClient.clear()` is illustrative when using TanStack Query.

A production logout must invalidate the server-side session, expire the browser cookie, and clear client-side user data. For an OIDC application, consider the provider's logout or end-session mechanism as well.

Clearing a cookie only in the browser does not invalidate a copied session identifier. Server-side invalidation is essential. 

[image](https://www.google.com/s2/favicons?domain=https://cheatsheetseries.owasp.org\&sz=32)

OWASP Cheat Sheet Series+1

## **14. CSRF and XSS protection**

These are important threats in authentication architecture.

### **A. XSS — Cross-Site Scripting**

An attacker injects malicious JavaScript into a web application.

Potential consequences:

- Reading accessible tokens.
- Reading sensitive information.
- Performing actions as the logged-in user.
- Modifying application behavior.

Protection:

- Avoid unsafe HTML rendering.
- Sanitize untrusted HTML.
- Use Content Security Policy.
- Avoid putting secrets in JavaScript bundles.
- Keep dependencies updated.
- Use HttpOnly cookies for credentials where appropriate.

HttpOnly prevents JavaScript from reading the cookie, but it does not stop malicious JavaScript from issuing authenticated requests through the user's browser.

### **B. CSRF — Cross-Site Request Forgery**

An attacker tricks a user's browser into sending an unwanted request to a website where the user is already authenticated.

This is particularly relevant when authentication relies on automatically attached cookies.

Protection:

- SameSite cookie policy.
- CSRF tokens where appropriate.
- Origin/Referer validation.
- Restrict credentialed CORS access to trusted origins.
- Avoid state-changing operations through GET requests.

### **Cookie configuration example**

```text
Set-Cookie: __Host-session=<opaque-session-id>;
            Secure;
            HttpOnly;
            SameSite=Lax;
            Path=/
```

The `__Host-` prefix requires Secure, Path=/, and no Domain attribute.

For cross-site cookie usage, `SameSite=None; Secure` may be required, together with explicit CSRF protections and careful CORS configuration.

OWASP recommends Secure and HttpOnly attributes and deliberate SameSite configuration for session cookies. 

[image](https://www.google.com/s2/favicons?domain=https://cheatsheetseries.owasp.org\&sz=32)

OWASP Cheat Sheet Series

### **XSS vs CSRF comparison**

| Feature                        | XSS                                | CSRF                                        |
| ------------------------------ | ---------------------------------- | ------------------------------------------- |
| Attack                         | Inject malicious script            | Trick browser into sending unwanted request |
| Main target                    | Application's trusted origin       | Authenticated browser session               |
| Can steal localStorage tokens? | Potentially yes                    | Usually not directly                        |
| HttpOnly protection            | Helps prevent cookie theft         | Does not prevent authenticated requests     |
| Important defenses             | Output encoding, sanitization, CSP | CSRF tokens, SameSite, Origin validation    |

## **15. Multi-factor authentication and step-up authentication**

MFA requires more than one factor to authenticate the user.

Typical factors:

1. Something the user knows: password or PIN.
2. Something the user has: authenticator app or hardware security key.
3. Something the user is: biometric verification.

### **Example banking login**

```text
Enter username and password
          |
          v
Validate credentials
          |
          v
MFA challenge
          |
          v
User verifies second factor
          |
          v
Authenticated session
          |
          v
Banking dashboard
```

### **Step-up authentication**

Suppose a customer is already logged in but wants to transfer a large amount.

The application can request additional verification before approving the sensitive operation.

Examples:

- Reauthentication.
- MFA challenge.
- Passkey verification.
- Transaction-specific confirmation.

A frontend flag such as `isMfaVerified` is not sufficient security. The backend must verify the authentication context and enforce the transaction policy.

## **16. Production authentication error handling**

A secure application should handle different authentication and authorization errors separately.

| HTTP status | Meaning                           | Suggested frontend behavior                            |
| ----------- | --------------------------------- | ------------------------------------------------------ |
| 400         | Invalid request                   | Show validation message                                |
| 401         | Missing or invalid authentication | Attempt supported session renewal or redirect to login |
| 403         | Authenticated but not authorized  | Show access-denied page                                |
| 404         | Resource not found                | Show not-found page                                    |
| 409         | Conflict                          | Explain conflict or stale state                        |
| 429         | Too many requests                 | Show retry guidance                                    |
| 500         | Internal server error             | Show generic error and log diagnostic details          |

### **Centralized API error handling**

```js
function handleAuthError(error) {
  const status = error.response?.status;

  if (status === 401) {
    // Handle authentication/session failure.
    return "SESSION_EXPIRED";
  }

  if (status === 403) {
    // User is not allowed to perform this action.
    return "ACCESS_DENIED";
  }

  return "UNKNOWN_ERROR";
}
```

Do not expose internal backend exceptions, stack traces, token values, or sensitive claims in user-facing messages.

## **17. Testing authentication and authorization**

Authentication needs more than ordinary component testing.

| Test type           | What to verify                                                     |
| ------------------- | ------------------------------------------------------------------ |
| Unit testing        | Permission helpers and authorization policies                      |
| Component testing   | Login forms, loading states, protected UI                          |
| Integration testing | Session initialization and API authentication                      |
| API testing         | Token validation and authorization                                 |
| E2E testing         | Login, logout, redirects, MFA and session expiry                   |
| Security testing    | CSRF, XSS, token replay, session fixation and privilege escalation |

### **Example: Protected route test**

```jsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import ProtectedRoute from "./ProtectedRoute";

test("redirects unauthenticated users from protected pages", async () => {
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<h1>Dashboard</h1>}
            />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

  expect(
    await screen.findByRole("heading", {
      name: "Login Page"
    })
  ).toBeInTheDocument();
});
```

This test assumes the session endpoint returns 401 and is mocked accordingly.

### **Important test scenarios**

- Successful login.
- Invalid credentials.
- MFA failure.
- Session initialization.
- Token expiration.
- Refresh success.
- Refresh failure.
- Concurrent 401 responses.
- Refresh-token reuse detection.
- Logout and server-side invalidation.
- User accessing a protected route.
- Customer attempting administrator actions.
- User attempting to access another customer's account.
- Permission changes during an active session.

## **18. Recommended enterprise folder structure**

```text
src/
├── app/
│   ├── App.jsx
│   ├── AppRoutes.jsx
│   └── providers/
│       └── AppProviders.jsx
│
├── auth/
│   ├── AuthProvider.jsx
│   ├── AuthContext.jsx
│   ├── useAuth.js
│   ├── authService.js
│   ├── ProtectedRoute.jsx
│   ├── PublicRoute.jsx
│   └── sessionService.js
│
├── authorization/
│   ├── permissions.js
│   ├── accessControl.js
│   ├── policies.js
│   └── Can.jsx
│
├── api/
│   ├── apiClient.js
│   ├── authInterceptor.js
│   └── apiErrorHandler.js
│
├── features/
│   ├── accounts/
│   ├── payments/
│   ├── transactions/
│   └── administration/
│
└── shared/
    ├── components/
    ├── hooks/
    └── utils/
```

For an OIDC application, also isolate the OIDC client configuration, callback handling, token/session lifecycle, and identity-provider integration.

## **19. Senior React developer interview questions**

| Interview question                      | Key answer                                                                                     |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Authentication vs authorization?        | Authentication verifies identity; authorization determines permitted actions.                  |
| What is JWT?                            | A compact token format for carrying claims, commonly signed for integrity.                     |
| Is JWT encrypted?                       | Not normally. A signed JWT payload is readable.                                                |
| OAuth 2.0 vs OIDC?                      | OAuth provides delegated authorization; OIDC adds identity and authentication.                 |
| What is PKCE?                           | A mechanism binding the authorization-code exchange to the client instance that initiated it.  |
| Access token vs refresh token?          | Access token accesses APIs; refresh token obtains replacement access tokens.                   |
| What is an ID token?                    | OIDC token containing authentication claims for the client.                                    |
| Why avoid localStorage for tokens?      | JavaScript can read it, making token theft through XSS easier.                                 |
| What is RBAC?                           | Authorization based on assigned roles and permissions.                                         |
| What is ABAC?                           | Authorization based on user, resource, action, and environmental attributes.                   |
| What is a protected route?              | A frontend navigation guard for authenticated users.                                           |
| Does a protected route secure an API?   | No. Backend authorization is mandatory.                                                        |
| What is token rotation?                 | Replacing refresh tokens during renewal and invalidating previously used tokens.               |
| Why use Axios interceptors?             | Centralize request authentication and response handling.                                       |
| What is a refresh-token race condition? | Multiple simultaneous refresh requests may conflict, especially with rotation.                 |
| How do you prevent it?                  | Coordinate refresh operations using a single-flight mechanism.                                 |
| What is CSRF?                           | An attacker causes an authenticated browser to make an unwanted request.                       |
| What is XSS?                            | Malicious script execution in the context of a trusted application.                            |
| What is a BFF?                          | Backend for Frontend; a server-side layer that handles browser sessions and API communication. |
| How do you implement logout?            | Invalidate the server session, expire cookies, and clear client-side state.                    |

## **20. Real-world banking application scenario**

Consider a banking application with customer, manager, and administrator users.

### **Authentication flow**

```text
Customer opens application
          |
          v
Redirect to Identity Provider
          |
          v
Username + Password + MFA
          |
          v
OIDC Authorization Code + PKCE
          |
          v
Authenticated application session
          |
          v
Load customer profile and permissions
          |
          v
Banking dashboard
```

### **Authorization flow**

Suppose a customer attempts to transfer money.

```text
Customer clicks Transfer
          |
          v
React checks UI permission
          |
          v
POST /api/payments
          |
          v
Backend validates session/token
          |
          v
Backend checks account ownership
          |
          v
Backend checks transaction permissions
          |
          v
Backend applies transaction limits
          |
          v
Payment accepted or rejected
```

The frontend permission check improves the user experience. The backend makes the security decision.

### **Important production scenarios**

| Scenario                            | Expected behavior                                        |
| ----------------------------------- | -------------------------------------------------------- |
| Customer refreshes browser          | Restore session securely                                 |
| Access token expires                | Renew session if permitted                               |
| Refresh token expires               | Require authentication again                             |
| User logs out                       | Invalidate server-side session                           |
| Customer accesses admin route       | Show access denied                                       |
| Customer modifies account ID in URL | Backend rejects unauthorized resource access             |
| Manager approval limit changes      | Backend evaluates the latest trusted policy              |
| Multiple tabs are open              | Coordinate session expiration and logout                 |
| Suspicious token reuse detected     | Revoke affected session/token family according to policy |

## **21. Common authentication architecture mistakes**

Avoid these mistakes in enterprise applications:

1. Storing long-lived access and refresh tokens in localStorage without a security assessment.
2. Treating a decoded JWT as a verified JWT.
3. Using an ID token to access backend APIs.
4. Implementing OAuth manually instead of using a maintained OIDC SDK.
5. Using the OAuth implicit flow for new applications.
6. Putting client secrets inside React environment variables or JavaScript bundles.
7. Assuming React protected routes provide backend security.
8. Checking roles only in the frontend.
9. Refreshing tokens repeatedly for every simultaneous 401 response.
10. Ignoring refresh-token rotation and reuse detection.
11. Clearing only browser cookies during logout without server-side invalidation.
12. Ignoring CSRF when using cookie authentication.
13. Exposing access tokens or passwords in logs.
14. Failing to clear user-specific cached data when switching accounts.

### **Important current standards**

For deeper implementation guidance, these are particularly useful:

- RFC 9700 — OAuth 2.0 Security Best Current Practice, published January 2025. [Read RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html?utm_source=chatgpt.com).
- RFC 10017 — OAuth 2.0 for Browser-Based Applications. [Read browser application guidance](https://www.rfc-editor.org/rfc/rfc10017.html?utm_source=chatgpt.com).
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet?utm_source=chatgpt.com) — Secure cookies, session expiration, and invalidation.

## **22. Recommended architecture for a new enterprise application**

For a sensitive banking or financial application, I would generally favor a **BFF + OIDC Authorization Code Flow with PKCE** architecture where the deployment supports it.

| Layer                 | Responsibility                                      |
| --------------------- | --------------------------------------------------- |
| React                 | UI, login experience, protected navigation          |
| Identity Provider     | Authentication, MFA, identity                       |
| BFF                   | Server-side token handling and browser session      |
| Session cookie        | Secure browser-to-BFF session                       |
| API Gateway           | Authentication and request-level policy enforcement |
| Backend services      | Resource ownership and business authorization       |
| Authorization service | RBAC, ABAC, and permission policies                 |
| Monitoring            | Authentication events, audit logs, security alerts  |

For a direct SPA-to-API architecture, use a maintained OIDC client, Authorization Code Flow with PKCE, carefully managed short-lived access tokens, and secure refresh-token handling.

### **Final revision checklist**

**Authentication preparation**

0/18

Authentication vs authorization

JWT structure and signature verification

OAuth 2.0 vs OpenID Connect

Authorization Code Flow with PKCE

Access token vs refresh token vs ID token

Token storage and BFF architecture

React Context authentication

Protected routes and redirects

RBAC and ABAC

Permission-based components

Axios request and response interceptors

Refresh-token rotation

Concurrent token refresh handling

Session lifecycle and logout

CSRF and XSS protection

MFA and step-up authentication

Authentication error handling

Security and integration testing

Reset checklist

**Senior developer takeaway:** Authentication is not simply a login page or JWT implementation. It is an end-to-end security architecture involving identity verification, token lifecycle, session management, authorization policies, backend enforcement, and security monitoring.

**Next recommended topic:** React Routing Architecture — React Router, nested routes, dynamic routes, lazy loading, route guards, layouts, data loaders, navigation, and scalable routing in enterprise applications.

