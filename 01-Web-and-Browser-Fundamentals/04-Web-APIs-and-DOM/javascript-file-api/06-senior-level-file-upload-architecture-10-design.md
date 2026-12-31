# **Senior-level file upload architecture: 10 design decisions**

These questions test whether you understand more than the upload API itself. A senior developer should be able to explain concurrency, idempotency, failure recovery, resource management, and distributed-system behavior.

## **1. Why choose three concurrent workers instead of uploading every file simultaneously?**

**Answer:** To control resource consumption and avoid overwhelming the browser, network, and backend.

Imagine a user selects 100 files.

If all 100 upload simultaneously:

- Too many HTTP connections may be opened.
- Network bandwidth gets divided across requests.
- The backend may experience high memory and CPU pressure.
- Retries can amplify server load.
- The browser may become less responsive.

Instead, use a worker pool with a concurrency limit of three.

```typescript
async function runWorkerPool<T>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<void>,
) {
  let nextIndex = 0;

  async function runWorker() {
    while (true) {
      const index = nextIndex++;

      if (index >= items.length) return;

      await worker(items[index]);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () =>
      runWorker(),
    ),
  );
}
```

**Why three?**

Three is a configurable starting point, not a universal optimum. The ideal value depends on network conditions, chunk size, server capacity, and upload workload.

**Senior-level follow-up:** Would you use the same concurrency limit for every user?

Not necessarily. You could use adaptive concurrency based on observed throughput, server throttling, and retry rates.

## **2. Why are upload jobs identified by UUID instead of filename?**

**Answer:** Because filenames are not unique identifiers.

Consider:

```plaintext
invoice.pdf
invoice.pdf
invoice.pdf
```

These could be three different files selected by the user.

A filename can also change, and two users can upload files with identical names.

Generate a unique identifier for every upload job:

```typescript
interface UploadJob {
  id: string;
  file: File;
  status: UploadStatus;
  progress: number;
}

const job: UploadJob = {
  id: crypto.randomUUID(),
  file,
  status: "queued",
  progress: 0,
};
```

Use the UUID to:

- Identify the job in React state.
- Track its AbortController.
- Associate progress updates.
- Prevent stale responses from updating another job.
- Connect the job to its server-side upload session.

Keep the original filename as file metadata.

**Important distinction:**

| Identifier    | Purpose                                  |
| ------------- | ---------------------------------------- |
| Job UUID      | Identifies a client upload job           |
| Session UUID  | Identifies a server upload session       |
| Chunk index   | Identifies a chunk within a session      |
| File checksum | Helps verify file identity and integrity |

A UUID identifies a job; it does not prove that the file contents are valid.

## **3. How do you prevent two workers from uploading the same chunk?**

**Answer:** Assign each chunk exactly once through an atomic scheduling mechanism.

In the current architecture, each worker processes one file at a time, and chunks within that file are uploaded sequentially.

For example:

```plaintext
File A
  Worker 1
    Chunk 0 → Chunk 1 → Chunk 2

File B
  Worker 2
    Chunk 0 → Chunk 1 → Chunk 2

File C
  Worker 3
    Chunk 0 → Chunk 1 → Chunk 2
```

This prevents two workers from processing the same file simultaneously within that scheduler.

However, if you introduce parallel chunk uploads, use an atomic chunk allocator:

```typescript
let nextChunkIndex = 0;

function claimNextChunk(totalChunks: number) {
  if (nextChunkIndex >= totalChunks) {
    return null;
  }

  return nextChunkIndex++;
}
```

For multiple tabs or backend instances, client-side allocation is insufficient.

The server should enforce idempotency using:

```plaintext
(sessionId, chunkIndex)
```

A database uniqueness constraint can prevent duplicate chunk records:

```sql
CREATE UNIQUE INDEX unique_upload_chunk
ON upload_chunks(session_id, chunk_index);
```

**Senior-level point:** Scheduling prevents duplicate work inside one client. Server-side idempotency protects against duplicate requests from retries, multiple tabs, and network uncertainty.

## **4. What happens when the server saves a chunk but the response is lost?**

This is one of the most important distributed-systems scenarios.

Consider:

```plaintext
Client                  Server
  |                        |
  |---- Upload chunk 4 --->|
  |                        |
  |                 Save chunk 4
  |                        |
  |<--- Response lost -----X
  |                        |
  |---- Retry chunk 4 ---->|
```

The client cannot know whether the first request succeeded.

**Solution: Make chunk uploads idempotent.**

The client sends:

```http
PUT /uploads/session-123/chunks/4
Idempotency-Key: session-123:4
```

The server checks whether chunk 4 already exists.

```typescript
async function saveChunk(sessionId: string, chunkIndex: number, data: Buffer) {
  const existing = await findChunk(sessionId, chunkIndex);

  if (existing) {
    return {
      status: "already-uploaded",
      chunkIndex,
    };
  }

  await persistChunkAtomically(sessionId, chunkIndex, data);

  return {
    status: "uploaded",
    chunkIndex,
  };
}
```

This is illustrative pseudocode: the existence check and insertion must be atomic, not separate unprotected operations.

The client can also request the server's uploaded-chunk list:

```http
GET /uploads/session-123/status
```

Example response:

```json
{
  "uploadedChunks": [0, 1, 2, 4, 5],
  "missingChunks": [3, 6, 7]
}
```

The client resumes only missing chunks.

**Key interview statement:** Never assume a timeout means the server did not process the request.

## **5. How do you distinguish a cancelled request from a failed request?**

**Answer:** Treat cancellation as an intentional state transition, not as an ordinary network failure.

For example:

```typescript
type UploadStatus =
  | "queued"
  | "uploading"
  | "completed"
  | "failed"
  | "cancelled";
```

With `AbortController`:

```typescript
const controller = new AbortController();

try {
  await fetch("/api/upload", {
    method: "POST",
    body: formData,
    signal: controller.signal,
  });
} catch (error) {
  if (error instanceof DOMException && error.name === "AbortError") {
    setStatus("cancelled");
  } else {
    setStatus("failed");
  }
}
```

In a production implementation, also check whether the job was intentionally cancelled, because other code paths may throw errors during cancellation.

| Situation                     | Result                               |
| ----------------------------- | ------------------------------------ |
| User clicks Cancel            | Cancelled                            |
| Network connection drops      | Failed or retrying                   |
| Server returns HTTP 500       | Failed or retrying                   |
| Server returns HTTP 413       | Failed; reduce upload size or reject |
| Upload completes successfully | Completed                            |

**Important:** Aborting the browser request does not guarantee that the server stopped processing it.

Send a separate, authenticated cancellation request to clean up the server-side session when appropriate.

## **6. What happens when a React component unmounts?**

The component must clean up active resources.

Potential problems include:

- Active network requests continuing unnecessarily.
- Progress callbacks updating obsolete UI.
- Event listeners remaining registered.
- Object URLs remaining in memory.
- Uploads continuing even though their owner no longer exists.

Example:

```typescript
useEffect(() => {
  return () => {
    controllers.current.forEach((controller) => {
      controller.abort();
    });

    controllers.current.clear();
  };
}, []);
```

For object URLs:

```typescript
useEffect(() => {
  const url = URL.createObjectURL(file);

  setPreviewUrl(url);

  return () => {
    URL.revokeObjectURL(url);
  };
}, [file]);
```

**Architecture consideration:**

If uploads must continue while navigating between pages, don't tie upload execution to a page component.

Instead, use an application-level upload manager:

```plaintext
Application
   |
   +-- UploadProvider
          |
          +-- Upload Queue
          +-- Worker Pool
          +-- Abort Controllers
          +-- Progress Store
   |
   +-- Dashboard
   +-- File Upload Page
   +-- Other Pages
```

Unmounting the upload page should not cancel a job owned by the application-level manager.

## **7. How would you support uploads across browser refreshes?**

**Answer:** Persist upload metadata and recover the server session after refresh.

A robust flow:

1. Generate a server-side upload session UUID.
2. Store session metadata in IndexedDB.
3. Persist file metadata, chunk size, and upload status.
4. After refresh, retrieve unfinished sessions.
5. Ask the server which chunks were successfully saved.
6. Verify that the selected file matches the original file.
7. Upload only missing chunks.

Example metadata:

```typescript
interface PersistedUpload {
  sessionId: string;
  fileName: string;
  fileSize: number;
  lastModified: number;
  chunkSize: number;
  uploadedChunks: number[];
  status: "uploading" | "paused";
}
```

**Important limitation:** Persisting metadata does not automatically preserve access to the original file after refresh.

The user may need to select the original file again. Browser-supported file handles can improve this experience, but require feature detection and appropriate permission handling.

Never trust local metadata as proof that a chunk exists. Ask the server.

## **8. How would you handle a 10 GB video?**

A 10 GB file requires a streaming, resumable upload architecture.

I would avoid loading the complete file into browser memory or server memory.

**Recommended architecture:**

**React upload manager**

File selection, validation, progress, cancellation

**Chunking engine**

Blob.slice() · checksum · bounded concurrency

**Upload API / signed upload authorization**

Session management · authorization · resume

**Object storage**

Multipart upload · durable chunk storage

**Finalization and processing**

Integrity verification · virus scanning · video processing

For example, with 10 MB chunks:

\\[ \frac{10 \times 1024\text{ MB}}{10\text{ MB}} =1024\text{ chunks} \\]

Use:

- Multipart upload to object storage.
- Bounded chunk concurrency.
- Per-chunk retry with exponential backoff and jitter.
- Server-side session expiration.
- Checksum validation.
- Cancellation and cleanup.
- Background processing after upload completion.

For very large files, object-storage multipart upload is generally preferable to assembling the entire file in an Express process.

**Senior-level point:** Uploading a file and processing a video are separate workloads. Video transcoding should happen asynchronously through a job queue.

## **9. How would you implement upload progress across multiple chunks?**

Progress should represent bytes successfully accepted by the server, not merely bytes sent by the browser.

For each file:

\\[ Progress = \frac{UploadedBytes}{TotalFileBytes}\times100 \\]

Example:

```typescript
interface ChunkProgress {
  index: number;
  size: number;
  confirmed: boolean;
  inFlightBytes: number;
}
```

Calculate confirmed progress:

```typescript
function calculateProgress(chunks: ChunkProgress[], totalSize: number) {
  const confirmedBytes = chunks.reduce(
    (total, chunk) => total + (chunk.confirmed ? chunk.size : 0),
    0,
  );

  return totalSize === 0 ? 100 : Math.round((confirmedBytes / totalSize) * 100);
}
```

For smooth progress, track bytes currently being transmitted using `XMLHttpRequest.upload.onprogress`.

```typescript
xhr.upload.onprogress = (event) => {
  if (event.lengthComputable) {
    onProgress(event.loaded, event.total);
  }
};
```

Combine confirmed and in-flight bytes:

\\[ Progress = \frac{ ConfirmedBytes + InFlightBytes }{ TotalFileBytes }\times100 \\]

When a chunk fails, remove its in-flight contribution. When a chunk is confirmed by the server, move its bytes into confirmed progress.

For multiple files, maintain two progress levels:

```plaintext
File A: 80%
File B: 45%
File C: 100%

Overall progress:
(total confirmed and current in-flight bytes)
/
(total bytes across all files)
```

Don't calculate overall progress by simply averaging file percentages. A 1 MB file and a 5 GB file should not have equal weight.

## **10. How would you make the upload service work across multiple backend instances?**

This is a distributed architecture problem.

Suppose your load balancer distributes requests like this:

```plaintext
                 Load Balancer
                 /     |      \
                /      |       \
             API 1   API 2    API 3
                \      |       /
                 Shared Storage
```

If upload session information exists only in API 1's local memory, API 2 may not know about the session.

**Solution: Move shared state outside individual backend instances.**

| Component         | Responsibility                                  |
| ----------------- | ----------------------------------------------- |
| Load balancer     | Distributes requests                            |
| Backend instances | Stateless API processing                        |
| Redis or database | Session metadata and coordination               |
| Object storage    | Durable chunk data                              |
| Queue             | Asynchronous processing                         |
| Worker service    | Scanning, merging where applicable, transcoding |

Example session metadata:

```typescript
interface UploadSession {
  id: string;
  userId: string;
  fileName: string;
  fileSize: number;
  totalChunks: number;
  uploadedChunks: number[];
  status: "active" | "completed" | "cancelled";
  expiresAt: number;
}
```

**Important distributed-system considerations:**

1. **Shared session state:** All instances must access the same upload metadata.
2. **Idempotency:** Duplicate chunk requests must not corrupt data.
3. **Atomic updates:** Use database transactions or conditional writes.
4. **Distributed coordination:** Use atomic storage operations, leases, or locks when multiple instances can finalize the same session.
5. **Durable storage:** Store chunks in shared object storage, not local instance disks.
6. **Authentication:** Every session must be associated with an authorized user.
7. **Expiration:** Clean up abandoned sessions.
8. **Retry safety:** Make finalization idempotent too.

For example, a unique database constraint:

```sql
CREATE TABLE upload_chunks (
  session_id UUID NOT NULL,
  chunk_index INTEGER NOT NULL,
  object_key TEXT NOT NULL,
  checksum TEXT NOT NULL,

  PRIMARY KEY (session_id, chunk_index)
);
```

The primary key prevents two instances from creating separate records for the same chunk.

### **Important design decision: avoid relying on distributed locks unnecessarily**

If object storage provides safe multipart-upload operations and your database can enforce uniqueness and conditional state transitions, you may not need a separate Redis lock for every chunk.

Use distributed locks only where coordination cannot be achieved through atomic storage operations.

