# **6. How do you design a file upload service for large files?**

### **Scenario**

Suppose an insurance application allows customers to upload:

- Identity documents.
- Insurance policies.
- Medical reports.
- Supporting PDF documents.

Some files may be 500 MB or larger.

If we load an entire file into Node.js memory, multiple simultaneous uploads can exhaust application memory.

### **Recommended architecture**

For large files, prefer direct or multipart uploads to cloud object storage rather than routing the entire file through a Node.js server.

**React client**

**Node.js API — request upload authorization**

**Pre-signed upload URL / multipart instructions**

**Cloud object storage**

AWS S3 / Google Cloud Storage

**Validation / Malware scanning / Metadata update**

### **Two approaches**

| Approach               | Description                                     | Best use                                                     |
| ---------------------- | ----------------------------------------------- | ------------------------------------------------------------ |
| Stream through Node.js | Node.js receives and forwards chunks.           | Moderate uploads or when server-side processing is required. |
| Direct cloud upload    | Client uploads directly using a pre-signed URL. | Large files and high upload volume.                          |

### **Example: Streaming upload using Node.js**

For a simpler local example, use a writable stream rather than reading the entire file into memory.

```javascript
const fs = require("node:fs");
const path = require("node:path");
const { pipeline } = require("node:stream/promises");

app.post("/upload", async (req, res, next) => {
  try {
    const filePath = path.join(
      "/private-uploads",
      `${crypto.randomUUID()}.bin`
    );

    await pipeline(
      req,
      fs.createWriteStream(filePath, {
        flags: "wx"
      })
    );

    res.status(201).json({
      message: "Upload received"
    });
  } catch (error) {
    next(error);
  }
});
```

This is only a raw streaming illustration. A real multipart upload endpoint must parse multipart boundaries, validate the file, authenticate the user, enforce size limits and handle aborted uploads. Do not treat an arbitrary request body as a validated file.

### **Example: Large-file upload using AWS S3**

A typical approach:

1. Client requests permission to upload a file.
2. Node.js authenticates the user and checks authorization.
3. Node.js generates a short-lived pre-signed URL or multipart upload instructions.
4. Client uploads the file directly to S3.
5. S3 triggers an event or the client confirms completion.
6. Backend validates file metadata and content.
7. Malware scanning is performed before the file is made available.

### **Important production security**

- Validate file size.
- Verify file signatures (magic bytes), not just file extensions or client MIME types.
- Generate server-controlled object keys.
- Store files privately.
- Use short-lived upload URLs.
- Scan files for malware.
- Restrict file access using authorization and signed download URLs.
- Prevent path traversal.
- Clean up incomplete multipart uploads.

**Interview answer:**

For large file uploads, I would avoid loading the entire file into Node.js memory. I would use streams or, preferably for very large files, direct multipart uploads to cloud object storage using pre-signed URLs.

The backend would authorize the upload, enforce size and ownership limits, and validate the uploaded content. I would also implement malware scanning, private storage, metadata tracking and cleanup of incomplete uploads. This reduces application memory usage and allows uploads to scale independently of the Node.js API.

