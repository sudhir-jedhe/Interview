# Scenario: Production JWT + Database Entitlements Auth Middleware

### 94. Scenario: Production JWT + Database Entitlements Auth Middleware

**Architecture Breakdown:**
Separate **Authentication** (verifying who the user is via cryptographic JWT signature) from **Authorization / Entitlements** (verifying current subscription/role permissions):

* **Why not store `isPremium: true` inside the JWT?** JWTs are stateless until expiration; if a user's subscription is refunded or revoked, a cached JWT claim would still grant premium access until `exp`. Keep the JWT minimal (`sub` user ID + `sid` session ID) and check a Redis-cached entitlements lookup per gated request.

```javascript
// auth-and-entitlement-middleware.mjs
export function createAuthGuards({ verifyJwt, entitlementRepo }) {
  async function requireAuth(req, res, next) {
    const rawToken =
      req.cookies?.access_token ??
      (req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.slice(7)
        : null);

    if (!rawToken) {
      return res.status(401).json({ error: { code: "UNAUTHENTICATED" } });
    }

    try {
      const claims = verifyJwt(rawToken);
      req.user = { id: claims.sub, sessionId: claims.sid };
      next();
    } catch {
      return res.status(401).json({ error: { code: "INVALID_OR_EXPIRED_TOKEN" } });
    }
  }

  async function requirePremium(req, res, next) {
    try {
      const hasAccess = await entitlementRepo.hasActiveEntitlement(req.user.id, "pro");
      if (!hasAccess) {
        return res.status(403).json({ error: { code: "ENTITLEMENT_REQUIRED" } });
      }
      next();
    } catch (err) {
      next(err);
    }
  }

  return { requireAuth, requirePremium };
}

```

---

