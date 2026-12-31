# **Senior-Level Answer: Immediate Role and Permission Revocation**

I would implement **authorization versioning, server-side permission validation, cache invalidation, and real-time frontend synchronization**.

The most important principle:

**A JWT proves authentication, but its permission claims must not be treated as permanently authoritative.**

When an administrator changes a user's role, the backend must immediately enforce the new permissions—even if the existing access token has not expired.

## **1. Understand the problem**

Initially, the user has:

```json
{
  "sub": "user123",
  "role": "Manager",
  "authVersion": 5
}
```

The administrator changes the role:

```plaintext
Manager → Viewer
```

But the existing JWT still contains the old permissions.

If the backend trusts those old permissions, the user can continue performing Manager operations.

We need a mechanism to invalidate stale authorization information.

## **2. Solution – Authorization versioning**

Add an `authorizationVersion` field to the User model.

```javascript
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,

  roles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role",
  }],

  authorizationVersion: {
    type: Number,
    default: 1,
  },
});
```

When the user logs in, include the current version in the access token.

```javascript
const accessToken = jwt.sign(
  {
    sub: user._id.toString(),
    sid: session._id.toString(),
    authVersion: user.authorizationVersion,
  },
  ACCESS_SECRET,
  {
    expiresIn: "10m",
    issuer: "auth-service",
    audience: "my-api",
    algorithm: "HS256",
  }
);
```

Notice that I would avoid putting a large, authoritative permission list inside the JWT.

The backend can retrieve current permissions from the database or a properly invalidated cache.

## **3. Administrator changes the role**

When an administrator changes the user's role, update the role assignment and increment the authorization version atomically.

```javascript
await User.updateOne(
  {
    _id: userId,
  },
  {
    $set: {
      roles: [viewerRoleId],
    },
    $inc: {
      authorizationVersion: 1,
    },
  }
);
```

Now:

| Property                 | Before  | After  |
| ------------------------ | ------- | ------ |
| Role                     | Manager | Viewer |
| Authorization version    | 5       | 6      |
| Existing JWT version     | 5       | 5      |
| Current database version | 5       | 6      |

The existing JWT is now stale.

For production, role assignment changes, version increments and the corresponding audit/outbox event should be committed atomically.

## **4. Backend authorization middleware**

Every protected request must validate the current authorization version.

Example:

```javascript
const authorize = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const decoded = jwt.verify(token, ACCESS_SECRET, {
      algorithms: ["HS256"],
      issuer: "auth-service",
      audience: "my-api",
    });

    const user = await User.findById(decoded.sub)
      .populate("roles");

    if (!user || !user.isActive) {
      return res.status(401).json({
        message: "Invalid user session",
      });
    }

    if (
      decoded.authVersion !== user.authorizationVersion
    ) {
      return res.status(401).json({
        code: "AUTHORIZATION_CHANGED",
        message: "Your permissions have changed",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
};
```

**Important distinction:** A stale authorization version does not mean the user is unauthenticated. In a production API, I would preferably return `403 Forbidden` with a specific machine-readable code such as `AUTHORIZATION_CHANGED`, or use a dedicated authorization-context refresh response. The client should refresh its permissions, not necessarily log out.

The permission check itself must use current server-side permissions.

## **5. Backend checks actual permissions**

After validating the authorization context, check the required permission.

```javascript
const requirePermission = (permission) => {
  return async (req, res, next) => {
    const permissions = await getCurrentPermissions(
      req.user._id
    );

    if (!permissions.includes(permission)) {
      return res.status(403).json({
        code: "FORBIDDEN",
        message: "Insufficient permissions",
      });
    }

    next();
  };
};
```

Apply it to the API:

```javascript
router.put(
  "/users/:id",
  authenticate,
  requirePermission("users:update"),
  updateUser
);
```

The important part is that `getCurrentPermissions()` must not return stale cached data.

Also, the controller must check resource-level authorization. Having `users:update` does not automatically mean the user can update every user record.

## **6. Permission cache invalidation**

In an enterprise application, checking MongoDB on every API request can be expensive.

I would use Redis for permission caching.

Example cache key:

```plaintext
user:123:permissions:version:6
```

When the administrator changes the role:

1. Increment `authorizationVersion`.
2. Publish an authorization-changed event through a transactional outbox.
3. Invalidate old permission cache entries.
4. Update or rebuild the current permission cache.
5. Notify connected application instances.

Even if an invalidation message is missed, the cache lookup must validate the current authorization version. For strict immediate revocation, use an authoritative version check or strongly consistent mechanism rather than relying exclusively on asynchronous Pub/Sub.

## **7. React – Real-time permission updates**

The backend can notify the browser using WebSockets or Server-Sent Events.

Example event:

```json
{
  "type": "AUTHORIZATION_CHANGED",
  "authorizationVersion": 6
}
```

React listens:

```javascript
useEffect(() => {
  const socket = new WebSocket(
    "wss://api.example.com/auth-events"
  );

  socket.onmessage = async (event) => {
    const message = JSON.parse(event.data);

    if (message.type === "AUTHORIZATION_CHANGED") {
      await refreshAuthorizationContext();
    }
  };

  return () => socket.close();
}, []);
```

The event should identify the affected session or user securely, and the server must authenticate and authorize the WebSocket connection.

Do not send sensitive permission data unnecessarily through the notification.

## **8. React refreshes its permission state**

After receiving the notification, React requests the latest authorization context.

```javascript
const refreshAuthorizationContext = async () => {
  const response = await api.get("/auth/me");

  setAuthState((previous) => ({
    ...previous,
    user: response.data.user,
    permissions: response.data.permissions,
    authorizationVersion:
      response.data.authorizationVersion,
  }));
};
```

The UI automatically updates:

```javascript
{permissions.includes("users:update") && (
  <button onClick={updateUser}>
    Update User
  </button>
)}
```

The Manager-only button disappears after the updated permission state is received.

However, hiding the button is only a user-experience improvement. The backend still enforces the permission independently.

## **9. What if the WebSocket notification is missed?**

This is an important senior-level consideration.

Real-time notifications are not guaranteed delivery.

I would use multiple safeguards:

- Validate authorization on every protected backend request.
- Refresh authorization context when the API reports `AUTHORIZATION_CHANGED`.
- Revalidate when the browser tab becomes active.
- Periodically refresh the authorization context where appropriate.
- Reconnect WebSockets and fetch the latest authorization context after reconnecting.

Therefore, even if React continues displaying an outdated button, the backend rejects the unauthorized operation.

## **10. Complete architecture**

**Administrator changes Manager → Viewer**

**MongoDB transaction**

Update role + increment authorizationVersion

**Cache invalidation + authorization event**

**Backend**\
Reject stale authorization and enforce current permissions.

**React**\
Receive notification and refresh permissions.

User remains logged in as Viewer

## **11. Important banking-level consideration: In-flight requests**

There is one more issue.

Suppose the user starts a sensitive operation while still a Manager, and an administrator revokes that permission before the operation commits.

Checking permissions only when the HTTP request first arrives may not be sufficient.

For sensitive operations, authorization must be validated at the transaction's commit boundary, or coordinated with revocation using an appropriate locking/versioning strategy.

For example, a financial transfer should not commit using an authorization decision that became invalid before its commit point.

## **Interview-ready conclusion**

"I would use authorization versioning to detect stale JWT authorization context. Every role or permission change increments the user's authorization version. Backend middleware validates that version and retrieves current permissions rather than trusting old JWT claims.

I would combine this with Redis cache invalidation and WebSocket notifications so React can refresh its permission state immediately. If a notification is missed, backend validation still protects the API. The user remains authenticated, but their newly restricted permissions take effect."

