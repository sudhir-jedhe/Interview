# **Next challenge – Senior-level authentication architecture**

**Scenario: Administrator changes a user's role while the user is logged in.**

A user logs in with the `Manager` role.

Their access token contains:

```json
{
  "sub": "user123",
  "role": "Manager",
  "permissions": [
    "users:read",
    "users:update",
    "reports:read"
  ]
}
```

An administrator changes their role from `Manager` to `Viewer`.

However:

- The user's browser is still open.
- The existing access token is not expired.
- React still displays Manager-only buttons.
- The user attempts to call `PUT /api/users/456`.

**Question:** How would you immediately enforce the new permissions without requiring the user to log out and log in again?

This tests authorization versioning, permission caching, JWT claims, real-time updates and backend enforcement.

