# **5. How do you guarantee that a completed upload is not processed twice?**

Suppose an uploaded video needs transcoding.

The finalization worker completes the upload and publishes an event:

```json
{
  "event": "UPLOAD_COMPLETED",
  "uploadId": "session-123"
}
```

The queue might deliver this event more than once.

If the worker processes it twice, you could create duplicate transcoding jobs or duplicate database records.

### **Solution: idempotent processing**

Create a unique processing record for each upload.

```sql
CREATE TABLE upload_processing (
  upload_id UUID PRIMARY KEY,
  status VARCHAR(30) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

Before processing:

```sql
INSERT INTO upload_processing (
  upload_id,
  status
)
VALUES (
  $1,
  'processing'
)
ON CONFLICT (upload_id)
DO NOTHING;
```

If the insert succeeds, the worker claims the processing operation.

If it does not, another worker has already created the record.

However, a primary key alone is not a complete processing solution: you also need a recoverable state machine and safe worker claiming.

### **Recommended processing lifecycle**

```plaintext
PENDING
   |
   v
PROCESSING
   |
   +----> COMPLETED
   |
   +----> FAILED
```

A worker can claim a pending or recoverable job using a database transaction:

```sql
UPDATE upload_processing
SET status = 'processing',
    attempts = attempts + 1
WHERE upload_id = $1
  AND status IN ('pending', 'failed')
RETURNING upload_id;
```

For production, add a lease or processing timeout so a crashed worker does not permanently hold the job.

### **Use the transactional outbox pattern**

There is another subtle problem:

```plaintext
1. Database says upload completed.
2. Backend crashes before publishing the event.
```

Now the upload is completed, but video processing never starts.

The transactional outbox solves this.

Within the same database transaction:

```sql
BEGIN;

UPDATE upload_sessions
SET status = 'completed'
WHERE id = $1;

INSERT INTO outbox_events (
  event_id,
  event_type,
  aggregate_id,
  payload
)
VALUES (
  $2,
  'UPLOAD_COMPLETED',
  $1,
  $3
);

COMMIT;
```

A separate publisher reads the outbox and publishes events to the queue.

If it crashes after publishing but before marking the event as published, it may publish again. Therefore, consumers must still be idempotent.

**Senior-level point:** The outbox guarantees reliable event publication when the database transaction succeeds. Consumer-side idempotency handles duplicate delivery.

