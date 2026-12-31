# **Senior React Architect: BFF HttpOnly Cookie Sessions vs SPA Bearer Tokens**

When designing authentication for an enterprise React + Node.js application, I would evaluate two architectures:

1. **BFF (Backend for Frontend) with HttpOnly cookie sessions**
2. **SPA authentication using access tokens + refresh token rotation**

Both can provide secure authentication, but they have different security boundaries, token-management responsibilities, scalability considerations, and operational complexity.

Let's compare them from a senior architect's perspective.

## **1. Understand both architectures**

### **Architecture A: BFF with HttpOnly cookie sessions**

BFF stands for Backend for Frontend.

Instead of allowing React to manage OAuth tokens, the backend manages authentication tokens and maintains a server-side session.

React communicates with the BFF using a secure session cookie.

## **BFF architecture**

**React SPA**

No access or refresh tokens exposed to JavaScript

**HttpOnly Secure Session Cookie**

Browser automatically sends cookie

**Node.js BFF**

Validates session and manages OAuth tokens

**Identity Provider**

OAuth 2.0 / OpenID Connect

**Backend APIs**

BFF forwards authorized requests

**How it works:**

1. User opens the React application.
2. React redirects the user to the login endpoint.
3. Node.js BFF initiates OAuth/OIDC authentication.
4. Identity provider authenticates the user.
5. BFF receives the authorization response and exchanges the authorization code.
6. BFF stores tokens securely on the server.
7. BFF creates a session and sends a cookie to the browser.
8. React sends requests using that cookie.
9. BFF validates the session and calls backend services.

Example session cookie:

```http
Set-Cookie: sessionId=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

The browser sends the cookie automatically, but JavaScript cannot read it through `document.cookie`.

### **Architecture B: SPA Bearer Tokens with Refresh Rotation**

In this architecture, React manages the access-token lifecycle and sends access tokens to Node.js APIs.

## **SPA bearer-token architecture**

**React SPA**

Access-token lifecycle management

**Access Token**

Authorization: Bearer token

**Node.js Resource API**

JWT validation + authorization

**Refresh Token Endpoint**

Refresh-token rotation and reuse detection

**Identity Provider / Authorization Server**

**How it works:**

1. User logs in through the identity provider.
2. React receives an access token.
3. React sends the access token in the Authorization header.
4. Node.js validates the access token.
5. When the access token expires, React requests a new one using the refresh token.
6. Authorization server rotates the refresh token.
7. The old refresh token becomes invalid.
8. The new tokens are used for subsequent requests.

Example API request:

```http
GET /api/customers

Authorization: Bearer eyJhbGciOi...
```

The refresh token should not be treated like an ordinary access token. Its storage and rotation strategy are critical to the security of this architecture.

## **2. BFF vs SPA bearer tokens: Key differences**

| Feature                 | BFF + HttpOnly cookie                       | SPA + Bearer tokens                                        |
| ----------------------- | ------------------------------------------- | ---------------------------------------------------------- |
| Token storage           | Server-side                                 | Browser-side access token                                  |
| JavaScript token access | No                                          | Access token is accessible if held in JS                   |
| API authentication      | Session cookie to BFF                       | Authorization header                                       |
| CSRF protection         | Required                                    | Generally not needed for explicitly attached bearer tokens |
| XSS impact              | Session can still be abused                 | Tokens can potentially be stolen                           |
| Refresh handling        | Server-side                                 | Client or dedicated token service                          |
| Backend complexity      | Higher                                      | Distributed token handling                                 |
| Horizontal scaling      | Requires shared session store or equivalent | Stateless access-token validation is possible              |
| Logout                  | Invalidate server session                   | Revoke refresh token and clear client state                |
| Microservices           | BFF forwards authorized requests            | Services can validate access tokens                        |
| Browser storage         | Session cookie                              | Memory or other token storage                              |

**Important distinction:** HttpOnly protects cookie confidentiality from JavaScript, but it does not prevent malicious JavaScript from making authenticated requests.

Similarly, bearer tokens in memory are less persistent than tokens in localStorage, but remain accessible to JavaScript running in the application.

## **3. CSRF vs XSS: Understand the security difference**

This is a particularly important senior-level interview topic.

### **CSRF – Cross-Site Request Forgery**

An attacker tricks a user's browser into sending an authenticated request to a legitimate application.

Example:

1. User logs in to a banking application.
2. Browser stores an authentication cookie.
3. User visits a malicious website.
4. Malicious website attempts to submit a transaction request to the banking application.
5. Browser may automatically attach the authentication cookie.

**Why is BFF vulnerable?**

Because browsers automatically attach cookies to matching requests.

Protection mechanisms:

- `SameSite` cookie attribute.
- CSRF tokens.
- Origin and Referer validation.
- Custom request headers.
- Strict CORS configuration.

### **XSS – Cross-Site Scripting**

An attacker injects malicious JavaScript into the application.

Example:

```javascript
const token = localStorage.getItem("accessToken");

// Malicious script could attempt to steal it.
sendToAttacker(token);
```

With an HttpOnly cookie, JavaScript cannot directly read the session cookie.

However, malicious JavaScript can still make authenticated requests using the user's browser session.

| Attack                  | BFF HttpOnly cookie                      | SPA bearer token                                   |
| ----------------------- | ---------------------------------------- | -------------------------------------------------- |
| CSRF                    | Important risk                           | Lower risk with explicit Authorization headers     |
| XSS                     | Can perform authenticated actions        | Can steal JS-accessible tokens and perform actions |
| Cookie theft through JS | HttpOnly prevents direct reading         | Not applicable to JS-held bearer token             |
| Token theft through XSS | Server-held OAuth tokens are not exposed | Possible if tokens are accessible to JavaScript    |

Neither architecture eliminates XSS. Both require strong CSP, output encoding, safe rendering, dependency management, and secure application development.

## **4. BFF implementation using Node.js and Express**

Let's look at a simplified production-oriented session architecture.

### **Step 1: Configure the session cookie**

```javascript
app.use(session({
  name: "__Host-Http-session",
  secret: process.env.SESSION_SECRET,

  resave: false,
  saveUninitialized: false,

  store: redisSessionStore,

  cookie: {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 60 * 1000
  }
}));
```

Important:

- Use Redis or another shared session store in a horizontally scaled deployment.
- Never use Express's default MemoryStore in production.
- Regenerate the session ID after login to prevent session fixation.
- Invalidate the server-side session on logout.
- Use HTTPS throughout.

The cookie prefix shown requires the corresponding host-only, secure, HttpOnly cookie configuration. The cookie should not have a `Domain` attribute.

### **Step 2: Authenticate the user**

```javascript
app.get("/auth/callback", async (req, res) => {
  const tokenResponse =
    await exchangeAuthorizationCode(req.query.code);

  const user = await getUserProfile(
    tokenResponse.access_token
  );

  req.session.regenerate((error) => {
    if (error) {
      return res.sendStatus(500);
    }

    req.session.userId = user.id;

    // Store tokens server-side, not in React.
    req.session.tokenSet = await storeTokensSecurely(
      tokenResponse
    );

    res.redirect("/dashboard");
  });
});
```

This is illustrative; the asynchronous work should be performed before or inside a correctly awaited session-regeneration flow.

### **Step 3: Protect APIs**

```javascript
function authenticate(req, res, next) {
  if (!req.session?.userId) {
    return res.sendStatus(401);
  }

  next();
}

app.get(
  "/api/customers",
  authenticate,
  getCustomers
);
```

### **Step 4: Add CSRF protection**

A simplified double-submit or synchronizer-token design:

```javascript
app.post(
  "/api/transactions",
  authenticate,
  verifyCsrfToken,
  createTransaction
);
```

For production, I would use a session-bound CSRF token or a correctly implemented signed double-submit mechanism.

Additionally, validate the `Origin` header against an explicit allowlist for state-changing requests.

**Important:** CORS alone is not a complete CSRF defense. A browser can sometimes send cross-origin requests without a preflight.

The current browser-based OAuth security guidance describes the BFF pattern, cookie protections, and CSRF defenses in more detail. 

[image](https://www.google.com/s2/favicons?domain=https://www.rfc-editor.org\&sz=32)

rfc-editor.org+1

## **5. SPA bearer-token implementation**

For a React application that directly communicates with Node.js APIs, I would use:

- OAuth 2.0 Authorization Code Flow with PKCE.
- Short-lived access tokens.
- Access tokens held in memory.
- Refresh-token rotation or sender-constrained refresh tokens.
- Refresh-token reuse detection.
- Secure refresh-token handling.

### **Step 1: Store access token in memory**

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

Avoid storing sensitive access or refresh tokens in localStorage or sessionStorage.

### **Step 2: Attach the token to API requests**

```javascript
async function apiRequest(url, options = {}) {
  const token = getAccessToken();

  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`
    }
  });
}
```

### **Step 3: Implement refresh-token rotation**

A simplified refresh sequence:

```javascript
async function refreshAccessToken() {
  const response = await fetch("/auth/refresh", {
    method: "POST",
    credentials: "include"
  });

  if (!response.ok) {
    clearAccessToken();
    throw new Error("Session expired");
  }

  const data = await response.json();

  setAccessToken(data.accessToken);
}
```

In this example, the refresh token is held in a Secure, HttpOnly cookie, while the access token is returned to React.

This is a hybrid arrangement, not a pure bearer-token-only storage model.

The refresh endpoint is cookie-authenticated, so it needs CSRF protection too.

### **Step 4: Handle concurrent refresh requests**

A common production bug:

```plaintext
API Request 1 → Access token expired
API Request 2 → Access token expired
API Request 3 → Access token expired

All three attempt refresh simultaneously.
```

With refresh-token rotation, this can cause token reuse detection and accidental session revocation.

I would implement a single-flight refresh mechanism:

```javascript
let refreshPromise = null;

async function getFreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken()
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

All requests should share the same refresh operation.

Also implement:

- A bounded retry policy.
- A single retry of the original API request after successful refresh.
- A logout path when refresh fails.
- Careful coordination across browser tabs.
- No infinite refresh loops.

The OAuth security best current practice requires public clients receiving refresh tokens to use rotation or sender-constrained refresh tokens to detect replay. 

[image](https://www.google.com/s2/favicons?domain=https://www.rfc-editor.org\&sz=32)

rfc-editor.org+1

## **6. Multi-tenant authentication considerations**

Consider a banking SaaS application where one user can access multiple organizations.

```plaintext
User: John

Tenant A: ABC Bank
  Role: ADMIN

Tenant B: XYZ Bank
  Role: EMPLOYEE
```

Both architectures must handle tenant switching securely.

### **With BFF**

The backend maintains the authenticated session and active tenant context.

```javascript
app.post(
  "/api/tenant/switch",
  authenticate,
  verifyCsrfToken,
  async (req, res) => {

    const tenantId = req.body.tenantId;

    const membership = await findMembership({
      userId: req.session.userId,
      tenantId
    });

    if (!membership) {
      return res.sendStatus(403);
    }

    req.session.activeTenantId = tenantId;

    res.json({ success: true });
  }
);
```

The backend must also load the correct roles and permissions for the selected tenant.

### **With SPA bearer tokens**

When switching tenants, the application must ensure that the token's tenant context and permissions are correct.

Possible approaches:

- Request a new tenant-scoped access token.
- Use a server-validated active-tenant context.
- Include tenant identity in token claims when the authorization server supports it.

Never allow React to change a tenant ID and assume the user is authorized for that tenant.

**My preference:** Keep tenant membership and authorization decisions server-controlled in both architectures.

## **7. Security comparison: What happens during an attack?**

| Scenario                 | BFF                                                 | SPA bearer                                               |
| ------------------------ | --------------------------------------------------- | -------------------------------------------------------- |
| XSS attempts token theft | OAuth tokens remain server-side                     | JS-accessible access token may be stolen                 |
| CSRF transaction request | Requires CSRF defenses                              | Explicit bearer header reduces traditional CSRF exposure |
| Session cookie stolen    | Attacker may impersonate session                    | Not applicable unless cookies are used                   |
| Access token stolen      | Server-side token exposure is reduced               | Short lifetime and token restrictions reduce impact      |
| Refresh token replay     | Server-side refresh management                      | Rotation/reuse detection or sender constraint            |
| Logout                   | Invalidate session and revoke tokens as appropriate | Clear memory and revoke refresh-token family             |

## **8. When would I choose each architecture?**

**BFF + HttpOnly cookies**

Consider for enterprise web apps

Suitable when the application has a trusted Node.js backend and wants to keep OAuth tokens out of the browser.

Good use cases:

- Banking applications.
- Insurance portals.
- Wealth-management platforms.
- Enterprise admin dashboards.
- Multi-tenant SaaS applications.

**SPA + Bearer tokens**

Suitable when the browser needs to communicate directly with independently deployed APIs and the team can manage token lifecycle securely.

Good use cases:

- Public-facing SPAs.
- API-centric applications.
- Applications with multiple resource servers.
- Mobile and web clients sharing an API architecture.

## **9. My recommended enterprise architecture**

For a multi-tenant banking application built using React and Node.js, I would use:

## **Recommended architecture**

**React SPA**

UI · React Query · Permission context

**Node.js BFF**

HttpOnly session · CSRF validation · Session management

**Redis**

Session storage

**Identity Provider**

OAuth / OIDC

**Node.js API Services**

RBAC · ABAC · Tenant authorization

**PostgreSQL**

Tenant isolation · Row-Level Security

### **Production security checklist**

- OAuth 2.0 Authorization Code Flow.
- PKCE for authorization-code flows.
- HttpOnly, Secure, appropriately scoped session cookie.
- SameSite cookie configuration.
- CSRF protection for state-changing requests.
- Session ID regeneration after authentication.
- Shared server-side session storage.
- Session expiration and revocation.
- Tenant membership validation.
- Server-side RBAC and ABAC.
- Rate limiting and security audit logs.
- Content Security Policy.
- No sensitive tokens in localStorage.
- Secure logout and token revocation.

## **10. Senior React architect interview questions**

**Test your architecture knowledge**

1.Why is HttpOnly cookie authentication not completely safe from XSS?ANSWERHttpOnly prevents JavaScript from reading the cookie, but injected JavaScript can still make authenticated requests through the user's browser.2.Why does a BFF still need CSRF protection?3.Why use refresh-token rotation?4.What happens if two API requests refresh the token simultaneously?5.Can SameSite cookies completely replace CSRF tokens?6.How do you implement logout in a BFF architecture?7.How do you secure tenant switching?

## **11. Official technical references**

For further architectural reading:

1. [OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/rfc/rfc10017.html?utm_source=chatgpt.com) – BFF and browser-based authentication architecture.
2. [RFC 9700 – OAuth 2.0 Security Best Current Practice](https://www.rfc-editor.org/rfc/rfc9700.html?utm_source=chatgpt.com) – Refresh-token rotation, replay detection and token protection.
3. [BFF cookie and CSRF security guidance](https://datatracker.ietf.org/doc/html/rfc10017?utm_source=chatgpt.com) – Cookie configuration and CSRF defenses.

### **Final interview answer**

If an interviewer asks which approach you would select, I would answer:

"For a multi-tenant enterprise banking application, I would generally prefer the BFF architecture with server-managed OAuth tokens and secure HttpOnly session cookies. This reduces token exposure in the browser, centralizes session management, and simplifies refresh-token lifecycle management.

However, I would implement CSRF protection, session rotation, secure cookie configuration, and server-side tenant authorization.

For applications requiring direct browser-to-API communication, I would consider SPA bearer tokens with Authorization Code Flow and PKCE, short-lived access tokens, secure refresh-token rotation, and replay detection.

The decision depends on the application's deployment architecture, security requirements, and operational complexity."

**The key distinction:** BFF moves OAuth token management out of the browser. SPA bearer authentication places more token lifecycle responsibility on the frontend. Neither removes the need for secure backend authorization.

**How would you design a race-condition-safe tenant switching mechanism that guarantees Tenant A data never appears in Tenant B's UI?**

This is a strong senior React architect interview question because it tests cache design, concurrency, state management, security, and application lifecycle together.

Guaranteeing that **Tenant A** data never renders inside **Tenant B**'s UI requires treating a tenant switch as a **transactional, epoch-gated state transition**, not a UI dropdown change. You enforce isolation across five layers: **monotonically increasing switch epochs**, **aborting in-flight requests**, **tenant-keyed caches + hard eviction**, **server/BFF context validation**, and **fail-closed React rendering**.

---

## Core Architecture: The 5-Layer Guarantee

| Layer                               | Race Condition It Prevents                                                     | Concrete Mechanism                                                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| **1. Switch Epoch (`tenantEpoch`)** | Late Tenant A response resolves after switching to Tenant B                    | Monotonic counter / `AbortController` per transition; ignore/drop any response whose `(tenantId, epoch)` does not match active state |
| **2. Request Cancellation**         | Background polls, infinite queries, or prefetches keep writing to stale tenant | Cancel active `AbortController` signals on switch; attach `signal` to `fetch`/Axios/GraphQL                                          |
| **3. Cache & Store Partitioning**   | Cross-tenant cache hits or lingering normalized entities                       | Include `tenantId` in every query key/tag; evict/reset departing tenant's entries before hydrating target tenant                     |
| **4. Transport & Session Binding**  | Cookie/header/token mismatch between UI store and API                          | Atomic `POST /api/session/switch-tenant` (BFF) or scoped token swap; server rejects mismatched `X-Tenant-Id`                         |
| **5. Fail-Closed UI Gates**         | Rendering stale rows during `isSwitching` or before ABAC loads                 | Render a dedicated switching/skeleton shell gated on `activeTenantId === dataTenantId` and fresh capabilities                        |

---

## Transactional Switch State Machine

Model tenant switching explicitly (in React Context, Zustand, or a Redux Toolkit slice) so intermediate states are impossible to misread:

```ts
export type TenantSwitchStatus = 'idle' | 'switching' | 'ready' | 'error';

export interface TenantSessionState {
  activeTenantId: string | null;
  pendingTenantId: string | null;
  epoch: number;
  status: TenantSwitchStatus;
  error?: string;
}

```

### Execution Order (Never Reorder)

1. **Increment `epoch`** (`nextEpoch = currentEpoch + 1`) and mint a fresh `AbortController` for the transition.
2. **Abort & purge departing tenant**: Cancel in-flight reads/mutations for `prevTenantId`, remove/reset its cache entries (e.g., `queryClient.removeQueries({ queryKey: ['tenant', prevTenantId] })` or RTK `resetApiState()`), and clear any optimistic drafts/selections.
3. **Commit target tenant on the server/BFF**: Await `switchTenantApi(nextTenantId, { signal })`. If the user clicks **Tenant C** mid-flight, the earlier controller aborts and its `epoch` is superseded.
4. **Verify epoch before hydrating**: Only accept `/permissions` and initial shell data if `epoch === store.epoch && activeTenantId === nextTenantId`.
5. **Flip `status` to `'ready'`**: Unblock data-dependent views and capability gates (`<Can/>`).

---

## TypeScript Reference: Epoch-Gated Coordinator

```ts
export class TenantSwitchCoordinator {
  private epoch = 0;
  private controller: AbortController | null = null;

  constructor(
    private readonly queryClient: QueryClient,
    private readonly api: {
      switchTenant: (tenantId: string, signal: AbortSignal) => Promise<void>;
      fetchPermissions: (tenantId: string, signal: AbortSignal) => Promise<PermissionSet>;
    },
    private readonly setState: (updater: (prev: TenantSessionState) => TenantSessionState) => void
  ) {}

  async switchTo(nextTenantId: string, prevTenantId: string | null): Promise<void> {
    if (nextTenantId === prevTenantId) return;

    const myEpoch = ++this.epoch;
    this.controller?.abort();
    const ac = new AbortController();
    this.controller = ac;

    this.setState((s) => ({
      ...s,
      pendingTenantId: nextTenantId,
      epoch: myEpoch,
      status: 'switching',
      error: undefined,
    }));

    // 1. Stop old-tenant work & evict its cache immediately
    await this.queryClient.cancelQueries();
    if (prevTenantId) {
      this.queryClient.removeQueries({ queryKey: ['tenant', prevTenantId], exact: false });
    }

    try {
      // 2. Bind session/BFF to nextTenantId
      await this.api.switchTenant(nextTenantId, ac.signal);
      if (myEpoch !== this.epoch || ac.signal.aborted) return;

      // 3. Hydrate capabilities before rendering actionable UI
      const permissions = await this.api.fetchPermissions(nextTenantId, ac.signal);
      if (myEpoch !== this.epoch || ac.signal.aborted) return;

      this.queryClient.setQueryData(['tenant', nextTenantId, 'permissions'], permissions);

      this.setState({
        activeTenantId: nextTenantId,
        pendingTenantId: null,
        epoch: myEpoch,
        status: 'ready',
      });
    } catch (err) {
      if (ac.signal.aborted || myEpoch !== this.epoch) return;
      this.setState((s) => ({
        ...s,
        pendingTenantId: null,
        status: 'error',
        error: err instanceof Error ? err.message : 'Tenant switch failed',
      }));
    }
  }
}

```

---

## Subtle Edge Cases Senior Interviewers Probe

- **Payload-level provenance check**: Include `meta.tenantId` (or validate response envelope `tenantId === activeTenantId`) in your API client / query wrapper. Even if a key collided, a mismatched response is dropped before entering cache.
- **Mutations & optimistic updates**: Never run `onSuccess` cache writes for a mutation started under Tenant A if `activeTenantId` is now Tenant B; abort pending mutations or gate `onMutate`/`onSettled` on a captured `mutationTenantId`.
- **WebSockets / SSE / `BroadcastChannel`**: Unsubscribe/rebind realtime channels with `tenantId` + `epoch` on switch, and ignore `TENANT_CHANGED` messages from other tabs unless your app intentionally synchronizes active tenant across tabs.
- **URL / deep-link sync**: Keep `/t/:tenantId/...` (or BFF-validated tenant slug) aligned with `activeTenantId` so a browser Back/Forward navigation triggers the exact same coordinator rather than mounting a page with a stale query cache.
- **Browser `bfcache` & memory**: Clear sensitive non-persisted component state on unmount, avoid caching PII in `sessionStorage`/`localStorage` without tenant-keyed namespaces, and verify heap retention in Playwright/Chrome DevTools during rapid A → B → C → A toggling.

---

## How to Deliver This in the Interview

Lead with the **epoch + abort + eviction** invariant, draw the distinction between **UI state** (what's displayed) and **request provenance** (what's allowed to commit), and close with **defense-in-depth** (server-side tenant binding so a client race can still never exfiltrate cross-tenant data).

