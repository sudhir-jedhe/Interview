# **JavaScript File API — Senior React Interview Guide**

The **File API** allows JavaScript applications to access files selected by users through an HTML file input or drag-and-drop.

In React applications, it is commonly used for:

- Profile image uploads.
- Multiple file uploads.
- PDF and document uploads.
- Image previews.
- File validation.
- Drag-and-drop upload components.
- Upload progress and cancellation.

The File API works with several browser interfaces:

1. `File`
2. `Blob`
3. `FileList`
4. `FileReader`
5. `URL.createObjectURL()`
6. `DataTransfer`
7. `Blob.slice()`

## **1. What is the File object?**

A `File` object represents an individual file selected by the user.

It inherits from `Blob`.

```html
<input type="file" id="fileInput" />
```

```javascript
const input = document.getElementById("fileInput");

input.addEventListener("change", (event) => {
  const file = event.target.files[0];

  console.log(file.name);
  console.log(file.size);
  console.log(file.type);
  console.log(file.lastModified);
});
```

Important properties:

| Property           | Description                    |
| ------------------ | ------------------------------ |
| `name`             | File name                      |
| `size`             | File size in bytes             |
| `type`             | MIME type, such as `image/png` |
| `lastModified`     | Last modified timestamp        |
| `lastModifiedDate` | Deprecated legacy property     |

Example:

```javascript
const file = input.files[0];

console.log(file.name); // photo.png
console.log(file.size); // Size in bytes
console.log(file.type); // image/png
console.log(file.lastModified);
```

## **2. What is FileList?**

`FileList` is an array-like collection of selected files.

```html
<input type="file" id="fileInput" multiple />
```

```javascript
const files = document.getElementById("fileInput").files;

console.log(files.length);

for (const file of files) {
  console.log(file.name);
}
```

Unlike a normal array, `FileList` does not provide all array methods.

Convert it into an array:

```javascript
const fileArray = Array.from(files);

const images = fileArray.filter((file) => file.type.startsWith("image/"));
```

## **3. FileReader API**

`FileReader` reads file contents asynchronously.

It provides different methods depending on the required output.

| Method                 | Output               |
| ---------------------- | -------------------- |
| `readAsText()`         | Text                 |
| `readAsDataURL()`      | Base64 data URL      |
| `readAsArrayBuffer()`  | ArrayBuffer          |
| `readAsBinaryString()` | Legacy method; avoid |

### **Example: Read a text file**

```javascript
const reader = new FileReader();

reader.onload = () => {
  console.log(reader.result);
};

reader.onerror = () => {
  console.error(reader.error);
};

reader.readAsText(file);
```

### **Example: Preview an image**

```javascript
const reader = new FileReader();

reader.onload = () => {
  const image = document.createElement("img");

  image.src = reader.result;

  document.body.appendChild(image);
};

reader.readAsDataURL(file);
```

`readAsDataURL()` creates a data URL containing the file's Base64-encoded content.

## **4. URL.createObjectURL()**

Another way to preview files is using `URL.createObjectURL()`.

```javascript
const imageUrl = URL.createObjectURL(file);

const image = document.createElement("img");

image.src = imageUrl;

document.body.appendChild(image);
```

Release the object URL when it is no longer needed:

```javascript
URL.revokeObjectURL(imageUrl);
```

### **FileReader vs createObjectURL**

| Feature                          | FileReader                       | createObjectURL          |
| -------------------------------- | -------------------------------- | ------------------------ |
| Output                           | Data URL or binary data          | Blob URL                 |
| Reads entire file into JS result | Depends on method; Data URL does | No                       |
| Image preview                    | Yes                              | Yes                      |
| Memory characteristics           | Can create large Base64 strings  | Avoids Base64 conversion |
| Cleanup                          | Release references               | Call revokeObjectURL     |

**Interview tip:** For ordinary image previews, `createObjectURL()` is generally a good choice because it avoids Base64 conversion overhead.

## **5. File validation**

Never trust only the HTML `accept` attribute.

```javascript
<input type="file" accept="image/png,image/jpeg" />
```

Validate files in JavaScript too:

```javascript
function validateFile(file) {
  const allowedTypes = ["image/jpeg", "image/png"];

  const maxSize = 5 * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {
    return "Only JPEG and PNG files are allowed";
  }

  if (file.size > maxSize) {
    return "File is too large";
  }

  return null;
}
```

Important: MIME type and filename extension are not sufficient security checks. The backend must independently validate file contents, enforce size limits, and safely store uploaded files.

## **6. Blob API**

A `Blob` represents immutable raw binary data.

You can create a Blob from text:

```javascript
const blob = new Blob(["Hello JavaScript"], { type: "text/plain" });

console.log(blob.size);
console.log(blob.type);
```

Create a downloadable file:

```javascript
const blob = new Blob(["name,age\nJohn,25"], { type: "text/csv" });

const url = URL.createObjectURL(blob);

const link = document.createElement("a");

link.href = url;
link.download = "users.csv";

link.click();

URL.revokeObjectURL(url);
```

## **7. Blob.slice() — Chunked file processing**

`Blob.slice()` creates a new Blob representing a portion of the original file.

This is useful for large-file processing and resumable upload implementations.

```javascript
const chunkSize = 1024 * 1024;

for (let start = 0; start < file.size; start += chunkSize) {
  const chunk = file.slice(start, start + chunkSize);

  console.log(chunk);
}
```

Each chunk can be uploaded separately.

A production resumable upload needs additional functionality:

- Unique upload ID.
- Chunk index.
- Server-side chunk storage.
- Retry handling.
- Cancellation.
- Final chunk assembly.
- File integrity verification.

## **8. React + TypeScript: Complete file upload component**

This example supports multiple files, validation, image previews, removal, and cleanup of object URLs.

```typescript
import { useEffect, useState } from "react";

type UploadedFile = {
  id: string;
  file: File;
  preview: string;
};

export default function FileUpload() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [error, setError] = useState("");

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selectedFiles = Array.from(
      event.target.files ?? []
    );

    const validFiles: UploadedFile[] = [];

    for (const file of selectedFiles) {
      if (!file.type.startsWith("image/")) {
        setError("Please select image files only.");
        continue;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Maximum file size is 5 MB.");
        continue;
      }

      validFiles.push({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
      });
    }

    setFiles((previous) => [
      ...previous,
      ...validFiles,
    ]);

    // Allow selecting the same file again.
    event.target.value = "";
  }

  function removeFile(id: string) {
    setFiles((previous) => {
      const selected = previous.find(
        (item) => item.id === id
      );

      if (selected) {
        URL.revokeObjectURL(selected.preview);
      }

      return previous.filter((item) => item.id !== id);
    });
  }

  useEffect(() => {
    return () => {
      files.forEach((item) => {
        URL.revokeObjectURL(item.preview);
      });
    };
  }, [files]);

  return (
    <div>
      <h2>Upload Images</h2>

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
      />

      {error && <p role="alert">{error}</p>}

      <div>
        {files.map((item) => (
          <div key={item.id}>
            <img
              src={item.preview}
              alt={item.file.name}
              width={120}
            />

            <p>{item.file.name}</p>

            <button
              type="button"
              onClick={() => removeFile(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
```

One production improvement: instead of revoking URLs inside state updater functions, manage URL cleanup in an effect based on the current file collection. React state updater functions should ideally remain pure.

## **9. Upload files to a Node.js backend**

Use `FormData` to send files through an HTTP request.

### **React frontend**

```typescript
async function uploadFile(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
}
```

Do not manually set the `Content-Type` header for `FormData`. The browser needs to generate the multipart boundary.

### **Node.js Express backend**

Install:

```bash
npm install express multer
```

Implementation:

```javascript
import express from "express";
import multer from "multer";

const app = express();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

app.post("/api/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "File is required",
    });
  }

  res.json({
    message: "Upload received",
    originalName: req.file.originalname,
    size: req.file.size,
  });
});

app.listen(3000);
```

This is a basic demonstration, not a complete secure storage implementation. Production systems should validate file signatures, restrict allowed formats, authenticate users, and store files in controlled storage rather than keeping large uploads in memory.

## **10. Senior-level interview scenarios**

| Scenario                            | Expected approach                                     |
| ----------------------------------- | ----------------------------------------------------- |
| User selects 100 images             | Validate and process in controlled batches            |
| Large PDF upload                    | Chunked upload and resumability                       |
| User cancels upload                 | AbortController and server cleanup                    |
| Image preview consumes memory       | Revoke object URLs                                    |
| Same file selected twice            | Reset input value                                     |
| File has fake extension             | Validate actual content on server                     |
| Upload fails halfway                | Retry failed chunks                                   |
| Multiple uploads run simultaneously | Concurrency pool                                      |
| Component unmounts during upload    | Abort outstanding requests                            |
| Upload progress is required         | XMLHttpRequest or supported upload-progress mechanism |

## **11. Important interview questions**

1. What is the difference between File and Blob?
2. What is FileList, and why do we convert it into an array?
3. How does FileReader work internally?
4. What is the difference between `readAsDataURL()` and `createObjectURL()`?
5. Why should we call `URL.revokeObjectURL()`?
6. How do you upload a 2 GB file?
7. How would you implement resumable uploads?
8. How do you prevent duplicate uploads?
9. How do you implement upload cancellation?
10. Why is client-side file validation insufficient?
11. How do you implement drag-and-drop uploads?
12. How would you limit concurrent uploads to three?
13. How would you prevent stale upload results from updating React state?
14. How do you calculate upload progress?
15. How would you support multiple file types securely?

## **12. Key distinction to remember**

| API                 | Main responsibility                       |
| ------------------- | ----------------------------------------- |
| File                | Represents a selected file                |
| Blob                | Represents binary data                    |
| FileList            | Collection of selected files              |
| FileReader          | Reads file contents                       |
| FormData            | Packages data for HTTP submission         |
| URL.createObjectURL | Creates a temporary URL for a Blob/File   |
| DataTransfer        | Handles drag-and-drop data                |
| AbortController     | Cancels supported asynchronous operations |

**Senior interview takeaway:** A good file-upload solution is more than an input field. It needs validation, controlled concurrency, progress tracking, cancellation, retries, memory cleanup, secure backend validation, and reliable handling of component unmounts.

A useful next project is a complete React + TypeScript file-upload manager with a three-worker upload pool, per-file progress, cancellation, retries, and resumable uploads.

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

# **17. Additional senior-level questions**

These are useful follow-up questions interviewers may ask after the 15 questions.

| Question                                                  | Important concept                                    |
| --------------------------------------------------------- | ---------------------------------------------------- |
| What happens if the network fails during chunk 20?        | Retry and resumability                               |
| How do you prevent two tabs from uploading the same file? | Coordination and server idempotency                  |
| How do you upload 100 files without freezing the UI?      | Worker pool and batching                             |
| How do you resume after browser refresh?                  | IndexedDB and upload sessions                        |
| How do you verify chunk integrity?                        | Checksums and hashing                                |
| How do you handle an expired upload session?              | Session renewal                                      |
| How do you handle partial server failures?                | Retry and recovery                                   |
| How do you cancel all uploads?                            | AbortController registry                             |
| How do you prevent memory leaks?                          | Object URL cleanup and bounded queues                |
| How do you handle a 10 GB video?                          | Multipart upload and streaming-oriented architecture |

# **18. Complete file-upload architecture**

This is how I would design a production-oriented React upload manager.

## **React File Upload Manager**

**File selection**

Input / Drag and Drop

**Validation layer**

Type, size, file identity

**Upload job manager**

Unique IDs, status, retries, cancellation

**Concurrency pool**

**Worker 1**

**Worker 2**

**Worker 3**

Maximum three active uploads

**Upload service**

Chunking, progress, retry, resume

**Backend / Object Storage**

Validation, storage, assembly, finalization

### **Suggested React project structure**

```plaintext
src/
├── components/
│   ├── FileDropZone.tsx
│   ├── FileList.tsx
│   ├── FilePreview.tsx
│   ├── UploadProgress.tsx
│   └── UploadControls.tsx
│
├── hooks/
│   ├── useFileUpload.ts
│   └── useUploadQueue.ts
│
├── services/
│   ├── uploadService.ts
│   ├── chunkService.ts
│   └── fileValidation.ts
│
├── workers/
│   └── uploadWorker.ts
│
├── types/
│   └── upload.types.ts
│
└── App.tsx
```

## **19. Test your understanding**

**File API knowledge check**

0/5 answered

**1. Which API is generally preferable for local image previews?**

FileReader.readAsDataURL()

URL.createObjectURL()

performance.now()

**2. What is the best approach for uploading a 2 GB file?**

Convert the entire file to Base64

Use chunked or multipart upload

Store it in localStorage

**3. What is the purpose of an idempotency key?**

Compress a file

Prevent duplicate server-side operations

Calculate upload progress

**4. How do you limit concurrent uploads to three?**

Promise.all on every file

A worker pool with three workers

Three separate file inputs

**5. Does aborting Fetch guarantee the server deletes a partially received file?**

Yes, always

No, server cleanup is separate

Only for image files

Submit answers

**My recommendation for interview preparation:** Implement the upload manager as one complete React + TypeScript application. Prioritize the three-worker queue, unique job IDs, per-file progress, cancellation, retry, and resumable chunk uploads. Those features demonstrate much stronger senior-level engineering skills than a basic file input component.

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

# **Final senior-level interview summary**

| Question               | Core concept to demonstrate                 |
| ---------------------- | ------------------------------------------- |
| 1. Three workers       | Bounded concurrency                         |
| 2. UUID                | Stable identity                             |
| 3. Duplicate chunks    | Atomic scheduling and idempotency           |
| 4. Lost response       | At-least-once delivery and retry safety     |
| 5. Cancellation        | Explicit lifecycle states                   |
| 6. Component unmount   | Resource cleanup and ownership              |
| 7. Browser refresh     | Persistence and recovery                    |
| 8. 10 GB video         | Streaming and multipart storage             |
| 9. Progress            | Byte-based accounting                       |
| 10. Multiple instances | Stateless services and shared durable state |

## **Five follow-up questions an interviewer may ask**

1. What happens if the user cancels while the server is finalizing the upload?
2. How do you prevent a malicious user from claiming another user's upload session?
3. How do you verify that all chunks belong to the same original file?
4. What happens if the backend crashes halfway through finalization?
5. How do you guarantee that a completed upload is not processed twice?

**The central senior-level principle:** Design uploads around failure recovery, idempotency, resource limits, and durable state—not around the happy path of sending a file successfully.

These five questions go deeper into **distributed systems, upload consistency, security, and transaction management**. They are particularly important when designing a production-ready file-upload service.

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

# **3. How do you verify that all chunks belong to the same original file?**

This is a file-integrity problem.

Imagine a 100 MB file split into ten chunks.

A malicious or buggy client could send:

```plaintext
Chunk 0 → File A
Chunk 1 → File A
Chunk 2 → File B
Chunk 3 → File A
...
```

All chunks might have valid sizes, but the reconstructed file would be corrupted.

### **Solution: checksum validation**

Use cryptographic hashes such as SHA-256.

Maintain a session-level fingerprint and per-chunk checksums.

```typescript
interface ChunkMetadata {
  index: number;
  size: number;
  checksum: string;
}

interface UploadSession {
  id: string;
  expectedFileSize: number;
  expectedFileChecksum: string;
  chunks: ChunkMetadata[];
}
```

When receiving a chunk:

```typescript
import { createHash } from "node:crypto";

function calculateChecksum(buffer: Buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}
```

Verify the received chunk:

```typescript
const actualChecksum = calculateChecksum(chunkBuffer);

if (actualChecksum !== expectedChecksum) {
  throw new Error("Chunk checksum mismatch");
}
```

At finalization:

1. Verify all expected chunk indices exist.
2. Verify every chunk's size.
3. Verify every chunk's checksum.
4. Assemble the chunks in the correct order.
5. Calculate the final file checksum.
6. Compare it against the expected checksum.

```typescript
if (finalChecksum !== session.expectedFileChecksum) {
  throw new Error("Final file integrity check failed");
}
```

### **Important distinction**

A checksum calculated by the client is not proof that the file is safe.

The server must independently calculate hashes from received bytes.

Also, do not assume:

```plaintext
SHA256(chunk1) + SHA256(chunk2)
```

is equal to:

```plaintext
SHA256(originalFile)
```

The final checksum must be calculated from the reconstructed file's actual bytes.

For very large files, use streaming hashing:

```typescript
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";

async function calculateFileChecksum(path: string) {
  const hash = createHash("sha256");

  for await (const chunk of createReadStream(path)) {
    hash.update(chunk);
  }

  return hash.digest("hex");
}
```

This avoids loading the entire file into memory.

**Senior-level point:** A checksum verifies integrity, not authenticity or safety. Use authorization, file-type inspection, and malware scanning separately.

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

# **Putting everything together: production architecture**

**React + TypeScript**

Upload queue · Three workers · Progress · Cancel · Resume

**API Gateway / Load Balancer**

Authentication · Rate limiting · Authorization

**Upload API**

Session management, chunk validation, state transitions

**Database**

Session ownership, chunk records, job states, outbox

**Object Storage**

Durable multipart chunks and completed files

**Durable Queue**

Upload-completed events · Retry · Dead-letter handling

**Background Processing Workers**

Integrity checks · Malware scanning · Video transcoding

## **Interview revision: five critical concepts**

| Problem                           | Production solution                               |
| --------------------------------- | ------------------------------------------------- |
| Cancellation vs finalization race | Atomic state transitions                          |
| Unauthorized session access       | Authentication + ownership checks                 |
| Mixed or corrupted chunks         | Per-chunk and final SHA-256 validation            |
| Backend crash                     | Durable jobs + recoverable finalization           |
| Duplicate processing              | Idempotent consumer + unique constraints + outbox |

## **A practical senior-level challenge**

Try implementing this scenario in your React + TypeScript + Node.js project:

**Scenario:** A user uploads a 2 GB video. The server successfully stores 80% of its chunks. The user refreshes the browser. Another backend instance receives the resume request. During finalization, the worker crashes. The queue later redelivers the completion event.

Your implementation should demonstrate:

1. Session ownership verification.
2. Server-authoritative missing-chunk detection.
3. Checksum verification.
4. Recovery from interrupted finalization.
5. Idempotent processing.

If you can implement and explain this scenario, you're demonstrating real production-level upload architecture rather than just file input handling.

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

# **JavaScript File API and FileReader – Complete Interview Guide**

The **File API** allows JavaScript applications to access files selected by users through an HTML file input or drag-and-drop.

The **FileReader API** allows JavaScript to asynchronously read the contents of those files.

These APIs are important for React applications involving:

- Image uploads and previews.
- PDF and document uploads.
- CSV and Excel processing.
- Large file uploads.
- File validation.
- Drag-and-drop interfaces.
- Resumable uploads.

## **1. What is the File API?**

The File API provides access to files selected by the user.

Example:

```html
<input type="file" id="fileInput" />
```

JavaScript:

```javascript
const input = document.getElementById("fileInput");

input.addEventListener("change", (event) => {
  const file = event.target.files[0];

  console.log(file.name);
  console.log(file.size);
  console.log(file.type);
  console.log(file.lastModified);
});
```

### **Important File properties**

| Property           | Description                 |
| ------------------ | --------------------------- |
| `name`             | File name                   |
| `size`             | File size in bytes          |
| `type`             | MIME type, if known         |
| `lastModified`     | Last modification timestamp |
| `lastModifiedDate` | Deprecated legacy property  |

Example:

```javascript
const file = input.files[0];

console.log({
  name: file.name,
  size: file.size,
  type: file.type,
  lastModified: new Date(file.lastModified),
});
```

## **2. What is the difference between File and Blob?**

This is a frequently asked interview question.

**Blob (Binary Large Object)** represents immutable raw data.

**File** is a specialized Blob that also provides file-related metadata, such as its name and modification time.

**Blob**

Binary data

File extends Blob

**File**

Binary data + name + lastModified

### **Blob example**

```javascript
const blob = new Blob(["Hello World"], { type: "text/plain" });

console.log(blob.size);
console.log(blob.type);
```

### **File example**

```javascript
const file = new File(["Hello World"], "hello.txt", {
  type: "text/plain",
  lastModified: Date.now(),
});

console.log(file.name);
console.log(file.size);
console.log(file.type);
```

**Interview answer:** Every File is a Blob, but not every Blob is a File.

## **3. What is FileList?**

When a user selects multiple files:

```html
<input type="file" id="files" multiple />
```

JavaScript:

```javascript
const input = document.getElementById("files");

input.addEventListener("change", (event) => {
  const files = event.target.files;

  console.log(files);
});
```

`files` returns a `FileList` object.

It is array-like but is not a normal JavaScript Array.

### **Convert FileList into an Array**

```javascript
const files = Array.from(input.files);

files.forEach((file) => {
  console.log(file.name);
});
```

Or:

```javascript
const files = [...input.files];
```

Why convert?

- Use `map()`.
- Use `filter()`.
- Use `reduce()`.
- Use other array methods.
- Integrate more easily with React state.

## **4. What is FileReader?**

`FileReader` reads the contents of a File or Blob asynchronously.

It supports four important reading methods:

| Method                 | Output          | Typical use        |
| ---------------------- | --------------- | ------------------ |
| `readAsText()`         | String          | Text and CSV files |
| `readAsDataURL()`      | Base64 data URL | Image previews     |
| `readAsArrayBuffer()`  | ArrayBuffer     | Binary processing  |
| `readAsBinaryString()` | Binary string   | Deprecated; avoid  |

### **Example: Read text file**

```javascript
function readTextFile(file) {
  const reader = new FileReader();

  reader.onload = () => {
    console.log(reader.result);
  };

  reader.onerror = () => {
    console.error(reader.error);
  };

  reader.readAsText(file);
}
```

### **FileReader lifecycle**

**Create FileReader**

**Start reading**

readAsText / readAsDataURL / readAsArrayBuffer

**Progress events**

Optional progress reporting

load

Success

error

Failure

abort

Cancelled

Important events:

- `loadstart`: reading begins.
- `progress`: reading progress.
- `load`: reading completes successfully.
- `error`: reading fails.
- `abort`: reading is cancelled.
- `loadend`: reading finishes, whether successful, failed, or aborted.

## **5. Difference between readAsDataURL() and URL.createObjectURL()**

This is a very common interview question.

Both can be used to preview images.

### **Method 1: readAsDataURL()**

```javascript
function previewImage(file) {
  const reader = new FileReader();

  reader.onload = () => {
    document.querySelector("img").src = reader.result;
  };

  reader.readAsDataURL(file);
}
```

Output:

```plaintext
data:image/png;base64,iVBORw0KGgo...
```

The file contents are encoded into a Base64 data URL.

### **Method 2: URL.createObjectURL()**

```javascript
function previewImage(file) {
  const imageUrl = URL.createObjectURL(file);

  document.querySelector("img").src = imageUrl;
}
```

Output:

```plaintext
blob:https://example.com/...
```

### **Comparison**

| Feature         | readAsDataURL              | createObjectURL                   |
| --------------- | -------------------------- | --------------------------------- |
| Reads file      | Yes                        | No full JS read required          |
| Output          | Base64 data URL            | Blob URL                          |
| Memory overhead | Base64 encoding overhead   | Generally more efficient          |
| Asynchronous    | Yes                        | Synchronous URL creation          |
| Cleanup         | Not required for URL       | Must revoke when no longer needed |
| Best use        | Small files, data transfer | Image and PDF previews            |

**Senior-level answer:** For image previews, `URL.createObjectURL()` is usually preferable because it avoids converting the entire file into a Base64 string.

### **Why revokeObjectURL()?**

A Blob URL holds a reference to its underlying object.

When it is no longer required, release that reference:

```javascript
const url = URL.createObjectURL(file);

// Use URL...

URL.revokeObjectURL(url);
```

Do not revoke immediately after assigning the image source if the image has not finished loading.

## **6. Read an image using FileReader in React**

```typescript
import { useState } from "react";

function ImagePreview() {
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result as string);
    };

    reader.onerror = () => {
      console.error(reader.error);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
      />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          width={200}
        />
      )}
    </div>
  );
}
```

For production, consider object URLs and clean them up:

```typescript
import { useEffect, useState } from "react";

function ImagePreview() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={e => setFile(e.target.files?.[0] ?? null)}
      />

      {preview && (
        <img src={preview} alt="Preview" width={200} />
      )}
    </div>
  );
}
```

## **7. How do you track FileReader progress?**

Use the `progress` event.

```javascript
function readFileWithProgress(file) {
  const reader = new FileReader();

  reader.onprogress = (event) => {
    if (event.lengthComputable) {
      const percentage = (event.loaded / event.total) * 100;

      console.log(`${percentage.toFixed(2)}%`);
    }
  };

  reader.onload = () => {
    console.log("File reading completed");
  };

  reader.onerror = () => {
    console.error(reader.error);
  };

  reader.readAsArrayBuffer(file);
}
```

Important distinction:

- FileReader progress measures how much data the browser has read locally.
- Upload progress measures how much data has been transmitted to the server.

They are different operations.

## **8. Can FileReader read large files?**

Yes, but reading an entire large file into memory can create performance problems.

For example, reading a 2 GB file as a Base64 data URL requires substantial additional memory.

A better approach is to process smaller Blob slices.

```javascript
async function readFileInChunks(file) {
  const chunkSize = 5 * 1024 * 1024; // 5 MB

  for (let start = 0; start < file.size; start += chunkSize) {
    const chunk = file.slice(start, Math.min(start + chunkSize, file.size));

    const buffer = await chunk.arrayBuffer();

    console.log("Chunk size:", buffer.byteLength);

    // Process or upload this chunk.
  }
}
```

Notice that `Blob.arrayBuffer()` is a modern Promise-based alternative to FileReader for reading binary data.

For large uploads, do not load the entire file into memory just to upload it. Use `file.slice()` and upload chunks independently.

## **9. FileReader vs Blob.arrayBuffer() vs URL.createObjectURL()**

| Feature              | FileReader                     | Blob.arrayBuffer()           | createObjectURL() |
| -------------------- | ------------------------------ | ---------------------------- | ----------------- |
| Reads binary content | Yes                            | Yes                          | No                |
| Asynchronous         | Event-based                    | Promise-based                | No                |
| Progress events      | Yes                            | No built-in progress event   | No                |
| Image preview        | Yes                            | Requires additional handling | Excellent         |
| Cancellation         | `abort()`                      | No built-in abort            | Revoke URL        |
| Typical usage        | Legacy and event-based reading | Binary processing            | Previews          |

## **10. Senior-level interview edge cases**

| Scenario                     | Expected solution                       |
| ---------------------------- | --------------------------------------- |
| User selects multiple files  | Convert FileList to array               |
| User selects same file twice | Clear input value when appropriate      |
| Invalid file type            | Validate client-side and server-side    |
| Very large file              | Use Blob slicing                        |
| User cancels reading         | Call `reader.abort()`                   |
| FileReader error             | Handle `onerror`                        |
| Component unmounts           | Abort active reader and clean resources |
| File changes during reading  | Cancel or ignore stale reader results   |
| Multiple previews            | Manage and revoke every object URL      |
| Malicious MIME type          | Validate actual content on server       |

**Security note:** The file extension and `file.type` are not trustworthy security checks. The backend must validate actual file content, enforce size limits, and apply appropriate malware scanning and access controls.

## **11. Interview questions to practice**

1. What is the difference between File and Blob?
2. What is FileList and why convert it into an array?
3. How does FileReader work internally?
4. What is the difference between `readAsDataURL()` and `URL.createObjectURL()`?
5. Why should we revoke object URLs?
6. How would you upload a 2 GB file?
7. How would you implement resumable uploads?
8. How do you prevent duplicate file uploads?
9. How do you cancel an upload?
10. Why is client-side file validation insufficient?
11. How would you implement drag-and-drop uploads?
12. How do you limit upload concurrency to three files?
13. How do you prevent stale FileReader results in React?
14. How do you calculate upload progress?
15. How do you securely support multiple file types?

## **12. Practical React + TypeScript exercises**

**Practice tracker**

0/10

Build a multiple-file upload component with FileList conversion.

Create an image preview using URL.createObjectURL and cleanup.

Read CSV files using FileReader and display parsed rows.

Build a file-size and file-type validation component.

Implement FileReader progress tracking.

Implement FileReader cancellation.

Build a drag-and-drop upload component.

Build a three-worker upload concurrency pool.

Prevent stale results when a user changes the selected file.

Implement chunked uploads using Blob.slice().

**Senior interview recommendation:** Understand the full journey:

`File → Blob → FileReader / Object URL → Validation → Chunking → Upload → Server verification → Storage`

This connects browser APIs with real-world React file-upload architecture.
