# **3. How would you prevent privilege escalation when a user changes their JWT role claim?**

## **Problem**

Suppose the original JWT contains:

```json
{
  "userId": "123",
  "role": "customer"
}
```

An attacker changes the role to:

```json
{
  "userId": "123",
  "role": "admin"
}
```

Can the attacker become an admin?

A correctly signed JWT prevents this because JWT signatures protect the token's integrity.

Changing the payload invalidates the signature.

## **Important distinction**

JWT is signed, not necessarily encrypted.

A normal signed JWT payload can be decoded and read by anyone who possesses the token.

Never put secrets in JWT claims.

## **Recommended implementation**

```javascript
import jwt from "jsonwebtoken";

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
      issuer: "auth.example.com",
      audience: "api.example.com",
    });

    req.user = {
      id: payload.sub,
    };

    next();
  } catch {
    res.sendStatus(401);
  }
}
```

Notice that we only take the user identity from the verified token.

Then load current permissions from a trusted server-side source:

```javascript
async function authorizeAdmin(req, res, next) {
  const user = await User.findById(req.user.id);

  if (!user || user.status !== "ACTIVE") {
    return res.sendStatus(403);
  }

  if (!user.permissions.includes("admin:access")) {
    return res.sendStatus(403);
  }

  next();
}
```

### **Additional protection**

- Use strong signing keys.
- Use an algorithm allowlist.
- Validate issuer and audience.
- Never trust an unsigned JWT.
- Restrict token lifetime.
- Revoke sessions when necessary.
- Validate current user status and permissions for sensitive operations.

**Senior-level consideration:** A signed JWT can contain a valid but outdated role. If an admin is demoted, an existing token may still carry the previous role. Use short token lifetimes, permission-version checks, or authoritative server-side permission lookups for sensitive operations.

