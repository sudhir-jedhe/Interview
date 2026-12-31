### **Approach 3: Distributed rate limiting with Redis**

Consider a Node.js application running across four instances.

[Building a Rate-Limited API Gateway in Node.js with Redis and Express | by Hash Block | Medium](https://images.openai.com/static-rsc-4/zhbNoNpG3-XpLTTGhhRZfRfwI6wu_6Z1wLw3VqsvLg8QEA0plxJlB5Qe6_CwOvntmOeJKz6MlTk2LEVHutCoiDxXajy7Ek8xBnCSjJ0TWx9BnwjJzsSzDaORKG9z0O3Uc-eHN18sEF4DaLrzYpmRzEkPDbGel8qV5563cHytNrE?purpose=inline)

[medium.com](https://medium.com/%40connect.hashblock/building-a-rate-limited-api-gateway-in-node-js-with-redis-and-express-0637c0487790?utm_source=chatgpt.com)

If each instance maintains its own in-memory counter, a client can potentially bypass the intended limit by reaching different instances.

Instead, use Redis as a shared rate-limit store.

Example configuration using a Redis-compatible store:

```bash
npm install express-rate-limit rate-limit-redis redis
```

```javascript
const rateLimit = require("express-rate-limit");
const { RedisStore } = require("rate-limit-redis");

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100,

  store: new RedisStore({
    sendCommand: (...args) => redisClient.sendCommand(args)
  }),

  standardHeaders: "draft-8",
  legacyHeaders: false
});

app.use("/api", limiter);
```

Here, `redisClient` represents an already connected Redis client.

### **Rate limiting vs throttling**

| Rate limiting                    | Throttling                                        |
| -------------------------------- | ------------------------------------------------- |
| Enforces a maximum request count | Controls the rate at which requests are processed |
| Can reject excess requests       | Can delay, queue or slow excess requests          |
| Often returns HTTP 429           | May queue or reject depending on policy           |
| Protects resource capacity       | Smooths traffic spikes                            |

### **Common rate-limiting algorithms**

| Algorithm      | Explanation                                  |
| -------------- | -------------------------------------------- |
| Fixed Window   | Counts requests within fixed time windows    |
| Sliding Window | Tracks requests over a moving time period    |
| Token Bucket   | Allows bursts while controlling average rate |
| Leaky Bucket   | Processes requests at a controlled rate      |

### **Important banking-specific considerations**

- Apply stricter policies to login and password-reset endpoints.
- Consider both IP-based and account-based limits.
- Avoid relying exclusively on IP addresses because users may share an IP.
- Use distributed storage for multiple application instances.
- Return appropriate `Retry-After` information when applicable.
- Rate limiting is not a replacement for DDoS protection or payment idempotency.

**Senior-level interview answer:**

I use endpoint-specific rate limits based on the sensitivity and workload of each API. For example, login and password-reset endpoints require stricter limits than normal account queries. In a distributed deployment, I use Redis-backed rate limiting so that all instances share the same counters. I also monitor 429 responses and ensure rate-limit keys are designed to avoid unfairly blocking legitimate customers.

## **8. How does **`trust proxy`** impact IP extraction and security in Express deployments?**

<details><summary>Show Answer</summary>


When an Express application runs behind a reverse proxy or load balancer, the direct TCP connection is usually made by the proxy rather than the original client.

For example:

```plaintext
Client
  |
  v
Load Balancer / Nginx
  |
  v
Express Application
```

Without proxy configuration, `req.ip` may return the proxy's IP instead of the client's IP.

Express provides:

```javascript
app.set("trust proxy", true);
```

This tells Express to trust forwarded proxy information when determining request properties.


</details>

### **Example without trust proxy**

```javascript
app.get("/client-info", (req, res) => {
  res.json({
    ip: req.ip
  });
});
```

Behind a proxy, the returned IP may be the proxy address.

### **Example with trust proxy**

```javascript
app.set("trust proxy", 1);

app.get("/client-info", (req, res) => {
  res.json({
    ip: req.ip,
    protocol: req.protocol,
    hostname: req.hostname
  });
});
```

Here, `1` means trust one proxy hop.

**Important:** This is correct only if the deployment topology guarantees the expected proxy hop count and prevents clients from bypassing the trusted proxy.

### **What happens internally?**

Proxies commonly forward information using headers such as:

```http
X-Forwarded-For: 203.0.113.10
X-Forwarded-Proto: https
X-Forwarded-Host: bank.example.com
```

Express uses trusted proxy configuration to interpret forwarded headers.

### **Possible trust proxy configurations**

```javascript
// Trust no proxy
app.set("trust proxy", false);

// Trust one proxy hop
app.set("trust proxy", 1);

// Trust specific proxy IP ranges
app.set("trust proxy", [
  "10.0.0.0/8",
  "172.16.0.0/12"
]);

// Trust all proxies
app.set("trust proxy", true);
```

### **Security risk: Trusting all proxies blindly**

Consider:

```javascript
app.set("trust proxy", true);
```

If an attacker can directly access the Express application and send a forged `X-Forwarded-For` header, they may influence the IP address Express reports.

This can affect:

- IP-based rate limiting.
- Audit logs.
- Access-control rules.
- IP allowlists.
- Security monitoring.

### **Recommended production approach**

1. Configure the reverse proxy to overwrite or sanitize forwarded headers.
2. Ensure the Express server cannot be reached directly by untrusted clients.
3. Trust only known proxy addresses or a verified network topology.
4. Verify the complete proxy chain.
5. Test `req.ip` using real deployment traffic.

### **Senior-level interview answer**

When Express runs behind Nginx, a load balancer or an ingress controller, I configure `trust proxy` according to the actual network topology. This allows Express to correctly interpret forwarded client IP and protocol information. I avoid blindly setting it to `true`, because untrusted forwarded headers can be spoofed if the application is directly reachable. Correct proxy configuration is also important for secure IP-based rate limiting and audit logging.

## **9. How do you handle file uploads securely in Express?**

<details><summary>Show Answer</summary>


File uploads introduce security risks because users can upload malicious files, oversized files or files designed to exploit the application.

For example, a banking application may allow customers to upload:

- Identity documents.
- Address proofs.
- Bank statements.
- Supporting documents for loan applications.

We need to validate and securely store uploaded files.


</details>

### **Common security risks**

1. Uploading executable or malicious files.
2. Uploading files larger than the allowed size.
3. Uploading files with fake extensions.
4. Path traversal attacks.
5. Malware and virus uploads.
6. Unauthorized access to uploaded documents.
7. Denial of service through excessive uploads.

### **Step 1: Install Multer**

Multer is a middleware for handling `multipart/form-data`.

```bash
npm install multer
```

### **Step 2: Configure file upload restrictions**

```javascript
const multer = require("multer");
const path = require("node:path");
const crypto = require("node:crypto");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "/var/app/private-uploads");
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);

    const filename =
      crypto.randomUUID() + extension.toLowerCase();

    cb(null, filename);
  }
});

const allowedMimeTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png"
];

const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1
  },

  fileFilter: (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(
        new Error("Unsupported file type")
      );
    }

    cb(null, true);
  }
});
```

### **Step 3: Apply upload middleware**

```javascript
app.post(
  "/documents",
  authenticate,
  upload.single("document"),
  documentController.uploadDocument
);
```

The client sends a `multipart/form-data` request with a field named `document`.

### **Step 4: Handle uploaded file**

```javascript
exports.uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Document is required"
      });
    }

    const document = await documentService.save({
      userId: req.user.id,
      filename: req.file.filename,
      path: req.file.path
    });

    res.status(201).json({
      success: true,
      documentId: document.id
    });

  } catch (error) {
    next(error);
  }
};
```

### **Important: MIME type validation is not enough**

An attacker can rename a malicious file to `.pdf` or send a forged MIME type.

Therefore, in production, perform additional checks:

- Validate actual file signatures (magic bytes).
- Restrict permitted extensions.
- Verify file content using appropriate parsers.
- Scan files for malware.
- Consider PDF sanitization or content disarm and reconstruction.
- Store files outside the public web root.
- Use random server-generated filenames.
- Enforce per-user upload quotas.
- Restrict upload permissions and file access.

### **Recommended production architecture**

[How to Protect Your Web App from Malware via File Uploads - DEV Community](https://images.openai.com/static-rsc-4/DT2C4_G58knKYu_xCD6q3A-owmxCzLAwfUPlx48yFkIpH_MMD8iIWBbYOoyALInG1QYROg4x_k1_sFe4D4iVNijvd1AeGBi-KuvBg_3PhysjzvCGz5mBmA935DBgr2jfXT_4fhV6MUS894NWm3F33MqUw7OrmWj9uSpIYpRB1CY?purpose=inline)

[dev.to](https://dev.to/rajath_shiremath_523cd54/stop-accepting-malware-the-pragmatic-guide-to-secure-file-uploads-58go?utm_source=chatgpt.com)

A secure upload workflow:

1. Authenticate the customer.
2. Validate upload size and initial file type.
3. Upload to a private quarantine location.
4. Verify file signature and scan for malware.
5. Move approved files to private object storage.
6. Store file metadata in the database.
7. Provide authorized downloads using short-lived signed URLs or an authenticated download endpoint.

### **Why use object storage?**

For large-scale applications, I generally prefer private object storage such as Amazon S3 or Azure Blob Storage rather than storing uploaded files directly on application servers.

Benefits:

- Better scalability.
- Reduced application-server disk usage.
- Easier lifecycle and retention management.
- Controlled access through IAM and signed URLs.
- Better integration with scanning and processing pipelines.

### **Senior-level interview answer**

I use Multer or another multipart upload middleware with strict file-size and file-count limits. I generate random filenames, validate file signatures rather than trusting extensions or MIME headers, and scan uploads for malware. For sensitive banking documents, I store files privately in object storage, keep metadata in the database and enforce authorization for every download. I also use a quarantine workflow so that files are not accessible until validation and scanning are complete.

