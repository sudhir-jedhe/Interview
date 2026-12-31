# 5. Authorization + Best Practices

## What is Authorization?

Authorization determines **what user can do**.

Examples:

- Admin → full access
- Manager → team access
- Viewer → read-only

---

## Types

### 1. Role-Based Access Control (RBAC)

Based on user roles.

### 2. Attribute-Based Access Control (ABAC)

Based on attributes (location, device, time).

### 3. Policy-Based Access Control (PBAC)

Rules and policies.

---

## Best Practices

✅ Never trust client-side authorization

✅ Enforce checks on backend

✅ Use minimum privilege

✅ Use JWT scopes

✅ Log access attempts

✅ Prevent Insecure Direct Object Reference (IDOR)

✅ Use tools like Auth0 or Okta

---

## Example IDOR Vulnerability

Bad:

```txt
GET /orders/123
```

Anyone can guess IDs and access others' orders.

Fix:

- Check ownership
- Use UUIDs
- Return 404 for unauthorized attempts

Used in enterprise dashboards.

---

