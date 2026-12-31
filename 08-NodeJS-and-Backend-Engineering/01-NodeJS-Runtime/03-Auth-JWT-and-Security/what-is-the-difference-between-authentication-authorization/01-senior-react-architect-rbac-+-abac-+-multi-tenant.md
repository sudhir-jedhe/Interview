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

