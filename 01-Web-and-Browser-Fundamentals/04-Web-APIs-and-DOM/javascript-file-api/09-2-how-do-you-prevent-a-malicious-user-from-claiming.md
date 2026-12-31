# **2. How do you prevent a malicious user from claiming another user's upload session?**

Never trust a session UUID as authorization.

UUIDs are identifiers, not security credentials.

For example:

```http
GET /uploads/session-123/status
```

A malicious user might obtain another user's session ID and attempt to access it.

### **Solution: ownership validation**

Store the authenticated user's ID with every session.

```typescript
interface UploadSession {
  id: string;
  userId: string;
  fileName: string;
  fileSize: number;
  status: UploadStatus;
}
```

When accessing a session:

```typescript
async function getAuthorizedSession(
  sessionId: string,
  authenticatedUserId: string,
) {
  const session = await db.uploadSession.findFirst({
    where: {
      id: sessionId,
      userId: authenticatedUserId,
    },
  });

  if (!session) {
    throw new Error("Upload session not found");
  }

  return session;
}
```

This ensures the session belongs to the authenticated user.

### **Additional security layers**

| Security measure          | Purpose                             |
| ------------------------- | ----------------------------------- |
| Authentication            | Identify the user                   |
| Authorization             | Verify session ownership            |
| HTTPS                     | Protect data in transit             |
| UUID                      | Make identifiers difficult to guess |
| Rate limiting             | Prevent abuse                       |
| File-size quota           | Prevent storage exhaustion          |
| Signed upload URLs        | Restrict object-storage operations  |
| Short-lived credentials   | Limit exposure                      |
| File signature validation | Detect mismatched content types     |
| Malware scanning          | Detect malicious files              |

Example Express middleware:

```typescript
async function authorizeUpload(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const session = await db.uploadSession.findFirst({
      where: {
        id: req.params.sessionId,
        userId: req.user.id,
      },
    });

    if (!session) {
      return res.sendStatus(404);
    }

    req.uploadSession = session;
    next();
  } catch {
    next(new Error("Authorization check failed"));
  }
}
```

`req.user` must come from verified authentication middleware, never from a user ID supplied in the request body.

**Senior-level point:** Return a generic 404 for nonexistent or unauthorized sessions when appropriate, so attackers cannot easily enumerate valid session IDs.

