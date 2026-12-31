# **8. How would you implement tenant isolation in a multi-tenant SaaS application?**

## **Problem**

Imagine a SaaS application used by three companies:

- Company A
- Company B
- Company C

Each company has multiple users.

Company A must never access Company B's data.

This is called tenant isolation.

## **Recommended architecture**

**Authenticated User**

**Tenant Identification**

Resolve membership from trusted server-side identity

**Tenant Authorization**

Verify membership and permissions

**Tenant A**

**Tenant B**

**Tenant C**

## **Step 1: Database design**

For shared-database architecture, every tenant-owned record should have a tenant ID.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  email VARCHAR(255) NOT NULL,

  UNIQUE(tenant_id, email)
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  user_id UUID NOT NULL,
  amount BIGINT NOT NULL
);
```

## **Step 2: Resolve tenant from trusted identity**

Do not trust the tenant ID supplied in the request body.

```javascript
async function resolveTenant(req, res, next) {
  const membership = await Membership.findOne({
    userId: req.user.id,
    tenantId: req.params.tenantId,
    status: "ACTIVE",
  });

  if (!membership) {
    return res.sendStatus(403);
  }

  req.tenantId = membership.tenantId;

  next();
}
```

## **Step 3: Apply tenant filters to every query**

```javascript
app.get("/transactions", authenticate, resolveTenant, async (req, res) => {
  const transactions = await Transaction.find({
    tenantId: req.tenantId,
  });

  res.json(transactions);
});
```

Every database query must enforce tenant boundaries, including updates, deletes, exports, and background jobs.

## **Step 4: PostgreSQL Row-Level Security**

PostgreSQL supports Row-Level Security (RLS).

```sql
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

ALTER TABLE transactions FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation
ON transactions
USING (
  tenant_id = current_setting('app.tenant_id')::uuid
)
WITH CHECK (
  tenant_id = current_setting('app.tenant_id')::uuid
);
```

Set tenant context within each transaction:

```sql
BEGIN;

SELECT set_config(
  'app.tenant_id',
  'tenant-123',
  true
);

SELECT * FROM transactions;

COMMIT;
```

The third argument `true` makes the setting transaction-local.

Use a non-owner application role without `BYPASSRLS`, and ensure the tenant context is established for every transaction.

### **Tenant isolation strategies**

| Strategy                 | Isolation                    |
| ------------------------ | ---------------------------- |
| Shared DB, shared tables | Tenant ID + RLS              |
| Separate schema          | Schema-level separation      |
| Separate database        | Stronger database separation |

**Senior-level edge cases:**

- Background jobs must carry trusted tenant context.
- Redis cache keys must include tenant IDs.
- File storage paths must be tenant-scoped.
- Search indexes must enforce tenant filters.
- Cross-tenant access must be tested explicitly.
- Database connection pooling must not leak tenant context.

