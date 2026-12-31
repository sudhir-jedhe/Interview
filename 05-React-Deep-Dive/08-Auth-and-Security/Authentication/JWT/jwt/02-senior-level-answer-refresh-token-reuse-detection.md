# **Senior-level answer: Refresh token reuse detection**

The key principle is: **refresh-token rotation must be atomic, and reuse detection must distinguish a genuine replay from a legitimate concurrent refresh.**

For a banking application, I would use:

- Opaque, high-entropy refresh tokens.
- Hashed refresh-token storage in the database.
- Token-family tracking per login session/device.
- Atomic rotation inside a database transaction.
- Redis for fast revocation checks and coordination, not as the sole source of truth.

## **1. How to detect refresh-token reuse**

Each refresh token should have a unique identifier and belong to a token family.

When `RT1` is used successfully:

1. Verify its hash, expiry, status and family.
2. Mark `RT1` as `USED`.
3. Create `RT2` in the same family.
4. Record that `RT1` was replaced by `RT2`.
5. Commit the transaction.

If `RT1` is submitted again after that rotation, its status is already `USED`. That is a potential replay.

**Important:** A used token alone does not prove an attack. Two browser tabs might have submitted the same token concurrently. The backend needs a concurrency policy before deciding to revoke the session.

## **2. Revoke only RT1 or the entire token family?**

I would revoke the **entire token family for confirmed reuse**, not just `RT1`.

Why? If an attacker has obtained an old refresh token, they may have compromised the session. Simply revoking `RT1` is insufficient if another token in that family has also been compromised.

However, I would not revoke every session belonging to the user.

Example:

| Session | Token family | Action                       |
| ------- | ------------ | ---------------------------- |
| Laptop  | `FAMILY_A`   | Revoke if reuse is confirmed |
| Mobile  | `FAMILY_B`   | Keep active                  |
| Tablet  | `FAMILY_C`   | Keep active                  |

This limits the impact to the potentially compromised login session.

**Important distinction:** A concurrent request is not automatically confirmed reuse. Handle legitimate concurrency first; otherwise, the security mechanism itself can cause unnecessary logout.

## **3. Handling concurrent refresh requests from two tabs**

Consider this race:

- Tab A sends `RT1`.
- Tab B sends `RT1` almost simultaneously.
- Tab A rotates `RT1` into `RT2`.
- Tab B arrives after `RT1` has been marked `USED`.

Without concurrency handling, Tab B looks like an attacker and could trigger family revocation.

I would use two layers.

### **Layer A: Coordinate refreshes in the browser**

Use a cross-tab lock, such as the Web Locks API, or a shared worker, so only one tab performs a refresh at a time.

A `BroadcastChannel` can notify other tabs that a refresh has completed. The tabs can then update their in-memory access-token state or retry their requests using the new session state.

Do not put refresh tokens in `localStorage` just to coordinate tabs.

### **Layer B: Make rotation idempotent on the backend**

The backend should support a narrowly scoped, short-lived duplicate-request policy.

For example:

1. The first request rotates `RT1` to `RT2`.
2. The server records the rotation operation and its result for a short period.
3. A duplicate request identified as the same operation can receive the same result rather than triggering reuse detection.
4. A later, unrelated submission of `RT1` is treated as suspicious.

One implementation is to use a client-generated idempotency key for the refresh operation and associate it with the old token ID.

If the server needs to return the same raw `RT2` on a duplicate request, it cannot recover it from a one-way hash. It can temporarily retain the replacement token encrypted, with strict access controls and a short expiry, or coordinate requests so only one response is needed.

**Trade-off:** A grace period that accepts any repeated `RT1` can also give an attacker a replay opportunity. Prefer an exact idempotency match over a broad time-based allowance.

## **4. Preventing unnecessary invalidation of a legitimate session**

There is no perfect way to distinguish an attacker from a legitimate client presenting the same bearer token. The design must reduce false positives without weakening replay protection.

My policy would be:

- **Known duplicate rotation:** Return the recorded result for the same idempotent operation.
- **Confirmed reuse outside the duplicate-request policy:** Revoke that token family.
- **Suspicious but inconclusive activity:** Deny the old token, record the event, and apply risk-based checks such as requiring the user to authenticate again.
- **Account-wide compromise:** Revoke all sessions only when there is evidence or a policy reason to do so.

IP address and user-agent comparisons can contribute to risk assessment, but they are not reliable proof of identity. Networks change, browsers update, and multiple tabs share the same browser identity.

For a high-security banking application, I would also consider sender-constrained tokens or device-bound proof mechanisms where the platform supports them.

## **5. Database schema**

I would keep a separate record for each refresh token and each token family.

A simplified schema:

```sql
CREATE TABLE token_families (
    family_id UUID PRIMARY KEY,
    user_id BIGINT NOT NULL,
    session_id UUID NOT NULL,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL,
    revoked_at TIMESTAMP NULL,
    revoke_reason VARCHAR(100) NULL
);

CREATE TABLE refresh_tokens (
    token_id UUID PRIMARY KEY,
    family_id UUID NOT NULL,
    token_hash VARCHAR(255) NOT NULL UNIQUE,
    status VARCHAR(20) NOT NULL,
    parent_token_id UUID NULL,
    replaced_by_token_id UUID NULL,
    issued_at TIMESTAMP NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP NULL,
    revoked_at TIMESTAMP NULL,

    FOREIGN KEY (family_id)
        REFERENCES token_families(family_id)
);
```

Possible token statuses:

| Status    | Meaning                 |
| --------- | ----------------------- |
| `ACTIVE`  | Can be used for refresh |
| `USED`    | Successfully rotated    |
| `REVOKED` | Explicitly invalidated  |
| `EXPIRED` | Past its expiry         |

The database stores only a secure hash of each refresh token, not the raw token. The raw value is generated with a cryptographically secure random generator and sent to the browser in a Secure, HttpOnly cookie.

### **Atomic rotation**

The important part is that checking the token and rotating it must be one atomic operation.

Conceptually:

```plaintext
BEGIN TRANSACTION

1. Find token by its hash and lock its row.
2. Lock or validate its token family.
3. Check token expiry and family status.

4. If token is ACTIVE:
   - Mark RT1 as USED.
   - Generate RT2.
   - Store hash(RT2) as ACTIVE.
   - Link RT1 to RT2.
   - Record the rotation operation.

5. If token is USED:
   - Check whether this is a recognized duplicate
     of the same rotation operation.
   - If not, treat it as suspected reuse.

COMMIT
```

Use row-level locking, such as `SELECT ... FOR UPDATE`, or an equivalent conditional update. The status transition must be atomic so two requests cannot both successfully rotate the same active token.

If reuse is confirmed, revoke the family transactionally and record an audit event. Send the replacement cookie only after the transaction commits.

## **6. Redis strategy**

I would use the database as the **source of truth** and Redis as a fast lookup and coordination layer.

| Redis key                                   | Purpose                                             |
| ------------------------------------------- | --------------------------------------------------- |
| `session:{sessionId}`                       | Cache session status                                |
| `token-family:{familyId}`                   | Cache family revocation status                      |
| `refresh-operation:{tokenId}:{operationId}` | Track duplicate refresh operations                  |
| `user-session-version:{userId}`             | Optional account-level session invalidation version |

### **Redis responsibilities**

1. Cache active/revoked session information with appropriate TTLs.
2. Quickly reject requests belonging to revoked token families.
3. Coordinate duplicate refresh operations where needed.
4. Publish revocation events so other application instances can invalidate cached session state.
5. Expire temporary idempotency records and encrypted duplicate-response data.

For atomic claims, Redis supports:

```javascript
const result = await redis.set(
  `refresh-operation:${tokenId}:${operationId}`,
  "processing",
  {
    NX: true,
    EX: 30
  }
);

if (result !== "OK") {
  // Another request may already be processing this operation.
  // Check its recorded result or wait according to policy.
}
```

This is only an illustrative coordination step. It does not replace the database transaction: Redis and the database do not share an atomic transaction.

If Redis is unavailable, the application should follow a deliberate fail-closed policy for sensitive refresh operations rather than silently accepting potentially revoked tokens.

## **7. Complete architecture**

**Browser**

Refresh token in Secure, HttpOnly cookie

**Refresh API**

Validate token hash, expiry and session

**Concurrency and reuse checks**

Idempotency + token status + family status

**Database**

Atomic rotation, token history, family revocation

**Redis**

Session cache, revocation checks, coordination

**Issue new access token and refresh cookie**

Only after successful rotation

## **8. Interview-ready conclusion**

You can summarize your design like this:

> I would implement refresh-token rotation using opaque, high-entropy tokens and store only their hashes in the database. Each login session would have a separate token family.
>
> Every refresh operation would execute atomically: validate the current token, mark it as used, create its replacement and commit the transaction.
>
> If an already-used token is submitted again, I would first check whether it is a legitimate duplicate of an existing refresh operation. I would use cross-tab coordination and backend idempotency to avoid false positives.
>
> If reuse is confirmed, I would revoke the entire affected token family, not all the user's sessions. Redis would provide fast revocation checks and coordination, while the database remains the source of truth.
>
> Finally, I would maintain audit logs, notify the user of suspicious activity and require fresh authentication when the session is considered compromised.

## **Senior-level points interviewers may probe**

- Why use opaque refresh tokens instead of JWT refresh tokens? Opaque tokens simplify server-side rotation and revocation.
- Why hash refresh tokens? A database leak should not directly expose usable refresh credentials.
- Why not revoke every device? A compromised session should not automatically disrupt unrelated sessions.
- Why not rely entirely on Redis? It is a cache/coordination layer; durable token state and rotation belong in the database.
- Can you guarantee exactly-once refresh? Not across network failures. Use atomic state transitions and idempotent operation handling.

**One important security trade-off:** If an attacker and legitimate browser present the same bearer token and the server has no reliable way to distinguish them, it cannot know with certainty who is legitimate. Good concurrency handling reduces false alarms; strong session binding and reauthentication reduce the remaining risk.

## **Next senior-level challenge**

**Scenario: User logs out, but an access token is still valid**

A banking customer logs out from the application. The refresh token is revoked, but the access JWT has 10 minutes remaining.

An attacker who previously obtained that access token tries to call the account-balance API.

**How would you ensure the logged-out session cannot continue accessing protected APIs immediately, without introducing a database lookup on every API request?**

This tests JWT revocation, Redis denylisting, session versioning, distributed cache invalidation and the trade-off between security and performance.
These are the **five important follow-up questions** an interviewer may ask after your refresh-token reuse design. Let's understand the reasoning behind each one.

## **1. Why use opaque refresh tokens instead of JWT refresh tokens?**

An opaque refresh token is a random, unpredictable string with no meaningful claims inside it.

Example:

```plaintext
RT1 = random-256-bit-value
```

The backend stores its hash and associated session information.

| Opaque refresh token        | JWT refresh token                               |
| --------------------------- | ----------------------------------------------- |
| Server-side state required  | Can be validated cryptographically              |
| Easy to revoke centrally    | Requires additional revocation strategy         |
| Easy to rotate              | Rotation requires tracking old tokens           |
| No claims exposed           | Claims are readable                             |
| Good for session management | Useful when distributed validation is important |

**Senior-level answer:** I prefer opaque refresh tokens because refresh operations already require server-side state for rotation, reuse detection and session revocation. A signed JWT does not eliminate that requirement.

## **2. Why hash refresh tokens?**

Suppose an attacker obtains a database backup.

If the database contains raw refresh tokens, the attacker may use them directly.

Instead, store:

```javascript
const crypto = require("crypto");

const tokenHash = crypto
  .createHash("sha256")
  .update(refreshToken)
  .digest("hex");
```

When the client submits a refresh token, hash it and compare it with the stored hash.

Because the token is generated with high cryptographic randomness, a fast hash such as SHA-256 is appropriate here. Passwords are different: they are human-chosen and need slow password hashing algorithms.

**Senior-level answer:** Hashing ensures that a database leak does not immediately expose usable refresh credentials.

## **3. Why revoke the entire token family instead of every device?**

Imagine a customer has three sessions:

- Laptop: Family A
- Mobile: Family B
- Tablet: Family C

If reuse is confirmed for Family A, revoke Family A only.

Why?

- It limits the impact of a compromised session.
- It avoids logging the user out from unrelated devices.
- It preserves a better user experience.
- It supports per-device session management.

However, if there is evidence of account-wide compromise, the security policy may require revoking all sessions.

## **4. Why not rely entirely on Redis?**

Redis is excellent for fast lookups, but it should not be the only durable source of truth for refresh-token rotation.

Consider:

1. RT1 is rotated into RT2.
2. Redis records RT1 as used.
3. The application crashes before the database transaction commits.

Now the two systems disagree.

A better architecture:

| Database            | Redis                    |
| ------------------- | ------------------------ |
| Token lifecycle     | Fast session lookup      |
| Rotation history    | Revocation cache         |
| Token-family status | Temporary coordination   |
| Audit records       | Cache invalidation       |
| Durable state       | Performance optimization |

**Senior-level answer:** The database owns the authoritative token lifecycle. Redis accelerates security checks but must be recoverable from database state.

## **5. Can you guarantee exactly-once refresh?**

No. Not across a network.

Consider:

1. Client sends RT1.
2. Backend successfully rotates RT1 into RT2.
3. Backend commits the database transaction.
4. Network connection fails before the client receives RT2.
5. Client retries RT1.

The backend has already consumed RT1.

This is an ambiguous outcome: the client does not know whether rotation succeeded.

The solution is **idempotent refresh operation handling**.

```plaintext
First request:
RT1 + Operation-123
        |
        v
Rotate RT1 -> RT2
        |
        v
Store operation result

Retry:
RT1 + Operation-123
        |
        v
Return the same operation result
```

The backend must not generate another unrelated replacement token for the retry.

This requires securely retaining the short-lived response result or coordinating the client so duplicate requests do not occur.

## **Quick interview revision**

| Question             | Key phrase                                 |
| -------------------- | ------------------------------------------ |
| Opaque vs JWT        | Server-side lifecycle control              |
| Hash refresh token   | Protect credentials at rest                |
| Revoke family        | Limit compromise scope                     |
| Redis vs DB          | Cache vs source of truth                   |
| Exactly-once refresh | Idempotency and ambiguous network outcomes |

## **Next question to practise**

**A user logs out, but their access JWT remains valid for another 10 minutes.**

How would you immediately prevent that JWT from accessing banking APIs without querying the database on every request?

Try answering with these concepts:

1. Redis denylist
2. Session versioning
3. Short-lived access tokens
4. Distributed cache invalidation

I'll evaluate your answer as a senior React/full-stack interview response, including the backend security design.

