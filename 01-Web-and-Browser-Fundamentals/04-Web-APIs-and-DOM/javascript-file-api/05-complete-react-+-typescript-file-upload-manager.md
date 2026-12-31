# **Complete React + TypeScript File Upload Manager**

We'll build this as a practical full-stack project using **React + TypeScript + Vite on the frontend and Node.js + Express on the backend**.

The application will support multiple file uploads, large files, resumability, and reliable upload lifecycle management.

## **1. Features and architecture**

## **File Upload Manager**

**Multiple files**

File picker and drag-and-drop

**Validation**

Type and size checks

**3-worker pool**

Maximum three active jobs

**Progress tracking**

Independent progress per file

**Cancellation**

Cancel active uploads

**Retry and resume**

Retry failed chunks

### **Upload lifecycle**

```plaintext
File Selection
     |
     v
Client Validation
     |
     v
Upload Queue
     |
     v
3 Concurrent Workers
     |
     v
Create / Recover Upload Session
     |
     v
Upload Missing Chunks
     |
     +---- Retry failed chunk
     |
     +---- Cancel upload
     |
     v
Server Verification
     |
     v
Finalize Upload
     |
     v
Completed
```

## **2. Project structure**

```plaintext
file-upload-manager/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DropZone.tsx
│   │   │   ├── UploadItem.tsx
│   │   │   └── UploadList.tsx
│   │   ├── hooks/
│   │   │   └── useUploadManager.ts
│   │   ├── services/
│   │   │   └── uploadApi.ts
│   │   ├── types/
│   │   │   └── upload.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
└── server/
    ├── uploads/
    ├── routes/
    │   └── uploadRoutes.js
    ├── services/
    │   └── uploadService.js
    ├── server.js
    └── package.json
```

## **3. Define upload types**

`client/src/types/upload.ts`

```typescript
export type UploadStatus =
  | "queued"
  | "initializing"
  | "uploading"
  | "finalizing"
  | "success"
  | "failed"
  | "cancelled";

export interface UploadJob {
  id: string;
  file: File;
  status: UploadStatus;
  progress: number;
  uploadedBytes: number;
  error?: string;
  uploadId?: string;
  previewUrl?: string;
  retryCount: number;
}

export interface UploadSession {
  uploadId: string;
  chunkSize: number;
  uploadedChunks: number[];
}
```

Every file has a unique job ID. This is important because two files can have the same filename.

## **4. File validation service**

`client/src/services/fileValidation.ts`

```typescript
const MAX_FILE_SIZE = 2 * 1024 * 1024 * 1024;

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "text/plain",
  "text/csv",
]);

export function validateFile(file: File): string | null {
  if (file.size === 0) {
    return "Empty files are not allowed";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Maximum file size is 2 GB";
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return "Unsupported file type";
  }

  return null;
}
```

This is a user-experience validation layer. The server must independently inspect file contents and enforce its own limits.

## **5. Upload API service**

We use 5 MiB chunks and give every chunk a stable index.

`client/src/services/uploadApi.ts`

```typescript
import type { UploadSession } from "../types/upload";

const API = "/api/uploads";

export const CHUNK_SIZE = 5 * 1024 * 1024;

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function createSession(
  file: File,
  signal: AbortSignal,
): Promise<UploadSession> {
  return request(`${API}/init`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fileName: file.name,
      fileSize: file.size,
      contentType: file.type,
      lastModified: file.lastModified,
      chunkSize: CHUNK_SIZE,
    }),
    signal,
  });
}

export async function getSession(
  uploadId: string,
  signal: AbortSignal,
): Promise<UploadSession> {
  return request(`${API}/${uploadId}/status`, {
    signal,
  });
}

export async function uploadChunk(
  uploadId: string,
  index: number,
  chunk: Blob,
  signal: AbortSignal,
): Promise<void> {
  const formData = new FormData();

  formData.append("chunk", chunk);

  const response = await fetch(`${API}/${uploadId}/chunks/${index}`, {
    method: "PUT",
    body: formData,
    signal,
  });

  if (!response.ok) {
    throw new Error(`Chunk ${index} failed`);
  }
}

export async function completeUpload(uploadId: string, signal: AbortSignal) {
  return request<{ message: string }>(`${API}/${uploadId}/complete`, {
    method: "POST",
    signal,
  });
}

export async function cancelUpload(uploadId: string) {
  const response = await fetch(`${API}/${uploadId}`, { method: "DELETE" });

  if (!response.ok) {
    throw new Error("Unable to cancel upload session");
  }
}
```

The upload session is created once and its status is retrieved when resuming.

## **6. Upload manager hook — concurrency, retries, cancellation**

This is the core of the project.

`client/src/hooks/useUploadManager.ts`

```typescript
import { useCallback, useEffect, useRef, useState } from "react";

import type { UploadJob } from "../types/upload";

import {
  CHUNK_SIZE,
  createSession,
  getSession,
  uploadChunk,
  completeUpload,
  cancelUpload,
} from "../services/uploadApi";

import { validateFile } from "../services/fileValidation";

const MAX_WORKERS = 3;
const MAX_RETRIES = 3;

type SavedSession = {
  uploadId: string;
  fileName: string;
  fileSize: number;
  lastModified: number;
};

function getResumeKey(file: File) {
  return `upload:${file.name}:${file.size}:${file.lastModified}`;
}

export function useUploadManager() {
  const [jobs, setJobs] = useState<UploadJob[]>([]);

  const jobsRef = useRef<UploadJob[]>([]);
  const controllers = useRef(new Map<string, AbortController>());

  const running = useRef(new Set<string>());
  const mounted = useRef(false);
  const pumpRef = useRef<() => void>(() => {});

  const updateJob = useCallback((id: string, patch: Partial<UploadJob>) => {
    if (!mounted.current) return;

    setJobs((previous) => {
      const next = previous.map((job) =>
        job.id === id ? { ...job, ...patch } : job,
      );

      jobsRef.current = next;
      return next;
    });
  }, []);

  const processJob = useCallback(
    async (job: UploadJob) => {
      const controller = new AbortController();
      const { signal } = controller;

      controllers.current.set(job.id, controller);

      try {
        updateJob(job.id, {
          status: "initializing",
          error: undefined,
        });

        const resumeKey = getResumeKey(job.file);

        const saved = localStorage.getItem(resumeKey);

        let session;

        if (saved) {
          const metadata: SavedSession = JSON.parse(saved);

          if (
            metadata.fileName === job.file.name &&
            metadata.fileSize === job.file.size &&
            metadata.lastModified === job.file.lastModified
          ) {
            try {
              session = await getSession(metadata.uploadId, signal);
            } catch {
              localStorage.removeItem(resumeKey);
            }
          }
        }

        if (!session) {
          session = await createSession(job.file, signal);

          const metadata: SavedSession = {
            uploadId: session.uploadId,
            fileName: job.file.name,
            fileSize: job.file.size,
            lastModified: job.file.lastModified,
          };

          localStorage.setItem(resumeKey, JSON.stringify(metadata));
        }

        updateJob(job.id, {
          uploadId: session.uploadId,
          status: "uploading",
        });

        const chunkSize = session.chunkSize || CHUNK_SIZE;

        const totalChunks = Math.ceil(job.file.size / chunkSize);

        const uploaded = new Set<number>(session.uploadedChunks);

        let uploadedBytes = [...uploaded].reduce((total, index) => {
          const start = index * chunkSize;

          return total + Math.min(chunkSize, job.file.size - start);
        }, 0);

        updateJob(job.id, {
          uploadedBytes,
          progress: Math.round((uploadedBytes / job.file.size) * 100),
        });

        for (let index = 0; index < totalChunks; index++) {
          if (signal.aborted) {
            throw new DOMException("Upload cancelled", "AbortError");
          }

          if (uploaded.has(index)) continue;

          const start = index * chunkSize;

          const end = Math.min(start + chunkSize, job.file.size);

          const chunk = job.file.slice(start, end);

          let completed = false;

          for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
            try {
              await uploadChunk(session.uploadId, index, chunk, signal);

              completed = true;
              break;
            } catch (error) {
              if (signal.aborted) throw error;

              if (attempt === MAX_RETRIES) {
                throw error;
              }

              await new Promise((resolve) =>
                setTimeout(resolve, 500 * 2 ** attempt),
              );
            }
          }

          if (completed) {
            uploadedBytes += chunk.size;

            updateJob(job.id, {
              uploadedBytes,
              progress: Math.round((uploadedBytes / job.file.size) * 100),
            });
          }
        }

        updateJob(job.id, {
          status: "finalizing",
        });

        await completeUpload(session.uploadId, signal);

        localStorage.removeItem(resumeKey);

        updateJob(job.id, {
          status: "success",
          progress: 100,
          uploadedBytes: job.file.size,
        });
      } catch (error) {
        if (!mounted.current) return;

        if (error instanceof Error && error.name === "AbortError") {
          updateJob(job.id, {
            status: "cancelled",
          });
        } else {
          updateJob(job.id, {
            status: "failed",
            error: error instanceof Error ? error.message : "Upload failed",
          });
        }
      } finally {
        controllers.current.delete(job.id);
        running.current.delete(job.id);

        if (mounted.current) {
          pumpRef.current();
        }
      }
    },
    [updateJob],
  );

  const pump = useCallback(() => {
    if (!mounted.current) return;

    while (running.current.size < MAX_WORKERS) {
      const next = jobsRef.current.find(
        (job) => job.status === "queued" && !running.current.has(job.id),
      );

      if (!next) break;

      running.current.add(next.id);

      void processJob(next);
    }
  }, [processJob]);

  pumpRef.current = pump;

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;

      controllers.current.forEach((controller) => {
        controller.abort();
      });

      controllers.current.clear();
      running.current.clear();
    };
  }, []);

  const addFiles = useCallback((selectedFiles: File[]) => {
    const newJobs: UploadJob[] = [];

    for (const file of selectedFiles) {
      const error = validateFile(file);

      const id = crypto.randomUUID();

      newJobs.push({
        id,
        file,
        status: error ? "failed" : "queued",
        progress: 0,
        uploadedBytes: 0,
        retryCount: 0,
        error: error ?? undefined,
      });
    }

    setJobs((previous) => {
      const next = [...previous, ...newJobs];

      jobsRef.current = next;
      return next;
    });

    queueMicrotask(() => pumpRef.current());
  }, []);

  const cancel = useCallback(
    (id: string) => {
      const controller = controllers.current.get(id);

      if (controller) {
        controller.abort();
        return;
      }

      updateJob(id, {
        status: "cancelled",
      });
    },
    [updateJob],
  );

  const retry = useCallback(
    (id: string) => {
      const job = jobsRef.current.find((item) => item.id === id);

      if (!job || job.status !== "failed") return;

      updateJob(id, {
        status: "queued",
        error: undefined,
        retryCount: job.retryCount + 1,
      });

      queueMicrotask(() => pumpRef.current());
    },
    [updateJob],
  );

  const remove = useCallback((id: string) => {
    const controller = controllers.current.get(id);

    if (controller) {
      controller.abort();
    }

    setJobs((previous) => {
      const next = previous.filter((job) => job.id !== id);

      jobsRef.current = next;
      return next;
    });
  }, []);

  return {
    jobs,
    addFiles,
    cancel,
    retry,
    remove,
  };
}
```

### **Why this design?**

| Requirement             | Implementation                        |
| ----------------------- | ------------------------------------- |
| Maximum three uploads   | `running` Set and worker scheduler    |
| Unique upload identity  | `crypto.randomUUID()`                 |
| Per-file progress       | State stored in each job              |
| Retry                   | Retry failed chunks up to three times |
| Resume                  | Server status endpoint                |
| Cancellation            | AbortController per job               |
| Unmount cleanup         | Abort all active controllers          |
| Stale result prevention | Job IDs and mounted guard             |
| Memory cleanup          | No full-file Base64 conversion        |

**Important implementation notes:**

- The localStorage resume key is a convenience heuristic, not a secure file identity. The server should verify the file fingerprint or checksum before resuming.
- The example tracks confirmed chunk completion. For smooth within-chunk progress, use `XMLHttpRequest.upload.onprogress` for each chunk and aggregate the latest progress of all chunks.
- A production queue should also support an explicit `paused` state and a server-side abort endpoint.
- The example's `mounted` guard protects React state updates, but server-side session cleanup remains a separate concern.

## **7. Drag-and-drop component**

`client/src/components/DropZone.tsx`

```typescript
import { useState } from "react";

type Props = {
  onFiles: (files: File[]) => void;
};

export function DropZone({ onFiles }: Props) {
  const [dragging, setDragging] = useState(false);

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          setDragging(false);
        }
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);

        onFiles(
          Array.from(event.dataTransfer.files)
        );
      }}
      style={{
        border: "2px dashed #888",
        padding: 30,
        borderRadius: 12,
        textAlign: "center",
        background: dragging ? "#e5e7eb" : "transparent",
      }}
    >
      <p>Drag files here</p>

      <label>
        Or choose files

        <input
          type="file"
          multiple
          onChange={(event) => {
            onFiles(
              Array.from(event.target.files ?? [])
            );

            event.target.value = "";
          }}
        />
      </label>
    </div>
  );
}
```

## **8. Upload item component**

`client/src/components/UploadItem.tsx`

```typescript
import type { UploadJob } from "../types/upload";

type Props = {
  job: UploadJob;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
};

export function UploadItem({
  job,
  onCancel,
  onRetry,
  onRemove,
}: Props) {
  const active = [
    "initializing",
    "uploading",
    "finalizing",
  ].includes(job.status);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 12,
        marginTop: 12,
      }}
    >
      <strong>{job.file.name}</strong>

      <p>
        {(job.file.size / 1024 / 1024).toFixed(2)} MB
        {" · "}
        {job.status}
      </p>

      <progress
        value={job.progress}
        max={100}
        style={{ width: "100%" }}
      />

      <p>{job.progress}%</p>

      {job.error && (
        <p role="alert">{job.error}</p>
      )}

      {active && (
        <button onClick={() => onCancel(job.id)}>
          Cancel
        </button>
      )}

      {job.status === "failed" && (
        <button onClick={() => onRetry(job.id)}>
          Retry
        </button>
      )}

      {[
        "success",
        "failed",
        "cancelled",
      ].includes(job.status) && (
        <button onClick={() => onRemove(job.id)}>
          Remove
        </button>
      )}
    </div>
  );
}
```

## **9. Main application**

`client/src/App.tsx`

```typescript
import { DropZone } from "./components/DropZone";
import { UploadItem } from "./components/UploadItem";
import { useUploadManager } from "./hooks/useUploadManager";

export default function App() {
  const {
    jobs,
    addFiles,
    cancel,
    retry,
    remove,
  } = useUploadManager();

  const completed = jobs.filter(
    (job) => job.status === "success"
  ).length;

  const failed = jobs.filter(
    (job) => job.status === "failed"
  ).length;

  const active = jobs.filter((job) =>
    [
      "initializing",
      "uploading",
      "finalizing",
    ].includes(job.status)
  ).length;

  return (
    <main style={{ maxWidth: 800, margin: "40px auto" }}>
      <h1>File Upload Manager</h1>

      <DropZone onFiles={addFiles} />

      <section>
        <p>Total: {jobs.length}</p>
        <p>Active: {active}</p>
        <p>Completed: {completed}</p>
        <p>Failed: {failed}</p>
      </section>

      {jobs.map((job) => (
        <UploadItem
          key={job.id}
          job={job}
          onCancel={cancel}
          onRetry={retry}
          onRemove={remove}
        />
      ))}
    </main>
  );
}
```

## **10. Node.js + Express backend**

The backend needs to support four operations:

| Endpoint                             | Responsibility                |
| ------------------------------------ | ----------------------------- |
| `POST /api/uploads/init`             | Create upload session         |
| `GET /api/uploads/:id/status`        | Return uploaded chunk indexes |
| `PUT /api/uploads/:id/chunks/:index` | Save a chunk                  |
| `POST /api/uploads/:id/complete`     | Assemble and finalize file    |
| `DELETE /api/uploads/:id`            | Cancel and clean up session   |

Install dependencies:

```bash
cd server

npm init -y

npm install express multer cors
npm install -D nodemon
```

### **Backend implementation**

`server/server.js`

This development implementation persists session metadata and chunk files on disk, so sessions can survive a server restart.

```javascript
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");
const { pipeline } = require("stream/promises");
const { Readable } = require("stream");

const app = express();

app.use(cors());
app.use(express.json());

const ROOT = path.join(__dirname, "uploads");
const CHUNK_SIZE = 5 * 1024 * 1024;
const MAX_SIZE = 2 * 1024 * 1024 * 1024;

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: CHUNK_SIZE,
  },
});

async function ensureDirectory(directory) {
  await fs.mkdir(directory, { recursive: true });
}

function sessionDirectory(id) {
  if (!/^[a-f0-9-]{36}$/i.test(id)) {
    throw new Error("Invalid upload ID");
  }

  return path.join(ROOT, id);
}

async function readSession(id) {
  const directory = sessionDirectory(id);

  const content = await fs.readFile(
    path.join(directory, "metadata.json"),
    "utf8",
  );

  return JSON.parse(content);
}

async function saveSession(session) {
  const directory = sessionDirectory(session.uploadId);

  await fs.writeFile(
    path.join(directory, "metadata.json"),
    JSON.stringify(session, null, 2),
  );
}

function chunkPath(id, index) {
  return path.join(sessionDirectory(id), `chunk-${index}`);
}

// 1. Create session
app.post("/api/uploads/init", async (req, res) => {
  try {
    const { fileName, fileSize, contentType, lastModified } = req.body;

    if (
      typeof fileName !== "string" ||
      typeof fileSize !== "number" ||
      !Number.isSafeInteger(fileSize) ||
      fileSize <= 0 ||
      fileSize > MAX_SIZE
    ) {
      return res.status(400).json({
        message: "Invalid file metadata",
      });
    }

    const uploadId = crypto.randomUUID();

    const session = {
      uploadId,
      fileName: path.basename(fileName),
      fileSize,
      contentType,
      lastModified,
      chunkSize: CHUNK_SIZE,
      uploadedChunks: [],
      status: "uploading",
      createdAt: Date.now(),
    };

    await ensureDirectory(sessionDirectory(uploadId));

    await saveSession(session);

    res.json({
      uploadId,
      chunkSize: CHUNK_SIZE,
      uploadedChunks: [],
    });
  } catch {
    res.status(500).json({
      message: "Could not create upload session",
    });
  }
});

// 2. Get session status
app.get("/api/uploads/:id/status", async (req, res) => {
  try {
    const session = await readSession(req.params.id);

    if (session.status !== "uploading") {
      return res.status(409).json({
        message: "Upload session is not active",
      });
    }

    res.json({
      uploadId: session.uploadId,
      chunkSize: session.chunkSize,
      uploadedChunks: session.uploadedChunks,
    });
  } catch {
    res.status(404).json({
      message: "Upload session not found",
    });
  }
});

// 3. Receive a chunk
app.put(
  "/api/uploads/:id/chunks/:index",
  upload.single("chunk"),
  async (req, res) => {
    try {
      const session = await readSession(req.params.id);

      if (session.status !== "uploading") {
        return res.status(409).json({
          message: "Upload is not active",
        });
      }

      const index = Number(req.params.index);

      const totalChunks = Math.ceil(session.fileSize / session.chunkSize);

      if (!Number.isInteger(index) || index < 0 || index >= totalChunks) {
        return res.status(400).json({
          message: "Invalid chunk index",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "Chunk is required",
        });
      }

      const expectedSize = Math.min(
        session.chunkSize,
        session.fileSize - index * session.chunkSize,
      );

      if (req.file.size !== expectedSize) {
        return res.status(400).json({
          message: "Invalid chunk size",
        });
      }

      // Repeated chunk uploads are idempotent.
      if (!session.uploadedChunks.includes(index)) {
        const destination = chunkPath(req.params.id, index);

        const temporary = `${destination}.tmp`;

        await fs
          .writeFile(temporary, req.file.buffer, { flag: "wx" })
          .catch(async (error) => {
            if (error.code === "EEXIST") {
              await fs.rm(temporary, { force: true });

              await fs.writeFile(temporary, req.file.buffer);

              return;
            }

            throw error;
          });

        await fs.rename(temporary, destination);

        session.uploadedChunks.push(index);

        await saveSession(session);
      }

      res.json({
        success: true,
        index,
      });
    } catch {
      res.status(500).json({
        message: "Chunk upload failed",
      });
    }
  },
);

// 4. Complete upload
app.post("/api/uploads/:id/complete", async (req, res) => {
  try {
    const session = await readSession(req.params.id);

    if (session.status !== "uploading") {
      return res.status(409).json({
        message: "Upload is not active",
      });
    }

    const totalChunks = Math.ceil(session.fileSize / session.chunkSize);

    if (session.uploadedChunks.length !== totalChunks) {
      return res.status(400).json({
        message: "Some chunks are missing",
      });
    }

    session.status = "finalizing";

    await saveSession(session);

    const directory = sessionDirectory(req.params.id);

    const outputPath = path.join(directory, "completed-file");

    const chunks = [];

    for (let index = 0; index < totalChunks; index++) {
      chunks.push(await fs.readFile(chunkPath(req.params.id, index)));
    }

    await fs.writeFile(outputPath, Buffer.concat(chunks));

    session.status = "completed";

    await saveSession(session);

    res.json({
      message: "Upload completed",
      uploadId: session.uploadId,
    });
  } catch {
    res.status(500).json({
      message: "Could not finalize upload",
    });
  }
});

// 5. Cancel upload
app.delete("/api/uploads/:id", async (req, res) => {
  try {
    const directory = sessionDirectory(req.params.id);

    await fs.rm(directory, {
      recursive: true,
      force: true,
    });

    res.json({
      message: "Upload session removed",
    });
  } catch {
    res.status(500).json({
      message: "Could not remove upload",
    });
  }
});

async function start() {
  await ensureDirectory(ROOT);

  app.listen(4000, () => {
    console.log("Upload server running on port 4000");
  });
}

start();
```

Run:

```bash
node server.js
```

Development implementation

The backend above demonstrates the upload protocol, but it is not production-ready for a 2 GB upload. In particular, `Buffer.concat()` and the in-memory chunk buffers can consume substantial RAM, concurrent requests can race while updating metadata, and the example doesn't implement authentication, file-signature inspection, checksums, session ownership, or distributed locking.

For production, use streaming assembly or object-storage multipart uploads, atomic metadata transactions, authenticated sessions, per-user quotas, and server-side content verification.

## **11. Important improvements before production**

| Area                | Production improvement                            |
| ------------------- | ------------------------------------------------- |
| Chunk assembly      | Stream chunks instead of `Buffer.concat()`        |
| Session metadata    | Database or atomic persistent metadata            |
| Concurrent requests | Lock or transaction per upload session            |
| File identity       | SHA-256 or trusted checksum verification          |
| Security            | Authentication and authorization                  |
| Storage             | S3 or equivalent object storage                   |
| Session cleanup     | Expiration and scheduled cleanup                  |
| Cancellation        | Abort multipart session and delete temporary data |
| Retries             | Exponential backoff with jitter                   |
| Progress            | Aggregate confirmed chunk bytes                   |

## **12. Test scenarios**

Use these cases to validate your implementation.

**Implementation test checklist**

0/12 passed

Upload a single 1 MB file

Upload 10 files and verify maximum concurrency is three

Upload a 100 MB file and cancel it halfway

Retry a failed chunk without restarting the file

Refresh the page and resume an upload after selecting the same file

Select two files with identical names

Remove an active upload and verify its result is ignored

Unmount the upload component while requests are active

Try uploading an unsupported file type

Send a duplicate chunk request to the backend

Attempt to finalize an upload with missing chunks

Verify temporary chunks are cleaned after cancellation

Reset checklist

## **13. Senior interview discussion**

Once the project works, prepare to explain these design decisions:

1. Why did you choose three concurrent workers instead of uploading every file simultaneously?
2. Why are upload jobs identified by UUID instead of filename?
3. How do you prevent two workers from uploading the same chunk?
4. What happens when the server saves a chunk but the response is lost?
5. How do you distinguish a cancelled request from a failed request?
6. What happens when a React component unmounts?
7. How would you support uploads across browser refreshes?
8. How would you handle a 10 GB video?
9. How would you implement upload progress across multiple chunks?
10. How would you make the upload service work across multiple backend instances?

**The strongest architectural answer:** Keep the upload queue, job lifecycle, network service, and UI separate. React should display upload state, while the upload service owns chunking, retries, cancellation, and session management. The backend remains responsible for integrity, authorization, storage, and finalization.

That separation makes the application easier to test, scale, and maintain.

