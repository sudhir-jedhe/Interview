# **6. How would you secure file uploads in Node.js?**

File uploads can expose an application to:

- Malware.
- Path traversal.
- Storage exhaustion.
- Executable file uploads.
- Malicious file content.
- Unauthorized file access.

Consider a banking application where users upload identity documents and financial statements.

## **Recommended upload architecture**

**React File Upload**

**Node.js Upload API**

Authentication + authorization + size limits

**File Validation**

Extension + MIME + magic bytes

**Malware Scanning / Quarantine**

**Private Object Storage**

Authorized download only

## **Step 1: Validate file type and size**

Example using Multer:

```javascript
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },

  fileFilter(req, file, cb) {
    const allowed = ["image/jpeg", "image/png", "application/pdf"];

    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Unsupported file type"));
    }

    cb(null, true);
  },
});
```

Remember that `file.mimetype` is provided by the client and is not trustworthy.

## **Step 2: Verify file signatures**

Example:

```javascript
import { fileTypeFromBuffer } from "file-type";

async function validateFile(buffer) {
  const type = await fileTypeFromBuffer(buffer);

  const allowed = ["image/jpeg", "image/png", "application/pdf"];

  if (!type || !allowed.includes(type.mime)) {
    throw new Error("Invalid file content");
  }

  return type;
}
```

## **Step 3: Store using generated filenames**

Never trust the original filename as the storage path.

```javascript
import crypto from "crypto";

const fileName = crypto.randomUUID();
```

Store files in private object storage such as a private S3 bucket.

## **Step 4: Protect file downloads**

```javascript
app.get("/documents/:id", authenticate, async (req, res) => {
  const document = await Document.findOne({
    _id: req.params.id,
    ownerId: req.user.id,
    status: "CLEAN",
  });

  if (!document) {
    return res.sendStatus(404);
  }

  // Retrieve through a controlled storage service.
  const file = await storage.get(document.storageKey);

  res.setHeader("Content-Disposition", "attachment");

  res.setHeader("X-Content-Type-Options", "nosniff");

  file.pipe(res);
});
```

### **Important edge cases**

1. User changes `.jpg` to `.pdf`.
2. File has a valid extension but malicious content.
3. File exceeds maximum size.
4. Malware scanner is unavailable.
5. User accesses another customer's document ID.
6. File upload is interrupted.
7. Duplicate files consume storage.

**Senior-level recommendation:** Use quarantine storage until scanning succeeds. Do not make uploaded files publicly accessible before validation and scanning.

