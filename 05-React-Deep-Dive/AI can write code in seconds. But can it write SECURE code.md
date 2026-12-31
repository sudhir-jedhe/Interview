This is an important senior-level engineering topic: **AI-generated code must go through the same security review as human-written code, and often needs additional scrutiny because the developer may not fully understand the generated implementation.**

Let's turn these five points into a practical security checklist for a React + Node.js + PostgreSQL application.

# **1. Injection vulnerabilities**

**Scenario:** An AI agent implements a search API.

Unsafe implementation:

```typescript
const query = `
  SELECT * FROM users
  WHERE name = '${req.query.name}'
`;

const result = await db.query(query);
```

The problem is that untrusted input is concatenated into SQL.

Safer implementation:

```typescript
const result = await db.query("SELECT * FROM users WHERE name = $1", [
  req.query.name,
]);
```

Other injection risks:

- SQL injection.
- NoSQL injection.
- Command injection.
- Cross-site scripting (XSS).
- Server-side template injection.

**Senior-level review question:** Can user-controlled data influence the structure of a query or command?

# **2. Broken authorization**

This is particularly important in banking, insurance and financial applications.

**Scenario:** A user requests transaction details.

Potentially vulnerable code:

```typescript
app.get("/transactions/:userId", async (req, res) => {
  const transactions = await db.transaction.findMany({
    where: {
      userId: req.params.userId,
    },
  });

  res.json(transactions);
});
```

The API trusts the user ID supplied in the URL.

A safer approach:

```typescript
app.get("/transactions", authenticate, async (req, res) => {
  const transactions = await db.transaction.findMany({
    where: {
      userId: req.user.id,
    },
  });

  res.json(transactions);
});
```

The server derives the identity from the authenticated session or verified token.

Additional checks:

- Is the user authenticated?
- Does the user own the requested resource?
- Does the user have the required role?
- Does the user belong to the correct tenant?
- Is authorization checked on every sensitive operation?

**Important:** Hiding a button in React is not authorization. The backend must enforce access control.

# **3. Exposed secrets**

AI-generated code may accidentally introduce hardcoded credentials.

Unsafe:

```typescript
const config = {
  apiKey: "sk-example-secret",
  databaseUrl: "postgres://admin:password@localhost/db",
};
```

Safer:

```typescript
const apiKey = process.env.EXTERNAL_API_KEY;

if (!apiKey) {
  throw new Error("EXTERNAL_API_KEY is not configured");
}
```

Security checks:

- Never commit `.env` files containing secrets.
- Add appropriate entries to `.gitignore`.
- Scan repositories for credentials.
- Rotate credentials if they have been exposed.
- Use a secret manager in production.
- Avoid logging authorization headers and tokens.

Useful tools:

- Gitleaks — secret detection.
- GitHub Secret Scanning — repository credential detection.

# **4. Vulnerable dependencies**

An AI agent might install a package without evaluating its security history, maintenance or supply-chain risk.

For example:

```bash
npm install some-package
```

Before shipping, inspect:

```bash
npm audit
npm outdated
npm ls
```

Consider:

- Known vulnerabilities.
- Transitive dependencies.
- Package maintenance status.
- Suspicious install scripts.
- Unexpected dependency changes.
- Lockfile modifications.

Useful tools:

- Dependabot.
- Snyk.
- Socket.

Remember: blindly updating every package can also introduce breaking changes. Review updates and test them.

# **5. Missing security verification**

This is where many AI-generated implementations fail.

A feature can pass its normal functional test but fail under malicious or unexpected conditions.

Consider a login endpoint:

| Test scenario                  | Expected behavior       |
| ------------------------------ | ----------------------- |
| Valid credentials              | Login succeeds          |
| Invalid password               | Authentication rejected |
| Missing password               | Validation error        |
| Malformed input                | Request rejected        |
| Excessive login attempts       | Rate limiting applied   |
| Expired token                  | Request rejected        |
| Revoked session                | Request rejected        |
| Access another user's resource | Authorization denied    |

Security testing should include both positive and negative cases.

# **6. Security verification architecture**

A production-oriented workflow should look like this:

**AI-generated code**

Implementation and dependency changes

**Static analysis (SAST)**

ESLint security rules, Semgrep, CodeQL

**Dependency and secret scanning**

npm audit, Dependabot, Gitleaks

**Security testing**

Authorization, injection, validation, session and API tests

**Human security review**

Business logic, trust boundaries and permissions

**Verified release**

Only after required security gates pass

# **7. Senior developer: 10 security scenarios to practice**

These are useful interview questions and real code-review situations.

1. AI generates an API that accepts `userId` from the frontend. How do you prevent IDOR?
2. AI uses string concatenation to construct a database query. How do you identify and fix SQL injection?
3. An API key is committed to Git and subsequently removed. Is the secret safe?
4. A React application stores an access token in localStorage. What are the security trade-offs?
5. AI creates an upload endpoint accepting arbitrary files. What validations are required?
6. A user changes a URL parameter to access another tenant's records. How do you prevent cross-tenant access?
7. A dependency scanner reports a critical vulnerability in a transitive dependency. How do you respond?
8. An API has authentication but no rate limiting. What attacks become easier?
9. A developer uses `dangerouslySetInnerHTML` with API-provided content. What protections are necessary?
10. All automated tests pass, but an AI agent has introduced a new authorization bypass. How would you detect it?

# **8. A reusable AI code-review prompt**

You can add this to your AI engineering workflow before accepting generated changes.

# Security Review Instructions for AI-Generated Code

Act as a senior application security engineer.

Review all modified files and identify security vulnerabilities.

Evaluate:

1. Injection vulnerabilities:
   - SQL and NoSQL injection
   - Command injection
   - XSS
   - Unsafe deserialization
2. Authentication and authorization:
   - IDOR
   - Broken access control
   - Privilege escalation
   - Cross-tenant data access
   - Session and token validation
3. Secrets:
   - Hardcoded API keys
   - Credentials in source code
   - Sensitive information in logs
4. Dependencies:
   - Known vulnerabilities
   - Unexpected dependencies
   - Risky package installation scripts
5. API and application security:
   - Input validation
   - Rate limiting
   - CSRF
   - CORS configuration
   - Secure file uploads
   - Error information disclosure

For every finding, provide:

- Severity: Critical / High / Medium / Low
- Affected file and line
- Vulnerable code
- Exploitation conditions
- Recommended remediation
- A security test that verifies the fix

Do not claim that the application is secure simply because tests pass.

Do not modify files until the findings have been presented for review. Require approval before destructive changes or security-sensitive modifications.

## **Final takeaway**

The most important distinction is between three different questions:

- **Does the code work?** Functional correctness.
- **Does the code behave safely under hostile conditions?** Security.
- **Can we demonstrate that it meets our requirements?** Independent verification.

A mature AI-assisted engineering workflow needs all three. This is also why security gates should exist outside the AI agent: the system that generates code should not be the only system responsible for declaring that code safe.

# **10 Senior-Level Application Security Interview Questions and Answers**

These scenarios focus on practical security engineering in a React + Node.js + Express + PostgreSQL application.

The key principle is: **Never trust frontend input for security decisions. Enforce security at the backend, database and infrastructure layers.**

## **1. AI generates an API that accepts&#x20;**`userId`**&#x20;from the frontend. How do you prevent IDOR?**

**IDOR (Insecure Direct Object Reference)** occurs when a user can access another user's resources by manipulating an identifier.

### **Vulnerable implementation**

```typescript
app.get("/api/accounts/:userId", async (req, res) => {
  const account = await prisma.account.findMany({
    where: {
      userId: req.params.userId,
    },
  });

  res.json(account);
});
```

Problem:

- User A authenticates.
- User A changes the URL to User B's ID.
- Backend trusts the supplied ID.
- User A might access User B's data.

### **Secure implementation**

```typescript
app.get("/api/accounts", authenticate, async (req, res) => {
  const accounts = await prisma.account.findMany({
    where: {
      userId: req.user.id,
    },
  });

  res.json(accounts);
});
```

Here, `req.user.id` comes from the verified authentication context, not the request body or URL.

For resources that have their own IDs:

```typescript
app.get("/api/accounts/:accountId", authenticate, async (req, res) => {
  const account = await prisma.account.findFirst({
    where: {
      id: req.params.accountId,
      userId: req.user.id,
    },
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  res.json(account);
});
```

**Senior-level considerations:**

- Check ownership on every read and write.
- Apply authorization to nested resources.
- Avoid relying on unpredictable UUIDs as authorization.
- Use centralized authorization middleware or policies.
- Consider returning 404 instead of 403 where resource existence should be concealed.

**Interview takeaway:** Authentication identifies the user; authorization determines whether that user can access the requested resource.

## **2. AI uses string concatenation to construct a database query. How do you identify and fix SQL injection?**

SQL injection occurs when untrusted input changes the structure or meaning of a SQL statement.

### **Vulnerable code**

```typescript
const email = req.query.email;

const query = `
  SELECT * FROM users
  WHERE email = '${email}'
`;

const result = await db.query(query);
```

An attacker could supply crafted input that changes the SQL expression.

### **Secure solution: Parameterized queries**

```typescript
const result = await db.query("SELECT * FROM users WHERE email = $1", [
  req.query.email,
]);
```

The database treats the supplied value as data rather than executable SQL.

### **How do you identify it?**

Use multiple techniques:

| Technique           | Purpose                                   |
| ------------------- | ----------------------------------------- |
| Code review         | Find string concatenation in SQL          |
| SAST                | Detect unsafe query construction          |
| DAST                | Identify exploitable application behavior |
| Dependency scanning | Detect vulnerable database libraries      |
| Security tests      | Verify parameterized query behavior       |

Tools worth exploring:

- Semgrep
- CodeQL
- OWASP ZAP

**Important edge case:** SQL parameters cannot generally represent table names, column names or sort directions. For dynamic identifiers, use strict allowlists.

```typescript
const allowedSortFields = ["createdAt", "amount", "status"] as const;

const sortField = allowedSortFields.includes(
  req.query.sort as (typeof allowedSortFields)[number],
)
  ? req.query.sort
  : "createdAt";
```

**Interview takeaway:** Parameterized queries protect values; allowlists protect dynamic query structure.

## **3. An API key is committed to Git and subsequently removed. Is the secret safe?**

No — assume compromised

Removing a secret from the latest commit does not remove it from Git history.

It might still exist in:

- Previous commits.
- Other branches and tags.
- Forks and cloned repositories.
- CI/CD logs.
- Build artifacts.
- Developer machines.
- Cached backups.

### **Correct response**

1. Revoke the exposed credential.
2. Generate a replacement.
3. Update the secret manager or deployment environment.
4. Inspect logs for suspicious usage.
5. Remove the exposed value from Git history if appropriate.
6. Review forks, branches and other exposure points.
7. Add secret scanning to prevent recurrence.

Example:

```bash
git log --all -S"EXPOSED_SECRET" --oneline
```

Useful prevention:

```bash
gitleaks detect
```

Use environment variables or a managed secret store rather than hardcoding credentials.

**Senior-level point:** History rewriting is cleanup, not remediation. Credential rotation is the critical security action.

## **4. A React application stores an access token in localStorage. What are the security trade-offs?**

The main risk is that JavaScript running in the page can access localStorage.

If an attacker exploits XSS, they may be able to read the token.

### **Option A: localStorage**

```typescript
localStorage.setItem("accessToken", token);

const token = localStorage.getItem("accessToken");
```

Advantages:

- Easy to implement.
- Persists across page reloads.
- Can be used with bearer-token APIs.

Disadvantages:

- Accessible to JavaScript.
- Exposed if malicious script executes.
- Requires careful token expiry and refresh handling.

### **Option B: HttpOnly cookies**

```http
Set-Cookie: session=abc;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

Advantages:

- JavaScript cannot directly read an HttpOnly cookie.
- Browser handles cookie transmission.
- Useful for session-based authentication.

Disadvantages:

- Requires CSRF consideration.
- Cookie domain and SameSite configuration matter.
- Cross-origin requests require correct credentials and CORS configuration.

### **Typical architecture**

**React Application**

Access token held in memory, if using bearer-token architecture

**Node.js API**

Validates authentication and authorization

**HttpOnly Secure Refresh Cookie**

Browser manages refresh credential; server validates and rotates it

There are multiple valid architectures. For example, a Backend-for-Frontend (BFF) can keep tokens server-side and expose a cookie-authenticated interface to React.

**Important:** HttpOnly cookies reduce token theft through JavaScript, but do not eliminate XSS or CSRF risks.

**Interview takeaway:** Choose token storage based on the threat model, not implementation convenience.

## **5. AI creates an upload endpoint accepting arbitrary files. What validations are required?**

File uploads create multiple security risks, including malicious content, storage exhaustion and unauthorized access.

### **Security checklist**

| Validation       | What to check                         |
| ---------------- | ------------------------------------- |
| Authentication   | Is the user logged in?                |
| Authorization    | Can the user upload to this resource? |
| File size        | Enforce maximum size                  |
| File extension   | Allowlist permitted extensions        |
| MIME type        | Validate expected content type        |
| File signature   | Inspect actual file bytes             |
| Filename         | Generate a server-side filename       |
| Storage          | Store outside executable web roots    |
| Malware scanning | Scan files when appropriate           |
| Rate limiting    | Prevent upload abuse                  |

### **Example Express implementation**

```typescript
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },

  fileFilter: (req, file, callback) => {
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(new Error("Unsupported file type"));
    }

    callback(null, true);
  },
});
```

This is only a first layer. `file.mimetype` is supplied by the client and can be forged.

Production systems should also inspect file signatures, consider safe parsing or malware scanning, enforce storage quotas, and use safe download headers.

**Senior-level edge cases:**

- Double extensions.
- Malformed image/PDF files.
- Decompression bombs.
- Filename path traversal.
- Publicly accessible uploaded files.
- Concurrent uploads exceeding storage limits.

**Interview takeaway:** Never trust filename extensions or client-provided MIME types as proof of file content.

## **6. A user changes a URL parameter to access another tenant's records. How do you prevent cross-tenant access?**

This is a multi-tenant authorization vulnerability.

### **Vulnerable implementation**

```typescript
app.get("/api/tenants/:tenantId/orders", async (req, res) => {
  const orders = await prisma.order.findMany({
    where: {
      tenantId: req.params.tenantId,
    },
  });

  res.json(orders);
});
```

The backend trusts the tenant ID from the URL.

### **Better implementation**

```typescript
app.get("/api/orders", authenticate, async (req, res) => {
  const orders = await prisma.order.findMany({
    where: {
      tenantId: req.user.tenantId,
    },
  });

  res.json(orders);
});
```

However, real applications can support users who belong to multiple tenants.

In that case:

1. Authenticate the user.
2. Resolve the requested tenant.
3. Verify that the user belongs to that tenant.
4. Establish an authorized tenant context.
5. Scope all database operations to that context.

Example:

```typescript
async function authorizeTenant(userId: string, tenantId: string) {
  return prisma.tenantMembership.findFirst({
    where: {
      userId,
      tenantId,
      active: true,
    },
  });
}
```

For stronger database isolation, PostgreSQL Row-Level Security (RLS) can provide an additional enforcement layer.

**Important:** Never assume that a tenant ID from a JWT or URL is automatically authorized. Validate membership and permissions, and prevent tenant context from being accidentally reused across pooled database connections.

## **7. A dependency scanner reports a critical vulnerability in a transitive dependency. How do you respond?**

A transitive dependency is installed indirectly through another package.

Example:

```plaintext
Your Application
    |
    └── package-A
          |
          └── package-B
                |
                └── vulnerable-package
```

Even if your application never imports the vulnerable package directly, it may still be affected.

### **Investigation workflow**

**Step 1: Identify the dependency path**

```bash
npm ls vulnerable-package
```

**Step 2: Inspect the vulnerability**

Determine:

- Vulnerable versions.
- Fixed versions.
- Whether the affected functionality is used.
- Whether the vulnerability is reachable in your deployment.
- Whether a temporary mitigation exists.

**Step 3: Apply a fix**

Prefer updating the parent dependency to a version that resolves the vulnerable transitive dependency.

If appropriate, use a reviewed npm override:

```json
{
  "overrides": {
    "vulnerable-package": "^2.5.0"
  }
}
```

**Step 4: Verify**

```bash
npm install
npm audit
npm test
npm run build
```

Also review the updated lockfile.

**Senior-level considerations:**

- Don't blindly force an incompatible version.
- Assess exploitability and actual exposure.
- Prioritize based on severity, reachability and business impact.
- If no patch exists, consider removing or isolating the affected functionality.
- Document risk acceptance and remediation deadlines.

**Interview takeaway:** A vulnerability in a transitive dependency is still your application's supply-chain risk.

## **8. An API has authentication but no rate limiting. What attacks become easier?**

Authentication identifies a caller. It does not restrict how many requests that caller can make.

Potential attacks include:

- Brute-force login attempts.
- Credential stuffing.
- OTP abuse.
- Password-reset abuse.
- API resource exhaustion.
- Expensive query abuse.
- Enumeration of accounts or resources.

### **Express example**

Using `express-rate-limit`:

```typescript
import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.post("/api/login", loginLimiter, loginHandler);
```

For distributed deployments, use a shared store such as Redis rather than relying on independent in-memory counters in each Node.js instance.

### **Senior-level design**

Different endpoints require different policies.

| Endpoint       | Protection                         |
| -------------- | ---------------------------------- |
| Login          | Per-account and IP controls        |
| OTP            | Strict attempt and resend limits   |
| Password reset | Account and IP limits              |
| Search         | Request and query-cost limits      |
| File upload    | Size, concurrency and quota limits |
| Payment        | Idempotency and business limits    |

Additional protections:

- Progressive delays.
- Account lockout designed to avoid denial-of-service abuse.
- Bot detection where appropriate.
- Monitoring and alerting.
- `429 Too Many Requests` responses.

**Interview takeaway:** Rate limiting should account for identity, IP, endpoint sensitivity and resource consumption.

## **9. A developer uses&#x20;**`dangerouslySetInnerHTML`**&#x20;with API-provided content. What protections are necessary?**

React normally escapes text rendered through JSX.

However, `dangerouslySetInnerHTML` bypasses that protection.

### **Unsafe implementation**

```typescript
function Article({ content }: { content: string }) {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: content,
      }}
    />
  );
}
```

If the API content contains malicious HTML, it can execute unwanted browser behavior.

### **Safer implementation**

Use a maintained HTML sanitizer such as DOMPurify.

```typescript
import DOMPurify from "dompurify";

function Article({ content }: { content: string }) {
  const sanitized = DOMPurify.sanitize(content);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: sanitized,
      }}
    />
  );
}
```

Additional protections:

- Allowlist permitted HTML elements and attributes.
- Restrict dangerous URL schemes.
- Avoid inserting untrusted content into script, style or event-handler contexts.
- Configure Content Security Policy (CSP).
- Keep the sanitizer updated.
- Consider rendering Markdown through a safe renderer instead.

**Important:** Sanitization must match the output context. Sanitizing HTML does not automatically make a string safe for JavaScript, CSS or URL contexts.

**Interview takeaway:** React's default escaping is useful, but it does not protect code paths that deliberately inject raw HTML.

## **10. All automated tests pass, but an AI agent has introduced a new authorization bypass. How would you detect it?**

This is one of the most important senior-level scenarios.

The problem is that tests may validate expected functionality without validating security boundaries.

For example:

```typescript
// Existing test
it("returns transactions", async () => {
  const response = await request(app)
    .get("/api/transactions")
    .set("Authorization", userAToken);

  expect(response.status).toBe(200);
});
```

This confirms User A can access transactions. It does not establish that User A cannot access User B's transactions.

### **Add negative authorization tests**

```typescript
it("prevents user A from accessing user B's transactions", async () => {
  const response = await request(app)
    .get(`/api/transactions/${userBTransactionId}`)
    .set("Authorization", `Bearer ${userAToken}`);

  expect([403, 404]).toContain(response.status);
});
```

### **Use a security test matrix**

| Identity        | Resource owner      | Expected |
| --------------- | ------------------- | -------- |
| User A          | User A              | Allowed  |
| User A          | User B              | Denied   |
| User B          | User A              | Denied   |
| Admin           | Authorized tenant   | Allowed  |
| Admin           | Unauthorized tenant | Denied   |
| Unauthenticated | Any user            | Denied   |

### **Additional detection methods**

1. **Diff-based security review:** Inspect authorization-related changes in every modified route and service.
2. **SAST:** Detect missing or inconsistent authorization patterns.
3. **DAST:** Test deployed application behavior.
4. **Integration tests:** Test multiple users and tenants simultaneously.
5. **Property-based tests:** Verify that unauthorized users cannot access protected resources across many generated inputs.
6. **Manual review:** Examine business-level authorization rules.
7. **Audit logs:** Monitor denied access and unusual cross-tenant requests.

### **Advanced approach: Authorization regression testing**

Every time an AI agent changes a protected endpoint, automatically run tests covering:

- Anonymous access.
- Authenticated access.
- Resource ownership.
- Tenant boundaries.
- Role restrictions.
- Invalid or expired credentials.

The important point is to test both what a user can do and what a user must not be able to do.

# **11. Complete security checklist for AI-generated code**

Use this during code reviews and CI/CD.

**Release security checklist**

# **0/21**

**1. Injection and input validation**

Parameterized database queries

Input schema validation

Safe command execution

HTML output sanitization

**2. Authentication and authorization**

Authentication on protected endpoints

Resource ownership verification

Role and permission checks

Tenant isolation

**3. Secrets and dependencies**

No hardcoded secrets

Secret scanning enabled

Dependency vulnerabilities reviewed

Lockfile changes reviewed

**4. API and infrastructure**

Rate limiting configured

Secure cookie settings

CSRF protections where applicable

CORS allowlist configured

Secure file upload validation

**5. Verification**

Unit and integration tests

Negative authorization tests

SAST and dependency scans

Security review of changed files

Reset checklistUse this as a review aid, not as proof that the application is secure.

# **12. Final senior-level interview takeaway**

The biggest mistake in AI-assisted development is allowing the same agent that generates code to be the only authority that verifies it.

A mature engineering pipeline separates responsibilities:

| Responsibility          | Owner                       |
| ----------------------- | --------------------------- |
| Code generation         | AI agent                    |
| Static analysis         | Automated security tools    |
| Functional verification | Test suite                  |
| Security verification   | Security tests and scanners |
| Authorization decisions | Backend policy enforcement  |
| Risk acceptance         | Responsible human reviewer  |
| Release approval        | Controlled CI/CD process    |

**Remember these three principles:**

1. Functional tests establish expected behavior, not security.
2. Authorization must be enforced independently of frontend behavior.
3. AI-generated code must pass independent security verification before production release.

A strong senior developer doesn't just ask, "Does this code work?" They also ask, **"What could an unauthorized user make this code do?"**
