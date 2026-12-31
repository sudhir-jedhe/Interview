# **1. What happens if Redis goes down during refresh token rotation?**

## **Problem**

Suppose a user has refresh token R1.

The refresh process is:

1. Client sends R1.
2. Server validates R1.
3. Server generates R2.
4. Server invalidates R1.
5. Server returns R2.

Now imagine Redis becomes unavailable between these operations.

### **Potential problems**

- R1 might be invalidated without R2 being stored.
- R1 might remain valid even though R2 was issued.
- Two application instances might process the same R1.
- The user might get logged out unexpectedly.
- A stolen token might be accepted if rotation state is not persisted correctly.

## **Recommended solution**

Use an atomic Redis operation for token rotation.

**Refresh Request: R1**

**Redis Atomic Rotation**

Success

R1 consumed, R2 stored

Failure

No new token issued

### **Implementation strategy**

```javascript
async function refresh(req, res) {
  try {
    const oldToken = req.cookies.refreshToken;

    const result = await rotateTokenAtomically(oldToken);

    if (!result.success) {
      return res.sendStatus(401);
    }

    res.cookie("refreshToken", result.newToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    return res.json({
      accessToken: result.accessToken,
    });
  } catch (error) {
    return res.status(503).json({
      message: "Authentication service unavailable",
    });
  }
}
```

`rotateTokenAtomically()` must use a Redis script or transaction to perform the complete state transition.

### **What if Redis is unavailable?**

My approach:

1. Fail closed for refresh operations.
2. Do not issue a new refresh token without successfully committing its state.
3. Do not automatically delete the user's existing session.
4. Return a temporary service error.
5. Allow a retry with the same refresh token when the system recovers.
6. Monitor Redis availability and latency.

### **Senior-level consideration**

If Redis is the only authoritative store for refresh-token state, its persistence and failover configuration matter.

For stronger durability, refresh-token families can be stored in a transactional database, with Redis used as a cache or fast lookup layer.

Also consider this difficult case:

**Redis successfully rotates R1 to R2, but the HTTP response containing R2 is lost.**

The client still has R1, which is now consumed. A strict reuse detector might interpret the retry as token theft.

Possible solutions include:

- A narrowly scoped, short-lived retry recovery mechanism.
- Secure session recovery through reauthentication.
- Carefully designed concurrency coordination.

Do not blindly accept a previously consumed token.

**Interview answer:** I would use atomic rotation, fail closed when the authoritative session store is unavailable, and design recovery for ambiguous network failures without weakening token-reuse detection.

