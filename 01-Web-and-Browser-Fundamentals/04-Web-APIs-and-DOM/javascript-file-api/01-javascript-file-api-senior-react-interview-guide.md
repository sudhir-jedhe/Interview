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

