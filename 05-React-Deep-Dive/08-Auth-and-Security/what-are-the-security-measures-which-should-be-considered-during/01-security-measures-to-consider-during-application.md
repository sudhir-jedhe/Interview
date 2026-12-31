# **Security Measures to Consider During Application Development**

For a senior Full Stack Developer, security should be considered across the entire application lifecycle: **Frontend → Backend → API → Database → Infrastructure → Deployment**.

A common interview question is:

_"What security measures do you consider when developing a production-ready React and Node.js application?"_

Let's break this down with practical examples.

## **1. Authentication and Authorization**

Authentication verifies who the user is. Authorization verifies what the user can access.

### **Security measures**

- Use secure authentication mechanisms.
- Prefer short-lived access tokens.
- Store refresh tokens in `HttpOnly`, `Secure`, `SameSite` cookies.
- Implement refresh token rotation.
- Validate user permissions on the backend.
- Implement Role-Based Access Control (RBAC).
- Apply least-privilege access.

### **JWT authentication flow**

**React Application**

**Login API**

Credentials sent over HTTPS

**Node.js Authentication Server**

Verify credentials and issue tokens

**Access Token + Refresh Cookie**

Access token held in memory; refresh token in protected cookie

**Protected API**

Verify token, identity, and permissions

Example authorization middleware:

```javascript
function authorize(allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
}

app.get("/admin", authenticate, authorize(["admin"]), getAdminData);
```

**Important:** Never trust the role or user ID sent by the frontend. Derive identity from verified credentials and enforce authorization on the server.

## **2. Prevent Cross-Site Scripting (XSS)**

XSS happens when attackers inject malicious scripts into a webpage.

### **Security measures**

- Avoid `dangerouslySetInnerHTML`.
- Use React's default output escaping.
- Sanitize user-generated HTML when HTML rendering is necessary.
- Implement Content Security Policy (CSP).
- Validate and encode untrusted data appropriately.
- Avoid unsafe DOM manipulation.

### **Vulnerable example**

```javascript
function UserProfile({ userInput }) {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: userInput,
      }}
    />
  );
}
```

### **Safer approach**

```javascript
function UserProfile({ userInput }) {
  return <div>{userInput}</div>;
}
```

React escapes text content automatically.

If rich HTML is required, use a maintained HTML sanitizer such as DOMPurify with an appropriate allowlist.

## **3. Prevent Cross-Site Request Forgery (CSRF)**

CSRF tricks a browser into sending an authenticated request to a website using the user's existing cookies.

This is particularly important when authentication uses cookies.

### **Security measures**

- Use `SameSite` cookie settings.
- Implement CSRF tokens where appropriate.
- Validate the `Origin` header for sensitive operations.
- Avoid state-changing GET requests.
- Use appropriate CORS configuration.

Example:

```javascript
res.cookie("refreshToken", token, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  path: "/auth/refresh",
});
```

Note: `SameSite=Strict` may affect legitimate cross-site navigation and integrations. Choose the policy based on the application's requirements. SameSite cookies are useful protection but do not replace a complete CSRF strategy.

## **4. Prevent SQL Injection and NoSQL Injection**

Injection occurs when untrusted input changes the meaning of a database query.

### **Vulnerable SQL example**

```javascript
const query = `
  SELECT * FROM users
  WHERE email = '${req.body.email}'
`;
```

### **Secure SQL approach**

```javascript
const result = await db.query("SELECT * FROM users WHERE email = $1", [
  req.body.email,
]);
```

Use parameterized queries.

### **NoSQL example**

Avoid passing arbitrary user objects directly into MongoDB filters.

```javascript
// Avoid
const user = await User.findOne(req.body);
```

Instead:

```javascript
const { email } = req.body;

const user = await User.findOne({
  email: String(email),
});
```

Also validate input types and use strict schemas.

## **5. Input Validation and Output Handling**

Never trust data coming from:

- Forms.
- Query parameters.
- URL parameters.
- Request headers.
- Third-party APIs.
- Uploaded files.

Use validation libraries such as Zod, Joi, or express-validator.

Example using Zod:

```javascript
import { z } from "zod";

const userSchema = z.object({
  name: z.string().trim().min(2).max(50),
  email: z.string().email(),
  age: z.number().int().min(18),
});

app.post("/users", (req, res) => {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid input",
    });
  }

  // Use validated data
  const userData = result.data;

  return res.status(201).json(userData);
});
```

Validation should happen on the server even when frontend validation already exists.

## **6. Password Security**

Never store passwords in plain text or use reversible encryption for password storage.

### **Security measures**

- Use Argon2id or bcrypt for password hashing.
- Use a unique salt for each password (these algorithms handle salts).
- Enforce reasonable password policies.
- Implement login rate limiting.
- Avoid revealing whether an email address exists during login or password recovery.
- Implement secure password reset tokens with expiration and single-use validation.

### **Example: bcrypt**

```javascript
import bcrypt from "bcrypt";

async function registerUser(password) {
  const hashedPassword = await bcrypt.hash(password, 12);

  await User.create({
    password: hashedPassword,
  });
}

async function verifyPassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}
```

The work factor should be benchmarked and configured according to your deployment environment.

## **7. HTTPS and Secure Communication**

All communication between frontend, backend, and external services should use HTTPS.

### **Security measures**

- Enforce HTTPS.
- Enable HSTS.
- Use valid TLS certificates.
- Avoid transmitting sensitive information in URL query parameters.
- Never expose access tokens in logs.
- Use secure cookies.
- Configure TLS correctly at the load balancer or reverse proxy.

Example security header:

```javascript
app.use((req, res, next) => {
  res.setHeader(
    "Strict-Transport-Security",
    "max-age=31536000; includeSubDomains",
  );

  next();
});
```

In production, HSTS should only be enabled when the entire applicable domain is HTTPS-ready. Helmet can help configure security headers.

## **8. Rate Limiting and Brute-Force Protection**

Attackers may repeatedly call APIs to overload services or attempt account access.

### **Security measures**

- Implement rate limiting.
- Limit login attempts.
- Use progressive delays for repeated failed attempts.
- Apply per-user and per-IP limits where appropriate.
- Add request timeouts.
- Use distributed rate limiting for multiple backend instances.

Example using Express:

```javascript
import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    message: "Too many attempts. Try again later.",
  },
});

app.post("/login", loginLimiter, loginController);
```

For distributed applications, use a shared store such as Redis rather than relying only on in-memory counters.

## **9. CORS Security**

CORS controls which browser origins can access resources through cross-origin requests.

### **Avoid**

```javascript
app.use(
  cors({
    origin: "*",
    credentials: true,
  }),
);
```

Wildcard origins cannot be combined with credentialed browser requests.

### **Better approach**

```javascript
const allowedOrigins = [
  "https://myapp.example.com",
  "https://admin.example.com",
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      callback(new Error("Origin not allowed"));
    },
    credentials: true,
  }),
);
```

**Important interview point:** CORS is not authentication or authorization. Non-browser clients are not restricted by browser CORS enforcement.

## **10. Security Headers**

Use HTTP security headers to reduce browser-side attack risks.

A convenient approach in Express is Helmet.

```javascript
import helmet from "helmet";

app.use(helmet());
```

Important headers:

| Header                    | Purpose                             |
| ------------------------- | ----------------------------------- |
| Content-Security-Policy   | Restricts permitted content sources |
| Strict-Transport-Security | Enforces HTTPS                      |
| X-Content-Type-Options    | Prevents MIME sniffing              |
| Referrer-Policy           | Controls referrer information       |
| Permissions-Policy        | Restricts browser features          |
| X-Frame-Options           | Helps prevent clickjacking          |

CSP should be configured according to your application's scripts, styles, images, and integrations.

## **11. API Security**

API security is especially important in banking, insurance, and financial applications.

### **Security measures**

1. Validate every incoming request.
2. Authenticate protected endpoints.
3. Apply authorization at the resource level.
4. Validate ownership of requested resources.
5. Implement rate limiting.
6. Use pagination and maximum page sizes.
7. Limit request payload sizes.
8. Avoid exposing internal error messages.
9. Implement idempotency for sensitive operations.
10. Maintain API versioning.

### **Example: Prevent IDOR**

IDOR (Insecure Direct Object Reference) happens when users can access resources they are not authorized to access by changing an identifier.

**Vulnerable approach:**

```javascript
app.get("/accounts/:id", async (req, res) => {
  const account = await Account.findById(req.params.id);

  res.json(account);
});
```

**Safer approach:**

```javascript
app.get("/accounts/:id", authenticate, async (req, res) => {
  const account = await Account.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  res.json(account);
});
```

The backend verifies that the authenticated user owns the requested resource.

This is a particularly important security consideration in financial dashboards.

## **12. File Upload Security**

File uploads can introduce malware, storage abuse, and unauthorized file access.

### **Security measures**

- Allow only required file types.
- Validate actual file content, not just extensions.
- Limit file size.
- Generate random server-side filenames.
- Store uploads outside the public web root.
- Scan files where appropriate.
- Prevent path traversal.
- Restrict download access.

Example:

```javascript
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter(req, file, callback) {
    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(new Error("Invalid file type"));
    }

    callback(null, true);
  },
});
```

Important: `file.mimetype` comes from the client and can be forged. Verify file signatures and content on the server too.

## **13. Environment Variables and Secret Management**

Never hardcode sensitive information in source code.

Examples of secrets:

- Database passwords.
- JWT signing keys.
- API keys.
- OAuth client secrets.
- Third-party service credentials.

### **Avoid**

```javascript
const SECRET = "my-secret-key";
```

### **Better**

```javascript
const SECRET = process.env.JWT_SECRET;

if (!SECRET) {
  throw new Error("JWT_SECRET is missing");
}
```

Additional measures:

- Keep `.env` files out of Git.
- Use a secrets manager in production.
- Rotate compromised credentials.
- Use separate credentials for Dev, QA, and Production.
- Never expose server-side secrets through React environment variables.

Remember: frontend environment variables are generally bundled into publicly accessible client code.

## **14. Database Security**

Database security should include:

- Least-privilege database accounts.
- Encryption at rest.
- Encrypted backups.
- Parameterized queries.
- Restricted database network access.
- Regular security patches.
- Audit logging.
- Backup and recovery testing.

For sensitive financial information, also consider field-level encryption and controlled access to encryption keys.

## **15. Logging, Monitoring and Auditing**

Security monitoring helps identify suspicious activities.

Track events such as:

- Failed login attempts.
- Password changes.
- Permission changes.
- Unusual API request patterns.
- Unauthorized access attempts.
- Sensitive account modifications.
- Administrative actions.

Example:

```javascript
function auditLog(req, action, status) {
  logger.info({
    userId: req.user?.id,
    action,
    status,
    timestamp: new Date().toISOString(),
  });
}
```

Never log:

- Passwords.
- Access or refresh tokens.
- Session identifiers.
- Full payment credentials.
- Sensitive personal information unnecessarily.

Use centralized monitoring and alerting, and protect audit logs against unauthorized modification.

## **16. Dependency and Supply Chain Security**

Third-party packages can introduce vulnerabilities into applications.

### **Security measures**

- Keep dependencies updated.
- Review dependency vulnerabilities.
- Remove unused packages.
- Review package maintainers and provenance.
- Use lockfiles.
- Scan dependencies in CI/CD.
- Review suspicious dependency changes.

Useful commands:

```bash
npm audit
npm outdated
npm ls
```

Tools worth knowing:

- Snyk
- Dependabot
- OWASP Dependency-Check
- Trivy

## **17. Infrastructure and Deployment Security**

Security does not stop after application development.

Consider:

- Cloud IAM permissions.
- Network segmentation.
- Firewall rules.
- WAF (Web Application Firewall).
- Secure CI/CD pipelines.
- Container image scanning.
- Infrastructure-as-Code scanning.
- Restricted production access.
- Regular patching.
- Disaster recovery plans.

For AWS deployments, understand IAM, Cognito, WAF, CloudFront, S3 bucket policies, Secrets Manager, and CloudTrail.

