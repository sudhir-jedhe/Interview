# **Node.js Interview Questions – Part 14**

## **Security & Best Practices**

Security is one of the most important topics for a Senior Node.js Developer, particularly when working on banking, insurance, financial services and applications handling customer information.

In interviews, don't just explain the security tool. Explain:

- What security risk it prevents.
- How you implement it in Express.js.
- What happens if the application is not protected.
- How you handle it in production.

Let's use a banking application as a practical example.

## **1. How do you secure a Node.js application?**

A Node.js application should be protected at multiple levels: network, application, authentication, authorization, database and infrastructure.

### **Important security practices**

| Security practice              | Purpose                                          |
| ------------------------------ | ------------------------------------------------ |
| HTTPS                          | Encrypts communication between client and server |
| Helmet                         | Configures security-related HTTP headers         |
| Input validation               | Rejects invalid or unexpected input              |
| SQL/NoSQL injection prevention | Prevents malicious database queries              |
| Authentication                 | Verifies user identity                           |
| Authorization                  | Checks user permissions                          |
| Rate limiting                  | Prevents excessive requests                      |
| CORS                           | Controls browser cross-origin access             |
| Dependency scanning            | Detects vulnerable packages                      |
| Secret management              | Protects passwords and API keys                  |
| Secure cookies                 | Reduces cookie theft and CSRF risks              |
| Logging and monitoring         | Helps detect suspicious activity                 |

### **Example: Basic Express security configuration**

```javascript
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();

app.use(helmet());

app.use(cors({
  origin: "https://mybank.com"
}));

app.use(express.json({
  limit: "10kb"
}));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
}));
```

This is a starting point, not a complete security configuration. Authentication, authorization, validation, secure cookies and production-specific rate-limit configuration are still required.

### **Real-world banking scenario**

Suppose a banking API exposes:

```plaintext
POST /login
GET /accounts
POST /transfer
GET /transactions
```

I would implement:

1. HTTPS for all external communication.
2. Helmet for security headers.
3. JWT or secure sessions for authentication.
4. Role and resource-level authorization.
5. Input validation for every API.
6. Rate limiting for sensitive endpoints.
7. Parameterized database queries.
8. Secure secret management.
9. Audit logging for financial operations.
10. Dependency vulnerability scanning.

**Senior-level point:** Security should be implemented as a layered defense. No single middleware or library can secure the entire application.

## **2. What is Helmet and why is it used in Node.js?**

Helmet is an Express middleware that sets HTTP security headers to help protect web applications against common browser-based attacks.

### **Installation**

```bash
npm install helmet
```

### **Implementation**

```javascript
const express = require("express");
const helmet = require("helmet");

const app = express();

app.use(helmet());
```

### **Important security headers**

| Header                       | Purpose                                       |
| ---------------------------- | --------------------------------------------- |
| Content-Security-Policy      | Controls which resources the browser can load |
| X-Content-Type-Options       | Prevents MIME-type sniffing                   |
| Strict-Transport-Security    | Tells browsers to use HTTPS                   |
| X-Frame-Options              | Helps prevent clickjacking                    |
| Referrer-Policy              | Controls referrer information                 |
| Cross-Origin-Resource-Policy | Controls cross-origin resource loading        |

### **Example: Custom Content Security Policy**

```javascript
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"]
      }
    }
  })
);
```

This policy is illustrative. A real application may need carefully reviewed exceptions for trusted scripts, APIs, fonts and other resources.

### **Real-world scenario**

Your banking website can be embedded inside a malicious website using an iframe.

An attacker may attempt a clickjacking attack to trick users into performing unintended actions.

The `frame-ancestors` directive in Content Security Policy can restrict which websites are allowed to embed your application.

**Important interview distinction:**

- Helmet configures security headers.
- It does not automatically prevent every XSS attack.
- It does not replace input validation or output encoding.
- It does not replace authentication and authorization.

## **3. How do you prevent SQL/NoSQL injection in Node.js?**

Injection occurs when untrusted user input is interpreted as part of a database query instead of being treated as data.

### **SQL injection example**

Unsafe code:

```javascript
const query =
  `SELECT * FROM users WHERE email = '${email}'`;
```

An attacker may provide specially crafted input to change the meaning of the SQL query.

### **Solution: Parameterized queries**

```javascript
const result = await db.query(
  "SELECT * FROM users WHERE email = $1",
  [email]
);
```

Here, the input is passed separately from the SQL statement.

### **NoSQL injection example**

Unsafe MongoDB query:

```javascript
const user = await User.findOne({
  email: req.body.email,
  password: req.body.password
});
```

If the application accepts arbitrary objects, an attacker might send:

```json
{
  "email": {
    "$ne": null
  },
  "password": {
    "$ne": null
  }
}
```

The query may behave differently from what the developer intended.

### **Prevention using validation**

```javascript
const { body, validationResult } = require("express-validator");

app.post(
  "/login",
  body("email").isEmail(),
  body("password").isString().isLength({ min: 8 }),
  async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    // Continue with authentication logic
  }
);
```

For MongoDB, also ensure that the application constructs queries using expected scalar values and does not accept arbitrary client-supplied query operators.

### **Prevention techniques**

1. Use parameterized SQL queries.
2. Validate request types and formats.
3. Use allowlists for accepted fields.
4. Avoid directly passing request objects into database queries.
5. Use least-privilege database accounts.
6. Keep database libraries updated.

**Real-world scenario:** A customer sends a malicious account ID containing MongoDB operators. The API should reject it rather than allowing the client to control the database query structure.

**Senior-level point:** ORM usage alone does not guarantee injection protection. Unsafe raw queries and dynamically constructed filters can still introduce vulnerabilities.

## **4. How do you implement authentication in Node.js?**

Authentication verifies the identity of a user.

For example, when a customer logs in to a banking application, the backend verifies the supplied credentials.

### **Common authentication approaches**

| Approach                   | Description                          | Typical use                  |
| -------------------------- | ------------------------------------ | ---------------------------- |
| JWT                        | Signed token containing claims       | Stateless API authentication |
| Session-based              | Server maintains session state       | Traditional web applications |
| OAuth 2.0 / OpenID Connect | Delegated authorization and identity | Third-party login and SSO    |

### **JWT authentication flow**

**1. User submits login credentials**

**2. Backend verifies credentials**

**3. Server issues signed access token**

**4. Client sends token with API request**

**5. Backend verifies token and claims**

**6. Request proceeds to authorization**

### **Example: Generate JWT**

Install:

```bash
npm install jsonwebtoken
```

```javascript
const jwt = require("jsonwebtoken");

function generateToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "15m",
      algorithm: "HS256"
    }
  );
}
```

### **Verify JWT**

```javascript
function authenticate(req, res, next) {

  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"]
      }
    );

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}
```

### **Important security practices**

- Use a strong signing key.
- Keep access tokens short-lived.
- Validate signature, expiry, issuer and audience as appropriate.
- Implement refresh-token rotation and revocation where needed.
- Never store passwords in plain text.
- Use bcrypt or Argon2 for password hashing.
- Protect browser cookies with `HttpOnly`, `Secure` and appropriate `SameSite` settings.
- Avoid storing sensitive tokens in browser local storage when a safer architecture is available.

**Senior-level point:** JWT authentication and authorization are different. A valid JWT proves that a token is valid; it does not automatically mean the user can access every resource.

## **5. How do you implement authorization in Node.js?**

Authorization determines what an authenticated user is allowed to access or perform.

**Authentication = Who are you?**

**Authorization = What are you allowed to do?**

### **Common authorization approaches**

**1. Role-Based Access Control (RBAC)**

Permissions are assigned based on user roles.

Example:

| Role     | Permission                                    |
| -------- | --------------------------------------------- |
| Admin    | Manage users and accounts                     |
| Manager  | View reports and approve permitted operations |
| Customer | Access own account and transactions           |
| Guest    | Access public resources                       |

Implementation:

```javascript
function authorize(...allowedRoles) {
  return (req, res, next) => {

    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required"
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    next();
  };
}
```

Usage:

```javascript
app.delete(
  "/users/:id",
  authenticate,
  authorize("ADMIN"),
  deleteUser
);
```

**2. Attribute-Based Access Control (ABAC)**

Access decisions depend on attributes such as:

- User role.
- Department.
- Account ownership.
- Transaction amount.
- Location.
- Resource status.

Example:

A customer can access only their own bank account.

```javascript
async function authorizeAccount(req, res, next) {
  const account = await Account.findById(req.params.accountId);

  if (!account) {
    return res.status(404).json({
      message: "Account not found"
    });
  }

  if (account.customerId.toString() !== req.user.userId) {
    return res.status(403).json({
      message: "You cannot access this account"
    });
  }

  req.account = account;
  next();
}
```

### **RBAC vs ABAC**

| RBAC                            | ABAC                                                          |
| ------------------------------- | ------------------------------------------------------------- |
| Based on roles                  | Based on attributes and policies                              |
| Simpler to implement            | More flexible                                                 |
| Example: Admin can delete users | Example: Manager can approve transfers below an allowed limit |
| Good for role-based permissions | Good for complex access rules                                 |

**Senior-level point:** Never depend only on frontend route protection. Authorization must be enforced on the backend for every protected resource and operation. Also, avoid trusting user IDs or roles supplied directly by the client.

## **6. What is Cross-Origin Resource Sharing (CORS) and how do you handle it?**

CORS stands for Cross-Origin Resource Sharing.

It is a browser security mechanism that controls whether a web page from one origin can access resources from another origin.

An origin consists of:

- Protocol.
- Hostname.
- Port.

For example:

```plaintext
Frontend: https://mybank.com
Backend:  https://api.mybank.com
```

These are different origins because their hostnames differ.

### **Example using Express**

Install:

```bash
npm install cors
```

Implementation:

```javascript
const cors = require("cors");

app.use(cors({
  origin: "https://mybank.com",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
```

### **What happens when CORS is enabled?**

1. Browser sends a request to the backend.
2. Backend responds with appropriate CORS headers.
3. Browser checks whether the requesting origin is allowed.
4. Browser allows or blocks JavaScript access to the response.

### **What is a preflight request?**

For certain cross-origin requests, the browser sends an `OPTIONS` request before the actual request.

It checks whether the server permits the requested method and headers.

Example:

```http
OPTIONS /transfer HTTP/1.1
Origin: https://mybank.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: authorization, content-type
```

### **Important interview points**

- CORS is enforced by browsers, not a replacement for backend authorization.
- CORS does not prevent direct API requests from tools such as Postman or curl.
- Avoid using `origin: "*"` for sensitive credentialed APIs.
- When using cookies, configure `credentials: true` and specify an explicit allowed origin.
- Configure `Access-Control-Allow-Credentials` carefully.

**Senior-level scenario:** Your React application works locally but the browser blocks API requests in production. Check the request origin, preflight response, allowed methods, allowed headers and credentials configuration.

## **7. How do you protect Node.js applications from XSS (Cross-Site Scripting)?**

XSS occurs when an attacker injects malicious scripts into a web application and those scripts execute in another user's browser.

### **Types of XSS**

| Type          | Explanation                                                                         |
| ------------- | ----------------------------------------------------------------------------------- |
| Stored XSS    | Malicious script is stored and later served to users                                |
| Reflected XSS | Malicious input is reflected in a response                                          |
| DOM-based XSS | Client-side JavaScript processes unsafe data and creates an injection vulnerability |

### **Example of unsafe frontend code**

```javascript
element.innerHTML = userInput;
```

If `userInput` contains malicious HTML or JavaScript, it may execute in the browser.

### **How to prevent XSS?**

**1. Output encoding**

When displaying untrusted text, render it as text rather than interpreting it as HTML.

In React:

```javascript
function UserProfile({ name }) {
  return <h2>{name}</h2>;
}
```

React escapes text values by default.

Avoid using `dangerouslySetInnerHTML` with untrusted content.

**2. Sanitize HTML when HTML is genuinely required**

DOMPurify is commonly used in browser applications to sanitize HTML.

```javascript
const cleanHTML = DOMPurify.sanitize(userProvidedHTML);
```

**3. Use Content Security Policy**

Configure CSP through Helmet to restrict the scripts and other resources that the browser can load.

**4. Avoid unsafe DOM operations**

Avoid inserting untrusted data through:

- `innerHTML`
- `document.write()`
- Unsafe HTML templates
- Untrusted script URLs

**5. Validate input**

Validate data on the server, but remember that input validation alone does not replace output encoding.

### **Real-world scenario**

A banking application allows customers to enter a beneficiary name.

An attacker enters malicious HTML as the beneficiary name.

If the application displays this value as executable HTML, it may cause XSS.

The application should store and display the value safely, treating it as text.

**Senior-level point:** React's default escaping helps protect text rendering, but it does not automatically secure every DOM operation, URL, third-party component or HTML injection.

## **8. How do you prevent CSRF (Cross-Site Request Forgery)?**

CSRF is an attack where a malicious website tricks an authenticated user's browser into sending an unwanted request to another website.

It is particularly relevant when authentication uses cookies that browsers automatically attach to requests.

### **Example scenario**

A customer logs in to:

```plaintext
https://mybank.com
```

The browser stores an authentication cookie.

The customer visits a malicious website while still logged in.

That website attempts to trigger an unwanted transfer request to the banking application.

If the application does not properly protect state-changing requests, the browser may send the authentication cookie automatically.

### **Prevention techniques**

**1. CSRF tokens**

The server generates a token and the client sends it with state-changing requests.

Example:

```http
POST /transfer
Cookie: session=...
X-CSRF-Token: generated-token
```

The server validates the token before processing the operation.

**2. SameSite cookies**

Configure authentication cookies:

```javascript
res.cookie("session", sessionId, {
  httpOnly: true,
  secure: true,
  sameSite: "lax"
});
```

`SameSite=Strict` may provide stronger cross-site restrictions, but can affect legitimate navigation and integrations.

**3. Validate Origin and Referer**

For sensitive browser-based operations, validate request origins as an additional protection.

**4. Avoid state-changing GET requests**

Use POST, PUT, PATCH or DELETE for operations that modify application state.

### **Important interview point**

CSRF protection is especially important for cookie-based authentication.

A typical API using an explicitly supplied bearer token that is not automatically attached by the browser has a different CSRF risk profile, though XSS and token theft remain important concerns.

**Note:** The older `csurf` Express middleware is deprecated and archived. For new projects, use a maintained CSRF protection implementation or a correctly implemented synchronizer-token/double-submit-cookie pattern rather than blindly copying old tutorials.

## **9. How do you secure API keys and secrets in Node.js?**

Secrets include:

- Database passwords.
- JWT signing keys.
- Third-party API keys.
- OAuth client secrets.
- Cloud credentials.
- Encryption keys.

### **Incorrect approach**

```javascript
const API_KEY = "my-secret-api-key";
```

Why is this dangerous?

- Secrets can be committed to Git.
- Developers may expose them in logs.
- Anyone with access to the source may retrieve them.
- Leaked secrets can be abused.

### **Better approach: Environment variables**

```javascript
const apiKey = process.env.API_KEY;
```

For local development, use `.env`:

```plaintext
API_KEY=your-secret-key
JWT_SECRET=your-jwt-secret
```

Load it using:

```javascript
require("dotenv").config();
```

Add `.env` to `.gitignore`.

### **Production approach: Secret managers**

| Platform     | Secret management   |
| ------------ | ------------------- |
| AWS          | AWS Secrets Manager |
| Azure        | Azure Key Vault     |
| Google Cloud | Secret Manager      |
| HashiCorp    | Vault               |

### **Best practices**

1. Never hardcode secrets.
2. Never commit `.env` files.
3. Use different secrets for different environments.
4. Apply least-privilege access.
5. Rotate secrets periodically and after suspected exposure.
6. Audit secret access.
7. Avoid printing secrets in application logs.
8. Prefer managed workload identities over long-lived cloud credentials.

**Real-world scenario:** Your application connects to MongoDB using a database password. Store the credential in a secret manager and provide it to the application through a secure runtime mechanism.

**Senior-level point:** Environment variables are a delivery mechanism, not a complete secret-management solution. Access control, rotation, auditing and protection of runtime environments are also necessary.

## **10. What is rate limiting and why is it important?**

Rate limiting controls how many requests a client can make within a specified time window.

It protects APIs against:

- Brute-force attempts.
- API abuse.
- Excessive automated requests.
- Resource exhaustion.
- Some forms of denial-of-service activity.

### **Example using express-rate-limit**

Install:

```bash
npm install express-rate-limit
```

Implementation:

```javascript
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: {
    message: "Too many requests. Try again later."
  }
});

app.use("/api", limiter);
```

This allows up to 100 requests per IP during a 15-minute window under the configured limiter.

### **Different rate-limiting strategies**

| Strategy       | Explanation                                          |
| -------------- | ---------------------------------------------------- |
| Fixed window   | Counts requests within fixed time intervals          |
| Sliding window | Tracks requests over a moving time interval          |
| Token bucket   | Allows bursts while controlling average request rate |
| Leaky bucket   | Processes requests at a controlled rate              |

### **Real-world banking scenario**

Suppose an attacker repeatedly calls:

```plaintext
POST /login
```

to guess customer passwords.

You can implement:

- Per-IP rate limits.
- Per-account failed-login limits.
- Increasing delays after repeated failures.
- CAPTCHA or additional verification when suspicious activity occurs.
- MFA.

### **Distributed rate limiting**

If your application runs on multiple Node.js instances, an in-memory counter on each instance is insufficient for a global limit.

Use Redis or another shared store to maintain distributed counters.

**Senior-level point:** Rate limiting is not a complete DDoS protection solution. Combine application-level limits with API gateway, CDN, WAF and infrastructure-level protections.

## **11. How do you prevent brute-force attacks on login endpoints?**

A brute-force attack attempts to guess passwords by repeatedly submitting different combinations.

### **Example**

An attacker repeatedly tries:

```plaintext
POST /login

username: customer@example.com
password: password123

username: customer@example.com
password: admin123

username: customer@example.com
password: test123
```

### **Prevention techniques**

**1. Rate limiting**

Limit login attempts per IP and account.

**2. Progressive delays**

Increase the waiting time after repeated failures.

**3. Account protection**

Temporarily restrict suspicious authentication attempts without allowing attackers to permanently lock out legitimate users.

**4. Multi-factor authentication**

Require an additional verification factor.

**5. CAPTCHA or risk-based challenges**

Use challenges when suspicious behavior is detected.

**6. Password hashing**

Use Argon2id or bcrypt with appropriate parameters to store passwords securely.

**7. Monitoring and alerts**

Detect repeated failed login attempts and unusual login patterns.

### **Example login rate limiter**

```javascript
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

app.use("/login", loginLimiter);
```

This is a basic IP-based example. For production, also consider distributed account-level controls and the behavior of legitimate users behind shared IP addresses.

### **Real-world scenario**

A customer has five failed login attempts within a short period.

The application should:

1. Record the failed attempts.
2. Apply appropriate throttling.
3. Trigger additional verification if necessary.
4. Notify the customer when suspicious activity is detected.
5. Log security events for investigation.

**Senior-level point:** Don't implement permanent account lockout based only on failed attempts. Attackers could deliberately lock other users out. Prefer progressive throttling and risk-based controls.

## **12. How do you securely handle file uploads in Node.js?**

File upload security is important because attackers may upload malicious files or extremely large files to compromise application availability or security.

### **Common risks**

- Uploading executable files.
- Uploading malicious HTML or scripts.
- Uploading oversized files.
- Path traversal attacks.
- Malware-infected documents.
- Overwriting existing files.

### **Example using Multer**

Install:

```bash
npm install multer
```

Implementation:

```javascript
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 1
  },

  fileFilter: (req, file, callback) => {

    const allowedTypes = [
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(
        new Error("Unsupported file type")
      );
    }

    callback(null, true);
  }
});

app.post("/upload", upload.single("file"), (req, res) => {
  res.json({
    message: "File received successfully"
  });
});
```

This example validates the declared MIME type, but that value is supplied by the client and can be spoofed. Production systems must also inspect the actual file signature and validate the content.

### **File upload best practices**

1. Validate file size.
2. Validate file extension and actual content.
3. Generate random server-side filenames.
4. Never trust client-supplied filenames.
5. Store files outside the public web root or in private cloud storage.
6. Scan files for malware where appropriate.
7. Restrict upload permissions.
8. Avoid executing uploaded files.
9. Use short-lived signed URLs for controlled downloads.
10. Apply upload rate limits.

### **Real-world banking scenario**

A banking application allows customers to upload identity documents for KYC verification.

I would:

- Allow only required file formats.
- Verify the actual file type.
- Limit file size.
- Store documents in private object storage.
- Encrypt data at rest.
- Scan uploaded documents.
- Restrict access using authorization.
- Maintain audit logs.

**Senior-level point:** Never assume that a file is safe simply because its extension is `.pdf` or `.jpg`.

## **13. What is OWASP Top 10 and why is it important for Node.js applications?**

OWASP stands for Open Worldwide Application Security Project.

OWASP publishes security guidance and resources to help developers identify and prevent common application security vulnerabilities.

The OWASP Top 10 is a widely used awareness document covering major web application security risks.

### **OWASP Top 10 categories**

The 2025 edition lists these categories:

| Category                                     | Explanation                                           |
| -------------------------------------------- | ----------------------------------------------------- |
| A01 – Broken Access Control                  | Users access resources they should not access         |
| A02 – Security Misconfiguration              | Incorrect or insecure application configuration       |
| A03 – Software Supply Chain Failures         | Risks in software dependencies and build processes    |
| A04 – Cryptographic Failures                 | Improper protection of sensitive information          |
| A05 – Injection                              | Untrusted input changes query or command behavior     |
| A06 – Insecure Design                        | Security weaknesses in application design             |
| A07 – Authentication Failures                | Weak or incorrectly implemented authentication        |
| A08 – Software or Data Integrity Failures    | Untrusted or compromised software/data updates        |
| A09 – Security Logging and Alerting Failures | Security events are not adequately logged or detected |
| A10 – Mishandling of Exceptional Conditions  | Improper handling of errors and unexpected states     |

### **How does this apply to Node.js?**

For example, in an Express banking API:

| Security risk             | Node.js protection                                    |
| ------------------------- | ----------------------------------------------------- |
| Broken access control     | RBAC, ABAC and resource-level authorization           |
| Security misconfiguration | Helmet, secure defaults and environment configuration |
| Supply chain failures     | Dependency scanning and lockfiles                     |
| Cryptographic failures    | TLS, secure password hashing and encryption           |
| Injection                 | Parameterized queries and input validation            |
| Insecure design           | Threat modeling and security reviews                  |
| Authentication failures   | Secure sessions, JWT validation and MFA               |
| Integrity failures        | Verified dependencies and protected CI/CD             |
| Logging failures          | Audit logs, monitoring and alerting                   |
| Exceptional conditions    | Centralized error handling and safe failure behavior  |

### **Important interview point**

OWASP Top 10 is an awareness resource, not a complete security certification or exhaustive checklist.

For a more detailed security verification process, also consider the OWASP Application Security Verification Standard (ASVS).

**Senior-level point:** Security should be included throughout the software development lifecycle: requirements, architecture, coding, testing, deployment and monitoring.

## **14. How do you prevent sensitive data exposure?**

Sensitive data exposure occurs when confidential information is accidentally or improperly disclosed to unauthorized users.

Examples include:

- Passwords.
- API keys.
- Access tokens.
- Customer personal information.
- Bank account details.
- Payment information.
- Identity documents.

### **Important prevention techniques**

**1. Encrypt data in transit**

Use HTTPS/TLS for communication between clients and servers.

**2. Encrypt sensitive data at rest**

Use appropriate database or storage encryption and managed encryption keys.

**3. Password hashing**

Never store passwords as plain text.

Use Argon2id or bcrypt with appropriate parameters.

**4. Avoid logging sensitive data**

Incorrect:

```javascript
logger.info({
  email: user.email,
  password: user.password,
  token: accessToken
});
```

Better:

```javascript
logger.info({
  userId: user.id,
  action: "LOGIN_SUCCESS"
});
```

**5. Mask sensitive information**

For example:

```plaintext
Account Number: XXXX-XXXX-1234
```

**6. Use secure secret management**

Store credentials and encryption keys in an appropriate secret-management system.

**7. Apply least privilege**

Only allow authorized users and services to access sensitive data.

**8. Avoid exposing unnecessary API fields**

Do not return internal database fields or confidential information to the frontend.

### **Real-world banking scenario**

A customer requests:

```http
GET /accounts/101
```

The backend should:

1. Authenticate the user.
2. Verify that the user is authorized to access account 101.
3. Retrieve only the required account fields.
4. Mask sensitive information where appropriate.
5. Return a safe response.
6. Record the access event without logging unnecessary sensitive details.

**Senior-level point:** Encryption alone is not sufficient. You also need authorization, secure key management, data minimization, masking, retention policies and secure logging.

