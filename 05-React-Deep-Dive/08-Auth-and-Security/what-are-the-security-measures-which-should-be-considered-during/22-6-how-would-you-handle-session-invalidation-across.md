# **6. How would you handle session invalidation across multiple Node.js instances?**

## **Problem**

Suppose your application has three Node.js servers.

```plaintext
             Load Balancer
                   |
       -------------------------
       |           |           |
     Node 1      Node 2      Node 3
       |           |           |
       -------- Redis ----------
```

A user logs out from Node 1.

But their session may still be active on Node 2 and Node 3.

If sessions are stored only in local memory, other instances won't know about the logout.

## **Solution: Centralized session management**

Use Redis or a shared session database.

Example Redis session:

```javascript
{
  sessionId: "session-123",
  userId: "user-456",
  status: "ACTIVE",
  expiresAt: 1798700000
}
```

### **Login**

```javascript
await redis.set(
  `session:${sessionId}`,
  JSON.stringify({
    userId,
    status: "ACTIVE",
  }),
  {
    EX: 3600,
  },
);
```

### **Request validation**

```javascript
async function validateSession(sessionId) {
  const session = await redis.get(`session:${sessionId}`);

  if (!session) return false;

  return JSON.parse(session).status === "ACTIVE";
}
```

### **Logout**

```javascript
async function logout(sessionId) {
  await redis.del(`session:${sessionId}`);
}
```

Now all application instances consult the same session state.

## **More advanced approach: Session versioning**

Store a session version for each user.

```javascript
{
  userId: "user-123",
  sessionVersion: 5
}
```

The token contains:

```json
{
  "sub": "user-123",
  "sessionVersion": 5
}
```

When the user logs out from all devices or an administrator revokes access, increment the server-side version.

```javascript
await redis.incr(`user:${userId}:sessionVersion`);
```

Every protected request compares the token version against the current server-side version.

Old tokens become invalid.

### **Important scenarios**

| Scenario              | Action                                                            |
| --------------------- | ----------------------------------------------------------------- |
| Logout current device | Revoke current session                                            |
| Logout all devices    | Increment session version or revoke all sessions                  |
| Password reset        | Revoke applicable sessions                                        |
| Account compromised   | Revoke sessions and rotate credentials                            |
| Redis unavailable     | Fail closed for protected operations requiring session validation |

**Senior-level consideration:** Session invalidation must cover HTTP requests, refresh tokens, and existing WebSocket connections. Revoking a token does not automatically close an already-established WebSocket.

