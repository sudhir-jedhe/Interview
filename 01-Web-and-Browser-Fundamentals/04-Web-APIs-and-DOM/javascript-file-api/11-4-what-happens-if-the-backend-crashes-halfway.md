# **4. What happens if the backend crashes halfway through finalization?**

This is a classic distributed transaction and recovery problem.

Consider:

```plaintext
1. All chunks uploaded
2. Backend starts finalization
3. Backend creates output file
4. Backend crashes
5. Client retries finalization
```

Without recovery mechanisms, you could end up with:

- Incomplete output files.
- Duplicate output files.
- Missing chunks.
- Sessions stuck in `finalizing`.
- Inconsistent database records.

### **Solution: durable finalization workflow**

Do not keep finalization state only in application memory.

Persist it in the database.

```typescript
interface FinalizationJob {
  id: string;
  sessionId: string;
  status: "pending" | "processing" | "completed" | "failed";
  attempts: number;
}
```

Use a durable job queue.

```plaintext
Upload API
    |
    v
Database
    |
    v
Finalization Job
    |
    v
Message Queue
    |
    v
Worker
    |
    v
Object Storage
```

### **Recovery workflow**

1. Mark the upload as `finalizing`.
2. Create a durable finalization job.
3. Worker claims the job.
4. Worker assembles or completes the object.
5. Worker verifies its checksum.
6. Worker updates the session to `completed`.
7. If the worker crashes, the job becomes eligible for retry.

### **Use temporary output and atomic publication**

For filesystem-based assembly:

```plaintext
uploads/
  session-123/
    chunks/
      0
      1
      2
    output.tmp
    output.final
```

The worker should:

- Write to a temporary file.
- Flush and close the file.
- Verify the final checksum.
- Atomically rename it to its final destination when supported by the storage filesystem.
- Persist the completed state.

For object storage, use its multipart completion operation and durable object metadata instead of assuming filesystem rename semantics.

### **What if the worker crashes after creating the final object but before updating the database?**

This is an important edge case.

On retry, the worker checks whether the deterministic output object already exists and whether its metadata/checksum matches the expected upload.

If it matches, the worker can safely complete the database transition instead of creating another output.

**Senior-level point:** Exactly-once execution is difficult in distributed systems. Design the workflow for at-least-once execution with idempotent operations.

