# Method 2: URL.createObjectURL()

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
