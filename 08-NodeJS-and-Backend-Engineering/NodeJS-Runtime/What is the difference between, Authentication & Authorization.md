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

**Authentication** proves *who* you are (identity verification); **authorization** decides *what* you are allowed to do (permission enforcement). Authentication always comes first, and in a React + TypeScript/Node.js architecture, conflating the two—or enforcing authorization only in UI components—is a classic security bug.

---

## Side-by-Side Comparison

| Dimension            | Authentication (`AuthN`)                                    | Authorization (`AuthZ`)                                                      |
| -------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Core question**    | Who is making this request?                                 | Is this identity allowed to perform this action on this resource?            |
| **Typical inputs**   | Passwords, OAuth/OIDC tokens, passkeys, MFA, API keys       | Roles (`RBAC`), permissions/scopes, attributes (`ABAC`), ownership/tenant ID |
| **Failure status**   | `401 Unauthorized` (missing/invalid credentials)            | `403 Forbidden` (valid identity, insufficient rights)                        |
| **Client-side role** | Session bootstrap, login/refresh flows, redirect to sign-in | Hiding/disabling controls for UX *only* (never a security boundary)          |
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

Design authorization around **explicit capabilities (permissions)** evaluated on the server—combining **tenant scoping** (hard isolation), **RBAC** (coarse org roles), and **ABAC** (contextual, resource, and ownership predicates). In React, capability flags only drive *UX visibility*; in Node.js/Express, a **policy engine + query-level tenant filter** is the security boundary.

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
  | 'invoice:read'
  | 'invoice:approve'
  | 'project:delete'
  | 'member:invite';

export interface AuthSubject {
  userId: string;
  tenantId: string;
  roles: string[];
  department?: string;
  clearanceLevel?: number;
  mfaVerified?: boolean;
}

export interface ResourceAttrs {
  type: 'invoice' | 'project' | 'member';
  tenantId: string;
  ownerId?: string;
  department?: string;
  amountCents?: number;
  status?: 'draft' | 'pending' | 'approved' | 'locked';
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

Load the resource *inside* the handler or guard so ABAC sees real DB attributes—never client-supplied `ownerId` or `tenantId`.

```ts
export function evaluatePolicy(action: Action, ctx: PolicyContext): boolean {
  const { subject, resource } = ctx;

  if (!subject.tenantId || subject.tenantId !== resource.tenantId) {
    return false;
  }

  const hasRole = (r: string) => subject.roles.includes(r);

  switch (action) {
    case 'invoice:read':
      return (
        hasRole('finance_admin') ||
        (hasRole('finance_analyst') && resource.department === subject.department) ||
        resource.ownerId === subject.userId
      );

    case 'invoice:approve':
      return (
        hasRole('finance_approver') &&
        Boolean(subject.mfaVerified) &&
        resource.status === 'pending' &&
        (resource.amountCents ?? 0) <= 5_000_000 &&
        resource.ownerId !== subject.userId // separation of duties
      );

    case 'project:delete':
      return hasRole('org_admin') || (hasRole('project_lead') && resource.ownerId === subject.userId);

    case 'member:invite':
      return hasRole('org_admin') || hasRole('hr_admin');

    default:
      return false;
  }
}

```

### 2. Route Middleware & Repository Scoping

- Derive `tenantId` from the verified session/token (or validated tenant header checked against membership), never blindly from `req.body`.
- Pass `tenantId` into every repository call; return `404` (or `403` when membership is confirmed) consistently to avoid leaking existence across tenants.

```ts
export function authorizeInvoiceApproval(loadInvoice: (id: string, tenantId: string) => Promise<Invoice | null>) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const subject = req.auth; // populated by AuthN middleware
    if (!subject) return res.status(401).json({ error: 'Unauthenticated' });

    const invoice = await loadInvoice(req.params.id, subject.tenantId);
    if (!invoice) return res.status(404).json({ error: 'Not found' });

    const allowed = evaluatePolicy('invoice:approve', {
      subject,
      resource: {
        type: 'invoice',
        tenantId: invoice.tenantId,
        ownerId: invoice.createdBy,
        department: invoice.department,
        amountCents: invoice.amountCents,
        status: invoice.status,
      },
    });

    if (!allowed) return res.status(403).json({ error: 'Forbidden' });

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

```tsx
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

# **Senior React Architect: RBAC + ABAC + Multi-Tenant Authorization**

For an enterprise React + Node.js application, I would design authorization using a combination of:

1. **RBAC (Role-Based Access Control)** – What can a user do based on their role?
2. **ABAC (Attribute-Based Access Control)** – What can a user do based on attributes and business conditions?
3. **Multi-Tenant Authorization** – Which organization's data can a user access?
4. **Resource-Level Authorization** – Does the user have permission to access this specific record?

The most important architectural principle is:

**React controls what the user sees. Node.js controls what the user is actually allowed to do.**

Never rely on frontend route guards or hidden buttons as security enforcement.

## **1. Real-world banking application scenario**

Imagine building a multi-tenant banking platform used by multiple organizations.

## **Multi-tenant banking platform**

**Banking SaaS Platform**

Shared application infrastructure

**Tenant A**

ABC Bank

Admin

Manager

Employee

Own customers and accounts

**Tenant B**

XYZ Bank

Admin

Manager

Employee

Own customers and accounts

**Authorization engine**

RBAC + ABAC + Tenant isolation + Resource ownership

Even if a user from ABC Bank knows an XYZ Bank account ID, access must be denied.

### **Example business rules**

| User    | Role     | Access                                |
| ------- | -------- | ------------------------------------- |
| John    | Admin    | Manage users within own tenant        |
| Sarah   | Manager  | View customers in assigned branch     |
| David   | Employee | View assigned customers               |
| Michael | Auditor  | Read-only access to permitted records |

ABAC adds conditions:

- Manager can approve transactions only below ₹5 lakh.
- Employee can access only assigned customers.
- Auditor can view transactions but cannot modify them.
- Access may be restricted based on working hours or transaction status.

## **2. High-level architecture**

I would use a centralized authorization engine rather than implementing permission checks independently in every React component or Express controller.

**React Application**

Login · Routes · Components · Permission-based UI

**Node.js API Gateway / Express**

JWT validation · Tenant resolution · Request validation

**Authorization Engine (Policy Decision Point)**

**RBAC**

Role → Permissions

**ABAC**

Attributes → Conditions

**Tenant check**

Organization isolation

**Resource check**

Ownership and scope

**Node.js Service + Database**

Tenant-scoped queries · Business validation · Audit logs

### **Authorization request flow**

1. User logs in.
2. Backend validates credentials.
3. Backend issues a short-lived access token.
4. React sends the token with API requests.
5. Node.js validates the token.
6. Backend resolves the user's active tenant membership.
7. RBAC checks whether the role has the requested permission.
8. ABAC evaluates business conditions.
9. Resource-level checks verify ownership and tenant boundaries.
10. API allows or denies the operation.

I would follow a **deny-by-default** approach: if any mandatory authorization check fails, the request is denied.

## **3. Database design**

I would separate users, tenants, memberships, roles, permissions, and resources.

### **Core database entities**

**users**

id, name, email, status

**tenants**

id, name, status

**tenant_memberships**

id, user_id, tenant_id, status, attributes

**roles**

id, tenant_id, name

**permissions**

id, resource, action

**role_permissions**

role_id, permission_id

**membership_roles**

membership_id, role_id

**customers**

id, tenant_id, branch_id, assigned_user_id

### **Important design decisions**

- A user can belong to multiple tenants.
- A user can have different roles in different tenants.
- Roles can be tenant-specific or global platform roles.
- Permissions should be independent of React components.
- ABAC attributes can come from user membership, resource records, and trusted environmental context.
- Every tenant-owned resource must have a `tenant_id`.

Example:

```json
{
  "userId": "U101",
  "tenantId": "T001",
  "roles": ["MANAGER"],
  "attributes": {
    "branchId": "BR001",
    "department": "FINANCE",
    "clearanceLevel": 3
  }
}
```

Do not treat this example as a client-provided authorization object. The backend must load or verify these attributes from trusted sources.

## **4. RBAC implementation in Node.js**

First, define permissions independently of roles.

```javascript
const permissions = {
  CUSTOMER_READ: "customer:read",
  CUSTOMER_CREATE: "customer:create",
  CUSTOMER_UPDATE: "customer:update",
  CUSTOMER_DELETE: "customer:delete",
  TRANSACTION_APPROVE: "transaction:approve"
};

const rolePermissions = {
  ADMIN: [
    "customer:read",
    "customer:create",
    "customer:update",
    "customer:delete",
    "transaction:approve"
  ],

  MANAGER: [
    "customer:read",
    "customer:update",
    "transaction:approve"
  ],

  EMPLOYEE: [
    "customer:read"
  ],

  AUDITOR: [
    "customer:read"
  ]
};
```

Create a reusable permission middleware:

```javascript
function authorize(permission) {
  return async (req, res, next) => {
    const membership = req.membership;

    if (!membership) {
      return res.sendStatus(403);
    }

    const allowedPermissions =
      await getPermissionsForMembership(membership.id);

    if (!allowedPermissions.includes(permission)) {
      return res.sendStatus(403);
    }

    next();
  };
}
```

Use it in API routes:

```javascript
app.get(
  "/api/customers",
  authenticate,
  resolveTenant,
  authorize("customer:read"),
  getCustomers
);

app.post(
  "/api/customers",
  authenticate,
  resolveTenant,
  authorize("customer:create"),
  createCustomer
);
```

**Architectural benefit:** When a new role is introduced, you update role-permission mappings rather than changing every API endpoint.

## **5. ABAC implementation in Node.js**

RBAC alone is not enough.

For example, two users may both have the `MANAGER` role, but one can access only Pune branch customers while the other can access Mumbai branch customers.

ABAC evaluates attributes of:

- Subject: User, role, department, branch.
- Resource: Customer, account, transaction, ownership.
- Action: Read, update, approve, delete.
- Environment: Time, location, request context.

### **Example ABAC policy**

Business requirement:

A manager can approve transactions only when:

1. The user belongs to the same tenant.
2. The user belongs to the transaction's branch.
3. The transaction amount is less than or equal to ₹5 lakh.
4. The transaction status is `PENDING`.

```javascript
function canApproveTransaction({
  user,
  resource,
  action
}) {
  if (action !== "transaction:approve") {
    return false;
  }

  if (user.tenantId !== resource.tenantId) {
    return false;
  }

  if (user.branchId !== resource.branchId) {
    return false;
  }

  if (resource.amount > 500000) {
    return false;
  }

  if (resource.status !== "PENDING") {
    return false;
  }

  return true;
}
```

Usage:

```javascript
const allowed = canApproveTransaction({
  user: req.userContext,
  resource: transaction,
  action: "transaction:approve"
});

if (!allowed) {
  return res.sendStatus(403);
}

await approveTransaction(transaction.id);
```

In production, this policy should be part of a reusable authorization service, not copied into individual controllers.

## **6. Multi-tenant isolation**

This is one of the most critical areas of the architecture.

Consider this API:

```http
GET /api/customers/101
```

A user from Tenant A requests a customer belonging to Tenant B.

Even if the user has `customer:read` permission, the backend must reject the request.

### **Correct implementation**

```javascript
async function getCustomer(req, res) {
  const customer = await db.customer.findFirst({
    where: {
      id: req.params.id,
      tenantId: req.membership.tenantId
    }
  });

  if (!customer) {
    return res.sendStatus(404);
  }

  return res.json(customer);
}
```

Notice that the tenant ID comes from the verified server-side membership, not from a request parameter.

### **Important security rules**

| Security rule         | Implementation                           |
| --------------------- | ---------------------------------------- |
| Tenant identification | Resolve and validate membership          |
| Data isolation        | Filter every query by tenant ID          |
| Cross-tenant access   | Deny by default                          |
| Tenant switching      | Validate membership for selected tenant  |
| Database protection   | Consider PostgreSQL Row-Level Security   |
| Background jobs       | Carry verified tenant context            |
| Audit trail           | Record user, tenant, action and resource |

For a PostgreSQL-based system, I would additionally consider Row-Level Security (RLS) as defense in depth.

For example:

```sql
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation
ON customers
USING (
  tenant_id = current_setting('app.tenant_id')::uuid
);
```

Set the tenant context transactionally on each database connection and ensure pooled connections cannot leak context between requests.

## **7. React implementation: Permission-based UI**

React should consume permissions from the backend rather than maintaining its own role-permission mapping.

After login, an API can return:

```json
{
  "user": {
    "id": "U101",
    "name": "John"
  },
  "tenant": {
    "id": "T001",
    "name": "ABC Bank"
  },
  "roles": ["MANAGER"],
  "permissions": [
    "customer:read",
    "customer:update",
    "transaction:approve"
  ]
}
```

### **Step 1: Create an authorization context**

```javascript
import {
  createContext,
  useContext
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children, auth }) {
  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthorization() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("AuthProvider is missing");
  }

  const can = (permission) =>
    context.permissions?.includes(permission) ?? false;

  return { can };
}
```

### **Step 2: Create a reusable permission component**

```javascript
function Can({ permission, children, fallback = null }) {
  const { can } = useAuthorization();

  return can(permission) ? children : fallback;
}
```

### **Step 3: Use it in React components**

```javascript
function CustomerDashboard() {
  return (
    <div>
      <h2>Customer Dashboard</h2>

      <Can permission="customer:create">
        <button>Create Customer</button>
      </Can>

      <Can permission="customer:delete">
        <button>Delete Customer</button>
      </Can>

      <Can permission="transaction:approve">
        <button>Approve Transaction</button>
      </Can>
    </div>
  );
}
```

### **Step 4: Protect React routes**

```javascript
function ProtectedRoute({ permission, children }) {
  const { can } = useAuthorization();

  if (!can(permission)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
```

Usage:

```javascript
<Route
  path="/customers"
  element={
    <ProtectedRoute permission="customer:read">
      <CustomerDashboard />
    </ProtectedRoute>
  }
/>
```

**Important:** This protects the user experience, not the API. Every API request must independently enforce authorization.

## **8. How should RBAC + ABAC work together?**

I would create a centralized authorization function that evaluates all the required policies.

The following is the logical design:

```javascript
async function authorizeRequest({
  user,
  tenant,
  resource,
  action
}) {
  // 1. Authentication
  if (!user) return false;

  // 2. Tenant membership
  if (!await isTenantMember(user.id, tenant.id)) {
    return false;
  }

  // 3. RBAC permission
  const hasPermission = await checkRolePermission({
    userId: user.id,
    tenantId: tenant.id,
    action
  });

  if (!hasPermission) return false;

  // 4. ABAC conditions
  const attributesAllowed = await evaluatePolicy({
    subject: user,
    resource,
    action,
    environment: getTrustedEnvironment()
  });

  if (!attributesAllowed) return false;

  // 5. Resource tenant isolation
  if (resource.tenantId !== tenant.id) {
    return false;
  }

  return true;
}
```

This illustrates the authorization decision. In production, load the resource through a tenant-scoped query before evaluating its attributes, and use the same trusted tenant context throughout the request.

**Authorization decision**

1. **Authenticated?**

   No → Deny
2. **Valid tenant membership?**

   No → Deny
3. **RBAC permission granted?**

   No → Deny
4. **ABAC conditions satisfied?**

   No → Deny
5. **Resource belongs to tenant?**

   No → Deny
6. Allow

   **Execute business operation**

## **9. Production-level architecture considerations**

For a senior React architect, these are important decisions beyond simply writing middleware.

| Area                 | Recommended approach                            |
| -------------------- | ----------------------------------------------- |
| Authentication       | OAuth 2.0 / OpenID Connect                      |
| Access tokens        | Short-lived JWTs                                |
| Refresh tokens       | Secure, HttpOnly, SameSite cookies              |
| Authorization        | Centralized policy service                      |
| RBAC                 | Role-permission mapping                         |
| ABAC                 | Attribute-based policy evaluation               |
| Tenant isolation     | Server-side tenant context + database isolation |
| Frontend permissions | Auth Context or state management                |
| API security         | Middleware + service-level checks               |
| Audit                | Centralized authorization audit logs            |
| Permission changes   | Cache invalidation and policy versioning        |

For more complex systems, I would evaluate established authorization engines such as:

- CASL – Useful for sharing authorization rules between React and Node.js, while keeping server enforcement authoritative.
- Open Policy Agent (OPA) – Useful for centralized, declarative authorization policies.
- Cerbos – Useful for resource-level authorization.
- Keycloak – Useful for identity management, authentication and role management.

## **10. Common mistakes to avoid**

1. Checking only user roles in React.
2. Trusting `tenantId` supplied by the frontend.
3. Storing authorization decisions permanently in JWT claims without considering permission changes.
4. Fetching records by ID without tenant filtering.
5. Implementing authorization logic separately in every API controller.
6. Allowing frontend permissions to become the source of truth.
7. Forgetting authorization checks in background jobs and WebSocket connections.
8. Not invalidating permission caches after role or membership changes.
9. Allowing users to approve their own transactions when business rules prohibit it.

## **11. Senior React architect interview questions**

These are realistic questions an interviewer might ask after your architecture explanation.

**Interview practice**

6 scenarios

1A user belongs to two tenants and has ADMIN in one and EMPLOYEE in another. How would you handle tenant switching?

SUGGESTED ANSWER
Resolve the selected tenant against server-side membership, load the permissions for that tenant, and issue or establish a new tenant-scoped session context. Never reuse the first tenant's permissions.

2A user has customer:read permission but tries accessing another tenant's customer through a modified URL. What happens?

SUGGESTED ANSWER
The backend performs a tenant-scoped database query. The record is not accessible, even if the user has customer:read permission.

3An admin removes a user's permission while the user is logged in. How do you enforce the change?

SUGGESTED ANSWER
Revalidate permissions against the current policy or use versioned, short-lived authorization caches with invalidation. Do not rely solely on stale JWT role claims.

4How do you prevent users from manipulating permissions in browser DevTools?

SUGGESTED ANSWER
The frontend is never trusted for security. The backend independently resolves membership, roles, attributes and resource access for every protected operation.

5When would you choose ABAC instead of RBAC?
SUGGESTED ANSWER
When access depends on dynamic conditions such as branch, ownership, transaction amount, resource status, department or environment rather than a user's role alone.
6How would you test tenant isolation?

**SUGGESTED ANSWER**

Create two tenants and attempt cross-tenant reads, updates, deletes, list queries, exports and background jobs. Verify that no operation exposes or changes another tenant's data.

## **My final architectural recommendation**

For a large-scale enterprise React + Node.js multi-tenant application, I would choose:

- **RBAC** for coarse-grained permissions.
- **ABAC** for dynamic business rules.
- **Tenant isolation** for organization-level data security.
- **Resource-level authorization** for ownership and record access.
- **Centralized policy evaluation** in Node.js.
- **React permission context** for controlling UI visibility.
- **Database-level isolation** as an additional security layer.

The key architectural principle to communicate in a senior interview:

**Authentication establishes identity, RBAC establishes capabilities, ABAC evaluates contextual conditions, and tenant isolation establishes the boundaries within which those capabilities can be exercised.**

As a senior React architect, review React Query/RTK Query cache invalidation, prefetching, and memory cleanup on multi-tenant switching.

Multi-tenant switching fails in React data layers when **cache keys omit `tenantId`**, **in-flight requests resolve after a switch and hydrate the wrong tenant**, or **previous-tenant entries stay resident in memory** (causing PII flashes, stale ABAC/capability gates, and unbounded heap growth).

Treat `tenantId` as a **first-class boundary** across query keys, tags, abort signals, and store resets—never as an implicit header or closure variable.

---

## Failure Modes & Architecture Rules

| Concern                          | TanStack Query (React Query)                                                                                                                             | RTK Query (Redux Toolkit)                                                                                                  |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Key / Tag Isolation**          | Include `tenantId` in every `queryKey` tuple; never reuse unscoped keys.                                                                                 | Include `tenantId` in endpoint args/cache keys; scope `providesTags` / `invalidatesTags` with `{ type, id }` + `tenantId`. |
| **Stale In-Flight Writes/Reads** | Pass `signal` from `queryFn` to `fetch`/Axios; cancel on tenant switch or unmount.                                                                       | Use `onCacheEntryAdded` / `queryLifecycleApi` abort hooks; cancel pending queries on tenant switch.                        |
| **Switch Invalidation**          | `queryClient.cancelQueries()` → `removeQueries({ predicate })` or `resetQueries()` on old tenant; avoid blind `clear()` if keeping shared static config. | Dispatch `api.util.resetApiState()` on hard tenant switch, or selectively invalidate tags for the departing tenant.        |
| **Memory Cleanup**               | Tune `gcTime` (e.g., short/0 for departing tenant via `removeQueries`), prune infinite lists, avoid retaining huge objects in `select` closures.         | `keepUnusedDataFor` per endpoint; reset API slice on switch so unsubscribed slices release references.                     |

---

## TanStack Query Pattern (Scoped Keys + Safe Switch)

### 1. Tenant-Scoped Key Factory & Abortable Fetch

```ts
export const tenantKeys = {
  all: (tenantId: string) => ['tenant', tenantId] as const,
  invoices: (tenantId: string, filters?: InvoiceFilters) =>
    ['tenant', tenantId, 'invoices', filters ?? {}] as const,
  permissions: (tenantId: string) => ['tenant', tenantId, 'permissions'] as const,
};

export function useInvoices(tenantId: string, filters: InvoiceFilters) {
  return useQuery({
    queryKey: tenantKeys.invoices(tenantId, filters),
    enabled: Boolean(tenantId),
    queryFn: ({ signal }) => fetchInvoices({ tenantId, filters, signal }),
    staleTime: 30_000,
  });
}

```

### 2. Deterministic Tenant Switch Coordinator

Run **cancel → purge departing tenant → hydrate target tenant** in a single transition (and tie it to a `tenantEpoch` / abort guard so late responses are ignored):

```ts
export async function switchTenant(
  queryClient: QueryClient,
  prevTenantId: string | null,
  nextTenantId: string
) {
  if (prevTenantId === nextTenantId) return;

  // 1. Abort all in-flight queries so old-tenant responses cannot settle into cache
  await queryClient.cancelQueries();

  // 2. Evict departing tenant's data & ABAC capability snapshots immediately
  if (prevTenantId) {
    queryClient.removeQueries({
      queryKey: tenantKeys.all(prevTenantId),
      exact: false,
    });
  }

  // 3. Prefetch target tenant's critical shell data (permissions + primary list)
  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: tenantKeys.permissions(nextTenantId),
      queryFn: ({ signal }) => fetchPermissions(nextTenantId, signal),
    }),
    queryClient.prefetchQuery({
      queryKey: tenantKeys.invoices(nextTenantId, { page: 1 }),
      queryFn: ({ signal }) => fetchInvoices({ tenantId: nextTenantId, filters: { page: 1 }, signal }),
    }),
  ]);
}

```

---

## RTK Query Pattern (Tag Scoping + Reset)

- **Avoid global `resetApiState()` if you have heavy non-tenant slices** unless you want a clean slate; for strict compliance/PII isolation, `api.util.resetApiState()` is often the safest choice because it guarantees no lingering normalized entities.
- **Pair with ABAC/AuthZ**: When switching tenants, re-fetch `/api/me/permissions` *before* enabling mutation buttons (`<Can/>`), and treat any `403` from an endpoint as a trigger to invalidate that tenant's `Permissions` tag.

```ts
export const tenantApi = createApi({
  reducerPath: 'tenantApi',
  baseQuery: baseQueryWithTenantGuard,
  tagTypes: ['Invoices', 'Permissions'],
  endpoints: (builder) => ({
    getInvoices: builder.query<Invoice[], { tenantId: string; page: number }>({
      query: ({ tenantId, page }) => `/tenants/${tenantId}/invoices?page=${page}`,
      providesTags: (_res, _err, { tenantId }) => [
        { type: 'Invoices', id: `${tenantId}-LIST` },
      ],
    }),
  }),
});

```

---

## Prefetching & Memory Guardrails

1. **Gate prefetching on capability checks**: Only prefetch secondary tabs (e.g., billing, audit logs) after `permissions` confirms access—otherwise you waste bandwidth and cache `403` errors.
2. **Respect `gcTime` / `keepUnusedDataFor` on switching**: Leaving `gcTime` at 5+ minutes for a tenant the user just left keeps large datasets in RAM. Explicit `removeQueries` on switch reclaims memory immediately (subject to React/GC timing).
3. **Watch BroadcastChannel / tab sync**: If cross-tab sync is enabled, broadcast `TENANT_CHANGED` so background tabs don't refetch or overwrite active state with another tenant's payload.
4. **Virtualization & selectors**: Keep `useMemo`/selectors returning stable references per `tenantId`; avoid storing derived full-table clones inside Redux alongside RTK Query/React Query caches.

# **Senior React Architect: React Query / RTK Query Cache Management in Multi-Tenant Applications**

When designing a multi-tenant React application, cache management is not just a performance concern. It is also a **data isolation and security concern**.

Imagine a banking application:

- User logs in to ABC Bank (Tenant A).
- React Query caches customers, accounts, and transactions.
- User switches to XYZ Bank (Tenant B).
- The application displays cached data from Tenant A.

This is a serious cross-tenant data leakage issue.

As a senior React architect, I would design cache management around five principles:

1. Tenant-aware cache keys.
2. Controlled cache invalidation.
3. Intelligent prefetching.
4. Memory cleanup on tenant switching and logout.
5. Backend authorization on every request.

## **1. Understand the cache architecture**

Both React Query (TanStack Query) and RTK Query provide caching, but their cache management approaches differ.

| Feature              | TanStack Query        | RTK Query                       |
| -------------------- | --------------------- | ------------------------------- |
| Cache identification | Query keys            | Endpoint + serialized arguments |
| Cache invalidation   | `invalidateQueries()` | Tags                            |
| Prefetching          | `prefetchQuery()`     | `prefetch()`                    |
| Remove cache         | `removeQueries()`     | `resetApiState()`               |
| Garbage collection   | `gcTime`              | `keepUnusedDataFor`             |
| Background refetch   | Built-in              | Built-in                        |
| Cache location       | QueryClient           | Redux store                     |

**My recommendation:** Choose one as the primary server-state caching solution. Avoid maintaining the same API data independently in both libraries.

## **2. TanStack Query: Tenant-aware query keys**

The most important design decision is query-key structure.

### **Incorrect implementation**

```javascript
useQuery({
  queryKey: ["customers"],
  queryFn: getCustomers
});
```

Problem:

Both tenants use the same cache key.

### **Recommended implementation**

```javascript
useQuery({
  queryKey: [
    "tenant",
    tenantId,
    "customers"
  ],
  queryFn: () => getCustomers(tenantId)
});
```

Now the cache is separated:

```plaintext
tenant
 ├── T001
 │    ├── customers
 │    ├── accounts
 │    └── transactions
 │
 └── T002
      ├── customers
      ├── accounts
      └── transactions
```

### **Senior-level query-key factory**

I would centralize query keys instead of defining them throughout the application.

```javascript
export const queryKeys = {
  tenant: (tenantId) => [
    "tenant",
    tenantId
  ],

  customers: (tenantId) => [
    "tenant",
    tenantId,
    "customers"
  ],

  customer: (tenantId, customerId) => [
    "tenant",
    tenantId,
    "customers",
    customerId
  ],

  transactions: (tenantId, filters) => [
    "tenant",
    tenantId,
    "transactions",
    filters
  ]
};
```

Usage:

```javascript
const { data } = useQuery({
  queryKey: queryKeys.customers(tenantId),
  queryFn: () => getCustomers(tenantId),
  enabled: Boolean(tenantId)
});
```

**Important:** Include every variable that changes the returned data in the query key, including tenant, filters, pagination, and relevant user context.

## **3. Cache invalidation strategies**

Cache invalidation means marking cached data as stale or removing it when the underlying server data changes.

For example:

A manager updates a customer's information. The customer list, customer details, and dashboard statistics may now contain outdated data.

### **TanStack Query invalidation**

```javascript
const queryClient = useQueryClient();

const updateCustomer = useMutation({
  mutationFn: updateCustomerAPI,

  onSuccess: (_, variables) => {
    queryClient.invalidateQueries({
      queryKey: queryKeys.customers(tenantId)
    });

    queryClient.invalidateQueries({
      queryKey: queryKeys.customer(
        tenantId,
        variables.id
      )
    });
  }
});
```

### **Invalidation versus removal**

| Method                | Purpose                                                                 |
| --------------------- | ----------------------------------------------------------------------- |
| `invalidateQueries()` | Marks matching queries stale; active queries generally refetch          |
| `removeQueries()`     | Removes matching cached queries                                         |
| `resetQueries()`      | Resets matching queries to initial state and may refetch active queries |
| `clear()`             | Clears all queries and mutations from the QueryClient                   |

**Architectural recommendation:**

- Update customer → Invalidate customer-related queries.
- Update transaction → Invalidate transaction and dashboard queries.
- Switch tenant → Remove previous tenant's queries.
- Logout → Clear the entire QueryClient.

Do not use invalidation alone for tenant switching. Invalidating stale data does not immediately remove it from memory.

## **4. Tenant switching: The most critical scenario**

Let's consider this workflow:

**Tenant A — ABC Bank**

Customers, Accounts, Transactions cached

**User switches tenant**

Stop old requests · Clear tenant-specific state · Update tenant context

**Tenant B — XYZ Bank**

Fetch fresh tenant-specific data

### **Recommended implementation**

I would implement tenant switching as a centralized operation, not distribute cleanup logic across components.

```javascript
async function switchTenant(nextTenantId) {
  const previousTenantId = auth.tenantId;

  if (previousTenantId === nextTenantId) return;

  // 1. Stop old tenant requests
  await queryClient.cancelQueries({
    queryKey: ["tenant", previousTenantId]
  });

  // 2. Remove old tenant cache
  queryClient.removeQueries({
    queryKey: ["tenant", previousTenantId]
  });

  // 3. Clear tenant-specific UI state
  dispatch(resetTenantState());

  // 4. Validate membership and switch tenant
  await authApi.switchTenant(nextTenantId);

  // 5. Update authenticated tenant context
  setAuth((previous) => ({
    ...previous,
    tenantId: nextTenantId
  }));

  // 6. Fetch fresh tenant data
  await queryClient.prefetchQuery({
    queryKey: queryKeys.customers(nextTenantId),
    queryFn: ({ signal }) =>
      getCustomers(nextTenantId, signal)
  });
}
```

This is illustrative pseudocode: `authApi.switchTenant` should validate membership server-side, and the tenant update should happen only after that operation succeeds.

For a production implementation, I would also:

- Block tenant-sensitive screens during switching.
- Handle failed tenant switches without leaving the application in a mixed state.
- Clear old tenant selections, filters, and form drafts.
- Cancel pending mutations where possible and prevent stale mutation callbacks from updating the new tenant's UI.
- Ensure persisted caches and other state stores are cleaned up too.

### **Important: Handle race conditions**

Consider this scenario:

1. Tenant A starts a customer API request.
2. User switches to Tenant B.
3. Tenant A's API request completes late.
4. The old response attempts to update the application.

To reduce this risk, use React Query's `AbortSignal`.

```javascript
useQuery({
  queryKey: queryKeys.customers(tenantId),

  queryFn: ({ signal }) =>
    fetch(
      `/api/tenants/${tenantId}/customers`,
      { signal }
    ).then(res => {
      if (!res.ok) {
        throw new Error("API request failed");
      }

      return res.json();
    })
});
```

Your backend must still validate the active tenant membership. Cancellation is a performance and consistency mechanism, not a security boundary.

## **5. Prefetching strategies**

Prefetching means fetching data before the user actually needs it.

For example, when a user opens the customer dashboard, we can preload customer details or commonly visited sections.

### **TanStack Query prefetching**

```javascript
const queryClient = useQueryClient();

function handleCustomerHover(customerId) {
  queryClient.prefetchQuery({
    queryKey: queryKeys.customer(
      tenantId,
      customerId
    ),

    queryFn: () =>
      getCustomer(tenantId, customerId),

    staleTime: 30 * 1000
  });
}
```

Usage:

```javascript
<button
  onMouseEnter={() =>
    handleCustomerHover(customer.id)
  }
  onClick={() =>
    navigate(`/customers/${customer.id}`)
  }
>
  View Customer
</button>
```

### **Enterprise prefetching opportunities**

| User action        | Data to prefetch         |
| ------------------ | ------------------------ |
| Open dashboard     | Dashboard statistics     |
| Hover customer     | Customer details         |
| Open customer page | Account summaries        |
| Open transactions  | Transaction history      |
| Switch tenant      | Initial tenant dashboard |
| Open reports       | Report configuration     |

### **Important prefetching rule**

Never prefetch data using an unverified tenant ID.

For tenant switching, first validate membership and establish the correct server-side tenant context. Then prefetch data.

Also avoid prefetching sensitive data for every tenant the user belongs to. Prefetch only the active tenant's relevant data.

## **6. Memory cleanup and garbage collection**

One common misunderstanding is that invalidating queries immediately removes cached data from memory.

It does not.

TanStack Query uses `gcTime` to control how long inactive queries remain cached.

Example:

```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1
    }
  }
});
```

Explanation:

| Setting     | Meaning                                                       |
| ----------- | ------------------------------------------------------------- |
| `staleTime` | How long data is considered fresh                             |
| `gcTime`    | How long inactive cached data stays before garbage collection |
| `retry`     | Number of retry attempts                                      |

For sensitive multi-tenant applications, I would not rely on garbage collection alone. Explicitly remove previous tenant data during switching.

### **Logout cleanup**

```javascript
async function logout() {
  await queryClient.cancelQueries();

  queryClient.clear();

  dispatch(resetApplicationState());

  await authApi.logout();

  navigate("/login");
}
```

In production, coordinate logout with your server-side session invalidation and ensure persisted caches, service workers, and other application stores do not retain sensitive data.

## **7. RTK Query implementation**

RTK Query manages caching through Redux Toolkit.

Its important features are:

- Endpoint-based cache keys.
- Tag-based invalidation.
- Cache lifetime configuration.
- API state reset.
- Built-in request deduplication.

### **Step 1: Create tenant-aware API endpoints**

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const bankingApi = createApi({
  reducerPath: "bankingApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api",

    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;

      if (token) {
        headers.set(
          "authorization",
          `Bearer ${token}`
        );
      }

      return headers;
    }
  }),

  tagTypes: ["Customer", "Transaction"],

  keepUnusedDataFor: 60,

  endpoints: (builder) => ({
    getCustomers: builder.query({
      query: ({ tenantId }) =>
        `/tenants/${tenantId}/customers`,

      providesTags: (result, error, { tenantId }) => [
        { type: "Customer", id: tenantId }
      ]
    }),

    updateCustomer: builder.mutation({
      query: ({ tenantId, id, ...body }) => ({
        url: `/tenants/${tenantId}/customers/${id}`,
        method: "PUT",
        body
      }),

      invalidatesTags: (result, error, { tenantId }) => [
        { type: "Customer", id: tenantId }
      ]
    })
  })
});
```

### **Step 2: Consume the endpoint**

```javascript
const { data, isLoading } =
  useGetCustomersQuery({
    tenantId
  });
```

### **Step 3: Invalidate cache after mutation**

RTK Query automatically invalidates matching tags after the mutation succeeds.

```javascript
const [updateCustomer] = useUpdateCustomerMutation();

async function handleUpdate(customer) {
  await updateCustomer({
    tenantId,
    id: customer.id,
    name: customer.name
  }).unwrap();
}
```

### **Step 4: Reset API cache on tenant switching**

```javascript
import { bankingApi } from "./bankingApi";

async function switchTenant(nextTenantId) {
  // Cancel ongoing API requests and reset cached API state.
  dispatch(bankingApi.util.resetApiState());

  // Validate and establish the new tenant context.
  await authApi.switchTenant(nextTenantId);

  setActiveTenant(nextTenantId);
}
```

`resetApiState()` resets the entire API slice, not just one tenant. This is a useful security-first strategy when switching tenants, although it also removes unrelated cached API data.

For applications where preserving other data matters, use tenant-specific cache keys and a carefully designed selective cleanup strategy.

### **RTK Query prefetching**

```javascript
dispatch(
  bankingApi.util.prefetch(
    "getCustomers",
    { tenantId },
    { force: false }
  )
);
```

This can preload customer data before the customer dashboard is opened.

### **Important RTK Query architectural warning**

This is incorrect:

```javascript
getCustomers: builder.query({
  query: () => "/customers"
})
```

If Tenant A and Tenant B use the same endpoint and arguments, RTK Query may reuse the same cache entry, even if the tenant is supplied through an HTTP header.

**Always include tenant context in the query arguments so it participates in cache identity.**

Also, never customize `serializeQueryArgs` in a way that removes tenant identity from the cache key.

## **8. Persisted cache and browser storage**

This is another area where senior architects need to be careful.

Suppose you use Redux Persist or persisted TanStack Query:

```plaintext
Browser storage
    |
    ├── Tenant A customers
    ├── Tenant A transactions
    ├── Tenant B customers
    └── Tenant B transactions
```

Even after removing in-memory cache entries, persisted data may remain.

My recommendation for a sensitive banking application:

- Avoid persisting sensitive server responses by default.
- Persist only non-sensitive UI preferences where possible.
- If persistence is necessary, partition it by authenticated user and tenant.
- Purge persisted data on logout and tenant switching.
- Never treat encrypted browser storage as a replacement for backend authorization.

For TanStack Query persistence, also configure appropriate dehydration filters so sensitive queries are excluded.

## **9. Recommended production architecture**

Here is how I would organize the React application.

```plaintext
src/
│
├── app/
│   ├── store.js
│   ├── queryClient.js
│   └── providers.jsx
│
├── auth/
│   ├── AuthProvider.jsx
│   ├── authService.js
│   └── tenantService.js
│
├── authorization/
│   ├── PermissionProvider.jsx
│   └── permissionUtils.js
│
├── cache/
│   ├── queryKeys.js
│   ├── cacheManager.js
│   └── tenantCache.js
│
├── features/
│   ├── customers/
│   │   ├── customerApi.js
│   │   ├── customerHooks.js
│   │   └── CustomerList.jsx
│   │
│   ├── transactions/
│   │   ├── transactionApi.js
│   │   └── TransactionList.jsx
│   │
│   └── dashboard/
│       └── Dashboard.jsx
│
└── shared/
    └── components/
```

I would create one centralized `tenantCache.js` service responsible for:

- Cancelling previous tenant requests.
- Removing previous tenant queries.
- Resetting tenant-specific Redux state.
- Purging persisted tenant data.
- Updating the active tenant context.
- Loading fresh data for the new tenant.

This avoids duplicating cache cleanup logic across the application.

## **10. Testing strategy: What would I test as a senior architect?**

I would create integration tests for tenant isolation, cache consistency, and race conditions.

| Scenario                      | Expected result                                          |
| ----------------------------- | -------------------------------------------------------- |
| Login to Tenant A             | Only Tenant A data is displayed                          |
| Switch A → B                  | Tenant A cache is removed                                |
| Switch B → A                  | Fresh or correctly validated A data is loaded            |
| API request completes late    | Old tenant response cannot update current tenant UI      |
| Logout                        | Query cache and persisted sensitive state are cleared    |
| Update customer               | Relevant customer queries are invalidated                |
| Change user permissions       | Old authorization-dependent data is refreshed or removed |
| Two users use same browser    | No previous user's cached data is exposed                |
| Switch tenant during mutation | Old mutation cannot affect the new tenant's UI           |

### **Particularly important test case**

```plaintext
Given:
User is logged into Tenant A.

When:
User requests Tenant A customers.
Customer data gets cached.
User switches to Tenant B.

Then:
Tenant A cache must be removed.
Tenant B customers must be fetched.
Tenant A data must never appear in Tenant B UI.
```

I would also test rapid switching:

```plaintext
Tenant A → Tenant B → Tenant C
```

Only Tenant C should remain active, and late responses from A or B must not contaminate the current UI.

## **11. TanStack Query vs RTK Query: My architectural decision**

**TanStack Query**

My preference for server state

Best when the application needs flexible query caching, prefetching, mutations, and independent server-state management.

**RTK Query**

Best when Redux Toolkit is already the application's primary state-management architecture and API cache integration is desirable.

| Requirement                         | My choice      |
| ----------------------------------- | -------------- |
| Independent server-state management | TanStack Query |
| Existing Redux-heavy application    | RTK Query      |
| Tenant-aware caching                | Both           |
| Prefetching                         | Both           |
| Automatic tag invalidation          | RTK Query      |
| Flexible cache lifecycle            | TanStack Query |
| Global cache reset                  | Both           |

## **12. Final senior architect recommendation**

For an enterprise multi-tenant banking application, my preferred design would be:

1. Use TanStack Query for API/server-state management.
2. Implement centralized tenant-aware query-key factories.
3. Use query invalidation after successful mutations.
4. Cancel and remove previous tenant queries during switching.
5. Prevent stale asynchronous responses from updating the active tenant UI.
6. Prefetch only data belonging to the validated active tenant.
7. Clear all sensitive cached and persisted data on logout.
8. Keep tenant authorization on the Node.js backend.
9. Add integration tests for cross-tenant data leakage.
10. Use appropriate cache lifetimes based on data sensitivity and business requirements.

**The most important takeaway:**

Cache keys prevent accidental cache collisions. Cache cleanup reduces exposure of previous tenant data. Backend authorization and database isolation prevent unauthorized access. All three are necessary.

## **Senior-level follow-up interview challenge**

Consider this real-world scenario:

A user opens Tenant A, loads 10,000 customer records, starts an API request to fetch transaction history, and immediately switches to Tenant B.

Meanwhile:

- The Tenant A request is still running.
- Tenant B data starts loading.
- The browser has persisted Tenant A's cache.
- A mutation initiated in Tenant A completes after the switch.

**How would you design a race-condition-safe tenant switching mechanism that guarantees Tenant A data never appears in Tenant B's UI?**

This is a strong senior React architect interview question because it tests cache design, concurrency, state management, security, and application lifecycle together.

As a senior React architect, compare BFF HttpOnly cookie sessions vs. SPA bearer tokens with refresh rotation and CSRF defenses.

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

The current browser-based OAuth security guidance describes the BFF pattern, cookie protections, and CSRF defenses in more detail.&#x20;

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

The OAuth security best current practice requires public clients receiving refresh tokens to use rotation or sender-constrained refresh tokens to detect replay.&#x20;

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

# **Race-Condition-Safe Tenant Switching in React**

As a senior React architect, I would design tenant switching as a **controlled security transition**, not simply update a `tenantId` state variable.

The primary requirement is:

Security invariant

**Once Tenant B becomes active, no data, API response, mutation result, cached state, or UI state belonging to Tenant A must be rendered in Tenant B's context.**

I would implement this using:

1. Centralized tenant-switch orchestration.
2. Tenant-scoped query keys.
3. Request cancellation using AbortController.
4. Generation IDs to reject stale responses.
5. Cache and Redux state cleanup.
6. Server-side tenant validation.
7. UI isolation while switching.
8. Cross-tab synchronization.

## **1. Understand the real-world race condition**

Consider this scenario:

## **Tenant switching race condition**

**Tenant A — ABC Bank**

- Customer API request starts.
- Transaction API request starts.
- 10,000 customers are cached.
- A transaction update is pending.

**User switches to Tenant B**

- Tenant A requests are cancelled.
- Tenant A cache is removed.
- Tenant-specific UI state is reset.
- Tenant B membership is validated.

**Tenant B — XYZ Bank**

- Tenant B dashboard loads.
- Tenant B customers are fetched.
- Only Tenant B data is rendered.

**Late response from Tenant A arrives**

The response must be rejected, even if request cancellation failed or the server had already completed the operation.

## **2. Architecture: Centralized tenant switch manager**

I would create a dedicated `TenantManager` service.

```plaintext
TenantManager
    |
    ├── Switch lock / generation ID
    |
    ├── Cancel previous requests
    |
    ├── Remove previous tenant cache
    |
    ├── Reset tenant-specific Redux state
    |
    ├── Validate new tenant membership
    |
    ├── Update authenticated tenant context
    |
    ├── Load new tenant permissions
    |
    └── Initialize new tenant data
```

The key idea is that all tenant switches must go through this service.

Components should never directly execute:

```javascript
setTenantId("T002");
```

Instead:

```javascript
await tenantManager.switchTenant("T002");
```

## **3. Step 1: Tenant-aware query keys**

Never use generic query keys.

Incorrect:

```javascript
useQuery({
  queryKey: ["customers"],
  queryFn: getCustomers
});
```

Correct:

```javascript
export const queryKeys = {
  customers: (tenantId, generation) => [
    "tenant",
    tenantId,
    generation,
    "customers"
  ],

  customer: (tenantId, generation, customerId) => [
    "tenant",
    tenantId,
    generation,
    "customer",
    customerId
  ],

  transactions: (tenantId, generation) => [
    "tenant",
    tenantId,
    generation,
    "transactions"
  ]
};
```

Why include `generation`?

Suppose the user switches:

```plaintext
Tenant A → Tenant B → Tenant A
```

The second Tenant A session has a different generation.

This prevents responses from the first Tenant A session from being mistaken for data belonging to the newly activated session.

The generation is a client-side isolation mechanism, not an authorization credential.

## **4. Step 2: Create a centralized TenantManager**

I would maintain three pieces of information:

- `activeTenantId`
- `switching` status
- `generation` number

Example using Zustand:

```javascript
import { create } from "zustand";

export const useTenantStore = create((set) => ({
  activeTenantId: null,
  generation: 0,
  status: "idle",

  beginSwitch: () =>
    set((state) => ({
      status: "switching",
      generation: state.generation + 1
    })),

  activateTenant: (tenantId) =>
    set({
      activeTenantId: tenantId,
      status: "active"
    }),

  resetTenant: () =>
    set({
      activeTenantId: null,
      status: "idle"
    }),

  failSwitch: () =>
    set({
      activeTenantId: null,
      status: "error"
    })
}));
```

Notice that `beginSwitch()` increments the generation immediately.

This ensures previously captured generation values become invalid before asynchronous operations complete.

## **5. Step 3: Cancel previous tenant requests**

TanStack Query supports AbortSignal.

```javascript
function useCustomers() {
  const tenantId = useTenantStore(
    state => state.activeTenantId
  );

  const generation = useTenantStore(
    state => state.generation
  );

  const status = useTenantStore(
    state => state.status
  );

  return useQuery({
    queryKey: queryKeys.customers(
      tenantId,
      generation
    ),

    enabled: Boolean(tenantId) && status === "active",

    queryFn: async ({ signal }) => {
      const response = await fetch(
        `/api/tenants/${tenantId}/customers`,
        { signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch customers");
      }

      return response.json();
    }
  });
}
```

During switching:

```javascript
await queryClient.cancelQueries({
  queryKey: ["tenant", previousTenantId]
});
```

**Important:** Passing the signal to `fetch` is essential. Merely calling `cancelQueries()` does not guarantee the underlying HTTP operation has stopped.

Also, cancellation does not undo server-side operations that have already started.

## **6. Step 4: Implement the actual tenant switch**

Here is the central orchestration logic.

```javascript
class TenantManager {
  constructor(queryClient, store, api) {
    this.queryClient = queryClient;
    this.store = store;
    this.api = api;
    this.switchPromise = null;
  }

  async switchTenant(nextTenantId) {
    // Prevent simultaneous switching operations.
    if (this.switchPromise) {
      return this.switchPromise;
    }

    this.switchPromise = this.performSwitch(nextTenantId);

    try {
      return await this.switchPromise;
    } finally {
      this.switchPromise = null;
    }
  }

  async performSwitch(nextTenantId) {
    const previousTenantId =
      this.store.getState().activeTenantId;

    if (previousTenantId === nextTenantId) {
      return;
    }

    // 1. Immediately block tenant-sensitive rendering.
    this.store.getState().beginSwitch();

    const generation =
      this.store.getState().generation;

    try {
      // 2. Cancel old tenant requests.
      if (previousTenantId) {
        await this.queryClient.cancelQueries({
          queryKey: ["tenant", previousTenantId]
        });
      }

      // 3. Remove old tenant cache.
      if (previousTenantId) {
        this.queryClient.removeQueries({
          queryKey: ["tenant", previousTenantId]
        });
      }

      // 4. Reset tenant-specific Redux state.
      this.store.getState().resetTenantData?.();

      // 5. Ask backend to validate and switch tenant.
      const result = await this.api.switchTenant(
        nextTenantId
      );

      // 6. Ensure this transition is still current.
      if (
        this.store.getState().generation !== generation
      ) {
        return;
      }

      // 7. Activate the validated tenant.
      this.store.getState().activateTenant(
        result.tenantId
      );

      // 8. Load initial data for the new tenant.
      await this.queryClient.prefetchQuery({
        queryKey: queryKeys.customers(
          result.tenantId,
          generation
        ),
        queryFn: ({ signal }) =>
          this.api.getCustomers(
            result.tenantId,
            signal
          )
      });

    } catch (error) {
      this.store.getState().failSwitch();
      throw error;
    }
  }
}
```

This illustrates the orchestration pattern, but I would strengthen it before production:

- The switch lock must support explicit cancellation or superseding requests rather than silently ignoring a second tenant selection.
- Compare-and-set generation checks should protect every asynchronous completion.
- Activate the tenant only after the backend has established and validated the new session context.
- Do not let prefetch failure or an obsolete transition accidentally leave the application in a partially active state.
- Reset sensitive state before any new tenant data can render.

I would generally use a monotonically increasing transition ID and an AbortController for the entire switch operation.

## **7. Step 5: Reject stale API responses**

This is one of the most important protections.

Even if cancellation fails, we should verify the response belongs to the current tenant generation.

Create a reusable API wrapper:

```javascript
async function tenantFetch({
  url,
  tenantId,
  generation,
  signal
}) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  const data = await response.json();

  const current = useTenantStore.getState();

  if (
    current.activeTenantId !== tenantId ||
    current.generation !== generation ||
    current.status !== "active"
  ) {
    throw new Error("Stale tenant response");
  }

  return data;
}
```

Use it inside a query:

```javascript
useQuery({
  queryKey: queryKeys.customers(
    tenantId,
    generation
  ),

  queryFn: ({ signal }) =>
    tenantFetch({
      url: `/api/tenants/${tenantId}/customers`,
      tenantId,
      generation,
      signal
    })
});
```

This protects against stale responses reaching the query cache through this API wrapper.

However, I would also protect component rendering and mutation callbacks. A stale response must not be written into shared Redux state or displayed through an unscoped component state variable.

## **8. Step 6: Implement a tenant rendering boundary**

This is an additional safety layer.

Even if an old component has data in memory, it should not render after the active tenant changes.

```javascript
function TenantBoundary({ children }) {
  const status = useTenantStore(
    state => state.status
  );

  const tenantId = useTenantStore(
    state => state.activeTenantId
  );

  const generation = useTenantStore(
    state => state.generation
  );

  if (status !== "active" || !tenantId) {
    return <TenantSwitchLoader />;
  }

  return (
    <TenantApplication
      key={`${tenantId}:${generation}`}
    >
      {children}
    </TenantApplication>
  );
}
```

Why use a React `key`?

When the tenant or generation changes, React unmounts the previous tenant application subtree and mounts a new one.

This helps clear:

- Component-local state.
- Uncontrolled form values.
- Selected customer records.
- Modal state.
- Tenant-specific filters.
- Temporary UI selections.

It is not a replacement for cache cleanup, but it provides an additional isolation boundary.

## **9. Step 7: Handle pending mutations**

A common architectural mistake is cancelling queries but ignoring mutations.

Consider:

```plaintext
Tenant A:
User submits transaction approval.

Tenant switch:
User switches to Tenant B.

Late mutation response:
Tenant A approval completes.
```

There are two separate problems:

1. The server operation may already have been executed.
2. The old mutation response may update the new tenant's UI.

My approach:

- Disable tenant switching during critical non-idempotent operations, or require explicit confirmation.
- Use server-side authorization for every mutation.
- Bind mutations to the tenant and authenticated session under which they started.
- Use idempotency keys for operations such as payments.
- Ignore stale mutation callbacks when their generation is no longer active.
- Never assume aborting an HTTP request rolls back a transaction.

Example:

```javascript
const mutation = useMutation({
  mutationFn: approveTransaction,

  onSuccess: (data, variables) => {
    const current = useTenantStore.getState();

    if (
      current.activeTenantId !== variables.tenantId ||
      current.generation !== variables.generation ||
      current.status !== "active"
    ) {
      return;
    }

    queryClient.invalidateQueries({
      queryKey: queryKeys.transactions(
        variables.tenantId,
        variables.generation
      )
    });
  }
});
```

## **10. Step 8: Backend enforcement is mandatory**

React-side protection cannot guarantee data security by itself.

The Node.js backend must validate the tenant context independently.

Example:

```javascript
async function getCustomers(req, res) {
  const authenticatedUserId = req.user.id;

  // Resolve active tenant from trusted server-side context.
  const tenantId = req.session.activeTenantId;

  const membership = await db.membership.findFirst({
    where: {
      userId: authenticatedUserId,
      tenantId,
      status: "ACTIVE"
    }
  });

  if (!membership) {
    return res.sendStatus(403);
  }

  const customers = await db.customer.findMany({
    where: {
      tenantId
    }
  });

  res.json(customers);
}
```

Do not trust the tenant ID supplied by the browser as proof of access.

For concurrent tenant switches across tabs or requests, also consider session-version checks and transactional session updates.

## **11. Cross-tab synchronization**

Another scenario senior architects should consider:

```plaintext
Browser Tab 1 → Tenant A
Browser Tab 2 → Tenant A

Tab 1 switches to Tenant B.

Tab 2 still displays Tenant A.
```

Use `BroadcastChannel` to notify other tabs.

```javascript
const channel = new BroadcastChannel("tenant-events");

function notifyTenantSwitch(tenantId) {
  channel.postMessage({
    type: "TENANT_CHANGED",
    tenantId
  });
}

channel.onmessage = (event) => {
  if (event.data.type === "TENANT_CHANGED") {
    window.location.reload();
  }
};
```

In production, I would use a versioned, non-sensitive notification and have each tab revalidate its server-side session context before rendering. Do not treat the message itself as authorization.

Also account for logout and session revocation across tabs.

## **12. Complete production testing strategy**

| Test case                   | Expected behavior                    |
| --------------------------- | ------------------------------------ |
| A → B switch                | A data immediately disappears        |
| A API response arrives late | Response rejected                    |
| A → B → A rapidly           | Old A generation rejected            |
| Switch during API request   | Request cancelled where possible     |
| Switch during mutation      | No cross-tenant UI update            |
| Switch API fails            | No partially activated tenant        |
| Browser tab switching       | Other tabs revalidate context        |
| Logout during switching     | Session and sensitive caches cleared |
| Refresh browser             | Only validated active tenant loads   |
| Persisted cache contains A  | A data is not rendered under B       |

## **13. Final architecture: Defense in depth**

## **Tenant isolation layers**

**Layer 1 — React UI isolation**

Tenant boundary, loading state, component remount.

**Layer 2 — Query cache isolation**

Tenant-aware keys, generation IDs, cancellation, removal.

**Layer 3 — State isolation**

Reset Redux state, forms, selections, and persisted data.

**Layer 4 — Backend authorization**

Validate session, tenant membership, roles, and permissions.

**Layer 5 — Database isolation**

Tenant-scoped queries and PostgreSQL Row-Level Security.

## **14. Interview-ready answer**

If an interviewer asks this question, I would answer:

"I would implement tenant switching as a centralized state transition rather than directly updating the tenant ID.

First, I would immediately block tenant-sensitive rendering and increment a tenant generation ID. Then I would cancel ongoing requests, remove the previous tenant's React Query cache, reset tenant-specific Redux and component state, and validate the new tenant membership through the backend.

After successful validation, I would activate the new tenant context and fetch fresh data using tenant-aware query keys.

To handle race conditions, I would use AbortController and generation checks to reject stale API responses and mutation callbacks. I would also use a React rendering boundary keyed by tenant and generation to prevent old component state from leaking into the new tenant.

Finally, I would enforce tenant membership and resource-level authorization on every backend request and use database-level tenant isolation as an additional security layer.

The key principle is that cancellation is not enough. We need cache isolation, stale-response rejection, UI isolation, and backend authorization working together."

Senior architect takeaway

**Never trust request cancellation alone. Never trust the frontend tenant ID. Never render data unless it belongs to the currently validated tenant context.**

One important qualification: no React implementation alone can provide an absolute security guarantee. The guarantee comes from combining frontend isolation with server-side session consistency, authorization, and database enforcement.

As a senior React architect, design BroadcastChannel tenant synchronization and WebSocket/SSE rebinding without stale event leaks.

To keep multi-tab tenant switching and live streams (`WebSocket` / `SSE`) free of stale events, treat **every external event**—whether from `BroadcastChannel`, a socket, or an `EventSource`—as **untrusted until it passes a `(tenantId, epoch)` provenance gate**. Never mutate React Query/RTK Query caches or UI state from a listener that closes over a stale `tenantId`.

---

## Architecture & Provenance Contract

Every realtime message and cross-tab signal should carry an explicit envelope:

```ts
export type TenantSyncMessage =
  | {
      type: 'TENANT_SWITCH_STARTED';
      tabId: string;
      tenantId: string;
      epoch: number;
    }
  | {
      type: 'TENANT_SWITCH_COMMITTED';
      tabId: string;
      tenantId: string;
      epoch: number;
    }
  | {
      type: 'CACHE_INVALIDATE';
      tabId: string;
      tenantId: string;
      epoch: number;
      entity: 'invoices' | 'permissions';
    }
  | {
      type: 'SESSION_REVOKED';
      tabId: string;
    };

```

### Hard Invariants

1. **Single source of truth for active context**: Store `{ activeTenantId, epoch, status }` in a coordinator/store and read it inside handlers via a `getSnapshot()` ref—never via stale React hook closures.
2. **Hard drop on mismatch**: Ignore any `BroadcastChannel`, WebSocket, or SSE event where `event.tenantId !== activeTenantId` or `event.epoch < activeEpoch`.
3. **Transport-level binding**: Open WebSockets/SSE with explicit `tenantId` + `epoch` (or bind the BFF session first), and assign each connection a `connectionId` so late `close`/`error` callbacks from an old socket cannot tear down the new one.

---

## BroadcastChannel: Cross-Tab Policy & Guardrails

Decide upfront whether tabs are **pinned** (each tab can stay on its own tenant until manually switched) or **workspace-synced** (switching in Tab A moves Tab B). In multi-tenant SaaS, **defaulting to pinned tabs with a non-intrusive "Active tenant changed in another tab" banner** prevents accidental mid-form data loss—while still honoring `SESSION_REVOKED` across all tabs.

| Scenario                         | Recommended Behavior                                                                                                                                                       | Leak It Prevents                               |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Another tab switches tenant**  | Broadcast `TENANT_SWITCH_COMMITTED`; if synced, run `TenantSwitchCoordinator`; if pinned, invalidate only *that* tab's background badges if needed, never swap active view | Silent mid-edit form clobbering                |
| **Another tab mutates a record** | Broadcast `CACHE_INVALIDATE` scoped to `(tenantId, epoch)`; trigger targeted refetch only if `tenantId === activeTenantId`                                                 | Cross-tenant cache pollution                   |
| **Logout / RBAC revocation**     | Broadcast `SESSION_REVOKED`; abort sockets, clear tenant caches, redirect to auth                                                                                          | Lingering authenticated PII in background tabs |
| **Channel lifecycle**            | Create one `BroadcastChannel` per origin/namespace; close on unmount; guard `onmessage` with `typeof window`                                                               | Duplicate listeners & leaked ports             |

```ts
export function createTenantSyncBus(channelName = 'app.tenant.sync') {
  const tabId = crypto.randomUUID();
  const channel =
    typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(channelName) : null;

  function publish(msg: Omit<TenantSyncMessage, 'tabId'>) {
    channel?.postMessage({ ...msg, tabId } satisfies TenantSyncMessage);
  }

  function subscribe(
    onMessage: (msg: TenantSyncMessage, isSelf: boolean) => void
  ): () => void {
    if (!channel) return () => {};
    const handler = (event: MessageEvent<TenantSyncMessage>) => {
      const data = event.data;
      if (!data?.type) return;
      onMessage(data, data.tabId === tabId);
    };
    channel.addEventListener('message', handler);
    return () => channel.removeEventListener('message', handler);
  }

  function close() {
    channel?.close();
  }

  return { tabId, publish, subscribe, close };
}

```

---

## WebSocket & SSE Rebinding Without Stale Leaks

Both WebSockets and `EventSource` (SSE) fail in subtle ways during rapid `A → B → C` switches:

- **Zombie reconnect timers**: A backoff `setTimeout` from Tenant A fires after switching to Tenant B and opens a Tenant A socket.
- **Out-of-order teardown**: Closing Socket A asynchronously triggers `onclose` *after* Socket B is already open, clearing `socketRef.current` or flipping UI status to `disconnected`.
- **Silent query writes**: A buffered frame arrives right as `queryClient.removeQueries(['tenant', prevTenantId])` runs.

```ts
export interface StreamBinding {
  tenantId: string;
  epoch: number;
  connectionId: number;
}

export class TenantStreamManager {
  private current: StreamBinding | null = null;
  private socket: WebSocket | null = null;
  private sse: EventSource | null = null;
  private reconnectTimer: number | null = null;
  private seq = 0;

  constructor(
    private readonly queryClient: QueryClient,
    private readonly getActive: () => { tenantId: string | null; epoch: number; status: string }
  ) {}

  rebind(nextTenantId: string | null, nextEpoch: number) {
    // 1. Invalidate any pending reconnect timer from the prior tenant
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    // 2. Detach & close prior transports without letting late events mutate state
    this.teardownTransports();

    if (!nextTenantId) {
      this.current = null;
      return;
    }

    const binding: StreamBinding = {
      tenantId: nextTenantId,
      epoch: nextEpoch,
      connectionId: ++this.seq,
    };
    this.current = binding;

    this.connectWebSocket(binding);
    this.connectSse(binding);
  }

  private isCurrent(binding: StreamBinding): boolean {
    const active = this.getActive();
    return (
      this.current?.connectionId === binding.connectionId &&
      active.status === 'ready' &&
      active.tenantId === binding.tenantId &&
      active.epoch === binding.epoch
    );
  }

  private connectWebSocket(binding: StreamBinding) {
    const url = `/ws?tenantId=${encodeURIComponent(binding.tenantId)}&epoch=${binding.epoch}`;
    const ws = new WebSocket(url);
    this.socket = ws;

    ws.onmessage = (event) => {
      if (!this.isCurrent(binding)) return;
      const payload = JSON.parse(event.data) as {
        tenantId: string;
        epoch?: number;
        queryKey: unknown[];
        data: unknown;
      };
      if (payload.tenantId !== binding.tenantId) return;
      if (payload.epoch !== undefined && payload.epoch < binding.epoch) return;

      this.queryClient.setQueryData(['tenant', binding.tenantId, ...payload.queryKey], payload.data);
    };

    ws.onclose = () => {
      if (this.current?.connectionId !== binding.connectionId) return;
      this.scheduleReconnect(binding);
    };
  }

  private connectSse(binding: StreamBinding) {
    const url = `/api/events?tenantId=${encodeURIComponent(binding.tenantId)}&epoch=${binding.epoch}`;
    const es = new EventSource(url, { withCredentials: true });
    this.sse = es;

    es.addEventListener('invoice.updated', (ev) => {
      if (!this.isCurrent(binding)) return;
      const msg = JSON.parse((ev as MessageEvent).data) as { tenantId: string };
      if (msg.tenantId !== binding.tenantId) return;

      this.queryClient.invalidateQueries({
        queryKey: ['tenant', binding.tenantId, 'invoices'],
      });
    });

    es.onerror = () => {
      // Browser EventSource auto-retries; close explicitly if tenant is no longer active
      if (!this.isCurrent(binding)) {
        es.close();
      }
    };
  }

  private scheduleReconnect(binding: StreamBinding) {
    this.reconnectTimer = window.setTimeout(() => {
      if (!this.isCurrent(binding)) return;
      this.connectWebSocket(binding);
    }, 1500);
  }

  private teardownTransports() {
    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onmessage = null;
      this.socket.onerror = null;
      this.socket.onclose = null;
      this.socket.close(1000, 'tenant-switch');
      this.socket = null;
    }
    if (this.sse) {
      this.sse.close();
      this.sse = null;
    }
  }

  dispose() {
    if (this.reconnectTimer !== null) window.clearTimeout(this.reconnectTimer);
    this.teardownTransports();
    this.current = null;
  }
}

```

---

## Wiring Into `TenantSwitchCoordinator` & Server Side

- **Server-side authorization on streams**: Re-verify session membership and ABAC scope on WebSocket upgrade / SSE handshake—never trust the `tenantId` query param alone.
- **Gap recovery (missed events)**: After `switchTenant` commits and `rebind()` opens the stream, accept a `hello` / `cursor` frame or run one scoped `invalidateQueries` for `['tenant', nextTenantId]` so events dropped during the switch window don't leave stale rows.
- **Coordinator hook**: Call `streamManager.rebind(null, nextEpoch)` at the start of `switchTo()` (right after `cancelQueries()`), and `streamManager.rebind(nextTenantId, myEpoch)` only after `status` becomes `'ready'`.

# **Senior React architecture: tenant synchronization across tabs and real-time connections**

The core design principle is:

**A tenant switch is a security-sensitive context transition, not just a React state update.**

BroadcastChannel coordinates tabs. WebSocket or SSE transports deliver real-time events. Neither is an authorization boundary. The backend must validate the tenant and user permissions for every connection and event subscription.

I would design this around a centralized **Tenant Context Coordinator** with four responsibilities:

1. Synchronize tenant changes across browser tabs.
2. Invalidate old tenant state and pending asynchronous work.
3. Rebind real-time connections to the new tenant.
4. Reject stale events, callbacks, and reconnect attempts.

## **1. Target architecture**

**Backend — source of truth**

Session · tenant membership · authorization · connection validation

**Tenant Context Coordinator**

tenantId · epoch · status · AbortController

**BroadcastChannel**

Cross-tab notification

**Realtime Manager**

WebSocket / SSE lifecycle

**Tab A**

React · Query cache · UI

**Tab B**

React · Query cache · UI

Each tab owns its own connection. BroadcastChannel carries synchronization messages, not tokens or trusted authorization decisions.

## **2. Define a tenant context with an epoch**

The epoch is a monotonically increasing number that identifies each context transition. It protects against the A → B → A problem, where an old event from the first A connection could otherwise look valid after returning to tenant A.

```typescript
type TenantStatus =
  | "active"
  | "switching"
  | "disconnected";

type TenantContext = {
  tenantId: string | null;
  epoch: number;
  status: TenantStatus;
};

let tenantContext: TenantContext = {
  tenantId: null,
  epoch: 0,
  status: "disconnected",
};

function getTenantContext() {
  return tenantContext;
}

function updateTenantContext(next: TenantContext) {
  tenantContext = next;
}
```

Every asynchronous operation captures the context at the time it starts.

```typescript
function isCurrentContext(
  tenantId: string,
  epoch: number
) {
  const current = getTenantContext();

  return (
    current.status === "active" &&
    current.tenantId === tenantId &&
    current.epoch === epoch
  );
}
```

An event is accepted only if its tenant and epoch match the active context.

## **3. BroadcastChannel synchronization**

Use BroadcastChannel to notify other tabs that the active tenant context changed.

Important rules:

- Include a unique message ID and origin tab ID.
- Include the new tenant ID and epoch.
- Do not broadcast access tokens, refresh tokens, session IDs, or sensitive user data.
- Treat messages as untrusted notifications.
- Ask the backend to validate the session's current tenant before activating it.
- Ignore older epochs and messages originating from the same tab.

```typescript
type TenantMessage = {
  type: "TENANT_CHANGED";
  messageId: string;
  sourceTabId: string;
  tenantId: string;
  epoch: number;
};

const tabId = crypto.randomUUID();

const channel = new BroadcastChannel(
  "app-tenant-sync"
);

function publishTenantChange(
  tenantId: string,
  epoch: number
) {
  const message: TenantMessage = {
    type: "TENANT_CHANGED",
    messageId: crypto.randomUUID(),
    sourceTabId: tabId,
    tenantId,
    epoch,
  };

  channel.postMessage(message);
}
```

Receiver:

```typescript
const processedMessages = new Set<string>();

channel.onmessage = async (event) => {
  const message = event.data as TenantMessage;

  if (message.type !== "TENANT_CHANGED") return;

  if (message.sourceTabId === tabId) return;

  if (processedMessages.has(message.messageId)) return;

  processedMessages.add(message.messageId);

  const current = getTenantContext();

  if (message.epoch <= current.epoch) return;

  // Do not trust the message as proof of authorization.
  await synchronizeTenantFromServer(message);
};
```

`processedMessages` should be bounded in a production implementation so it does not grow indefinitely. Also validate the message schema and tenant ID format before processing it.

### **Important production correction: use a server-issued revision across tabs**

A local epoch is excellent for rejecting stale work inside one tab, but it is not a reliable cross-tab ordering mechanism: Tab A and Tab B may have different local counters.

Use two separate values:

- `contextVersion`: server-issued, monotonically increasing version for the authenticated session's tenant context. Used for cross-tab synchronization.
- `generation`: local monotonically increasing number. Used to invalidate callbacks, requests, and connections inside one tab.

The tenant-switch API should return the authoritative context version:

```typescript
type TenantSwitchResponse = {
  tenantId: string;
  contextVersion: number;
};

// Server validates membership and updates the session.
async function switchTenantOnServer(
  tenantId: string
): Promise<TenantSwitchResponse> {
  const response = await fetch("/api/session/tenant", {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": getCsrfToken(),
    },
    body: JSON.stringify({ tenantId }),
  });

  if (!response.ok) {
    throw new Error("Tenant switch failed");
  }

  return response.json();
}
```

The server must update the session context atomically and return its new version. Other tabs use the BroadcastChannel message only as a signal to fetch the current context from the server.

## **4. Build a race-safe cross-tab coordinator**

```typescript
type ServerTenantContext = {
  tenantId: string;
  contextVersion: number;
};

let generation = 0;
let currentContextVersion = -1;
let switchController: AbortController | null = null;

async function fetchServerTenantContext(
  signal?: AbortSignal
): Promise<ServerTenantContext> {
  const response = await fetch("/api/session/context", {
    credentials: "include",
    signal,
  });

  if (!response.ok) {
    throw new Error("Unable to validate session");
  }

  return response.json();
}

async function applyTenantContext(
  context: ServerTenantContext
) {
  if (context.contextVersion < currentContextVersion) {
    return;
  }

  // Invalidate all callbacks from the previous context.
  const myGeneration = ++generation;

  switchController?.abort();
  switchController = new AbortController();

  // Immediately block tenant-owned UI.
  updateTenantContext({
    tenantId: null,
    epoch: myGeneration,
    status: "switching",
  });

  // Stop previous real-time subscriptions.
  realtimeManager.stop();

  // Cancel and remove tenant-specific cached data here.
  await clearPreviousTenantState();

  // A newer transition may have started while cleanup was running.
  if (myGeneration !== generation) return;

  currentContextVersion = context.contextVersion;

  // The server context is now validated.
  updateTenantContext({
    tenantId: context.tenantId,
    epoch: myGeneration,
    status: "active",
  });

  // Realtime manager creates a new, tenant-scoped connection.
  realtimeManager.start({
    tenantId: context.tenantId,
    generation: myGeneration,
  });
}
```

`clearPreviousTenantState()` is where you cancel and remove tenant-scoped React Query data, reset tenant-specific Redux state, clear persisted tenant data, and reset forms or selections. Its implementation should be idempotent.

The local generation check prevents an older asynchronous cleanup or connection setup from activating after a newer switch.

### **Publish only after the server confirms the switch**

```typescript
async function changeTenant(tenantId: string) {
  const result = await switchTenantOnServer(tenantId);

  await applyTenantContext(result);

  channel.postMessage({
    type: "TENANT_CHANGED",
    messageId: crypto.randomUUID(),
    sourceTabId: tabId,
  });
}
```

### **Receive messages in other tabs**

```typescript
channel.addEventListener("message", async (event) => {
  const message = event.data;

  if (
    message?.type !== "TENANT_CHANGED" ||
    message?.sourceTabId === tabId
  ) {
    return;
  }

  // A notification is not authorization.
  // Read the authoritative server state.
  const serverContext = await fetchServerTenantContext();

  await applyTenantContext(serverContext);
});
```

For production, also handle:

- `visibilitychange` when a suspended tab becomes active.
- `pageshow` for restored pages.
- Session expiry or revocation.
- Failed synchronization by keeping tenant UI blocked.
- Duplicate notifications and simultaneous tenant switches.

The server's context version—not the notification's contents—decides which tenant is active.

## **5. WebSocket rebinding without stale event leaks**

A common mistake is to change `tenantId` in React state but keep the original WebSocket connection alive.

That old connection may still deliver events after the switch.

The real-time manager should own the connection lifecycle. Every connection captures the tenant ID and local generation that created it.

```typescript
type ConnectionContext = {
  tenantId: string;
  generation: number;
};

class RealtimeManager {
  private socket: WebSocket | null = null;
  private activeGeneration = -1;

  start(context: ConnectionContext) {
    this.stop();

    this.activeGeneration = context.generation;

    const socket = new WebSocket(
      `wss://api.example.com/realtime?tenantId=${
        encodeURIComponent(context.tenantId)
      }`
    );

    this.socket = socket;

    socket.onmessage = (event) => {
      if (this.socket !== socket) return;

      if (
        !isCurrentContext(
          context.tenantId,
          context.generation
        )
      ) {
        return;
      }

      const message = JSON.parse(event.data);

      if (message.tenantId !== context.tenantId) {
        return;
      }

      this.handleMessage(message);
    };

    socket.onclose = () => {
      // An old connection must not affect a new one.
      if (this.socket !== socket) return;

      this.socket = null;
    };

    socket.onerror = (error) => {
      if (this.socket !== socket) return;

      this.handleError(error);
    };
  }

  stop() {
    const oldSocket = this.socket;

    // Detach first, so old callbacks cannot affect new state.
    this.socket = null;
    this.activeGeneration = -1;

    if (oldSocket) {
      oldSocket.onopen = null;
      oldSocket.onmessage = null;
      oldSocket.onerror = null;
      oldSocket.onclose = null;

      if (
        oldSocket.readyState === WebSocket.OPEN ||
        oldSocket.readyState === WebSocket.CONNECTING
      ) {
        oldSocket.close(1000, "Tenant context changed");
      }
    }
  }

  private handleMessage(message: unknown) {
    // Dispatch to tenant-scoped event handlers.
  }

  private handleError(error: Event) {
    // Report connection error.
  }
}

const realtimeManager = new RealtimeManager();
```

This uses three safeguards:

1. `this.socket !== socket` rejects callbacks from an obsolete connection.
2. `isCurrentContext()` rejects events from an obsolete local generation.
3. The event's `tenantId` must match the active tenant.

The WebSocket URL's tenant ID is only a requested subscription. The server must authenticate the connection and authorize that tenant independently.

## **6. SSE rebinding with AbortController**

SSE uses `EventSource`, which does not support custom authorization headers or an `AbortSignal` constructor option. For cookie-authenticated SSE, use `EventSource` and close the old instance. If you need explicit cancellation and custom headers, use `fetch()` with a streaming response.

A `fetch`-based SSE client gives more control:

```typescript
class SSEManager {
  private controller: AbortController | null = null;

  async start(context: ConnectionContext) {
    this.stop();

    const controller = new AbortController();
    this.controller = controller;

    try {
      const response = await fetch(
        `/api/events?tenantId=${encodeURIComponent(
          context.tenantId
        )}`,
        {
          credentials: "include",
          signal: controller.signal,
          headers: {
            Accept: "text/event-stream",
          },
        }
      );

      if (!response.ok || !response.body) {
        throw new Error("SSE connection failed");
      }

      if (
        this.controller !== controller ||
        !isCurrentContext(
          context.tenantId,
          context.generation
        )
      ) {
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (!controller.signal.aborted) {
        const { value, done } = await reader.read();

        if (done) break;

        if (
          this.controller !== controller ||
          !isCurrentContext(
            context.tenantId,
            context.generation
          )
        ) {
          break;
        }

        const chunk = decoder.decode(value, {
          stream: true,
        });

        // Production: use a proper SSE parser to handle
        // multiline data, event names and chunk boundaries.
        this.processChunk(chunk, context);
      }

      reader.releaseLock();
    } catch (error) {
      if (!controller.signal.aborted) {
        this.handleError(error);
      }
    }
  }

  stop() {
    this.controller?.abort();
    this.controller = null;
  }

  private processChunk(
    chunk: string,
    context: ConnectionContext
  ) {
    if (
      !isCurrentContext(
        context.tenantId,
        context.generation
      )
    ) {
      return;
    }

    // Parse complete SSE events and dispatch them.
  }

  private handleError(error: unknown) {
    // Report error and schedule controlled reconnect.
  }
}
```

Use a real SSE parser in production. Network chunks are not guaranteed to align with complete SSE events.

## **7. Reconnection must also be generation-safe**

This is a frequently missed source of stale event leaks.

Consider this sequence:

1. Tenant A WebSocket disconnects.
2. A reconnect timer is scheduled.
3. User switches to Tenant B.
4. Tenant B connection starts.
5. Tenant A's reconnect timer fires.

Without protection, the old connection can be recreated.

Use a generation check inside every reconnect callback:

```typescript
function scheduleReconnect(
  context: ConnectionContext,
  delay: number
) {
  setTimeout(() => {
    if (
      !isCurrentContext(
        context.tenantId,
        context.generation
      )
    ) {
      return;
    }

    realtimeManager.start(context);
  }, delay);
}
```

In a production implementation, retain the timeout ID and clear it during `stop()`. Also use exponential backoff, jitter, a maximum retry policy, and a connection identity check.

## **8. React integration**

Avoid creating WebSockets inside individual components. That creates duplicate connections, difficult cleanup, and stale closures.

Instead, use one application-level real-time manager.

```typescript
function TenantRealtimeProvider() {
  const tenant = useTenantStore();

  useEffect(() => {
    if (
      !tenant.tenantId ||
      tenant.status !== "active"
    ) {
      return;
    }

    const context = {
      tenantId: tenant.tenantId,
      generation: tenant.generation,
    };

    realtimeManager.start(context);

    return () => {
      realtimeManager.stop();
    };
  }, [
    tenant.tenantId,
    tenant.generation,
    tenant.status,
  ]);

  return null;
}
```

Mount this provider inside the authenticated application, above tenant-specific pages.

For event subscriptions, make handlers explicitly disposable:

```typescript
function subscribeToOrderUpdates(
  handler: (event: OrderEvent) => void
) {
  return eventBus.subscribe("order.updated", handler);
}

useEffect(() => {
  return subscribeToOrderUpdates((event) => {
    if (event.tenantId !== tenantId) return;

    queryClient.invalidateQueries({
      queryKey: ["tenant", tenantId, "orders"],
    });
  });
}, [tenantId, queryClient]);
```

The subscription function should return an unsubscribe callback. This ensures component unmounts do not leave event listeners behind.

## **9. Backend responsibilities**

Frontend checks protect the UI from stale events. They do not provide tenant isolation.

The backend must enforce these rules:

| Area                | Backend responsibility                                          |
| ------------------- | --------------------------------------------------------------- |
| WebSocket handshake | Authenticate session and validate requested tenant membership   |
| SSE connection      | Authenticate and authorize tenant before streaming              |
| Subscription        | Subscribe only to authorized tenant topics                      |
| Event delivery      | Filter events by authorized tenant                              |
| Tenant switch       | Atomically update session context and increment context version |
| Reconnection        | Revalidate current session and tenant membership                |
| Revocation          | Close connections when session or tenant access is revoked      |

For WebSocket, the server should associate each connection with an immutable authorized context:

```typescript
type AuthorizedConnection = {
  userId: string;
  tenantId: string;
  sessionVersion: number;
  connectionId: string;
};
```

Do not rely on a mutable global `session.activeTenantId` lookup for every event without accounting for concurrent requests and switches. Each connection should have a validated tenant context, and the server should revoke or invalidate it when the session context changes.

For cookie-authenticated WebSocket connections, validate the `Origin` header and authenticate the session during the handshake. Avoid putting bearer tokens in URLs.

## **10. Full lifecycle**

1. **User switches Tenant A → Tenant B**

   Immediately block tenant-owned UI and start the server-side tenant switch.
2. **Backend validates Tenant B**

   Verify membership, update the session atomically, and return the new `contextVersion`.
3. **Current tab cleans up**

   Increment local generation, abort old requests, remove old cache, stop WebSocket/SSE, and clear subscriptions.
4. **Current tab activates Tenant B**

   Establish a fresh connection and load Tenant B data.
5. **BroadcastChannel notifies other tabs**

   Other tabs fetch authoritative session context, clean up their old state, and activate Tenant B.
6. **Old events and reconnects are rejected**

   Connection identity, tenant ID, and generation checks prevent old callbacks from updating the new UI.

## **11. Production test scenarios**

| Scenario                                   | Expected result                                         |
| ------------------------------------------ | ------------------------------------------------------- |
| A → B switch while A WebSocket is open     | A connection closes; B gets a fresh connection          |
| A event arrives after B activation         | Event is discarded                                      |
| A reconnect timer fires after B activation | Reconnect is rejected                                   |
| A → B → A quickly                          | First A connection cannot update second A context       |
| Two tabs switch simultaneously             | Server context version determines authoritative state   |
| Browser tab wakes after suspension         | Session context is revalidated                          |
| Tenant membership is revoked               | Server terminates subscription; client blocks tenant UI |
| React Strict Mode mounts/unmounts          | No duplicate persistent connection or leaked listener   |
| SSE response arrives after abort           | Old stream is ignored                                   |
| Network disconnects during switching       | Only the currently active tenant may reconnect          |

## **12. Senior architect design decisions**

**BroadcastChannel**

Use

Cross-tab notifications only. Server remains the authority.

**Local generation**

Use

Reject stale callbacks, requests, events, and reconnects.

**Server context version**

Use

Order tenant transitions across tabs.

**Centralized connection manager**

Use

One controlled WebSocket/SSE lifecycle per tab and authenticated application context.

**Frontend-only authorization**

Avoid

Always enforce tenant authorization on the backend.

**My interview-level conclusion:** I would use BroadcastChannel for cross-tab coordination, a server-issued context version for authoritative ordering, a local generation counter for stale-work protection, and a centralized real-time connection manager for WebSocket/SSE lifecycle management. Every event, callback, and reconnect must prove that it still belongs to the active tenant generation. The backend remains the final security boundary.

A useful next step is to implement this as a complete React + TypeScript + Node.js reference architecture with TanStack Query, Zustand, WebSocket, SSE, and integration tests.
