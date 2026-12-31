# **JavaScript File API — 15 Senior-Level Interview Questions and Answers**

These questions cover browser internals, React implementation, upload architecture, concurrency, security, and real-world edge cases.

Let's use one practical example throughout: **a document and image upload system where users can upload multiple files, including large files, with progress, cancellation, retries, and resumability.**

## **1. What is the difference between File and Blob?**

Both represent immutable raw binary data, but they serve different purposes.

- `Blob` represents binary data.
- `File` extends `Blob` and represents a file, usually selected from the user's device.

```javascript
const blob = new Blob(["Hello World"], { type: "text/plain" });

console.log(blob.size);
console.log(blob.type);

const file = new File(["Hello World"], "hello.txt", { type: "text/plain" });

console.log(file.name); // hello.txt
console.log(file.size);
console.log(file.type);
console.log(file.lastModified);
```

Inheritance:

```plaintext
          Blob
            |
           File
```

You can use Blob methods on a File:

```javascript
const file = new File(["Hello JavaScript"], "test.txt");

const chunk = file.slice(0, 5);

console.log(await chunk.text()); // Hello
```

| Blob                       | File                                           |
| -------------------------- | ---------------------------------------------- |
| Binary data container      | File representation                            |
| Has `size` and `type`      | Has `size`, `type`, `name`, `lastModified`     |
| Can be created from data   | Can be created or obtained from file selection |
| Used for binary processing | Used for file handling and uploads             |

**Interview answer:** Every File is a Blob, but not every Blob is a File.

## **2. What is FileList, and why do we convert it into an array?**

`FileList` is a browser-provided collection of files selected through an input or drag-and-drop operation.

```html
<input type="file" multiple />
```

```javascript
const input = document.querySelector("input");

input.addEventListener("change", () => {
  const files = input.files;

  console.log(files.length);
  console.log(files[0].name);
});
```

FileList is array-like, but it is not a normal array.

Convert it:

```javascript
const files = Array.from(input.files ?? []);

const pdfFiles = files.filter((file) => file.type === "application/pdf");
```

Why convert?

- Use `map()`, `filter()`, and `reduce()`.
- Easier validation.
- Easier integration with React state.
- Easier sorting and grouping.
- Easier queue management.

**Senior-level detail:** Avoid mutating the original FileList. Keep a separate application-level collection of upload jobs, because FileList represents the current browser selection, not your complete upload lifecycle.

## **3. How does FileReader work internally?**

`FileReader` asynchronously reads a Blob or File and exposes the result through events.

Example:

```javascript
const reader = new FileReader();

reader.onload = () => {
  console.log(reader.result);
};

reader.onerror = () => {
  console.error(reader.error);
};

reader.onprogress = (event) => {
  if (event.lengthComputable) {
    console.log((event.loaded / event.total) * 100);
  }
};

reader.readAsText(file);
```

### **Lifecycle**

**Create FileReader**

**Call readAsText / readAsDataURL / readAsArrayBuffer**

**LOADING state**

**load**

Success

**error**

Failure

**abort**

Cancelled

Reader states:

```javascript
FileReader.EMPTY; // 0
FileReader.LOADING; // 1
FileReader.DONE; // 2
```

Internally, the browser reads the underlying binary data asynchronously and dispatches events when reading progresses or completes. The exact implementation is browser-dependent.

Important distinction:

`FileReader` reads local file data. It does not upload files to a server.

For a large file, avoid reading the entire file as Base64 unnecessarily. You can use `Blob.slice()` to process smaller sections.

## **4. Difference between readAsDataURL() and createObjectURL()**

Both can be used to preview an image, but they work differently.

### **Method A: readAsDataURL**

```javascript
const reader = new FileReader();

reader.onload = () => {
  image.src = reader.result;
};

reader.readAsDataURL(file);
```

Produces something similar to:

```plaintext
data:image/png;base64,iVBORw0KGgo...
```

The file data is encoded into a Base64 data URL.

### **Method B: createObjectURL**

```javascript
const imageUrl = URL.createObjectURL(file);

image.src = imageUrl;
```

Produces something similar to:

```plaintext
blob:https://example.com/...
```

This creates a temporary URL referring to the Blob.

| Feature             | readAsDataURL                 | createObjectURL             |
| ------------------- | ----------------------------- | --------------------------- |
| Output              | Base64 data URL               | Blob URL                    |
| Base64 encoding     | Yes                           | No                          |
| Reading operation   | Asynchronous                  | URL creation is synchronous |
| Large image preview | More memory overhead          | Generally more efficient    |
| Cleanup             | Release references            | Revoke URL                  |
| Best use            | When encoded data is required | Local previews              |

**Senior interview answer:** For a normal image preview, I generally prefer `createObjectURL()` because it avoids Base64 encoding overhead.

## **5. Why should we call URL.revokeObjectURL()?**

`URL.createObjectURL()` creates a temporary URL that references a Blob or File.

The browser keeps the underlying object available while the URL remains active.

```javascript
const url = URL.createObjectURL(file);

console.log(url);

URL.revokeObjectURL(url);
```

Why revoke?

- Releases the browser's object URL reference.
- Helps avoid unnecessary memory retention.
- Important when handling many large images.
- Prevents accumulating unused object URLs.

### **React implementation**

```typescript
import { useEffect, useState } from "react";

function ImagePreview({ file }: { file: File }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);

    setUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  if (!url) return null;

  return <img src={url} alt={file.name} width={200} />;
}
```

**Important edge case:** Don't revoke the URL immediately after assigning it to an image. Keep it available while the preview needs it.

## **6. How do you upload a 2 GB file?**

For a 2 GB file, I would avoid reading the complete file into memory or sending it as one ordinary multipart request.

I would use **chunked uploads**.

Divide the file into smaller pieces, such as 5 MB chunks.

```javascript
const CHUNK_SIZE = 5 * 1024 * 1024;

function getChunks(file) {
  const chunks = [];

  for (let start = 0; start < file.size; start += CHUNK_SIZE) {
    const end = Math.min(start + CHUNK_SIZE, file.size);

    chunks.push({
      start,
      end,
      blob: file.slice(start, end),
    });
  }

  return chunks;
}
```

For a 2 GB file using 5 MiB chunks:

Illustrative chunking strategy

**2 GB file**

Chunked upload

**Part 1**

5 MiB

**Part 2**

5 MiB

**Part 3**

5 MiB

**Part 4**

5 MiB

**Part 5**

5 MiB

**Part 6**

5 MiB

**Part 7**

5 MiB

**Part 8**

5 MiB

Illustration of the first eight chunks; the full file contains many more.

### **Upload architecture**

```plaintext
React Application
       |
       v
Select 2 GB file
       |
       v
Create upload session
       |
       v
Split into chunks
       |
       v
Upload chunks
       |
       +---- Retry failed chunk
       |
       v
Verify uploaded chunks
       |
       v
Complete upload
       |
       v
Server assembles / finalizes file
```

Example request structure:

```javascript
async function uploadChunk({ uploadId, chunk, index, signal }) {
  const formData = new FormData();

  formData.append("chunk", chunk);
  formData.append("index", String(index));

  const response = await fetch(`/api/uploads/${uploadId}/chunks/${index}`, {
    method: "PUT",
    body: formData,
    signal,
  });

  if (!response.ok) {
    throw new Error(`Chunk ${index} failed`);
  }

  return response.json();
}
```

### **Important production considerations**

1. Don't load the entire file into a JavaScript buffer.
2. Use a bounded concurrency pool.
3. Retry individual failed chunks.
4. Persist upload session information.
5. Verify chunk integrity.
6. Resume only missing chunks.
7. Finalize the file on the server.
8. Enforce user authorization and storage limits.

For cloud storage, multipart upload services such as Amazon S3 Multipart Upload can handle this architecture without requiring your application server to assemble every chunk itself.

## **7. How would you implement resumable uploads?**

Resumable upload means the user can continue uploading from the point where the previous upload stopped, instead of starting again.

### **Step 1: Create an upload session**

```http
POST /api/uploads/init
```

Request:

```json
{
  "fileName": "video.mp4",
  "fileSize": 2000000000,
  "contentType": "video/mp4"
}
```

Response:

```json
{
  "uploadId": "upload-123",
  "chunkSize": 5242880
}
```

### **Step 2: Upload chunks**

```http
PUT /api/uploads/upload-123/chunks/0
PUT /api/uploads/upload-123/chunks/1
PUT /api/uploads/upload-123/chunks/2
```

Each chunk has an index and can be retried independently.

### **Step 3: Ask the server which chunks exist**

```http
GET /api/uploads/upload-123/status
```

Response:

```json
{
  "uploadedChunks": [0, 1, 2, 5, 6]
}
```

### **Step 4: Upload missing chunks**

```javascript
const uploadedChunks = new Set([0, 1, 2, 5, 6]);

const missingChunks = chunks.filter((_, index) => !uploadedChunks.has(index));
```

### **Step 5: Finalize**

```http
POST /api/uploads/upload-123/complete
```

The backend verifies all chunks and completes the upload.

### **How does it survive browser refresh?**

Persist metadata such as:

```javascript
const uploadMetadata = {
  uploadId: "upload-123",
  fileName: "video.mp4",
  fileSize: 2000000000,
  lastModified: 1730000000000,
  chunkSize: 5242880,
};
```

Store this metadata in IndexedDB or another appropriate persistence mechanism.

The browser's File object itself cannot simply be serialized into localStorage. After a refresh, the user may need to select the original file again, and the application should verify that it matches the original upload.

**Senior-level edge cases:**

- User selects a different file with the same name.
- Server has received a chunk, but the response was lost.
- Upload session expires.
- Chunk hashes do not match.
- Two browser tabs resume the same upload.
- User loses network connectivity during finalization.

Use a stable file fingerprint or server-verified checksum, idempotent chunk operations, and session expiration handling.

## **8. How do you prevent duplicate uploads?**

Duplicate uploads can happen when:

- A user double-clicks Upload.
- The same file is selected multiple times.
- A network retry sends the same chunk again.
- Two browser tabs upload the same file.

I would implement protection at multiple levels.

### **Level 1: Disable repeated submission**

```typescript
const [uploading, setUploading] = useState(false);

async function handleUpload(file: File) {
  if (uploading) return;

  setUploading(true);

  try {
    await uploadFile(file);
  } finally {
    setUploading(false);
  }
}
```

### **Level 2: Track active uploads**

```javascript
const activeUploads = new Set();

async function uploadOnce(file) {
  const key = `${file.name}-${file.size}-${file.lastModified}`;

  if (activeUploads.has(key)) {
    return;
  }

  activeUploads.add(key);

  try {
    return await uploadFile(file);
  } finally {
    activeUploads.delete(key);
  }
}
```

### **Level 3: Server-side idempotency**

Send an idempotency key:

```http
POST /api/uploads
Idempotency-Key: unique-upload-operation-id
```

The backend should ensure repeated requests with the same key do not create multiple upload sessions or duplicate finalization operations.

**Important:** Filename + size + lastModified is only a heuristic, not a reliable content identity. For stronger duplicate detection, use a content checksum or server-side file fingerprint.

## **9. How do you implement upload cancellation?**

Use `AbortController` with Fetch.

```javascript
const controller = new AbortController();

async function uploadFile(file) {
  const formData = new FormData();

  formData.append("file", file);

  try {
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Upload cancelled");
      return;
    }

    throw error;
  }
}

// Cancel
controller.abort();
```

### **React implementation**

```typescript
import { useRef, useState } from "react";

function UploadButton({ file }: { file: File }) {
  const controllerRef = useRef<AbortController | null>(
    null
  );

  const [status, setStatus] = useState("idle");

  async function startUpload() {
    const controller = new AbortController();

    controllerRef.current = controller;
    setStatus("uploading");

    try {
      const formData = new FormData();

      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      setStatus("success");
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        setStatus("cancelled");
      } else {
        setStatus("error");
      }
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null;
      }
    }
  }

  return (
    <>
      <button
        onClick={startUpload}
        disabled={status === "uploading"}
      >
        Upload
      </button>

      <button
        onClick={() => controllerRef.current?.abort()}
        disabled={status !== "uploading"}
      >
        Cancel
      </button>

      <p>{status}</p>
    </>
  );
}
```

**Important:** Cancelling the HTTP request doesn't necessarily delete data already received by the server. For chunked uploads, implement a separate server-side abort or cleanup operation.

## **10. Why is client-side file validation insufficient?**

Client-side validation can be bypassed.

For example, a user can modify JavaScript, send requests directly, or change the file input.

Consider:

```javascript
function validateFile(file) {
  return file.type === "image/png";
}
```

This is not secure because `file.type` is not proof that the content is actually a PNG image.

### **Example: malicious file**

A file could be named:

```plaintext
malicious.png
```

But its actual content may not be a valid PNG.

### **Backend validation**

The server should validate:

| Validation                   | Purpose                                    |
| ---------------------------- | ------------------------------------------ |
| Extension                    | Basic filename restriction                 |
| MIME type                    | Check declared content type                |
| File signature / magic bytes | Identify actual format                     |
| File size                    | Prevent oversized uploads                  |
| Content parsing              | Validate file structure                    |
| Authorization                | Check whether user can upload              |
| Storage path                 | Prevent path traversal                     |
| Malware scanning             | Detect malicious content where appropriate |

Other security practices:

- Generate server-side filenames.
- Store uploads outside executable web directories.
- Prevent unauthorized file access.
- Apply rate limits.
- Use malware scanning where appropriate.
- Avoid trusting filenames supplied by users.
- Use safe content-disposition and content-type headers when serving files.

**Interview answer:** Client-side validation improves user experience. Server-side validation enforces security. Both are necessary, but only the server can be trusted to enforce upload rules.

## **11. How do you implement drag-and-drop uploads?**

Use the browser's Drag and Drop API.

Important events:

- `dragenter`
- `dragover`
- `dragleave`
- `drop`

Example:

```typescript
import { useState } from "react";

export default function DropZone() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  function handleDrop(
    event: React.DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    setDragging(false);

    const droppedFiles = Array.from(
      event.dataTransfer.files
    );

    setFiles((previous) => [
      ...previous,
      ...droppedFiles,
    ]);
  }

  return (
    <div
      onDragOver={(event) => event.preventDefault()}
      onDragEnter={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(
          event.relatedTarget as Node | null
        )) {
          setDragging(false);
        }
      }}
      onDrop={handleDrop}
      style={{
        border: "2px dashed gray",
        padding: 40,
        background: dragging ? "#e5e7eb" : "white",
      }}
    >
      <p>Drag files here or select files</p>

      <input
        type="file"
        multiple
        onChange={(event) => {
          setFiles((previous) => [
            ...previous,
            ...Array.from(event.target.files ?? []),
          ]);

          event.target.value = "";
        }}
      />

      {files.map((file, index) => (
        <p key={`${file.name}-${index}`}>
          {file.name}
        </p>
      ))}
    </div>
  );
}
```

### **Important edge cases**

1. Always call `preventDefault()` on `dragover` to allow dropping.
2. Handle nested elements when detecting `dragleave`.
3. Validate dropped files just like selected files.
4. Handle empty or unsupported drops.
5. Support keyboard-accessible file selection.
6. Do not assume every dragged item is a file.

For production, use a stable ID instead of an array index for file identity.

## **12. How would you limit concurrent uploads to three?**

Imagine a user selects 100 files.

Starting all 100 uploads simultaneously can cause:

- Network congestion.
- High memory usage.
- Server overload.
- Browser resource contention.
- More difficult error handling.

Use a concurrency pool.

### **Implementation**

```javascript
async function uploadWithConcurrency(files, uploadFn, limit = 3) {
  const results = new Array(files.length);

  let nextIndex = 0;

  async function worker() {
    while (true) {
      const index = nextIndex++;

      if (index >= files.length) {
        return;
      }

      try {
        results[index] = {
          status: "fulfilled",
          value: await uploadFn(files[index]),
        };
      } catch (error) {
        results[index] = {
          status: "rejected",
          reason: error,
        };
      }
    }
  }

  const workerCount = Math.min(limit, files.length);

  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return results;
}
```

Usage:

```javascript
const results = await uploadWithConcurrency(files, uploadFile, 3);

console.log(results);
```

### **How it works**

Suppose there are eight files:

**Upload queue**

File 1

Running

File 2

Running

File 3

Running

File 4

Queued

File 5

Queued

File 6

Queued

File 7

Queued

File 8

Queued

At most three workers run at the same time. When one finishes, it takes the next queued file.

The workers keep taking jobs until the queue is empty.

**Senior-level follow-up:** How do you implement pause, resume, retry, and cancellation?

I would maintain a job state for each file:

```typescript
type UploadStatus =
  | "queued"
  | "uploading"
  | "paused"
  | "success"
  | "failed"
  | "cancelled";

type UploadJob = {
  id: string;
  file: File;
  status: UploadStatus;
  progress: number;
  retryCount: number;
};
```

The scheduler should only start eligible jobs, enforce the concurrency limit, and release a worker whenever a job completes, fails, or is cancelled.

## **13. How would you prevent stale upload results from updating React state?**

This is a common React race condition.

Example:

1. User starts uploading File A.
2. User cancels File A.
3. User selects File B.
4. File A's old request completes.
5. The old result incorrectly updates File B's UI.

A useful solution is to give every upload job a unique ID and check it before applying the result.

### **Example**

```typescript
import { useRef, useState } from "react";

type UploadResult = {
  jobId: string;
  status: string;
};

function UploadManager() {
  const activeJobId = useRef<string | null>(null);

  const [result, setResult] =
    useState<UploadResult | null>(null);

  async function startUpload(file: File) {
    const jobId = crypto.randomUUID();

    activeJobId.current = jobId;

    try {
      const formData = new FormData();

      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();

      if (activeJobId.current !== jobId) {
        return;
      }

      setResult({
        jobId,
        status: data.message,
      });
    } catch (error) {
      if (activeJobId.current !== jobId) {
        return;
      }

      setResult({
        jobId,
        status: "failed",
      });
    }
  }

  return (
    <div>
      <button
        onClick={() => {
          activeJobId.current = null;
        }}
      >
        Invalidate current job
      </button>

      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
```

This demonstrates stale-result prevention, but it does not cancel the underlying network request.

For production:

- Maintain an `AbortController` per job.
- Use unique IDs for every job.
- Track status independently for each file.
- Ignore results belonging to removed or replaced jobs.
- Clean up active requests on unmount.
- Keep server-side upload session state independent from React component state.

**Important:** If the application supports multiple simultaneous uploads, don't use one global `activeJobId`. Maintain a map keyed by job ID.

## **14. How do you calculate upload progress?**

With Fetch, traditional upload progress events are not exposed through its standard API.

For upload progress events, use `XMLHttpRequest`:

```javascript
function uploadWithProgress(file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    const formData = new FormData();

    formData.append("file", file);

    xhr.open("POST", "/api/upload");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentage = (event.loaded / event.total) * 100;

        onProgress(percentage);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.response);
      } else {
        reject(new Error("Upload failed"));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error"));
    };

    xhr.onabort = () => {
      reject(new Error("Upload cancelled"));
    };

    xhr.send(formData);
  });
}
```

Usage:

```javascript
uploadWithProgress(file, (progress) => {
  console.log(`${progress.toFixed(1)}%`);
});
```

### **Progress formula**

\\[ \text{Progress} = \frac{\text{loaded}}{\text{total}} \times 100 \\]

Example:

- Total upload size: 100 MB.
- Uploaded bytes: 40 MB.

\\[ \frac{40}{100} \times 100 = 40\\% \\]

### **Chunked upload progress**

For multiple chunks, calculate overall progress using bytes, not simply the number of completed chunks.

\\[ \text{Progress} = \frac{\sum \text{uploaded bytes}}{\text{file size}} \times 100 \\]

Example:

```javascript
function calculateProgress(uploadedBytes, totalBytes) {
  if (totalBytes === 0) return 0;

  return Math.min(100, (uploadedBytes / totalBytes) * 100);
}
```

If a chunk is retried, don't count its previously failed attempt as completed bytes. Track the latest confirmed progress for each chunk.

**Interview detail:** Upload progress measures bytes sent from the client. It does not necessarily mean the server has validated, stored, or finalized the file.

## **15. How would you support multiple file types securely?**

Suppose your application supports:

- Images: PNG, JPEG, WebP.
- Documents: PDF, DOCX.
- Spreadsheets: XLSX, CSV.
- Videos: MP4.

I would implement a file-type configuration rather than scattering validation conditions throughout the application.

### **Step 1: Define supported file types**

```typescript
const FILE_CONFIG = {
  image: {
    mimeTypes: ["image/png", "image/jpeg", "image/webp"],
    maxSize: 5 * 1024 * 1024,
  },

  document: {
    mimeTypes: [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
    maxSize: 20 * 1024 * 1024,
  },

  spreadsheet: {
    mimeTypes: [
      "text/csv",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ],
    maxSize: 10 * 1024 * 1024,
  },

  video: {
    mimeTypes: ["video/mp4"],
    maxSize: 500 * 1024 * 1024,
  },
};
```

### **Step 2: Validate files**

```typescript
type FileCategory = keyof typeof FILE_CONFIG;

function validateFile(file: File, category: FileCategory): string | null {
  const config = FILE_CONFIG[category];

  if (!config.mimeTypes.includes(file.type)) {
    return "Unsupported file format";
  }

  if (file.size > config.maxSize) {
    return "File size exceeds the allowed limit";
  }

  return null;
}
```

### **Step 3: Create category-specific inputs**

```typescript
function DocumentUpload() {
  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const error = validateFile(file, "document");

    if (error) {
      alert(error);
      return;
    }

    console.log("Valid document:", file.name);
  }

  return (
    <input
      type="file"
      accept=".pdf,.docx"
      onChange={handleChange}
    />
  );
}
```

### **Step 4: Validate on the backend**

The backend must independently verify:

1. Actual file signature and content.
2. Allowed formats.
3. Maximum file size.
4. User permissions.
5. Filename and storage path safety.
6. Malware scanning requirements.
7. Safe download and preview behavior.

For example, a PDF upload should not be trusted just because its extension is `.pdf` or its browser MIME type is `application/pdf`.

