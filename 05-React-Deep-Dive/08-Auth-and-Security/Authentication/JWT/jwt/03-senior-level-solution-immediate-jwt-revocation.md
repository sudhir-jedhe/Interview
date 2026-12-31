# **Senior-level solution: Immediate JWT revocation after logout**

The important distinction is:

**Revoking a refresh token does not automatically invalidate an already-issued access JWT.**

A JWT remains cryptographically valid until its expiration unless the backend performs an additional revocation or session-validation check.

For a banking application, I would use a combination of **Redis-based session revocation, short-lived access tokens and distributed cache invalidation**.

## **1. Recommended architecture**

When a user logs out:

1. Backend identifies the current session using the authenticated token's session ID (`sid`).
2. Revoke the refresh-token family in the database.
3. Mark the session as revoked in Redis.
4. Publish a session-revocation event to other application instances.
5. Clear the refresh-token cookie.
6. Clear the frontend's in-memory access token and sensitive cached data.

Every protected API checks the session's status using Redis.

**Customer clicks Logout**

**Logout API**

Validate identity and identify session ID

**Database**

Revoke refresh-token family

**Redis**

Mark session revoked

**Protected API middleware**

Verify JWT + check Redis session status

Revoked

Reject request with 401

Active

Continue authorization

## **2. Add a session ID (**`sid`**) to the access JWT**

When generating an access token, include a unique session ID.

```javascript
const accessToken = jwt.sign(
  {
    sub: user.id,
    sid: session.id,
    role: user.role
  },
  privateKey,
  {
    algorithm: "RS256",
    expiresIn: "10m",
    issuer: "banking-auth",
    audience: "banking-api"
  }
);
```

The `sid` identifies the login session, not just the user.

This is important because a user may have multiple active sessions on different devices.

## **3. Store revoked sessions in Redis**

When the customer logs out, create a Redis key:

```javascript
await redis.set(
  `revoked-session:${sessionId}`,
  "1",
  {
    EX: remainingTokenLifetime
  }
);
```

The TTL should cover at least the remaining validity period of the access token, with an appropriate clock-skew margin.

Why use the session ID instead of the entire JWT?

- All access tokens belonging to that session can be rejected.
- You don't need to maintain a separate blacklist entry for every access token.
- Other devices remain unaffected.

## **4. Validate session status in Express middleware**

After verifying the JWT signature and claims, check Redis.

```javascript
async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const token = authHeader.substring(7);

    const payload = jwt.verify(token, publicKey, {
      algorithms: ["RS256"],
      issuer: "banking-auth",
      audience: "banking-api"
    });

    const revoked = await redis.exists(
      `revoked-session:${payload.sid}`
    );

    if (revoked) {
      return res.status(401).json({
        message: "Session expired. Please log in again."
      });
    }

    req.user = {
      id: payload.sub,
      sessionId: payload.sid
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }
}
```

Now, even if the JWT has 10 minutes remaining, the backend rejects it as soon as the session is marked revoked in Redis.

**Important:** Redis failures must not silently become successful authentication. For sensitive banking APIs, fail closed or use a carefully designed alternative security check.

## **5. What if there are multiple application instances?**

Imagine your banking application runs on three API servers:

- API Server A
- API Server B
- API Server C

A user logs out through Server A.

If all servers use the same Redis deployment, they can observe the revocation key.

For distributed cache invalidation, I would also publish an event:

```javascript
await redis.publish(
  "session-revoked",
  JSON.stringify({
    sessionId,
    userId,
    timestamp: Date.now()
  })
);
```

Each application instance can consume this event and invalidate its local session cache.

Redis Pub/Sub is useful for notifications, but it does not guarantee that disconnected subscribers receive missed events. Therefore:

- Redis shared revocation state remains authoritative.
- Local caches must have a short maximum TTL.
- Reconnecting instances must refresh their state.
- For stronger delivery guarantees, use a durable event mechanism or stream.

## **6. What about session versioning?**

Another strategy is to maintain a session or token version.

For example:

```plaintext
Database:
userId = 101
sessionVersion = 5
```

JWT:

```json
{
  "sub": "101",
  "sessionVersion": 5
}
```

On logout-all-devices or account-wide session invalidation, increment the version:

```plaintext
sessionVersion = 6
```

Any token carrying version 5 is now invalid.

However, there is an important distinction:

- A user-level version invalidates all sessions for that user.
- A session-level version invalidates only one device/session.

For individual-device logout, I prefer session-level revocation using `sid`.

To avoid a database lookup on every request, cache the version in Redis and update it when the version changes.

## **7. Compare the strategies**

| Strategy                     | Advantage                        | Limitation                    |
| ---------------------------- | -------------------------------- | ----------------------------- |
| JWT expiry only              | No state lookup                  | Logout is not immediate       |
| JWT denylist using `jti`     | Revoke individual tokens         | One entry per token           |
| Session denylist using `sid` | Revoke all tokens in one session | Requires session lookup       |
| User token version           | Invalidate all user tokens       | Can log out unrelated devices |
| Redis session status         | Fast centralized validation      | Redis dependency              |

My preferred approach for this banking scenario is:

**JWT signature validation + Redis session revocation by **`sid`** + short-lived access tokens + durable refresh-token revocation in the database.**

## **8. Important senior-level edge cases**

An interviewer may challenge this design further:

1. **Redis is unavailable:** How do you prevent access without falling back to accepting potentially revoked JWTs?
2. **Race condition:** A balance API request passes the session check just before logout occurs. Can that request still complete?
3. **Redis replication delay:** What happens if logout writes to the primary but an API server reads from a lagging replica?
4. **Local cache:** What happens if an API server caches `ACTIVE` for 60 seconds and misses the logout event?
5. **Sensitive operations:** Should checking session status be sufficient for a high-value fund transfer?

For the last point, I would add a fresh authorization/session check at the transaction's security boundary. A request that already passed middleware must not automatically be allowed to commit a sensitive financial operation after its authorization has been revoked.

## **Interview-ready conclusion**

> I would introduce a unique session ID in every access JWT. On logout, I would revoke the refresh-token family in the database and mark the corresponding session as revoked in Redis.
>
> Every protected API would verify the JWT signature and claims, then check the session status in Redis. This allows immediate revocation without querying the database on every request.
>
> For multiple application instances, I would use shared Redis state and revocation events to invalidate local caches. I would also use short-lived access tokens as an additional safety measure.
>
> For sensitive banking transactions, I would enforce authorization again at the transaction boundary to handle requests that were already in flight when logout occurred.

## **Next challenge: Permission revoked during an active transaction**

**Scenario:**

A customer has permission to initiate bank transfers.

1. The customer starts a transfer of ₹50,000.
2. The request passes JWT authentication and permission middleware.
3. Before the transfer is committed, an administrator revokes the customer's transfer permission.
4. The transfer service is about to debit the account.

**Question:** How would you guarantee that a transfer cannot commit using a permission that was revoked before the transaction's authorization point?

This tests transaction-level authorization, database locking, race conditions and the definition of a security linearization point.

