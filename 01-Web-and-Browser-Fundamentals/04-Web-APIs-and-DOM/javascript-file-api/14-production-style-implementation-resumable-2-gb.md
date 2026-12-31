# **Production-style implementation: resumable 2 GB video upload**

We'll build this around **React + TypeScript, Node.js + Express, PostgreSQL, Redis/BullMQ, and S3-compatible object storage**.

The important architectural decision is that upload state must not live inside a Node.js instance. That allows backend instance 2 to resume a session created through backend instance 1.

## **1. Architecture**

**React + TypeScript**

File selection · Resume · Progress · SHA-256

**Load Balancer**

Routes requests to any API instance

**API instance 1**

**API instance 2**

**PostgreSQL**

Ownership, session state, jobs

**S3 storage**

Multipart upload parts

**Redis + BullMQ**

Durable finalization job delivery

**Finalization worker**

Complete multipart upload · Verify · Publish result

### **Upload configuration**

For this example:

| Setting                        | Value               |
| ------------------------------ | ------------------- |
| Maximum file size              | 2 GB                |
| Chunk size                     | 8 MiB               |
| Approximate chunk count        | 256                 |
| Minimum S3 non-final part size | 5 MiB               |
| Upload concurrency             | 3                   |
| Retry policy                   | Exponential backoff |
| Session state                  | PostgreSQL          |
| Chunk storage                  | S3 multipart upload |

The browser sends chunks directly to object storage using short-lived presigned URLs. The API controls authorization and session state.

This avoids routing 2 GB of traffic through Express memory.

## **2. Database schema**

We need three important tables:

- `upload_sessions`: upload ownership and lifecycle.
- `upload_parts`: expected chunk checksums and part metadata.
- `upload_processing`: one logical processing job per upload.

```sql
CREATE TABLE upload_sessions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,

  file_name TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  file_sha256 TEXT NOT NULL,

  chunk_size INTEGER NOT NULL,
  total_parts INTEGER NOT NULL,

  s3_upload_id TEXT NOT NULL,
  object_key TEXT NOT NULL,

  status TEXT NOT NULL CHECK (
    status IN (
      'uploading',
      'finalizing',
      'completed',
      'failed',
      'cancelled'
    )
  ),

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE upload_parts (
  session_id UUID NOT NULL REFERENCES upload_sessions(id),
  part_number INTEGER NOT NULL,
  expected_sha256 TEXT NOT NULL,

  PRIMARY KEY (session_id, part_number)
);

CREATE TABLE upload_processing (
  upload_id UUID PRIMARY KEY REFERENCES upload_sessions(id),

  status TEXT NOT NULL CHECK (
    status IN ('pending', 'processing', 'completed', 'failed')
  ),

  attempts INTEGER DEFAULT 0,
  lease_until TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE outbox_events (
  id UUID PRIMARY KEY,
  event_type TEXT NOT NULL,
  aggregate_id UUID NOT NULL,
  payload JSONB NOT NULL,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

The unique keys matter:

- A session belongs to one user.
- A part number can be registered only once per session.
- An upload can have only one logical processing record.
- An outbox event has a stable identifier.

For production, add indexes for user/session lookups and cleanup queries, plus database constraints for valid part counts and file sizes.

## **3. Backend: shared storage and authorization**

Install the main dependencies:

```bash
npm install express pg bullmq ioredis \
  @aws-sdk/client-s3 \
  @aws-sdk/s3-request-presigner
```

Assume authentication middleware has already verified the user's access token and populated `req.user.id`.

Every session operation must use both the session ID and authenticated user ID.

```typescript
async function getOwnedSession(sessionId: string, userId: string) {
  const result = await db.query(
    `SELECT *
     FROM upload_sessions
     WHERE id = $1 AND user_id = $2`,
    [sessionId, userId],
  );

  // Do not reveal whether another user's session exists.
  if (!result.rowCount) {
    throw new Error("UPLOAD_NOT_FOUND");
  }

  return result.rows[0];
}
```

### **Create the upload session**

The client calculates the expected whole-file SHA-256 and sends it when creating the session. The server stores it as an integrity expectation, then independently verifies the completed object later.

```typescript
import { randomUUID } from "node:crypto";
import { CreateMultipartUploadCommand, S3Client } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
});

const CHUNK_SIZE = 8 * 1024 * 1024;
const MAX_FILE_SIZE = 2 * 1024 * 1024 * 1024;

app.post("/uploads", authenticate, async (req, res) => {
  const { fileName, fileSize, fileSha256 } = req.body;

  if (
    !Number.isSafeInteger(fileSize) ||
    fileSize <= 0 ||
    fileSize > MAX_FILE_SIZE ||
    !/^[a-f0-9]{64}$/i.test(fileSha256)
  ) {
    return res.status(400).json({
      error: "Invalid upload metadata",
    });
  }

  const sessionId = randomUUID();
  const totalParts = Math.ceil(fileSize / CHUNK_SIZE);
  const objectKey = `private-uploads/${req.user.id}/${sessionId}`;

  const multipart = await s3.send(
    new CreateMultipartUploadCommand({
      Bucket: process.env.UPLOAD_BUCKET!,
      Key: objectKey,
      ContentType: "application/octet-stream",
      Metadata: {
        uploadSessionId: sessionId,
      },
      ChecksumAlgorithm: "SHA256",
    }),
  );

  await db.query(
    `INSERT INTO upload_sessions (
      id, user_id, file_name, file_size,
      file_sha256, chunk_size, total_parts,
      s3_upload_id, object_key, status
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'uploading')`,
    [
      sessionId,
      req.user.id,
      fileName,
      fileSize,
      fileSha256.toLowerCase(),
      CHUNK_SIZE,
      totalParts,
      multipart.UploadId,
      objectKey,
    ],
  );

  res.status(201).json({
    sessionId,
    chunkSize: CHUNK_SIZE,
    totalParts,
  });
});
```

In a real implementation, protect against a database failure after S3 creates the multipart session: abort the orphaned S3 multipart upload or have a periodic cleanup process discover expired orphan uploads.

Also validate and sanitize the display filename. Never use the supplied filename as the storage key.

### **Register a chunk and generate its upload URL**

The API checks that the requested part belongs to the session and registers its expected checksum.

```typescript
import { UploadPartCommand } from "@aws-sdk/client-s3";

import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

app.post(
  "/uploads/:id/parts/:partNumber/url",
  authenticate,
  async (req, res) => {
    const session = await getOwnedSession(req.params.id, req.user.id);

    if (session.status !== "uploading") {
      return res.status(409).json({
        error: "Upload is not accepting parts",
      });
    }

    const partNumber = Number(req.params.partNumber);
    const checksum = String(req.body.sha256).toLowerCase();

    if (
      !Number.isInteger(partNumber) ||
      partNumber < 1 ||
      partNumber > session.total_parts ||
      !/^[a-f0-9]{64}$/.test(checksum)
    ) {
      return res.status(400).json({
        error: "Invalid part",
      });
    }

    await db.query(
      `INSERT INTO upload_parts (
        session_id, part_number, expected_sha256
      )
      VALUES ($1, $2, $3)
      ON CONFLICT (session_id, part_number)
      DO UPDATE SET expected_sha256 =
        CASE
          WHEN upload_parts.expected_sha256 = EXCLUDED.expected_sha256
          THEN upload_parts.expected_sha256
          ELSE NULL
        END`,
      [session.id, partNumber, checksum],
    );

    const registered = await db.query(
      `SELECT expected_sha256
       FROM upload_parts
       WHERE session_id = $1 AND part_number = $2`,
      [session.id, partNumber],
    );

    if (registered.rows[0]?.expected_sha256 !== checksum) {
      return res.status(409).json({
        error: "Part checksum conflicts with previous upload",
      });
    }

    const command = new UploadPartCommand({
      Bucket: process.env.UPLOAD_BUCKET!,
      Key: session.object_key,
      UploadId: session.s3_upload_id,
      PartNumber: partNumber,
      ChecksumSHA256: Buffer.from(checksum, "hex").toString("base64"),
    });

    const url = await getSignedUrl(s3, command, {
      expiresIn: 300,
    });

    res.json({ url });
  },
);
```

The important property is that a part number cannot silently change its expected checksum after registration.

In production, perform the insert-or-compare as a proper transaction or conditional SQL operation. Avoid the illustrative `NULL` conflict update above if the column is `NOT NULL`; use a transaction that locks the existing row and rejects a different checksum.

The presigned URL must require the checksum header used when signing. The browser must send that exact header with its `PUT` request.

## **4. Server-authoritative missing-chunk detection**

This is what makes the refresh and backend-instance switch work.

Do not trust the browser's saved list of uploaded chunks.

Ask S3 which parts it actually persisted.

```typescript
import { ListPartsCommand } from "@aws-sdk/client-s3";

app.get("/uploads/:id/status", authenticate, async (req, res) => {
  const session = await getOwnedSession(req.params.id, req.user.id);

  if (session.status === "completed") {
    return res.json({
      status: "completed",
      missingParts: [],
    });
  }

  const uploaded = new Set<number>();
  let marker: number | undefined;

  do {
    const result = await s3.send(
      new ListPartsCommand({
        Bucket: process.env.UPLOAD_BUCKET!,
        Key: session.object_key,
        UploadId: session.s3_upload_id,
        PartNumberMarker: marker,
      }),
    );

    for (const part of result.Parts ?? []) {
      if (part.PartNumber) {
        uploaded.add(part.PartNumber);
      }
    }

    marker = result.IsTruncated ? result.NextPartNumberMarker : undefined;
  } while (marker !== undefined);

  const missingParts = Array.from(
    { length: session.total_parts },
    (_, index) => index + 1,
  ).filter((part) => !uploaded.has(part));

  res.json({
    status: session.status,
    uploadedParts: [...uploaded],
    missingParts,
  });
});
```

Before finalization, additionally verify every uploaded part against its registered expected checksum. S3's `ListParts` response provides the part checksums when checksum support is configured.

**Important:** S3 multipart parts are numbered from 1, not 0. The browser may use zero-based array indexes internally, but convert them consistently at the API boundary.

## **5. Finalization: durable job creation**

The API should not assemble a 2 GB file in an Express request handler.

Instead:

1. Confirm all parts exist.
2. Atomically change the session to `finalizing`.
3. Create a processing record.
4. Insert an outbox event in the same database transaction.
5. Let a publisher enqueue the job.

The transaction is the critical part:

```typescript
await db.query("BEGIN");

try {
  const sessionResult = await db.query(
    `SELECT *
     FROM upload_sessions
     WHERE id = $1 AND user_id = $2
     FOR UPDATE`,
    [sessionId, req.user.id],
  );

  if (!sessionResult.rowCount) {
    throw new Error("UPLOAD_NOT_FOUND");
  }

  const session = sessionResult.rows[0];

  if (session.status === "completed") {
    await db.query("COMMIT");

    return res.json({ status: "completed" });
  }

  if (session.status !== "uploading") {
    throw new Error("INVALID_UPLOAD_STATE");
  }

  // Perform the authoritative S3 ListParts check
  // before entering this transaction, then recheck
  // session state under this row lock.

  await db.query(
    `UPDATE upload_sessions
     SET status = 'finalizing', updated_at = NOW()
     WHERE id = $1`,
    [sessionId],
  );

  await db.query(
    `INSERT INTO upload_processing (upload_id, status)
     VALUES ($1, 'pending')
     ON CONFLICT (upload_id) DO NOTHING`,
    [sessionId],
  );

  await db.query(
    `INSERT INTO outbox_events (
      id, event_type, aggregate_id, payload
    )
    VALUES ($1, 'UPLOAD_FINALIZE', $2, $3)
    ON CONFLICT (id) DO NOTHING`,
    [randomUUID(), sessionId, JSON.stringify({ sessionId })],
  );

  await db.query("COMMIT");

  res.json({ status: "finalizing" });
} catch (error) {
  await db.query("ROLLBACK");
  throw error;
}
```

For a production implementation, do the S3 part verification immediately before the state transition and prevent new part registrations once finalization begins. The row lock and state check ensure that a concurrent finalization request cannot create a second logical job.

An outbox publisher reads unpublished events, adds them to BullMQ, and marks them published. If it crashes after publishing but before marking the event, it may publish again. The worker must tolerate duplicates.

## **6. Finalization worker: recover from a crash**

This is the most important part of the implementation.

The worker must handle this sequence safely:

```plaintext
Worker starts
    |
    v
S3 completes multipart upload
    |
    v
Worker crashes
    |
    v
Queue redelivers job
    |
    v
New worker checks final object
    |
    v
Object already exists and is valid
    |
    v
Mark database session completed
```

### **6.1 Claim the processing job**

Use a database lease so a crashed worker does not permanently own the job.

```typescript
async function claimJob(sessionId: string) {
  const result = await db.query(
    `UPDATE upload_processing
     SET status = 'processing',
         attempts = attempts + 1,
         lease_until = NOW() + INTERVAL '5 minutes',
         updated_at = NOW()
     WHERE upload_id = $1
       AND (
         status IN ('pending', 'failed')
         OR (
           status = 'processing'
           AND lease_until < NOW()
         )
       )
     RETURNING upload_id`,
    [sessionId],
  );

  return result.rowCount === 1;
}
```

For long-running work, renew the lease periodically. A worker should also use a heartbeat or fencing token if concurrent stale workers could otherwise modify the same resources.

### **6.2 Complete the multipart upload**

```typescript
import {
  CompleteMultipartUploadCommand,
  HeadObjectCommand,
  ListPartsCommand,
} from "@aws-sdk/client-s3";

async function completeS3Upload(session: any) {
  const head = await s3
    .send(
      new HeadObjectCommand({
        Bucket: process.env.UPLOAD_BUCKET!,
        Key: session.object_key,
      }),
    )
    .catch(() => null);

  // Recovery: a previous worker may have completed S3
  // but crashed before updating PostgreSQL.
  if (head?.Metadata?.uploadsessionid === session.id) {
    return;
  }

  const result = await s3.send(
    new ListPartsCommand({
      Bucket: process.env.UPLOAD_BUCKET!,
      Key: session.object_key,
      UploadId: session.s3_upload_id,
    }),
  );

  const parts = result.Parts ?? [];

  if (parts.length !== session.total_parts) {
    throw new Error("Not all parts are uploaded");
  }

  const orderedParts = parts
    .sort((a, b) => a.PartNumber! - b.PartNumber!)
    .map((part) => ({
      PartNumber: part.PartNumber!,
      ETag: part.ETag!,
      ChecksumSHA256: part.ChecksumSHA256,
    }));

  await s3.send(
    new CompleteMultipartUploadCommand({
      Bucket: process.env.UPLOAD_BUCKET!,
      Key: session.object_key,
      UploadId: session.s3_upload_id,
      MultipartUpload: {
        Parts: orderedParts,
      },
    }),
  );
}
```

This example illustrates the recovery check. Production code must paginate `ListParts`, validate every expected part number and checksum against PostgreSQL, and ensure the completed object's metadata and size are correct.

If `CompleteMultipartUpload` reports that the multipart upload no longer exists, do not immediately mark the job failed. Check `HeadObject` again: a previous attempt may have successfully completed it.

### **6.3 Verify the final file checksum**

After completion, calculate SHA-256 from the actual object bytes.

```typescript
import { GetObjectCommand } from "@aws-sdk/client-s3";

import { createHash } from "node:crypto";

async function verifyFinalObject(session: any) {
  const response = await s3.send(
    new GetObjectCommand({
      Bucket: process.env.UPLOAD_BUCKET!,
      Key: session.object_key,
    }),
  );

  if (!response.Body) {
    throw new Error("Completed object has no body");
  }

  const hash = createHash("sha256");
  let totalBytes = 0;

  for await (const chunk of response.Body as AsyncIterable<Buffer>) {
    hash.update(chunk);
    totalBytes += chunk.length;
  }

  const actualChecksum = hash.digest("hex");

  if (totalBytes !== Number(session.file_size)) {
    throw new Error("Final file size mismatch");
  }

  if (actualChecksum !== session.file_sha256) {
    throw new Error("Final file checksum mismatch");
  }
}
```

This streams the object rather than loading 2 GB into memory.

If verification fails, do not publish the file as completed. Mark it failed for investigation or controlled recovery.

### **6.4 Mark the upload completed**

Only after successful verification:

```typescript
async function markCompleted(sessionId: string) {
  await db.query("BEGIN");

  try {
    await db.query(
      `UPDATE upload_sessions
       SET status = 'completed',
           updated_at = NOW()
       WHERE id = $1
         AND status = 'finalizing'`,
      [sessionId],
    );

    await db.query(
      `UPDATE upload_processing
       SET status = 'completed',
           lease_until = NULL,
           updated_at = NOW()
       WHERE upload_id = $1`,
      [sessionId],
    );

    await db.query("COMMIT");
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  }
}
```

If the worker crashes after verification but before this transaction commits, the queue can redeliver the job. The new worker checks the completed object, verifies it again, and safely completes the database transition.

## **7. BullMQ worker and duplicate event handling**

```typescript
import { Worker } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: null,
});

const worker = new Worker(
  "upload-finalization",
  async (job) => {
    const { sessionId } = job.data;

    const claimed = await claimJob(sessionId);

    if (!claimed) {
      return;
    }

    const result = await db.query(
      `SELECT *
       FROM upload_sessions
       WHERE id = $1`,
      [sessionId],
    );

    const session = result.rows[0];

    if (!session) {
      throw new Error("Upload session not found");
    }

    if (session.status === "completed") {
      return;
    }

    if (session.status !== "finalizing") {
      throw new Error("Invalid finalization state");
    }

    await completeS3Upload(session);
    await verifyFinalObject(session);
    await markCompleted(sessionId);
  },
  {
    connection,
    concurrency: 3,
  },
);

worker.on("failed", (job, error) => {
  console.error("Finalization failed", job?.id, error.message);
});
```

Configure BullMQ retries with exponential backoff and a sensible attempt limit. Also run a recovery scheduler that finds expired processing leases and re-enqueues unfinished jobs.

**Important:** A queue job ID is useful for deduplicating queue entries, but it is not the correctness guarantee. PostgreSQL state transitions, unique constraints, storage checks, and idempotent worker logic provide the actual protection.

For example, enqueue with a stable job ID:

```typescript
await queue.add(
  "finalize-upload",
  { sessionId },
  {
    jobId: `finalize-${sessionId}`,
    attempts: 5,
    backoff: {
      type: "exponential",
      delay: 2000,
    },
    removeOnComplete: false,
  },
);
```

The outbox publisher should use this same deterministic ID.

## **8. React: resume after browser refresh**

The browser persists the session ID and file metadata, not the file's bytes.

```typescript
interface SavedUpload {
  sessionId: string;
  fileName: string;
  fileSize: number;
  lastModified: number;
}

function saveUpload(upload: SavedUpload) {
  localStorage.setItem(`upload:${upload.sessionId}`, JSON.stringify(upload));
}
```

After refresh:

```typescript
async function resumeUpload(sessionId: string, selectedFile: File) {
  const response = await fetch(`/uploads/${sessionId}/status`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve upload status");
  }

  const serverStatus = await response.json();

  if (serverStatus.status === "completed") {
    return { completed: true };
  }

  // Compare selected file against saved metadata,
  // then verify the server session's expected file size.
  // A matching filename alone is not sufficient.

  return {
    completed: false,
    missingParts: serverStatus.missingParts,
  };
}
```

For the actual resume:

1. User reselects the original video if browser file access was not retained.
2. Client checks its saved metadata against the selected file.
3. Client requests the server's status.
4. Server checks S3's multipart parts.
5. Client hashes and uploads only missing chunks.
6. Client requests finalization.

The client must not assume that a locally saved `uploadedChunks` array is accurate.

## **9. Test the five requirements**

Use these test scenarios before considering the implementation complete.

**Implementation test checklist**

0/5 passed

**1. Session ownership**

Create a session as User A, then request its status as User B. Expect HTTP 404.

**2. Server-authoritative resume**

Upload 80% of parts, refresh, and resume through another API instance. Only missing parts should be uploaded.

**3. Chunk integrity**

Send a part with a checksum that does not match its bytes. Reject it.

**4. Finalization recovery**

Crash the worker after S3 completion but before the database update. Redelivery should detect the existing object and finish the database transition.

**5. Duplicate processing**

Deliver the same finalization event multiple times. Only one logical processing record and one completed upload should exist.

Reset checklist

## **10. Expected behavior in the interview scenario**

1. **Initial upload**

   User uploads 2 GB. S3 stores 80% of its parts. PostgreSQL stores the session and expected checksums.

2. **Browser refresh**

   React restores the session ID. The user reselects the file if necessary.

3. **Another API instance**

   Instance 2 authenticates the user, verifies session ownership, and queries S3 for the actual uploaded parts.

4. **Resume**

   The browser uploads only missing parts, using the same S3 multipart session.

5. **Finalization**

   The API creates a durable finalization job through the outbox.

6. **Worker crash**

   S3 may already contain the completed object. A replacement worker checks for that object instead of blindly completing the multipart session again.

7. **Queue redelivery**

   The replacement worker verifies the object checksum and size, then performs an idempotent database transition. Duplicate events cannot create a second logical processing record.

**The five principles to explain confidently:**

1. Authorization is checked on every server request.
2. Object storage, not browser memory, determines which chunks exist.
3. SHA-256 validates the actual received bytes.
4. Durable state and recovery checks handle worker crashes.
5. At-least-once delivery plus idempotent processing prevents duplicate effects.

One important production addition: configure an S3 lifecycle rule to abort incomplete multipart uploads after an appropriate retention period, and run a cleanup job for expired database sessions. This prevents abandoned uploads from consuming storage indefinitely.

