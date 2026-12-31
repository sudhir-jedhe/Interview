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

# **Security checklist for React + Node.js applications**

This is a practical checklist for development and code reviews.

**Application security review**

0/25

**Frontend security**

Avoid unsafe HTML rendering

Validate user input

Avoid storing sensitive tokens in localStorage

Configure CSP

Protect sensitive routes and UI actions

Avoid exposing secrets in frontend bundles

**Backend security**

Implement authentication and authorization

Validate all incoming requests

Prevent SQL and NoSQL injection

Implement rate limiting

Configure CORS correctly

Add security headers

Protect against CSRF and XSS

Implement request size limits

**Database security**

Use parameterized queries

Apply least-privilege access

Encrypt sensitive data

Secure backups

Audit sensitive operations

**Infrastructure security**

Enforce HTTPS

Secure environment variables

Scan dependencies

Restrict cloud IAM permissions

Configure WAF and firewall rules

Monitor security events

Reset checklist

# **Important security concepts for senior interviews**

Understand these security vulnerabilities and their prevention:

| Vulnerability           | Main protection                                |
| ----------------------- | ---------------------------------------------- |
| XSS                     | Output encoding, sanitization, CSP             |
| CSRF                    | CSRF tokens, SameSite cookies                  |
| SQL Injection           | Parameterized queries                          |
| NoSQL Injection         | Schema validation, safe query construction     |
| IDOR                    | Resource-level authorization                   |
| Brute Force             | Rate limiting                                  |
| Session Hijacking       | Secure session handling                        |
| Clickjacking            | CSP frame-ancestors                            |
| SSRF                    | Destination allowlisting, network restrictions |
| Path Traversal          | Safe path handling                             |
| Broken Access Control   | Server-side permission checks                  |
| Sensitive Data Exposure | Encryption and data minimization               |

## **OWASP Top 10**

[OWASP® Foundation has today released a first draft of the OWASP Top Ten Application Risks for 2025. Compared to the last 2021 version, this introduces a new category "A10 Mishandling of Exceptional… | Bernhard Knasmueller](https://images.openai.com/static-rsc-4/QwM0WuCRulwLC68gj2J6lWasg9avLIA5S0oO8hAXOlb9v0jFbD3UlojT7mYVxSuBj7uhvGEC6brNvymu8gkC-xAgexQuw6K9zjD1FNiybh5yifBNS8sh592-pLLXdi4OpFs9njw8MuiOZBMOf5CPg7VVG9ymOsdT64mg92vovcg?purpose=inline)

[linkedin.com](https://www.linkedin.com/posts/bknasmueller_owasp-foundation-has-today-released-a-first-activity-7392276930907066368-pmr0?utm_source=chatgpt.com)

The OWASP Top 10 is an important reference for web application security.

Official reference: [OWASP Top 10](https://owasp.org/Top10/?utm_source=chatgpt.com).

Also study the [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/?utm_source=chatgpt.com) for implementation guidance.

## **10 senior-level security interview questions**

1. How would you protect JWT authentication against XSS and CSRF?
2. How would you implement refresh token rotation and detect token reuse?
3. How would you prevent IDOR in a financial application?
4. What is the difference between authentication, authorization, and RBAC?
5. How would you implement CSP in a React application?
6. How would you secure file uploads in Node.js?
7. How would you implement distributed rate limiting using Redis?
8. How would you prevent SQL injection and NoSQL injection?
9. How would you securely manage secrets across Dev, QA, and Production?
10. How would you design a secure payment API with idempotency, authorization, audit logging, and replay protection?

**My recommendation:** For a senior React + Node.js interview, prioritize authentication, JWT security, XSS, CSRF, CORS, IDOR, SQL injection, rate limiting, and secure API design. Be prepared to explain both the vulnerability and the actual code-level prevention.

# **Senior Full Stack Security Interview – 10 Advanced Scenarios**

These questions are particularly important for React + Node.js applications, especially banking, insurance, wealth management, and payment platforms.

For each scenario, we'll cover:

1. What is the security risk?
2. How do we prevent it?
3. Node.js implementation.
4. Real-world edge cases.
5. Senior-level interview considerations.

# **1. How would you protect JWT authentication against XSS and CSRF?**

## **Understanding the problem**

JWT authentication commonly uses two tokens:

- **Access token:** Short-lived token used to access protected APIs.
- **Refresh token:** Longer-lived credential used to obtain new access tokens.

Two major attacks need to be considered.

**XSS (Cross-Site Scripting)**

An attacker exploits an application vulnerability to execute malicious JavaScript in the application's browser context.

**CSRF (Cross-Site Request Forgery)**

An attack causes a browser to send an unwanted authenticated request using automatically attached cookies.

## **Recommended architecture**

**React Frontend**

Access token held in memory

**Access token**

Memory

Authorization header

**Refresh token**

HttpOnly cookie

Secure + SameSite

**Node.js Authentication API**

JWT verification, refresh rotation, CSRF validation

**Redis / Database**

Refresh-token session state and revocation

### **Step 1: Set secure refresh cookie**

```javascript
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  path: "/auth/refresh",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
```

Why these options?

| Property | Purpose                                    |
| -------- | ------------------------------------------ |
| HttpOnly | JavaScript cannot directly read the cookie |
| Secure   | Cookie sent only over HTTPS                |
| SameSite | Restricts cross-site cookie sending        |
| Path     | Limits where browser sends cookie          |

### **Step 2: Keep access token in memory**

```javascript
let accessToken = null;

export function setAccessToken(token) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}
```

Attach it to API requests:

```javascript
async function apiRequest(url, options = {}) {
  const token = getAccessToken();

  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}
```

Memory storage reduces persistent token exposure, but XSS can still perform authenticated actions from the compromised page.

### **Step 3: CSRF protection**

For cookie-authenticated refresh requests, use a CSRF token strategy, such as a synchronizer token or a properly implemented signed double-submit cookie.

Also validate the expected origin.

```javascript
function verifyOrigin(req, res, next) {
  const allowedOrigin = "https://app.example.com";

  if (req.get("Origin") !== allowedOrigin) {
    return res.status(403).json({
      message: "Invalid origin",
    });
  }

  next();
}
```

Apply CSRF protection to cookie-authenticated state-changing endpoints, including refresh and logout where applicable.

### **Senior interview edge cases**

- XSS can still make authenticated requests even if tokens are HttpOnly.
- CSRF protection is still important for cookie-authenticated endpoints.
- CORS is not a replacement for CSRF protection.
- Access tokens should have short expiration periods.
- Refresh tokens should be revocable.

**Interview answer:** I would use short-lived access tokens in memory, refresh tokens in HttpOnly Secure cookies, CSRF protection for cookie-authenticated endpoints, strict CSP, refresh rotation, and server-side authorization.

# **2. How would you implement refresh token rotation and detect token reuse?**

## **Problem**

Suppose a user logs in and receives refresh token R1.

When R1 is used, the server issues R2 and invalidates R1.

If someone later uses R1 again, it may indicate token theft or replay.

## **Token rotation flow**

**Login**

Generate refresh token R1

**Refresh using R1**

Verify token and session

**Issue R2**

Mark R1 as consumed

Valid

R2 used next

Suspicious

R1 reused

**Revoke affected token family and require reauthentication**

## **Implementation using Redis**

Store a hash of the refresh token rather than the raw token.

```javascript
import crypto from "crypto";

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
```

Example Redis record:

```javascript
{
  sessionId: "session-123",
  tokenHash: "hash-of-r1",
  familyId: "family-456",
  status: "active"
}
```

### **Refresh endpoint logic**

The following is simplified pseudocode. In production, the token lookup, rotation, and family revocation must be atomic.

```javascript
async function refreshToken(req, res) {
  const oldToken = req.cookies.refreshToken;

  if (!oldToken) {
    return res.sendStatus(401);
  }

  const oldHash = hashToken(oldToken);

  const result = await redis.eval(ROTATE_TOKEN_LUA, 1, `refresh:${oldHash}`);

  if (result.status === "REUSED") {
    // Revoke the entire affected token family.
    await revokeTokenFamily(result.familyId);

    return res.status(401).json({
      message: "Session compromised. Login again.",
    });
  }

  if (result.status !== "ROTATED") {
    return res.sendStatus(401);
  }

  res.cookie("refreshToken", result.newToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/auth/refresh",
  });

  return res.json({
    accessToken: result.accessToken,
  });
}
```

`ROTATE_TOKEN_LUA` represents an atomic Redis script that must:

1. Check the old token status.
2. Detect previously consumed tokens.
3. Check the family is active.
4. Mark the old token consumed.
5. Store the new token hash.
6. Return the new token only once.

### **Important edge cases**

| Scenario                          | Expected behavior                |
| --------------------------------- | -------------------------------- |
| Expired token                     | Reject                           |
| Invalid token                     | Reject                           |
| Already rotated token             | Detect reuse                     |
| Logout                            | Revoke session                   |
| Password reset                    | Revoke applicable sessions       |
| Two simultaneous refresh requests | Serialize or coordinate rotation |
| Redis unavailable                 | Fail closed; don't issue a token |

**Senior-level consideration:** Two legitimate browser requests may accidentally refresh simultaneously. Use a client-side refresh lock and atomic server-side rotation. A narrowly scoped concurrency grace mechanism may be considered, but it must not silently accept arbitrary token reuse.

# **3. How would you prevent IDOR in a financial application?**

IDOR means Insecure Direct Object Reference.

Imagine a financial application:

```plaintext
GET /api/accounts/1001
GET /api/accounts/1002
```

User A owns account 1001.

User B owns account 1002.

If User A changes the URL to 1002 and receives User B's account information, the application has an IDOR vulnerability.

## **Incorrect implementation**

```javascript
app.get("/accounts/:id", async (req, res) => {
  const account = await Account.findById(req.params.id);

  return res.json(account);
});
```

The application checks whether an account exists but not whether the user owns it.

## **Correct implementation**

```javascript
app.get("/accounts/:id", authenticate, async (req, res) => {
  const account = await Account.findOne({
    _id: req.params.id,
    ownerId: req.user.id,
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  return res.json(account);
});
```

## **Better architecture: Authorization service**

```javascript
async function getAuthorizedAccount(userId, accountId) {
  return Account.findOne({
    _id: accountId,
    ownerId: userId,
    status: "ACTIVE",
  });
}
```

Use the same authorization logic across account, transaction, statement, and payment endpoints.

### **Financial application security checks**

- Verify account ownership.
- Verify user permissions.
- Verify account status.
- Validate transaction ownership.
- Enforce tenant isolation.
- Verify access to nested resources.
- Apply authorization to exports and downloads too.

**Important:** Hiding a button in React is not authorization. Every protected operation must be verified on the backend.

# **4. What is the difference between Authentication, Authorization, and RBAC?**

These three concepts are related but solve different security problems.

## **Authentication**

Authentication answers:

**Who are you?**

Examples:

- Email and password.
- OTP verification.
- Biometric authentication.
- OAuth login.
- JWT verification.

```javascript
async function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.sendStatus(401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch {
    return res.sendStatus(401);
  }
}
```

## **Authorization**

Authorization answers:

**What are you allowed to do?**

For example:

- Customer can view their own accounts.
- Manager can approve certain transactions.
- Admin can manage users.

```javascript
function authorize(permission) {
  return (req, res, next) => {
    if (!req.user.permissions?.includes(permission)) {
      return res.sendStatus(403);
    }

    next();
  };
}
```

## **RBAC (Role-Based Access Control)**

RBAC is an authorization model in which permissions are assigned to roles, and users are assigned those roles.

Example:

**Users**

**Customer**

View own account

**Manager**

Approve transactions

**Admin**

Manage users

### **Comparison**

| Concept        | Question                      | Example      |
| -------------- | ----------------------------- | ------------ |
| Authentication | Who are you?                  | Login        |
| Authorization  | What can you access?          | View account |
| RBAC           | Which role grants permission? | Admin        |

### **Real-world implementation**

```javascript
const rolePermissions = {
  customer: ["account:read", "transaction:read"],
  manager: ["account:read", "transaction:read", "transaction:approve"],
  admin: ["user:read", "user:manage"],
};

function hasPermission(user, permission) {
  return rolePermissions[user.role]?.includes(permission);
}
```

Middleware:

```javascript
function requirePermission(permission) {
  return (req, res, next) => {
    if (!hasPermission(req.user, permission)) {
      return res.status(403).json({
        message: "Permission denied",
      });
    }

    next();
  };
}

app.post(
  "/transactions/:id/approve",
  authenticate,
  requirePermission("transaction:approve"),
  approveTransaction,
);
```

**Senior-level consideration:** RBAC alone may not be enough. Financial applications often need ABAC (Attribute-Based Access Control), where authorization also depends on attributes such as account ownership, transaction amount, organization, risk level, or approval status.

For example, a manager may approve transactions only within their assigned branch and approval limit.

# **5. How would you implement CSP in a React application?**

CSP stands for Content Security Policy.

It is a browser security mechanism that controls which resources a webpage is allowed to load and execute.

It helps reduce XSS risks.

## **Example attack scenario**

An attacker injects a script into an application.

Without appropriate protection, the browser might execute the injected script.

CSP allows us to restrict script execution to trusted sources.

## **Step 1: Configure CSP**

For an Express application, use Helmet.

```javascript
import helmet from "helmet";

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],

      scriptSrc: ["'self'"],

      styleSrc: ["'self'"],

      imgSrc: ["'self'", "data:", "https:"],

      connectSrc: ["'self'", "https://api.example.com"],

      fontSrc: ["'self'"],

      objectSrc: ["'none'"],

      baseUri: ["'self'"],

      frameAncestors: ["'none'"],
    },
  }),
);
```

## **Step 2: Understand important directives**

| Directive       | Purpose                            |
| --------------- | ---------------------------------- |
| default-src     | Default resource policy            |
| script-src      | Allowed JavaScript sources         |
| style-src       | Allowed CSS sources                |
| img-src         | Allowed image sources              |
| connect-src     | API, WebSocket, fetch destinations |
| font-src        | Allowed fonts                      |
| object-src      | Restricts plugins                  |
| frame-ancestors | Controls embedding in frames       |
| base-uri        | Restricts base URL manipulation    |

## **Step 3: Use nonce-based CSP for inline scripts when required**

A nonce is a cryptographically random value generated for a particular response.

```javascript
import crypto from "crypto";

app.use((req, res, next) => {
  res.locals.cspNonce = crypto.randomBytes(16).toString("base64");

  next();
});
```

The server must insert the same nonce into its CSP response header and the corresponding trusted script elements.

For example, the policy includes:

```plaintext
script-src 'self' 'nonce-RANDOM_VALUE'
```

Do not use a fixed nonce or `'unsafe-inline'` as a workaround.

### **React-specific considerations**

- Avoid unsafe HTML rendering.
- Avoid inline event handlers.
- Configure CSP for the actual Vite or Next.js build.
- Account for legitimate analytics and third-party scripts.
- Use CSP Report-Only mode before enforcing a new policy.
- Monitor CSP violation reports.

**Interview takeaway:** CSP is a defense-in-depth measure. It does not replace input validation, output encoding, or HTML sanitization.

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

# **7. How would you implement distributed rate limiting using Redis?**

## **Problem**

Suppose an application runs three Node.js instances:

```plaintext
          Load Balancer
                |
       -------------------
       |        |        |
     Node 1   Node 2   Node 3
       |        |        |
       -------- Redis ----
```

If each Node.js instance maintains its own in-memory rate limit, an attacker may get separate request allowances on each instance.

We need a shared counter.

## **Approach: Redis fixed-window rate limiter**

Example policy:

- Maximum 100 requests.
- Per user.
- Per 60-second window.

### **Implementation**

```javascript
import { createClient } from "redis";

const redis = createClient({
  url: process.env.REDIS_URL,
});

await redis.connect();

const RATE_LIMIT = 100;
const WINDOW_SECONDS = 60;

async function rateLimiter(req, res, next) {
  try {
    const userId = req.user.id;

    const window = Math.floor(Date.now() / 1000 / WINDOW_SECONDS);

    const key = `rate:${userId}:${window}`;

    const count = await redis.eval(
      `
        local count = redis.call("INCR", KEYS[1])

        if count == 1 then
          redis.call("EXPIRE", KEYS[1], ARGV[1])
        end

        return count
      `,
      {
        keys: [key],
        arguments: [String(WINDOW_SECONDS + 1)],
      },
    );

    res.setHeader("X-RateLimit-Limit", RATE_LIMIT);
    res.setHeader("X-RateLimit-Remaining", Math.max(0, RATE_LIMIT - count));

    if (count > RATE_LIMIT) {
      return res.status(429).json({
        message: "Too many requests",
      });
    }

    next();
  } catch (error) {
    // Fail closed for sensitive endpoints.
    return res.status(503).json({
      message: "Service temporarily unavailable",
    });
  }
}
```

The Redis script makes incrementing and setting expiration atomic.

## **Types of rate limiting**

| Algorithm      | Description                             |
| -------------- | --------------------------------------- |
| Fixed Window   | Counter resets after a fixed interval   |
| Sliding Window | Tracks requests over a rolling interval |
| Token Bucket   | Allows controlled bursts                |
| Leaky Bucket   | Processes requests at a controlled rate |

### **Which should we use?**

For a production financial application, a token bucket or sliding-window approach may provide smoother control than a basic fixed window.

### **Senior-level edge cases**

- Redis outage.
- Multiple application instances.
- Distributed users behind NAT.
- IP spoofing through untrusted proxy headers.
- Different limits for different API endpoints.
- High-volume concurrent requests.
- Legitimate bursts.

**Important:** Configure Express `trust proxy` carefully. Do not blindly trust client-provided `X-Forwarded-For` headers.

# **8. How would you prevent SQL Injection and NoSQL Injection?**

Both attacks happen when untrusted input changes the meaning of a database query.

## **A. SQL Injection**

### **Vulnerable implementation**

```javascript
const email = req.body.email;

const query = `
  SELECT * FROM users
  WHERE email = '${email}'
`;

const result = await db.query(query);
```

An attacker can manipulate the input to change the SQL query.

### **Secure implementation: Parameterized queries**

```javascript
const email = req.body.email;

const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
```

The database treats the email as a parameter rather than executable SQL.

### **Using Sequelize**

```javascript
const users = await sequelize.query(
  "SELECT * FROM users WHERE email = :email",
  {
    replacements: {
      email: req.body.email,
    },
    type: QueryTypes.SELECT,
  },
);
```

## **B. NoSQL Injection**

Consider MongoDB.

### **Vulnerable implementation**

```javascript
app.post("/login", async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    password: req.body.password,
  });

  res.json(user);
});
```

The application accepts arbitrary objects instead of validating expected string values.

### **Secure implementation**

```javascript
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "Invalid input",
    });
  }

  const user = await User.findOne({
    email,
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  res.json({
    message: "Login successful",
  });
});
```

### **Additional protections**

- Use schema validation with Zod or Joi.
- Never accept arbitrary database query objects.
- Allowlist sortable and filterable fields.
- Avoid constructing raw database queries from user input.
- Use least-privilege database credentials.
- Keep database libraries updated.

### **Comparison**

| SQL Injection              | NoSQL Injection                    |
| -------------------------- | ---------------------------------- |
| Manipulates SQL statements | Manipulates NoSQL query structures |
| Parameterized queries      | Strict query construction          |
| Prepared statements        | Schema and type validation         |
| ORM query binding          | Safe MongoDB filters               |

**Interview takeaway:** Input validation is important, but it does not replace parameterized queries or safe database query construction.

# **9. How would you securely manage secrets across Dev, QA, and Production?**

## **Problem**

A typical application requires different credentials for each environment.

| Secret          | Dev        | QA        | Production        |
| --------------- | ---------- | --------- | ----------------- |
| Database URL    | Dev DB     | QA DB     | Production DB     |
| JWT secret      | Dev secret | QA secret | Production secret |
| Redis URL       | Dev Redis  | QA Redis  | Production Redis  |
| Payment API key | Sandbox    | Test      | Live              |
| Encryption key  | Dev key    | QA key    | Production key    |

We must prevent production secrets from leaking into development or frontend code.

## **Recommended architecture**

**CI/CD Pipeline**

**Development**

Dev secrets

**QA**

QA secrets

**Production**

Production secrets

Each environment has isolated credentials and access policies.

## **Step 1: Local development**

Use environment variables.

```env
NODE_ENV=development
DATABASE_URL=postgres://localhost/dev
JWT_SECRET=local-development-secret
```

Add `.env` to `.gitignore`.

```gitignore
.env
.env.*
!.env.example
```

Commit only a placeholder template:

```env
DATABASE_URL=
JWT_SECRET=
```

## **Step 2: Production secret management**

For AWS, use AWS Secrets Manager.

It supports:

- Secure secret storage.
- Access control through IAM.
- Secret rotation integrations.
- Auditing through AWS CloudTrail.
- Programmatic retrieval.

Example:

```javascript
import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

const client = new SecretsManagerClient({
  region: process.env.AWS_REGION,
});

async function getSecrets() {
  const response = await client.send(
    new GetSecretValueCommand({
      SecretId: "production/my-app",
    }),
  );

  return JSON.parse(response.SecretString);
}
```

Use an IAM role assigned to the application rather than hardcoded AWS access keys.

## **Step 3: Security practices**

1. Never commit secrets to Git.
2. Never expose secrets in React environment variables.
3. Use separate credentials for every environment.
4. Restrict who can read production secrets.
5. Rotate credentials periodically and after suspected compromise.
6. Never print secrets in application logs.
7. Use short-lived cloud credentials where possible.
8. Audit secret access.
9. Restrict access in CI/CD pipelines.
10. Ensure backups of secrets are appropriately protected.

### **Important React consideration**

For Vite:

```env
VITE_API_URL=https://api.example.com
```

This is acceptable because the API URL is not a secret.

But:

```env
VITE_SECRET_KEY=super-secret
```

This is unsafe because variables exposed to the frontend bundle can be inspected by users.

**Senior interview takeaway:** Secrets belong on trusted server-side infrastructure, not in browser code. Environment separation, IAM, rotation, and auditability are essential.

# **10. How would you design a secure payment API with idempotency, authorization, audit logging, and replay protection?**

This is one of the most important scenarios for a senior developer working on banking or financial applications.

Consider a payment API:

```http
POST /api/payments
```

The user wants to transfer ₹10,000.

What happens if:

- The user double-clicks Pay?
- The browser retries after a timeout?
- The network disconnects after the payment succeeds?
- An attacker replays the same request?
- Two requests execute simultaneously?
- The user attempts to access someone else's account?

We need multiple layers of protection.

## **A. Recommended architecture**

**React Payment UI**

Generate and retain an idempotency key per payment attempt

**API Gateway**

HTTPS + rate limiting + request validation

**Authentication and Authorization**

Verify identity, account ownership, and payment permission

**Payment Service**

Idempotency + replay protection + business validation

**Database**

Transactions + idempotency records

**Audit Log**

Security and business events

**Payment Provider / Banking Network**

## **B. Idempotency**

Idempotency means executing the same logical request multiple times produces the same outcome rather than creating multiple payments.

Example:

```http
POST /api/payments
Idempotency-Key: payment-unique-123
Authorization: Bearer ACCESS_TOKEN
Content-Type: application/json
```

Body:

```json
{
  "fromAccount": "ACC1001",
  "toAccount": "ACC2001",
  "amount": 10000,
  "currency": "INR"
}
```

If the client retries with the same idempotency key and identical payload, the server returns the previously recorded result.

### **Backend implementation concept**

```javascript
async function createPayment(req, res) {
  const userId = req.user.id;

  const key = req.headers["idempotency-key"];

  if (!key) {
    return res.status(400).json({
      message: "Idempotency key required",
    });
  }

  const { fromAccount, toAccount, amount, currency } = req.body;

  if (
    typeof amount !== "number" ||
    !Number.isSafeInteger(amount) ||
    amount <= 0
  ) {
    return res.status(400).json({
      message: "Invalid amount",
    });
  }

  const payloadHash = hashPayment({
    fromAccount,
    toAccount,
    amount,
    currency,
  });

  const result = await paymentService.execute({
    userId,
    key,
    payloadHash,
    fromAccount,
    toAccount,
    amount,
    currency,
  });

  return res.status(result.httpStatus).json(result.body);
}
```

Here, `paymentService.execute()` must perform the idempotency check and payment creation inside a properly coordinated database transaction.

### **Database table**

```sql
CREATE TABLE idempotency_records (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    idempotency_key VARCHAR(255) NOT NULL,
    payload_hash VARCHAR(64) NOT NULL,
    status VARCHAR(30) NOT NULL,
    response JSONB,
    created_at TIMESTAMP DEFAULT NOW(),

    UNIQUE(user_id, idempotency_key)
);
```

### **Important scenarios**

| Scenario                            | Expected result                         |
| ----------------------------------- | --------------------------------------- |
| Same key, same payload, completed   | Return stored result                    |
| Same key, different payload         | Reject with conflict                    |
| Same key, payment processing        | Return processing status                |
| Different key, same logical payment | Apply business-level duplicate controls |
| Server crashes during payment       | Recover transaction state safely        |

A unique database constraint is essential. A simple `if` check followed by an insert is vulnerable to concurrent requests.

## **C. Authorization**

Never trust the account ID supplied by the frontend.

```javascript
const account = await Account.findOne({
  _id: fromAccount,
  ownerId: req.user.id,
  status: "ACTIVE",
});

if (!account) {
  throw new Error("Account not authorized");
}
```

Additional validations:

- Source account ownership.
- Destination account validity.
- Available balance.
- Currency compatibility.
- Transfer limits.
- User transaction permissions.
- Additional approval requirements.

For high-risk transactions, use a separate step-up authentication or transaction-confirmation mechanism bound to the exact payment details.

## **D. Replay protection**

Replay protection prevents an attacker from repeatedly submitting a previously captured request.

Use:

- Idempotency keys.
- Short-lived transaction authorization tokens.
- Request expiration.
- Nonces where appropriate.
- Server-side verification of transaction state.
- Cryptographic signatures for integrations that require them.

For a payment confirmation token, bind its authorization to:

```javascript
{
  userId: "user-123",
  fromAccount: "ACC1001",
  toAccount: "ACC2001",
  amount: 10000,
  currency: "INR",
  expiresAt: 1798700000,
  nonce: "unique-random-value"
}
```

The server must verify all fields against the actual payment request and mark the nonce as consumed atomically.

**Important:** A nonce alone does not provide payment idempotency. Both controls are necessary for their separate purposes.

## **E. Audit logging**

Every sensitive payment operation should generate an audit event.

Example:

```javascript
await auditLog.create({
  userId: req.user.id,
  action: "PAYMENT_INITIATED",
  resourceId: payment.id,
  amount: payment.amount,
  currency: payment.currency,
  status: payment.status,
  timestamp: new Date(),
});
```

Audit logs should:

- Be protected from unauthorized modification.
- Record actor and action.
- Record the affected resource.
- Include correlation IDs.
- Avoid storing passwords, tokens, or sensitive payment credentials.
- Capture both successful and failed security-relevant operations.

## **F. Database transaction and concurrency protection**

For an internal account transfer, use a database transaction.

Conceptually:

```javascript
await db.transaction(async (trx) => {
  // 1. Claim idempotency key using unique constraint.
  // 2. Lock source and destination account rows.
  // 3. Verify ownership and account status.
  // 4. Check available balance.
  // 5. Create payment record.
  // 6. Debit source account.
  // 7. Credit destination account.
  // 8. Record ledger entries.
  // 9. Store final idempotent response.
  // 10. Record audit event.
});
```

Use appropriate row locking, consistent lock ordering, database constraints, and integer minor currency units.

For an external payment provider, don't keep a database transaction open during a long network call. Use a payment state machine and transactional outbox pattern to coordinate provider calls, retries, and reconciliation.

### **Example payment states**

**Payment lifecycle**

State machine

INITIATED

PROCESSING

Success

COMPLETED

Failure

FAILED

A timeout may leave a payment in PROCESSING until provider reconciliation establishes its actual outcome.

**Critical interview point:** Never assume that a network timeout means a payment failed. Check the payment provider's status using a stable provider-side idempotency key and reconcile before retrying a potentially successful payment.

# **Final senior-level security revision**

These are the security concepts you should be able to explain confidently.

| Topic           | Must-know implementation                   |
| --------------- | ------------------------------------------ |
| JWT             | Access and refresh token separation        |
| XSS             | CSP, output encoding, sanitization         |
| CSRF            | CSRF token, SameSite, Origin validation    |
| Token rotation  | Token family, reuse detection              |
| IDOR            | Resource ownership verification            |
| RBAC            | Role-to-permission mapping                 |
| CSP             | Helmet and nonce-based policies            |
| File upload     | MIME, signature, scanning, private storage |
| Rate limiting   | Redis atomic operations                    |
| SQL injection   | Parameterized queries                      |
| NoSQL injection | Schema validation and safe filters         |
| Secrets         | Secrets Manager and IAM                    |
| Payments        | Idempotency, atomicity, replay protection  |

## **Additional scenario-based interview questions**

Here are 10 more advanced questions worth preparing:

1. What happens if Redis goes down during refresh token rotation?
2. How do you handle two simultaneous payment requests from the same user?
3. How would you prevent privilege escalation when a user changes their JWT role claim?
4. How would you prevent SSRF when users submit external URLs?
5. How do you protect WebSocket connections against unauthorized access?
6. How would you handle session invalidation across multiple Node.js instances?
7. How would you prevent sensitive information from appearing in application logs?
8. How would you implement tenant isolation in a multi-tenant SaaS application?
9. How would you secure a CI/CD pipeline against secret leakage and supply-chain attacks?
10. How would you design a secure audit trail that cannot be silently modified?

**Useful references for implementation and interview preparation:**

- [OWASP Application Security Verification Standard (ASVS)](https://owasp.org/www-project-application-security-verification-standard/?utm_source=chatgpt.com)
- [OWASP Security Cheat Sheets](https://cheatsheetseries.owasp.org/?utm_source=chatgpt.com)
- [Node.js Security Best Practices](https://nodejs.org/en/learn/getting-started/security-best-practices?utm_source=chatgpt.com)
- [MDN Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP?utm_source=chatgpt.com)

**My strongest recommendation:** Don't just memorize security definitions. For every vulnerability, be able to explain the attack scenario, the vulnerable code, the secure implementation, and what happens under concurrency or failure. That's what distinguishes a senior-level security answer from a theoretical one.

# **Advanced Senior Full Stack Security Interview – 10 Real-World Scenarios**

These questions focus on distributed systems, concurrency, authentication, infrastructure security, and financial application architecture.

For each scenario, the important thing is to explain not only how to prevent an attack, but also what happens when a dependency fails or multiple requests execute simultaneously.

# **1. What happens if Redis goes down during refresh token rotation?**

## **Problem**

Suppose a user has refresh token R1.

The refresh process is:

1. Client sends R1.
2. Server validates R1.
3. Server generates R2.
4. Server invalidates R1.
5. Server returns R2.

Now imagine Redis becomes unavailable between these operations.

### **Potential problems**

- R1 might be invalidated without R2 being stored.
- R1 might remain valid even though R2 was issued.
- Two application instances might process the same R1.
- The user might get logged out unexpectedly.
- A stolen token might be accepted if rotation state is not persisted correctly.

## **Recommended solution**

Use an atomic Redis operation for token rotation.

**Refresh Request: R1**

**Redis Atomic Rotation**

Success

R1 consumed, R2 stored

Failure

No new token issued

### **Implementation strategy**

```javascript
async function refresh(req, res) {
  try {
    const oldToken = req.cookies.refreshToken;

    const result = await rotateTokenAtomically(oldToken);

    if (!result.success) {
      return res.sendStatus(401);
    }

    res.cookie("refreshToken", result.newToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    return res.json({
      accessToken: result.accessToken,
    });
  } catch (error) {
    return res.status(503).json({
      message: "Authentication service unavailable",
    });
  }
}
```

`rotateTokenAtomically()` must use a Redis script or transaction to perform the complete state transition.

### **What if Redis is unavailable?**

My approach:

1. Fail closed for refresh operations.
2. Do not issue a new refresh token without successfully committing its state.
3. Do not automatically delete the user's existing session.
4. Return a temporary service error.
5. Allow a retry with the same refresh token when the system recovers.
6. Monitor Redis availability and latency.

### **Senior-level consideration**

If Redis is the only authoritative store for refresh-token state, its persistence and failover configuration matter.

For stronger durability, refresh-token families can be stored in a transactional database, with Redis used as a cache or fast lookup layer.

Also consider this difficult case:

**Redis successfully rotates R1 to R2, but the HTTP response containing R2 is lost.**

The client still has R1, which is now consumed. A strict reuse detector might interpret the retry as token theft.

Possible solutions include:

- A narrowly scoped, short-lived retry recovery mechanism.
- Secure session recovery through reauthentication.
- Carefully designed concurrency coordination.

Do not blindly accept a previously consumed token.

**Interview answer:** I would use atomic rotation, fail closed when the authoritative session store is unavailable, and design recovery for ambiguous network failures without weakening token-reuse detection.

# **2. How do you handle two simultaneous payment requests from the same user?**

## **Problem**

A user clicks the Pay button twice.

Two requests arrive almost simultaneously:

```plaintext
Request A → Transfer ₹10,000
Request B → Transfer ₹10,000
```

Both requests might check the balance before either request deducts money.

This is a race condition.

## **Solution 1: Idempotency key**

The frontend generates one unique key for each logical payment attempt.

```javascript
const paymentAttempt = {
  idempotencyKey: crypto.randomUUID(),
  amount: 10000,
};
```

If the request times out and is retried, reuse the same key.

Do not generate a new key for every retry.

## **Solution 2: Database unique constraint**

```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  idempotency_key VARCHAR(255) NOT NULL,
  amount BIGINT NOT NULL,
  status VARCHAR(30) NOT NULL,

  UNIQUE(user_id, idempotency_key)
);
```

This ensures two requests with the same user and idempotency key cannot create two payment records.

## **Solution 3: Transaction and row locking**

```sql
BEGIN;

SELECT balance
FROM accounts
WHERE id = $1
FOR UPDATE;

-- Validate balance.

UPDATE accounts
SET balance = balance - $2
WHERE id = $1;

INSERT INTO payments (...);

COMMIT;
```

The row lock ensures concurrent transactions cannot independently proceed using the same unlocked balance.

For a real transfer, lock source and destination accounts in a consistent order, validate ownership and status, and create balanced ledger entries within the same transaction.

## **Architecture**

**Request A**

Key: K123

**Request B**

Key: K123

**Idempotency check + unique constraint**

**One logical payment**

**Same result returned to retries**

### **What if two requests use different keys?**

Idempotency keys alone cannot identify every duplicate payment.

Additional business-level duplicate detection, payment authorization, transaction limits, and account locking may be required.

**Interview takeaway:** Frontend button disabling improves UX, but backend idempotency and database concurrency controls provide actual protection.

# **3. How would you prevent privilege escalation when a user changes their JWT role claim?**

## **Problem**

Suppose the original JWT contains:

```json
{
  "userId": "123",
  "role": "customer"
}
```

An attacker changes the role to:

```json
{
  "userId": "123",
  "role": "admin"
}
```

Can the attacker become an admin?

A correctly signed JWT prevents this because JWT signatures protect the token's integrity.

Changing the payload invalidates the signature.

## **Important distinction**

JWT is signed, not necessarily encrypted.

A normal signed JWT payload can be decoded and read by anyone who possesses the token.

Never put secrets in JWT claims.

## **Recommended implementation**

```javascript
import jwt from "jsonwebtoken";

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
      issuer: "auth.example.com",
      audience: "api.example.com",
    });

    req.user = {
      id: payload.sub,
    };

    next();
  } catch {
    res.sendStatus(401);
  }
}
```

Notice that we only take the user identity from the verified token.

Then load current permissions from a trusted server-side source:

```javascript
async function authorizeAdmin(req, res, next) {
  const user = await User.findById(req.user.id);

  if (!user || user.status !== "ACTIVE") {
    return res.sendStatus(403);
  }

  if (!user.permissions.includes("admin:access")) {
    return res.sendStatus(403);
  }

  next();
}
```

### **Additional protection**

- Use strong signing keys.
- Use an algorithm allowlist.
- Validate issuer and audience.
- Never trust an unsigned JWT.
- Restrict token lifetime.
- Revoke sessions when necessary.
- Validate current user status and permissions for sensitive operations.

**Senior-level consideration:** A signed JWT can contain a valid but outdated role. If an admin is demoted, an existing token may still carry the previous role. Use short token lifetimes, permission-version checks, or authoritative server-side permission lookups for sensitive operations.

# **4. How would you prevent SSRF when users submit external URLs?**

## **What is SSRF?**

SSRF stands for Server-Side Request Forgery.

It occurs when an attacker tricks your backend into making requests to unintended destinations.

Example:

Your application provides:

```http
POST /api/preview
```

```json
{
  "url": "https://example.com/article"
}
```

The backend fetches the supplied URL.

An attacker might submit a URL pointing to:

- Internal network services.
- Cloud metadata endpoints.
- Localhost.
- Private IP addresses.
- Internal administrative APIs.

This can expose sensitive infrastructure.

## **Vulnerable code**

```javascript
app.post("/preview", async (req, res) => {
  const response = await fetch(req.body.url);

  const data = await response.text();

  res.send(data);
});
```

Never directly fetch arbitrary user-provided URLs without destination controls.

## **Secure approach**

### **Step 1: Validate protocol and hostname**

```javascript
function validateUrl(input) {
  const url = new URL(input);

  if (!["https:"].includes(url.protocol)) {
    throw new Error("Unsupported protocol");
  }

  const allowedHosts = ["example.com", "news.example.com"];

  if (!allowedHosts.includes(url.hostname)) {
    throw new Error("Host not allowed");
  }

  return url;
}
```

### **Step 2: Prevent private network access**

Also validate:

- IPv4 private ranges.
- IPv6 private and loopback ranges.
- Link-local addresses.
- DNS resolution results.
- DNS rebinding.
- Redirect destinations.

### **Step 3: Disable uncontrolled redirects**

An initially allowed public URL could redirect to an internal service.

### **Step 4: Apply network-level restrictions**

Use:

- Outbound firewall rules.
- Network segmentation.
- Egress proxies.
- Restricted DNS resolution.
- Timeouts.
- Response-size limits.

### **Secure architecture**

**User-provided URL**

**URL Validation**

Protocol + hostname allowlist

**DNS and IP Validation**

Public destination only

**Restricted Egress Proxy**

**External Website**

**Important:** Checking a hostname before calling `fetch()` is not enough. DNS can resolve differently later. Enforce destination restrictions at connection time using a trusted egress proxy or equivalent network controls.

# **5. How do you protect WebSocket connections against unauthorized access?**

## **Problem**

WebSockets provide persistent, two-way communication between client and server.

They are commonly used for:

- Live stock prices.
- Banking notifications.
- Real-time transaction updates.
- Chat applications.
- Financial dashboards.

Unlike normal HTTP requests, a WebSocket connection remains open after the handshake.

Therefore, authentication and authorization must be maintained throughout its lifecycle.

## **Step 1: Authenticate during handshake**

Example using Node.js and Socket.IO:

```javascript
import { Server } from "socket.io";
import jwt from "jsonwebtoken";

const io = new Server(server, {
  cors: {
    origin: "https://app.example.com",
    credentials: true,
  },
});

io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    const payload = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
      issuer: "auth.example.com",
      audience: "api.example.com",
    });

    socket.user = {
      id: payload.sub,
    };

    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});
```

## **Step 2: Authorize individual events**

Authentication at connection time does not mean the user can access every resource.

```javascript
io.on("connection", (socket) => {
  socket.on("subscribeAccount", async (accountId) => {
    const account = await Account.findOne({
      _id: accountId,
      ownerId: socket.user.id,
    });

    if (!account) {
      socket.emit("error", {
        message: "Access denied",
      });

      return;
    }

    socket.join(`account:${accountId}`);
  });
});
```

## **Step 3: Additional security measures**

| Security measure    | Purpose                       |
| ------------------- | ----------------------------- |
| WSS                 | Encrypt communication         |
| Origin validation   | Restrict browser origins      |
| JWT verification    | Authenticate users            |
| Event authorization | Verify permissions per action |
| Message validation  | Prevent malicious payloads    |
| Rate limiting       | Prevent event flooding        |
| Connection limits   | Prevent resource exhaustion   |
| Session revocation  | Disconnect invalid sessions   |

## **Step 4: Handle expired or revoked sessions**

A WebSocket may remain connected after its access token expires.

Maintain session validity through:

- Token expiration timers.
- Session revocation notifications.
- Permission-change events.
- Periodic revalidation for sensitive connections.

For multiple Node.js instances, use a shared adapter such as the Socket.IO Redis adapter for cross-instance messaging and room coordination.

**Senior interview takeaway:** Authenticate the connection, authorize every sensitive event, validate messages, and disconnect revoked sessions.

# **6. How would you handle session invalidation across multiple Node.js instances?**

## **Problem**

Suppose your application has three Node.js servers.

```plaintext
             Load Balancer
                   |
       -------------------------
       |           |           |
     Node 1      Node 2      Node 3
       |           |           |
       -------- Redis ----------
```

A user logs out from Node 1.

But their session may still be active on Node 2 and Node 3.

If sessions are stored only in local memory, other instances won't know about the logout.

## **Solution: Centralized session management**

Use Redis or a shared session database.

Example Redis session:

```javascript
{
  sessionId: "session-123",
  userId: "user-456",
  status: "ACTIVE",
  expiresAt: 1798700000
}
```

### **Login**

```javascript
await redis.set(
  `session:${sessionId}`,
  JSON.stringify({
    userId,
    status: "ACTIVE",
  }),
  {
    EX: 3600,
  },
);
```

### **Request validation**

```javascript
async function validateSession(sessionId) {
  const session = await redis.get(`session:${sessionId}`);

  if (!session) return false;

  return JSON.parse(session).status === "ACTIVE";
}
```

### **Logout**

```javascript
async function logout(sessionId) {
  await redis.del(`session:${sessionId}`);
}
```

Now all application instances consult the same session state.

## **More advanced approach: Session versioning**

Store a session version for each user.

```javascript
{
  userId: "user-123",
  sessionVersion: 5
}
```

The token contains:

```json
{
  "sub": "user-123",
  "sessionVersion": 5
}
```

When the user logs out from all devices or an administrator revokes access, increment the server-side version.

```javascript
await redis.incr(`user:${userId}:sessionVersion`);
```

Every protected request compares the token version against the current server-side version.

Old tokens become invalid.

### **Important scenarios**

| Scenario              | Action                                                            |
| --------------------- | ----------------------------------------------------------------- |
| Logout current device | Revoke current session                                            |
| Logout all devices    | Increment session version or revoke all sessions                  |
| Password reset        | Revoke applicable sessions                                        |
| Account compromised   | Revoke sessions and rotate credentials                            |
| Redis unavailable     | Fail closed for protected operations requiring session validation |

**Senior-level consideration:** Session invalidation must cover HTTP requests, refresh tokens, and existing WebSocket connections. Revoking a token does not automatically close an already-established WebSocket.

# **7. How would you prevent sensitive information from appearing in application logs?**

## **Problem**

Consider this log:

```javascript
console.log("Login request:", req.body);
```

It might expose:

```json
{
  "email": "user@example.com",
  "password": "secret123",
  "accessToken": "eyJhbGci..."
}
```

This is a serious security risk.

Logs are frequently sent to monitoring services, centralized storage, and third-party observability platforms.

## **Solution 1: Structured logging**

Use a logger such as Pino or Winston.

Example with Pino:

```javascript
import pino from "pino";

const logger = pino({
  redact: {
    paths: [
      "password",
      "token",
      "accessToken",
      "refreshToken",
      "authorization",
      "req.headers.authorization",
      "req.body.password",
      "req.body.cardNumber",
    ],
    censor: "[REDACTED]",
  },
});

logger.info({
  userId: "user-123",
  action: "LOGIN_SUCCESS",
});
```

## **Solution 2: Log only necessary information**

Avoid logging:

- Passwords.
- Access tokens.
- Refresh tokens.
- Session IDs.
- Full card numbers.
- OTP values.
- Private keys.
- Sensitive personal information.

Instead log:

```javascript
logger.info({
  event: "PAYMENT_INITIATED",
  userId: req.user.id,
  paymentId: payment.id,
  status: payment.status,
  correlationId: req.id,
});
```

## **Solution 3: Centralized log security**

Consider:

1. Encryption at rest and in transit.
2. Restricted log access.
3. Log retention policies.
4. Audit access to logs.
5. Redaction before transmission.
6. Monitoring for suspicious events.
7. Protection against log injection.

**Important:** Redaction at the logging transport is useful, but preventing secrets from entering the logging pipeline in the first place is even better.

### **Senior interview question**

What if a third-party API returns a response containing sensitive data?

Never blindly log the complete response.

Create an explicit allowlist of fields that are safe to log.

# **8. How would you implement tenant isolation in a multi-tenant SaaS application?**

## **Problem**

Imagine a SaaS application used by three companies:

- Company A
- Company B
- Company C

Each company has multiple users.

Company A must never access Company B's data.

This is called tenant isolation.

## **Recommended architecture**

**Authenticated User**

**Tenant Identification**

Resolve membership from trusted server-side identity

**Tenant Authorization**

Verify membership and permissions

**Tenant A**

**Tenant B**

**Tenant C**

## **Step 1: Database design**

For shared-database architecture, every tenant-owned record should have a tenant ID.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  email VARCHAR(255) NOT NULL,

  UNIQUE(tenant_id, email)
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  user_id UUID NOT NULL,
  amount BIGINT NOT NULL
);
```

## **Step 2: Resolve tenant from trusted identity**

Do not trust the tenant ID supplied in the request body.

```javascript
async function resolveTenant(req, res, next) {
  const membership = await Membership.findOne({
    userId: req.user.id,
    tenantId: req.params.tenantId,
    status: "ACTIVE",
  });

  if (!membership) {
    return res.sendStatus(403);
  }

  req.tenantId = membership.tenantId;

  next();
}
```

## **Step 3: Apply tenant filters to every query**

```javascript
app.get("/transactions", authenticate, resolveTenant, async (req, res) => {
  const transactions = await Transaction.find({
    tenantId: req.tenantId,
  });

  res.json(transactions);
});
```

Every database query must enforce tenant boundaries, including updates, deletes, exports, and background jobs.

## **Step 4: PostgreSQL Row-Level Security**

PostgreSQL supports Row-Level Security (RLS).

```sql
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

ALTER TABLE transactions FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation
ON transactions
USING (
  tenant_id = current_setting('app.tenant_id')::uuid
)
WITH CHECK (
  tenant_id = current_setting('app.tenant_id')::uuid
);
```

Set tenant context within each transaction:

```sql
BEGIN;

SELECT set_config(
  'app.tenant_id',
  'tenant-123',
  true
);

SELECT * FROM transactions;

COMMIT;
```

The third argument `true` makes the setting transaction-local.

Use a non-owner application role without `BYPASSRLS`, and ensure the tenant context is established for every transaction.

### **Tenant isolation strategies**

| Strategy                 | Isolation                    |
| ------------------------ | ---------------------------- |
| Shared DB, shared tables | Tenant ID + RLS              |
| Separate schema          | Schema-level separation      |
| Separate database        | Stronger database separation |

**Senior-level edge cases:**

- Background jobs must carry trusted tenant context.
- Redis cache keys must include tenant IDs.
- File storage paths must be tenant-scoped.
- Search indexes must enforce tenant filters.
- Cross-tenant access must be tested explicitly.
- Database connection pooling must not leak tenant context.

# **9. How would you secure a CI/CD pipeline against secret leakage and supply-chain attacks?**

## **Problem**

Your application pipeline might contain:

```plaintext
Developer
   |
   v
GitHub Repository
   |
   v
CI/CD Pipeline
   |
   v
Build
   |
   v
Test
   |
   v
Docker Image
   |
   v
Production Deployment
```

An attacker might compromise:

- GitHub credentials.
- Build dependencies.
- CI/CD secrets.
- Docker images.
- Deployment permissions.
- Third-party GitHub Actions.

## **Security measures**

### **1. Protect source code**

- Enable branch protection.
- Require pull-request reviews.
- Require successful CI checks.
- Enable MFA for repository accounts.
- Restrict repository permissions.
- Scan commits for secrets.

### **2. Secure CI/CD secrets**

Never store production credentials directly in workflow files.

Use:

- GitHub Actions Secrets.
- AWS Secrets Manager.
- Short-lived cloud credentials.
- OIDC-based authentication.

### **3. Use OIDC instead of long-lived AWS credentials**

OIDC allows GitHub Actions to obtain temporary AWS credentials using an IAM trust relationship.

Conceptually:

**GitHub Actions**

**OIDC Identity Token**

**AWS IAM Trust Validation**

**Temporary AWS Credentials**

Example GitHub Actions workflow:

```yaml
name: Deploy

on:
  push:
    branches:
      - main

permissions:
  contents: read
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Configure AWS Credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ secrets.AWS_ROLE_ARN }}
          aws-region: ap-south-1

      - name: Build
        run: npm ci && npm run build

      - name: Deploy
        run: echo "Deploy application"
```

For production, pin third-party actions to verified full commit SHAs, not just mutable version tags.

Also configure the AWS trust policy to restrict the repository, branch or protected environment, and workflow identity.

### **4. Dependency security**

Run dependency scans:

```bash
npm audit
```

Use:

- Dependabot.
- Snyk.
- Software Composition Analysis (SCA).
- Lockfile verification.
- Container image scanning.

### **5. Container security**

- Use minimal base images.
- Run containers as non-root.
- Scan images for vulnerabilities.
- Avoid embedding secrets in image layers.
- Sign container images.
- Verify signatures during deployment.

### **6. Deployment security**

- Separate Dev, QA, and Production permissions.
- Require approval for production deployments.
- Restrict production deployment identities.
- Maintain deployment audit logs.
- Use rollback mechanisms.

**Senior-level interview takeaway:** I would implement least-privilege IAM, OIDC federation, protected branches, dependency scanning, signed artifacts, immutable build versions, and environment-specific deployment approvals.

# **10. How would you design a secure audit trail that cannot be silently modified?**

## **Problem**

Imagine a financial application where an administrator approves a transaction.

We need to record:

- Who performed the action?
- What action was performed?
- Which transaction was affected?
- When did it happen?
- What was the previous state?
- What was the new state?

An administrator or attacker must not be able to silently modify or delete historical audit records.

## **Recommended architecture**

**User Action**

Approve transaction

**Business Service**

Validate permissions and execute operation

**Transactional Outbox**

Persist business change and audit event atomically

**Audit Event Processor**

Hash chaining and validation

**Immutable Audit Storage**

Restricted access + retention lock

## **Step 1: Design audit event structure**

```json
{
  "eventId": "evt-123",
  "actorId": "user-456",
  "action": "TRANSACTION_APPROVED",
  "resourceId": "txn-789",
  "timestamp": "2026-12-31T10:00:00Z",
  "previousStatus": "PENDING",
  "newStatus": "APPROVED",
  "correlationId": "req-123"
}
```

Avoid including passwords, tokens, or unnecessary sensitive information.

## **Step 2: Make audit records append-only**

Example SQL:

```sql
CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  event_id UUID UNIQUE NOT NULL,
  actor_id UUID NOT NULL,
  action VARCHAR(100) NOT NULL,
  resource_id UUID NOT NULL,
  event_data JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

The application should use an insert-only database role for audit records.

Also:

- Restrict UPDATE permissions.
- Restrict DELETE permissions.
- Restrict direct database access.
- Monitor privileged access.
- Keep independent backups.

Database permissions alone are insufficient against a privileged database administrator.

## **Step 3: Implement hash chaining**

Each audit record contains the hash of the previous record.

Concept:

```javascript
const currentHash = hash(previousHash + JSON.stringify(event));
```

Example:

**Event 1**

Hash: H1

**Event 2**

Previous hash: H1 · Current hash: H2

**Event 3**

Previous hash: H2 · Current hash: H3

If an attacker changes Event 2, its hash changes, and Event 3's previous-hash reference no longer matches.

However, hash chaining alone is not enough: someone with sufficient privileges could rewrite the entire chain.

## **Step 4: Use immutable storage**

For stronger protection, periodically anchor audit-chain hashes in independently controlled storage.

Examples:

- Amazon S3 Object Lock
- AWS CloudTrail
- Independently controlled archival storage.
- Signed audit checkpoints.

For example, S3 Object Lock in Compliance mode can protect objects from deletion or overwrite during the configured retention period, subject to its configuration.

## **Step 5: Ensure business operations and audit events are consistent**

A critical problem:

What if the payment succeeds but the audit event fails?

Use the transactional outbox pattern.

```javascript
await db.transaction(async (trx) => {
  const payment = await createPayment(trx);

  await updatePaymentStatus(trx, payment.id, "APPROVED");

  await trx("outbox").insert({
    eventType: "PAYMENT_APPROVED",
    aggregateId: payment.id,
    payload: JSON.stringify(payment),
  });
});
```

A background worker publishes the outbox event to the audit pipeline.

This ensures the business change and event record are committed together.

**Senior-level takeaway:** A robust audit trail combines append-only permissions, transactional event recording, cryptographic integrity checks, independent storage, and monitoring.

# **Final revision: 10 advanced security scenarios**

| #   | Scenario                              | Main concept                          |
| --- | ------------------------------------- | ------------------------------------- |
| 1   | Redis goes down during token rotation | Fail-closed + atomicity               |
| 2   | Simultaneous payments                 | Idempotency + DB locking              |
| 3   | JWT role manipulation                 | Signature + authoritative permissions |
| 4   | SSRF                                  | URL validation + egress restrictions  |
| 5   | WebSocket security                    | Authentication + event authorization  |
| 6   | Distributed session invalidation      | Shared session state                  |
| 7   | Sensitive logging                     | Redaction + structured logging        |
| 8   | Multi-tenant SaaS                     | Tenant isolation + RLS                |
| 9   | CI/CD security                        | OIDC + supply-chain protection        |
| 10  | Immutable audit trail                 | Hash chaining + immutable storage     |

## **Additional senior-level challenge**

Try this combined architecture scenario:

**Build a secure wealth-management application with:**

1. React frontend and Node.js backend.
2. JWT access and refresh token authentication.
3. Redis-backed session management.
4. Multi-tenant customer accounts.
5. Role and permission-based authorization.
6. Real-time portfolio updates through WebSockets.
7. Secure document uploads.
8. Payment and fund-transfer APIs.
9. Distributed rate limiting.
10. Immutable audit events.
11. CI/CD deployment with AWS.
12. Centralized security monitoring.

The key architectural question is how all 12 security controls work together without creating inconsistent authorization, duplicate transactions, or session-management failures.

**Recommended references:**

- [OWASP Top 10](https://owasp.org/www-project-top-ten/?utm_source=chatgpt.com)
- [OWASP Security Cheat Sheets](https://cheatsheetseries.owasp.org/?utm_source=chatgpt.com)
- [Node.js Security Best Practices](https://nodejs.org/en/learn/getting-started/security-best-practices?utm_source=chatgpt.com)
- [AWS IAM OIDC Federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html?utm_source=chatgpt.com)
- [PostgreSQL Row-Level Security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html?utm_source=chatgpt.com)

My interview tip: For these advanced scenarios, always explain **the attack → root cause → prevention → failure handling → concurrency handling**. That demonstrates production-level engineering knowledge rather than just familiarity with security terminology.

# **Secure wealth-management application: end-to-end architecture**

The most important design principle is:

**Authentication, authorization, transaction processing, and audit logging must share one consistent security model.** Each service can have its own responsibility, but no service should independently invent or trust identity, tenant, permissions, or transaction state.

I would build this as a modular Node.js backend with a React frontend, PostgreSQL as the authoritative transactional database, Redis for sessions and distributed coordination, and AWS-managed infrastructure.

## **1. High-level architecture**

**React application**

Portfolio · Accounts · Transfers · Documents · Admin

HTTPS / WSS

**AWS edge and API protection**

CloudFront · AWS WAF · TLS · API Gateway / ALB

**Node.js API / WebSocket services**

Authentication

Authorization

Portfolio

Payments & transfers

Documents

WebSocket gateway

Audit service

Rate limiter

**PostgreSQL**

Users, tenants, accounts, permissions, ledger, transfers, audit outbox

**Redis**

Sessions, token state, rate limits, WebSocket presence, short-lived locks

**Private S3**

Quarantined and approved customer documents

**Event pipeline**

Outbox publisher, queue, monitoring and immutable audit archive

**AWS security and operations**

IAM · Secrets Manager · KMS · CloudWatch · CloudTrail · GuardDuty · Security Hub · CI/CD

### **Recommended technology choices**

| Layer           | Technology                              |
| --------------- | --------------------------------------- |
| Frontend        | React, TypeScript, React Router         |
| Backend         | Node.js, TypeScript, Express or NestJS  |
| Database        | PostgreSQL                              |
| Session / cache | Redis                                   |
| Authentication  | JWT + rotating refresh tokens           |
| Real-time       | WebSocket / Socket.IO                   |
| File storage    | Private Amazon S3                       |
| Queue           | SQS or Kafka                            |
| Deployment      | ECS Fargate, ALB, CloudFront            |
| Secrets         | AWS Secrets Manager                     |
| Monitoring      | CloudWatch, OpenTelemetry, Security Hub |

Start with a modular monolith rather than immediately introducing microservices. It makes authorization and financial transaction consistency easier to enforce. Split services when independent scaling or operational ownership justifies it.

## **2. Define the security boundaries first**

Use these core identities:

- `userId`: authenticated human or service identity.
- `tenantId`: organization or wealth-management institution.
- `sessionId`: current authenticated session.
- `permissions`: server-controlled actions available to the user.
- `accountId`: financial resource being accessed.

The backend derives these from verified identity and database-backed membership. It must never trust `tenantId`, `role`, or `userId` supplied by a request body.

A user may belong to multiple tenants, and a role can differ between tenants.

Example:

```typescript
type AuthContext = {
  userId: string;
  tenantId: string;
  sessionId: string;
  permissions: string[];
  sessionVersion: number;
};
```

The access token should carry identity references, not become the only source of truth for sensitive authorization decisions.

## **3. Authentication: access and refresh tokens**

Use short-lived access tokens and rotating refresh tokens.

**Login and refresh lifecycle**

1. **Login**

   Verify credentials, MFA where required, and tenant membership.

2. **Create session**

   Create a session record in Redis with a session ID, user ID, tenant ID, version, and expiry.

3. **Issue tokens**

   Access JWT is short-lived and held in frontend memory. Refresh token is placed in an HttpOnly, Secure, SameSite cookie.

4. **API request**

   Validate JWT signature, issuer, audience, expiry, and session status.

5. **Refresh**

   Atomically consume the old refresh token and issue a replacement.

6. **Logout / revoke**

   Revoke the session and refresh-token family; invalidate associated WebSocket connections.

Example access-token claims:

```json
{
  "sub": "user_123",
  "sid": "session_456",
  "tenant_id": "tenant_789",
  "iss": "wealth-api",
  "aud": "wealth-web",
  "iat": 1800000000,
  "exp": 1800000300
}
```

For production, use an asymmetric signing algorithm with strict algorithm allowlisting and managed key rotation.

### **Redis session record**

```plaintext
session:{sessionId}
  userId
  tenantId
  sessionVersion
  status
  expiresAt
  refreshTokenFamilyId
```

Store a hash of each refresh token, not the raw token.

### **Refresh-token rotation**

Use an atomic Redis Lua script or a database transaction to ensure only one refresh request can consume a token.

```plaintext
R1: active
  |
  | atomic rotation
  v
R1: consumed
R2: active
```

If R1 is used again after successful rotation, treat it as potential token reuse and revoke the associated token family according to the recovery policy.

**Important failure case:** Redis unavailable during refresh.

- Do not issue a new refresh token without recording its state.
- Do not pretend rotation succeeded.
- Return a temporary service error.
- Preserve a recoverable session state.
- If the database is the authoritative session store, use it for durable state transitions and Redis as a coordinated cache.

This avoids creating a token that the server cannot validate later.

## **4. Multi-tenant authorization: RBAC + resource ownership**

RBAC answers what a user can do. Resource-level authorization answers which particular account or document they can act on.

Example permission model:

| Role         | Example permissions                                  |
| ------------ | ---------------------------------------------------- |
| Customer     | `portfolio:read`, `document:read`, `transfer:create` |
| Advisor      | `portfolio:read`, `customer:read`                    |
| Operations   | `transfer:review`, `document:review`                 |
| Compliance   | `audit:read`, `customer:read`                        |
| Tenant admin | `user:manage`, `role:manage`                         |

A role should map to permissions. Avoid checking hard-coded role names throughout business logic.

### **Authorization middleware**

```typescript
function requirePermission(permission: string) {
  return async (req, res, next) => {
    const auth = req.auth;

    if (!auth) {
      return res.status(401).json({
        message: "Unauthenticated",
      });
    }

    const allowed = await authorizationService.hasPermission({
      userId: auth.userId,
      tenantId: auth.tenantId,
      permission,
    });

    if (!allowed) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
}
```

For financial resources, also enforce ownership or an explicit relationship:

```typescript
const account = await db.account.findFirst({
  where: {
    id: req.params.accountId,
    tenantId: auth.tenantId,
    customerId: auth.userId,
  },
});

if (!account) {
  return res.sendStatus(404);
}
```

In a real system, `customerId` may be a separate customer profile ID, not the login user ID. Resolve the user's authorized customer-account relationship first.

### **PostgreSQL row-level security**

Use database-level tenant isolation as an additional barrier.

```sql
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_account_policy
ON accounts
USING (
  tenant_id = current_setting('app.tenant_id')::uuid
)
WITH CHECK (
  tenant_id = current_setting('app.tenant_id')::uuid
);
```

Set the tenant context within each transaction:

```sql
BEGIN;

SELECT set_config('app.tenant_id', $1, true);

SELECT *
FROM accounts
WHERE id = $2;

COMMIT;
```

Use a database role that cannot bypass RLS. Be especially careful with connection pooling: tenant context must be transaction-local and reset automatically when the transaction ends.

## **5. Real-time portfolio updates with WebSockets**

A WebSocket connection is not automatically authorized just because its initial handshake succeeded.

Use this flow:

1. Authenticate the connection.
2. Validate the origin.
3. Resolve the user's active session and tenant membership.
4. Subscribe only to authorized account channels.
5. Revalidate permissions on sensitive subscription changes.
6. Disconnect or revoke connections when sessions expire or are revoked.

Example:

```typescript
io.use(async (socket, next) => {
  try {
    const token = extractAccessToken(socket);

    const claims = verifyAccessToken(token);

    const session = await sessionService.getActiveSession(claims.sid);

    if (!session || session.userId !== claims.sub) {
      return next(new Error("Unauthorized"));
    }

    socket.data.auth = {
      userId: claims.sub,
      tenantId: claims.tenant_id,
      sessionId: claims.sid,
    };

    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});
```

Before joining a room:

```typescript
async function subscribeToAccount(socket, accountId) {
  const auth = socket.data.auth;

  const allowed = await authorizationService.canReadAccount({
    userId: auth.userId,
    tenantId: auth.tenantId,
    accountId,
  });

  if (!allowed) {
    throw new Error("Forbidden");
  }

  socket.join(`account:${accountId}`);
}
```

Never broadcast portfolio updates to a tenant-wide room unless every recipient is entitled to see every included field.

Use Redis Pub/Sub or a Socket.IO Redis adapter to distribute events across backend instances. Pub/Sub is for delivery, not durable financial truth: clients should be able to fetch a fresh portfolio snapshot after reconnecting.

## **6. Secure document uploads**

Use private S3 storage with a quarantine-and-approval workflow.

1. **Authorize upload** — verify the user can upload to the requested customer/account.
2. **Validate file** — enforce size, file count, allowed formats, and actual file signature. Never trust the browser's MIME type.
3. **Quarantine** — upload to a private quarantine bucket or prefix using a generated object key.
4. **Scan** — malware scanning and, where appropriate, content inspection.
5. **Approve** — move or copy the clean file to approved private storage.
6. **Download** — authorize every download and issue a short-lived signed URL where appropriate.

Example upload endpoint:

```typescript
app.post(
  "/accounts/:accountId/documents",
  authenticate,
  requirePermission("document:upload"),
  upload.single("file"),
  async (req, res) => {
    const account = await accountService.getAuthorizedAccount({
      userId: req.auth.userId,
      tenantId: req.auth.tenantId,
      accountId: req.params.accountId,
    });

    if (!account) {
      return res.sendStatus(404);
    }

    const file = req.file;

    if (!file || file.size > MAX_FILE_SIZE) {
      return res.status(400).json({
        message: "Invalid file",
      });
    }

    const detected = await detectFileType(file.buffer);

    if (!allowedTypes.has(detected?.mime)) {
      return res.status(400).json({
        message: "Unsupported file type",
      });
    }

    const document = await documentService.createQuarantined({
      tenantId: req.auth.tenantId,
      accountId: account.id,
      uploadedBy: req.auth.userId,
      buffer: file.buffer,
      detectedMime: detected.mime,
    });

    return res.status(202).json({
      documentId: document.id,
      status: "QUARANTINED",
    });
  },
);
```

Production additions:

- Stream large files instead of buffering them entirely in memory.
- Use random object keys; never use user-supplied filenames as storage paths.
- Prevent archive bombs and unsafe decompression.
- Encrypt at rest with KMS.
- Set `X-Content-Type-Options: nosniff` on downloads.
- Keep quarantine objects inaccessible to customers.
- Fail closed when malware scanning is unavailable.

## **7. Payment and fund-transfer APIs**

This is the most sensitive part of the application.

**Never use Redis as the authoritative ledger or rely on a frontend button being disabled to prevent duplicate transfers.**

Use PostgreSQL transactions, unique constraints, account locking, and a financial ledger.

### **Transfer API**

```http
POST /api/transfers
Authorization: Bearer <access-token>
Idempotency-Key: 5e6d...
Content-Type: application/json
```

```json
{
  "sourceAccountId": "account_A",
  "destinationAccountId": "account_B",
  "amount": "2500.00",
  "currency": "INR"
}
```

### **Processing sequence**

1. Authenticate the caller and validate the active session.
2. Check `transfer:create` permission and account-level authorization.
3. Validate amount, currency, transfer limits, and account status.
4. Check idempotency key and request payload hash.
5. Lock relevant accounts in a deterministic order.
6. Verify balance and business rules.
7. Write transfer, ledger entries, and audit outbox event in one database transaction.
8. Commit and return the stored transfer result.

### **Database constraints**

```sql
CREATE UNIQUE INDEX unique_idempotency
ON idempotency_records (tenant_id, user_id, idempotency_key);

CREATE UNIQUE INDEX unique_ledger_reference
ON ledger_entries (transfer_id, account_id, entry_type);
```

Use fixed-precision numeric values or integer minor units for money. Never use JavaScript floating-point arithmetic for financial amounts.

### **Simplified transaction example**

```typescript
await db.transaction(async (tx) => {
  const existing = await tx.idempotency.findUnique({
    where: {
      tenantId_userId_key: {
        tenantId,
        userId,
        key: idempotencyKey,
      },
    },
  });

  if (existing) {
    if (existing.payloadHash !== payloadHash) {
      throw new ConflictError("Idempotency key reused");
    }

    return existing.response;
  }

  await tx.idempotency.create({
    data: {
      tenantId,
      userId,
      key: idempotencyKey,
      payloadHash,
      status: "PROCESSING",
    },
  });

  const accounts = await lockAccountsInSortedOrder(
    tx,
    sourceAccountId,
    destinationAccountId,
  );

  await validateTransferRules(tx, accounts, amount);

  const transfer = await createTransfer(tx, {
    tenantId,
    sourceAccountId,
    destinationAccountId,
    amount,
    currency,
  });

  await createBalancedLedgerEntries(tx, transfer);

  const response = {
    transferId: transfer.id,
    status: "COMPLETED",
  };

  await tx.idempotency.update({
    where: { tenantId_userId_key: { tenantId, userId, key: idempotencyKey } },
    data: {
      status: "COMPLETED",
      response,
    },
  });

  await tx.outbox.create({
    data: {
      tenantId,
      eventType: "TRANSFER_COMPLETED",
      aggregateId: transfer.id,
      payload: { transferId: transfer.id },
    },
  });

  return response;
});
```

This is illustrative pseudocode: the idempotency insert must handle concurrent unique-key conflicts correctly, and the transaction must roll back all state if any step fails.

### **Critical edge cases**

| Scenario                                     | Correct behavior                                        |
| -------------------------------------------- | ------------------------------------------------------- |
| Same key, same payload                       | Return existing result                                  |
| Same key, different payload                  | Return conflict                                         |
| Two concurrent requests                      | Unique constraint serializes ownership of the key       |
| Different keys, same intended transfer       | Apply business-level duplicate detection where required |
| Server crashes before commit                 | Database rolls back                                     |
| Server crashes after commit, before response | Retry returns committed result                          |
| External payment provider times out          | Mark pending/unknown; reconcile before retrying         |
| Insufficient balance                         | Reject without ledger mutation                          |

For external payments, use a state machine such as `INITIATED → PROCESSING → COMPLETED / FAILED`, provider-side idempotency, and reconciliation jobs. Never assume a timeout means the provider rejected the payment.

## **8. Distributed rate limiting with Redis**

Every Node.js instance must share the same rate-limit state.

Use separate policies for:

- Login and MFA attempts.
- Refresh token endpoints.
- Portfolio reads.
- Document uploads.
- Payment and transfer creation.
- WebSocket connections and messages.

A simple Redis Lua fixed-window limiter:

```lua
local current = redis.call("INCR", KEYS[1])

if current == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end

return current
```

Node.js usage:

```typescript
async function rateLimit(key: string, limit: number, windowSeconds: number) {
  const count = await redis.eval(RATE_LIMIT_SCRIPT, 1, key, windowSeconds);

  if (Number(count) > limit) {
    throw new TooManyRequestsError();
  }
}
```

Build the key from trusted identity:

```plaintext
rate:user:{userId}:transfer
rate:tenant:{tenantId}:upload
rate:ip:{trustedClientIp}:login
```

Use a sliding-window or token-bucket approach if burst behavior matters.

**Redis outage policy:** apply endpoint-specific behavior. For sensitive operations, do not silently disable all abuse protection; use a controlled fallback or reject requests temporarily. The database's transaction constraints must still prevent duplicate transfers.

## **9. Immutable audit events**

Audit events must capture security-sensitive activity, including:

- Login, logout, refresh, and token reuse.
- Permission and role changes.
- Account access and document downloads.
- Transfer creation, approval, rejection, and completion.
- Administrative actions.
- Tenant configuration changes.

Example:

```json
{
  "eventId": "evt_123",
  "tenantId": "tenant_789",
  "actorId": "user_123",
  "action": "TRANSFER_COMPLETED",
  "resourceId": "transfer_456",
  "timestamp": "2026-12-31T10:00:00Z",
  "requestId": "req_789",
  "result": "SUCCESS"
}
```

### **Transactional outbox pattern**

For important business operations:

```plaintext
Database transaction
  ├── Update transfer
  ├── Insert ledger entries
  └── Insert audit/outbox event
          |
        COMMIT
          |
    Outbox publisher
          |
    Durable event queue
          |
    Audit consumer
          |
    Immutable archive
```

This avoids the inconsistency of committing a transfer but losing its audit event because a separate logging request failed.

For tamper resistance:

- Application database role: insert-only audit access where possible.
- No ordinary application update/delete permissions on archived events.
- Hash-chain events and periodically sign checkpoints.
- Archive to S3 with Object Lock in Compliance mode, subject to retention and governance requirements.
- Monitor access to audit infrastructure independently.

A hash chain alone is not sufficient if an attacker can rewrite the entire chain and its checkpoints.

## **10. AWS deployment and CI/CD security**

[🚀 Scaling Heights: Crafting an AWS Architecture with Load Balancer, Auto scaling, ECS Service, ECR, Fargate and Target Groups. | by Aakashlimbad | Medium](https://images.openai.com/static-rsc-4/gtcazF1efhTaaFbjinIw9eAC-dYph3qRbTel5AzNU9z7NlUmSmUV-uBp4icE2_BahQAz0hwKqZ-WhoBgnNhaJXod1QO6yb-tfFM3jurUJKVM0ZEWpJ9NqhwxJq01Fjf-HZjaH5gG31hiZR_lDkTRYYwb2lVvTGvE1ZEJBLI9XSk?purpose=inline)

[Securing containerized build pipelines - Container Build Lens](https://images.openai.com/static-rsc-4/w9QemmU6Y05Ro4SJmPr5BRBXhbBNpCUnOltWo4jc43tzeNQa1e5gfnCFxLEkwPf1duPsItFMB0b_QU7kYFm7WNg7-PILYoUMfjq-bwsaV7coozw0F9TnY9JNtlSynQTXzF_rS9U3wf_nYsP6JzimitCC2jRhbMKXB8ontq8tC8E?purpose=inline)

[モジュール 1: 環境構築と設定 - AWS 環境における脅威検知と対応](https://images.openai.com/static-rsc-4/6wYH2KmOv2iVFTbgAQdlV-oqilo0EeTVUewOS84PhXWVcrFcQkcLCaBQAac8EZxsFbecKKfwzcRKLpGzoHiMcDiTqB-0HOMdyEvd3h3AnAnolKFZfr8T13T8IgxV_C-JHwHsunVmLuvveCovWoW1pDohTwHVomBva2GD3Y_QPH8?purpose=inline)

[AWS CodeDeploy が Amazon ECS の線形デプロイと Canary デプロイをサポートするようになりました | Amazon Web Services ブログ](https://images.openai.com/static-rsc-4/0l94gZqF4EnILdxEtT0XKc_-LCSCwxEaM6LhlfBRvCiRqxp1ctp-AIpMgjnoZNgvjkIoY5uhQiOxP7a38boj4sIMhXPgphw5EE83x4OKgsgHJbbfZ8ERWKJE-bzeHfqRgYB_Ck7L-qUbmzVE2gC6XoUxFryvIpjqLA1NHe9l6QQ?purpose=inline)

10

Recommended deployment layout:

| Component           | AWS service               |
| ------------------- | ------------------------- |
| React static assets | S3 + CloudFront           |
| WAF                 | AWS WAF                   |
| Node.js API         | ECS Fargate               |
| Load balancing      | Application Load Balancer |
| Database            | RDS PostgreSQL            |
| Redis               | ElastiCache for Redis     |
| Documents           | Private S3                |
| Encryption keys     | AWS KMS                   |
| Secrets             | Secrets Manager           |
| Queue               | SQS                       |
| Container registry  | ECR                       |
| Logs and metrics    | CloudWatch                |
| Security posture    | GuardDuty + Security Hub  |

Keep RDS and Redis in private subnets. Only the ALB should accept public inbound application traffic. ECS tasks should access data services through tightly scoped security groups.

### **CI/CD pipeline**

1. **Git push / pull request**

   Branch protection, required reviews, MFA, signed commits where appropriate.

2. **Static checks**

   ESLint, TypeScript, unit tests, secret scanning, SAST.

3. **Dependency and container checks**

   Dependency vulnerability scans, SBOM generation, image scanning.

4. **Build and sign**

   Build immutable container images and sign artifacts.

5. **Deploy to QA**

   Integration tests, tenant isolation tests, API security tests.

6. **Production approval**

   Controlled release, database migration checks, rollback strategy.

7. **Post-deployment**

   Smoke tests, health checks, security alerts and deployment verification.

Use GitHub Actions or AWS CodePipeline with OIDC-based temporary AWS credentials. Avoid long-lived AWS keys in CI secrets. Pin third-party CI actions to reviewed commit SHAs, restrict deployment IAM roles, and separate Dev, QA, and Production accounts or security boundaries.

Database migrations should be backward-compatible during rolling deployments. A rollback of application code must not assume that a destructive database migration can also be reversed.

## **11. Centralized security monitoring**

Use structured logs, metrics, traces, and security events with a shared correlation ID.

**Security event pipeline**

**React / API / WebSocket / Database / AWS**

**CloudWatch Logs + Metrics + OpenTelemetry**

**Detection**

GuardDuty, Security Hub, anomaly rules

**Alerting**

CloudWatch alarms, SNS, incident workflow

**Security operations and incident response**

Monitor these signals:

| Signal                          | Possible response                   |
| ------------------------------- | ----------------------------------- |
| Repeated refresh-token reuse    | Revoke token family and investigate |
| Many failed logins              | Rate-limit and alert                |
| Cross-tenant access attempts    | Deny and create a security event    |
| Unusual transfer activity       | Apply risk controls and review      |
| Repeated upload scan failures   | Quarantine and alert                |
| Sudden permission changes       | Alert and require additional review |
| Redis/session errors            | Alert and apply safe failure policy |
| Unusual administrative activity | Escalate for investigation          |

Never log passwords, raw access tokens, refresh tokens, full payment credentials, or sensitive document contents. Redact sensitive fields at the logging boundary, not only in individual route handlers.

## **12. How all 12 controls work together**

This is the most important architectural part.

Consider a customer initiating a fund transfer while receiving live portfolio updates.

### **End-to-end request flow**

Private S3WebSocket GatewayOutbox WorkerPostgreSQLRedisNode.js APIReact ClientPrivate S3WebSocket GatewayOutbox WorkerPostgreSQLRedisNode.js APIReact ClientTransfer request + JWT + Idempotency-KeyVerify JWT and claimsCheck session and rate limitActive session / allowedBegin transactionCheck tenant and permissionsLock accounts and check balanceInsert transfer, ledger, outboxCommitTransfer resultOutbox event availablePublish portfolio updateVerify authorized subscriptionsAuthorized account update

Document upload follows the same authentication, session, tenant, permission, and rate-limit checks, but uses a separate quarantine and scanning workflow.

### **The seven consistency rules**

These are the rules I would enforce in code reviews and architecture tests.

**1. One identity source**

JWT identifies the caller, but the backend checks the session and current tenant membership. Do not trust client-supplied identity or role information.

**2. One authorization policy**

HTTP routes, WebSocket subscriptions, document downloads, background jobs, and administrative operations must use the same authorization service and policy definitions.

**3. PostgreSQL owns financial truth**

Redis is not the ledger. Account balances, transfers, and ledger entries must be transactionally consistent in the database.

**4. Redis coordinates distributed behavior**

Redis handles session lookup, refresh-token coordination, rate limiting, and real-time event distribution. It must not become an alternative source of financial truth.

**5. Every sensitive operation is tenant-scoped**

Tenant context must be applied to database queries, cache keys, storage objects, queues, WebSocket subscriptions, and audit events.

**6. Important business changes produce durable events**

Use the transactional outbox to ensure transfer and audit events are committed together. Consumers should be idempotent because queue delivery may be repeated.

**7. Revocation must reach every application instance**

Session revocation must affect HTTP requests, refresh requests, and WebSocket connections across all Node.js instances.

## **13. Suggested backend project structure**

```plaintext
src/
├── app.ts
├── config/
│   ├── database.ts
│   ├── redis.ts
│   ├── jwt.ts
│   └── aws.ts
│
├── modules/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── token.service.ts
│   │   └── session.service.ts
│   │
│   ├── tenants/
│   ├── users/
│   ├── authorization/
│   ├── accounts/
│   ├── portfolio/
│   ├── transfers/
│   ├── ledger/
│   ├── documents/
│   ├── audit/
│   └── notifications/
│
├── middleware/
│   ├── authenticate.ts
│   ├── authorize.ts
│   ├── tenant-context.ts
│   ├── rate-limit.ts
│   └── error-handler.ts
│
├── infrastructure/
│   ├── websocket/
│   ├── queue/
│   ├── storage/
│   ├── monitoring/
│   └── security/
│
├── workers/
│   ├── audit.worker.ts
│   ├── document-scan.worker.ts
│   └── notification.worker.ts
│
└── tests/
    ├── security/
    ├── integration/
    └── concurrency/
```

## **14. Critical architecture tests**

Before production, I would require these tests:

| Test                                                | Expected result                                             |
| --------------------------------------------------- | ----------------------------------------------------------- |
| Customer A accesses Customer B's account            | Denied                                                      |
| Tenant A requests Tenant B's document               | Denied                                                      |
| Revoked session makes API request                   | 401                                                         |
| Refresh token is reused                             | Token family revoked according to policy                    |
| Redis goes offline during refresh                   | No unrecorded token rotation                                |
| Two identical transfer requests arrive concurrently | One logical transfer                                        |
| Same idempotency key with different payload         | 409 Conflict                                                |
| Two transfers compete for the same balance          | No overspending                                             |
| WebSocket session is revoked                        | Connection loses access                                     |
| Malware scanner is unavailable                      | File remains quarantined                                    |
| Audit publisher restarts                            | Unpublished outbox events are retried                       |
| Deployment fails                                    | Previous compatible application version remains recoverable |

## **15. Implementation roadmap**

I would build this in the following order because later features depend on earlier security boundaries.

1. **Foundation**

   PostgreSQL schema, tenant model, user model, Redis connection, configuration, secrets.

2. **Authentication and sessions**

   JWT access tokens, refresh rotation, session revocation, MFA integration.

3. **Authorization**

   RBAC, permissions, resource ownership, tenant isolation, RLS.

4. **Financial domain**

   Accounts, portfolio, ledger, transfer state machine, idempotency.

5. **Documents and real-time**

   Secure uploads, scanning, WebSocket authorization, portfolio event delivery.

6. **Audit and operations**

   Transactional outbox, immutable archive, distributed rate limiting, monitoring.

7. **AWS production deployment**

   Infrastructure as code, CI/CD, IAM, security scanning, staged deployment and recovery tests.

### **Senior-level interview conclusion**

If I were explaining this architecture in an interview, I would emphasize:

> I would not treat the 12 security controls as independent middleware components. I would build a shared identity and authorization context, enforce tenant isolation at both application and database layers, and use PostgreSQL transactions as the source of truth for financial operations. Redis would coordinate sessions, refresh rotation, rate limiting, and real-time delivery, but it would never own financial state. For reliability, I would use idempotency keys, database constraints, transactional outbox events, and revocation propagation across HTTP and WebSocket connections. Finally, centralized monitoring and immutable audit storage would provide traceability across the entire system.

**The key trade-off:** security checks must be consistent, but they should not all depend on one infrastructure component. For example, Redis being unavailable should not allow duplicate transfers, and a WebSocket notification failure should not undo a committed transfer.

The next useful step is to implement this as a working TypeScript project, starting with the PostgreSQL schema, Redis session service, JWT authentication middleware, and tenant-aware authorization layer.
