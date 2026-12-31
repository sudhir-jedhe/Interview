# **Senior-Level Answer: Refresh Token Theft Detection**

I would implement **refresh-token rotation with token-family tracking, reuse detection, device-level session revocation, and security auditing**.

The most important design decision is:

**Revoke the compromised device session, not every session belonging to the user.**

For example, if the user's laptop session is compromised, their mobile-device session should remain active unless there is evidence of broader account compromise.

## **1. Understand refresh-token families**

Every login session gets its own refresh-token family.

Example:

**Laptop – Session A**

1. **R1 issued**

   Active
2. **R1 rotated to R2**

   R1 becomes invalid.
3. **R2 rotated to R3**

   R2 becomes invalid.
4. **Attacker presents R1**

   Reuse detected
5. **Revoke Laptop Session A**

   R3 can no longer refresh.

**Mobile – Session B**

Independent session

Still active

The backend must associate each refresh token with its session and token family.

## **2. Database design**

I would maintain a separate session record for each device login.

**Session model**

```javascript
const SessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },

  familyId: {
    type: String,
    required: true,
    unique: true,
  },

  refreshTokenHash: {
    type: String,
    required: true,
  },

  tokenVersion: {
    type: Number,
    default: 1,
  },

  revokedAt: {
    type: Date,
    default: null,
  },

  revokeReason: String,

  expiresAt: {
    type: Date,
    required: true,
  },

  lastUsedAt: Date,
  deviceName: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
```

For a production implementation, I would also maintain a refresh-token history or token-family record so that previously rotated token hashes can be recognized.

Never store raw refresh tokens in this history.

## **3. How to detect token reuse**

Suppose the legitimate user has already rotated:

```plaintext
R1 → R2 → R3
```

The database stores the current hash of R3, while the history records that R1 and R2 were previously used.

The attacker presents R1.

Backend checks:

1. Is the refresh token cryptographically valid?
2. Which session and token family does it belong to?
3. Is it the current token?
4. Has it already been consumed?
5. Is the session revoked or expired?

If R1 is a known, previously consumed token and the request is not an authorized retry within the concurrency grace protocol, this is a reuse event.

**Important distinction:** An unknown or invalid token is not automatically proof of theft. A known, consumed token provides stronger evidence of reuse.

## **4. Revoke the compromised session atomically**

When reuse is confirmed:

```javascript
await Session.updateOne(
  {
    _id: sessionId,
    revokedAt: null,
  },
  {
    $set: {
      revokedAt: new Date(),
      revokeReason: "REFRESH_TOKEN_REUSE",
    },
  }
);
```

Also:

- Revoke the current refresh token.
- Invalidate access associated with that session.
- Record a security audit event.
- Notify the user through an appropriate security notification channel.

For strong consistency, session revocation and the security event should be committed together using a MongoDB transaction or a transactional outbox.

## **5. How to invalidate the access token immediately**

One important problem remains.

The attacker might already have an access token issued before the refresh-token reuse was detected.

JWTs are normally stateless, so revoking the refresh token alone does not invalidate an already-issued access token.

I would include a session identifier (`sid`) in the access token.

Example JWT claims:

```javascript
const accessToken = jwt.sign(
  {
    sub: user._id.toString(),
    sid: session._id.toString(),
  },
  ACCESS_SECRET,
  {
    expiresIn: "10m",
    issuer: "my-auth-service",
    audience: "my-api",
    algorithm: "HS256",
  }
);
```

For sensitive API operations, middleware checks whether the associated session is still active.

```javascript
const session = await Session.findOne({
  _id: decoded.sid,
  userId: decoded.sub,
  revokedAt: null,
  expiresAt: { $gt: new Date() },
});

if (!session) {
  return res.status(401).json({
    message: "Session expired or revoked",
  });
}
```

For performance, session status can be cached in Redis, but revocation events must invalidate the cache reliably. Sensitive operations should use sufficiently fresh authoritative session state.

## **6. Why not revoke every device session?**

Consider this situation:

| Device | Session   | Status      |
| ------ | --------- | ----------- |
| Laptop | Session A | Compromised |
| Mobile | Session B | Legitimate  |
| Tablet | Session C | Legitimate  |

Revoking every session would unnecessarily disrupt the user's other devices.

Instead:

```javascript
await Session.updateOne(
  {
    _id: compromisedSessionId,
    userId,
  },
  {
    $set: {
      revokedAt: new Date(),
      revokeReason: "REFRESH_TOKEN_REUSE",
    },
  }
);
```

Only the compromised session is revoked.

However, if there is evidence that the account credentials themselves are compromised, I would escalate the response:

- Require password reset.
- Revoke all sessions if justified.
- Require MFA verification.
- Notify the account owner.
- Review recent account activity.

## **7. Audit logging**

Every reuse detection event should be recorded.

Example:

```javascript
await AuditLog.create({
  userId,
  sessionId,
  event: "REFRESH_TOKEN_REUSE",
  severity: "HIGH",
  timestamp: new Date(),
  metadata: {
    deviceName: session.deviceName,
    reason: "Previously rotated token presented",
  },
});
```

Never log raw refresh tokens, passwords, or complete authentication headers.

An audit event should help security teams answer:

- Which session was compromised?
- When was reuse detected?
- Which device was associated with the session?
- Was the session revoked?
- Were any sensitive operations performed?

## **8. Important production consideration: concurrency versus theft**

There is one tricky edge case.

A legitimate browser can accidentally submit the same old refresh token twice because of:

- Simultaneous browser tabs.
- Network retries.
- Request timeouts.
- Lost responses.

Therefore, **every old-token presentation must not automatically trigger session revocation**.

I would distinguish:

| Situation                                                    | Backend behavior                  |
| ------------------------------------------------------------ | --------------------------------- |
| Duplicate request with same operation ID within retry window | Return the original result safely |
| Previously rotated token outside permitted retry conditions  | Treat as suspected reuse          |
| Unknown or malformed token                                   | Reject and log appropriately      |
| Revoked session token                                        | Reject and monitor                |

The idempotency protocol must be designed so that a duplicate legitimate request can recover the original result without allowing an attacker to use a stolen token indefinitely.

## **9. Complete architecture**

**Refresh request received**

**Validate token + identify session family**

**Current token**

Valid

Rotate token.

**Previously consumed token**

Reuse detected

Check retry protocol.

**Revoke compromised session**

Invalidate session-bound access tokens and record audit event

Other device sessions remain active

## **Interview-ready conclusion**

"I would implement refresh-token rotation with token-family tracking and store only hashed refresh tokens. When a previously consumed token is presented outside the legitimate retry protocol, I would identify and revoke its specific device session atomically.

I would bind access tokens to session IDs and validate session status for sensitive APIs, ensuring that already-issued access tokens cannot continue operating after revocation. Other device sessions would remain active unless there is evidence of broader account compromise. Finally, I would record security audit events and notify the user."

