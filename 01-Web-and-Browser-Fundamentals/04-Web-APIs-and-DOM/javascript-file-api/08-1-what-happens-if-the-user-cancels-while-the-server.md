# **1. What happens if the user cancels while the server is finalizing the upload?**

This is a race condition between two operations:

- Client requests cancellation.
- Server is assembling chunks or completing multipart upload.

You should not allow both operations to modify the upload state independently.

### **Recommended solution: state machine**

Define explicit server-side states:

```typescript
type UploadStatus =
  | "created"
  | "uploading"
  | "finalizing"
  | "completed"
  | "cancelling"
  | "cancelled"
  | "failed";
```

State transitions:

**UPLOADING**

**FINALIZING**

COMPLETED

**CANCELLING**

CANCELLED

The server should use atomic conditional updates.

For example:

```sql
UPDATE upload_sessions
SET status = 'cancelling'
WHERE id = $1
  AND user_id = $2
  AND status IN ('created', 'uploading');
```

If the update affects zero rows, the session may already be finalizing, completed, or cancelled.

### **What if finalization has already started?**

You need a clearly defined cancellation policy.

**Option A: Finalization wins**

Once the server enters `finalizing`, cancellation is rejected. The client receives the current state and displays that completion is underway.

**Option B: Cancellation can win**

Allow cancellation to set a cancellation request flag. The finalizer periodically checks that flag and stops at a safe checkpoint.

For large files, I prefer Option B when finalization is long-running and the storage system supports safe cancellation.

Never delete chunks while a finalizer is reading them.

**Interview answer:**

"I use atomic state transitions and define which operation wins. Cancellation is not simply an AbortController call because the server may already be processing the upload."

