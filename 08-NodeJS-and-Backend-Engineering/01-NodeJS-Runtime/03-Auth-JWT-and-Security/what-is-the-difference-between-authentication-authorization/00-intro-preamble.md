# Difference Between Authentication and Authorization

## **Difference Between Authentication and Authorization**

**Authentication** verifies **who you are**, whereas **Authorization** determines **what you are allowed to access or do**.

### **1. Authentication (Who are you?)**

Authentication is the process of verifying a user's identity before allowing them to log in to an application.

**Example:**

- User enters an email and password.
- Backend validates the credentials.
- If valid, the server generates an access token (JWT).
- The user is successfully logged in.

### **2. Authorization (What can you access?)**

Authorization determines what resources or functionalities an authenticated user is allowed to access based on their role or permissions.

**Example:**

- Admin can create, update, and delete users.
- Manager can view and update user details.
- Employee can only view their own profile.

### **Key Differences**

| Authentication                                 | Authorization                                 |
| ---------------------------------------------- | --------------------------------------------- |
| Verifies user identity.                        | Verifies user permissions.                    |
| Answers: Who are you?                          | Answers: What can you do?                     |
| Happens first.                                 | Happens after authentication.                 |
| Uses username, password, OTP, biometrics, etc. | Uses roles, permissions, and access policies. |
| Example: Login.                                | Example: Admin dashboard access.              |
| Failure: 401 Unauthorized (HTTP).              | Failure: 403 Forbidden (HTTP).                |

### **3. Real-World React Application Scenario**

Imagine you are developing a Banking Application.

**Step 1: Authentication**

**User enters login credentials**

**Backend validates credentials**

JWT access token is generated.

**Step 2: Authorization**

**Check user role and permissions**

**Admin**

Full access

Manage users, accounts and transactions.

**Customer**

Limited access

View own account and transactions.

### **4. React Code Example**

```javascript
function ProtectedRoute({ children, allowedRoles }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // Authentication check
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Authorization check
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}
```

Usage:

```javascript
<Route
  path="/admin"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
```

**Important:** This React code is only a UI-level access check. Always validate authentication and authorization on the backend too. Do not trust roles stored in localStorage.

### **5. Interview-ready answer**

**Interviewer:** What is the difference between Authentication and Authorization?

**Answer:** Authentication verifies the identity of a user using credentials such as username, password, OTP, or tokens. Authorization determines what resources the authenticated user can access based on their roles and permissions.

For example, in a banking application, authentication allows a customer to log in, while authorization ensures that the customer can access only their own account details and cannot access the admin dashboard.

**Remember:**

- Authentication = Identity verification.
- Authorization = Access control.

**Authentication** proves _who_ you are (identity verification); **authorization** decides _what_ you are allowed to do (permission enforcement). Authentication always comes first, and in a React + TypeScript/Node.js architecture, conflating the two—or enforcing authorization only in UI components—is a classic security bug.

---

## Side-by-Side Comparison

| Dimension            | Authentication (`AuthN`)                                    | Authorization (`AuthZ`)                                                      |
| -------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Core question**    | Who is making this request?                                 | Is this identity allowed to perform this action on this resource?            |
| **Typical inputs**   | Passwords, OAuth/OIDC tokens, passkeys, MFA, API keys       | Roles (`RBAC`), permissions/scopes, attributes (`ABAC`), ownership/tenant ID |
| **Failure status**   | `401 Unauthorized` (missing/invalid credentials)            | `403 Forbidden` (valid identity, insufficient rights)                        |
| **Client-side role** | Session bootstrap, login/refresh flows, redirect to sign-in | Hiding/disabling controls for UX _only_ (never a security boundary)          |
| **Server/API role**  | Verify signature, issuer, expiry, revocation                | Re-check permissions, tenant scope, and resource ownership per request       |

---

## Senior React Architecture Guidance

### 1. Token & Session Boundaries

- Keep session cookies `HttpOnly`, `Secure`, and `SameSite` when using cookie-backed auth; avoid storing long-lived access tokens in `localStorage` where XSS can exfiltrate them.
- Treat **identity claims** (user ID, email, tenant) as `AuthN` data, and **permissions/policies** as `AuthZ` data—ideally evaluated server-side or via short-lived, revocable policy checks rather than trusting stale client state.

### 2. Fail-Closed Routing & State Guards

- Separate route/layout guards into **session checks** (loading/redirecting unauthenticated users) and **policy checks** (blocking unauthorized routes with a `403` view or fallback).
- Never rely on Redux/Context flags alone to protect mutations or PII endpoints; pair UI guards with backend middleware and database-level tenant/ownership filters.

### 3. Granular UI Authorization

- Model permissions as explicit capabilities (e.g., `invoice:approve`, `user:invite`) rather than scattered role strings (`role === 'admin' || role === 'lead'`), so UI gates stay deterministic and testable in React Testing Library and Playwright.

---

## Architectural Flow

1. **Client submits credentials / SSO callback** → Identity provider or API issues session/token (`AuthN`).
2. **Client requests protected route or API** → Backend verifies identity (`401` if invalid/expired).
3. **Backend evaluates policy** (role + scope + tenant + record ownership) → Grants access or returns `403`.
4. **React UI reflects state** → Renders permitted views/actions while keeping the server as the source of truth.

As a senior React architect, design RBAC plus ABAC and multi-tenant authorization checks for React and Node.js APIs.

Design authorization around **explicit capabilities (permissions)** evaluated on the server—combining **tenant scoping** (hard isolation), **RBAC** (coarse org roles), and **ABAC** (contextual, resource, and ownership predicates). In React, capability flags only drive _UX visibility_; in Node.js/Express, a **policy engine + query-level tenant filter** is the security boundary.

---

## Policy Model & Precedence

Evaluate checks in a fixed order so cross-tenant leaks are impossible even if a role check is misconfigured:

1. **Authentication (`AuthN`)**: Validated session/token → `401` if missing/expired.
2. **Tenant Membership & Status**: `principal.tenantId === resource.tenantId` and tenant/membership is active → `403` / `404`.
3. **RBAC Baseline**: Map `(tenantId, roles[])` → permission set (e.g., `invoice:approve`, `member:invite`).
4. **ABAC Predicates**: Evaluate attributes against `subject`, `action`, `resource`, and `environment` (e.g., `ownerId === subject.id`, `invoice.amount <= limit`, `dept === subject.dept`, MFA/IP/time).
5. **Denies Win**: Explicit deny overrides allow; default is **deny**.

| Layer                | Where It Lives                                                  | Failure Mode Prevented                           |
| -------------------- | --------------------------------------------------------------- | ------------------------------------------------ |
| **Tenant isolation** | DB queries (`WHERE tenant_id = ?`), foreign keys, scoped tokens | IDOR / cross-tenant data leakage                 |
| **RBAC**             | Role-to-permission grants per tenant                            | Over-broad role assumptions (`role === 'admin'`) |
| **ABAC**             | Policy evaluator (`can(ctx, action, resource)`)                 | Privilege escalation on owned/stateful records   |
| **React guards**     | Route guards + `<Can/>` capability hooks                        | Broken UX, accidental mutations, stale UI states |

---

## Shared Authorization Contract (TypeScript)

Keep capability names and policy inputs shared between React and Node.js (e.g., in a `packages/auth-policy` workspace):

```ts
export type Action =
  | "invoice:read"
  | "invoice:approve"
  | "project:delete"
  | "member:invite";

export interface AuthSubject {
  userId: string;
  tenantId: string;
  roles: string[];
  department?: string;
  clearanceLevel?: number;
  mfaVerified?: boolean;
}

export interface ResourceAttrs {
  type: "invoice" | "project" | "member";
  tenantId: string;
  ownerId?: string;
  department?: string;
  amountCents?: number;
  status?: "draft" | "pending" | "approved" | "locked";
}

export interface PolicyContext {
  subject: AuthSubject;
  resource: ResourceAttrs;
  env?: { ip?: string; nowIso?: string };
}
```

---

## Node.js / Express Enforcement

### 1. Policy Evaluator + Resource Loader

Load the resource _inside_ the handler or guard so ABAC sees real DB attributes—never client-supplied `ownerId` or `tenantId`.

```ts
export function evaluatePolicy(action: Action, ctx: PolicyContext): boolean {
  const { subject, resource } = ctx;

  if (!subject.tenantId || subject.tenantId !== resource.tenantId) {
    return false;
  }

  const hasRole = (r: string) => subject.roles.includes(r);

  switch (action) {
    case "invoice:read":
      return (
        hasRole("finance_admin") ||
        (hasRole("finance_analyst") &&
          resource.department === subject.department) ||
        resource.ownerId === subject.userId
      );

    case "invoice:approve":
      return (
        hasRole("finance_approver") &&
        Boolean(subject.mfaVerified) &&
        resource.status === "pending" &&
        (resource.amountCents ?? 0) <= 5_000_000 &&
        resource.ownerId !== subject.userId // separation of duties
      );

    case "project:delete":
      return (
        hasRole("org_admin") ||
        (hasRole("project_lead") && resource.ownerId === subject.userId)
      );

    case "member:invite":
      return hasRole("org_admin") || hasRole("hr_admin");

    default:
      return false;
  }
}
```

### 2. Route Middleware & Repository Scoping

- Derive `tenantId` from the verified session/token (or validated tenant header checked against membership), never blindly from `req.body`.
- Pass `tenantId` into every repository call; return `404` (or `403` when membership is confirmed) consistently to avoid leaking existence across tenants.

```ts
export function authorizeInvoiceApproval(
  loadInvoice: (id: string, tenantId: string) => Promise<Invoice | null>,
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const subject = req.auth; // populated by AuthN middleware
    if (!subject) return res.status(401).json({ error: "Unauthenticated" });

    const invoice = await loadInvoice(req.params.id, subject.tenantId);
    if (!invoice) return res.status(404).json({ error: "Not found" });

    const allowed = evaluatePolicy("invoice:approve", {
      subject,
      resource: {
        type: "invoice",
        tenantId: invoice.tenantId,
        ownerId: invoice.createdBy,
        department: invoice.department,
        amountCents: invoice.amountCents,
        status: invoice.status,
      },
    });

    if (!allowed) return res.status(403).json({ error: "Forbidden" });

    req.invoice = invoice;
    return next();
  };
}
```

---

## React Architecture (Fail-Closed & Cache-Safe)

### 1. Capability Gate & Route Guard

- Fetch **effective capabilities** (or role + policy summary) from `/api/me/permissions` scoped to `activeTenantId`, and invalidate/refetch on tenant switch, role change, or `403` responses.
- Use a `<Can/>` component for buttons/menus and a route guard for views—both default to **deny** while loading.

```js
export function Can({
  action,
  resource,
  fallback = null,
  children,
}: {
  action: Action;
  resource?: Partial<ResourceAttrs>;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { subject, isLoading } = useAuthSession();
  if (isLoading || !subject) return null;

  const allowed = evaluatePolicy(action, {
    subject,
    resource: {
      type: 'invoice',
      tenantId: subject.tenantId,
      ...resource,
    },
  });

  return allowed ? <>{children}</> : <>{fallback}</>;
}

```

### 2. Multi-Tenant State & Query Isolation

- Key server-cache entries (and Redux/RTK slices if used) by `tenantId`—e.g., `['invoices', tenantId, filters]`—so switching tenants never flashes prior-tenant rows.
- On a `403` from a mutation, surface a clear permission state and re-sync `/api/me/permissions` in case an admin downgraded the user's role or MFA expired.
- Keep E2E/integration tests (Playwright + API fixtures) asserting **both** UI hiding and direct `403`/`404` API rejection for cross-tenant and ABAC edge cases (like self-approval).
