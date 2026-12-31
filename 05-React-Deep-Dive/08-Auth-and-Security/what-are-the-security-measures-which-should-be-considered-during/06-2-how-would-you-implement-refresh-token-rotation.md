# **2. How would you implement refresh token rotation and detect token reuse?**

## **Problem**

Suppose a user logs in and receives refresh token R1.

When R1 is used, the server issues R2 and invalidates R1.

If someone later uses R1 again, it may indicate token theft or replay.

## **Token rotation flow**

**Login**

Generate refresh token R1

**Refresh using R1**

Verify token and session

**Issue R2**

Mark R1 as consumed

Valid

R2 used next

Suspicious

R1 reused

**Revoke affected token family and require reauthentication**

## **Implementation using Redis**

Store a hash of the refresh token rather than the raw token.

```javascript
import crypto from "crypto";

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
```

Example Redis record:

```javascript
{
  sessionId: "session-123",
  tokenHash: "hash-of-r1",
  familyId: "family-456",
  status: "active"
}
```

### **Refresh endpoint logic**

The following is simplified pseudocode. In production, the token lookup, rotation, and family revocation must be atomic.

```javascript
async function refreshToken(req, res) {
  const oldToken = req.cookies.refreshToken;

  if (!oldToken) {
    return res.sendStatus(401);
  }

  const oldHash = hashToken(oldToken);

  const result = await redis.eval(ROTATE_TOKEN_LUA, 1, `refresh:${oldHash}`);

  if (result.status === "REUSED") {
    // Revoke the entire affected token family.
    await revokeTokenFamily(result.familyId);

    return res.status(401).json({
      message: "Session compromised. Login again.",
    });
  }

  if (result.status !== "ROTATED") {
    return res.sendStatus(401);
  }

  res.cookie("refreshToken", result.newToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/auth/refresh",
  });

  return res.json({
    accessToken: result.accessToken,
  });
}
```

`ROTATE_TOKEN_LUA` represents an atomic Redis script that must:

1. Check the old token status.
2. Detect previously consumed tokens.
3. Check the family is active.
4. Mark the old token consumed.
5. Store the new token hash.
6. Return the new token only once.

### **Important edge cases**

| Scenario                          | Expected behavior                |
| --------------------------------- | -------------------------------- |
| Expired token                     | Reject                           |
| Invalid token                     | Reject                           |
| Already rotated token             | Detect reuse                     |
| Logout                            | Revoke session                   |
| Password reset                    | Revoke applicable sessions       |
| Two simultaneous refresh requests | Serialize or coordinate rotation |
| Redis unavailable                 | Fail closed; don't issue a token |

**Senior-level consideration:** Two legitimate browser requests may accidentally refresh simultaneously. Use a client-side refresh lock and atomic server-side rotation. A narrowly scoped concurrency grace mechanism may be considered, but it must not silently accept arbitrary token reuse.

