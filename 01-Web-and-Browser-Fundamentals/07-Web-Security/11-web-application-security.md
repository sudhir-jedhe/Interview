# **How do you make sure that your Web Application is Secure? What tools can we use to analyze the Security Health of your Website?**

This is a very important **Senior React Developer interview question** because security is not just a frontend responsibility. It involves frontend, backend, APIs, infrastructure, authentication, authorization, and deployment.

I would explain my approach in two parts:

1. How I secure a web application.
2. Which tools I use to analyze its security health.

## **1. How do you make sure your web application is secure?**

I follow a security checklist throughout development, testing, and deployment.

### **A. Authentication and Authorization**

- Implement secure login and logout.
- Use JWT or server-managed sessions appropriately.
- Store session credentials in Secure, HttpOnly cookies where suitable.
- Implement role-based access control (RBAC).
- Validate permissions on the backend for every protected resource.
- Implement session expiry and secure logout.

**Real-world banking scenario:** A customer should only be able to access their own account details, even if they manually change an account ID in the URL.

### **B. Protect against common web vulnerabilities**

| Vulnerability           | How to prevent it                                                      |
| ----------------------- | ---------------------------------------------------------------------- |
| XSS                     | Escape untrusted content, sanitize HTML, avoid unsafe DOM manipulation |
| CSRF                    | Use CSRF tokens and appropriate SameSite cookie settings               |
| SQL Injection           | Use parameterized queries and safe ORM operations                      |
| Clickjacking            | Configure CSP `frame-ancestors` or `X-Frame-Options`                   |
| Broken access control   | Enforce authorization on the backend                                   |
| Brute-force attacks     | Rate limiting, throttling and account protection                       |
| Sensitive data exposure | HTTPS, encryption and secure secret management                         |
| SSRF                    | Validate and restrict server-side outbound requests                    |

### **C. Secure API communication**

- Always use HTTPS.
- Validate API requests on the backend.
- Validate incoming data using schemas.
- Apply rate limiting.
- Avoid exposing sensitive information in API responses.
- Configure CORS with trusted origins.
- Never expose API secrets or private keys in React environment variables.

### **D. Secure React application**

Some important React-specific practices:

- Avoid using `dangerouslySetInnerHTML` with untrusted content.
- Never hardcode passwords, API keys or secrets.
- Validate user input, but never rely only on frontend validation.
- Use protected routes for user experience, but enforce authorization on the server.
- Keep dependencies updated.
- Use Content Security Policy (CSP).
- Avoid storing sensitive authentication data in localStorage.

### **E. Secure deployment and infrastructure**

- Configure HTTPS and TLS.
- Add security headers.
- Scan Docker images and dependencies.
- Secure environment variables and secrets.
- Restrict database and server access.
- Configure CI/CD security checks.
- Monitor application logs and security events.

## **2. Which tools can we use to analyze website security?**

There are different tools for different types of security testing.

### **A. Security testing tools**

[File:OWASP ZAP logo.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/3Lt-Gs86DR-wfrCgGkj7eOALVCXSWng2_hGDgJtM5S-8t1-9-q3mr8sX2wqFUiKq6bdaTiWMy82uH4hd9qHt0Lo29ZzjLG-l-v7eSJHcYz2e90MpK1itTX3Qpud6lMwmxSE5NlPm06yqO5ReoqpleuVjA2bU7gRNmbsXemi7tQQ?purpose=inline)

**1. [OWASP ZAP](https://www.zaproxy.org/?utm_source=chatgpt.com)**

DAST

- Scans a running web application.
- Identifies vulnerabilities such as XSS and injection issues.
- Crawls application pages and tests HTTP requests.
- Useful for testing staging environments.

[Burp Suite](https://images.openai.com/static-rsc-4/eoeM4UpMB-KW3zJYHAlVTAFhTaEER7CGDgYY-BubLZc-9ANb-OH1xQoyKLhMsdw2K0LCxFclzDWSkvbkyuzeCFxeWIqz6dq-gGiaLd9lcRKK8epD1WRp8AijLmbRUVWQ6fClaKdBWvG5MbYtF2C-HzEy--wEtVXGo31j62Rf2ug?purpose=inline)

**2. [Burp Suite](https://portswigger.net/burp?utm_source=chatgpt.com)**

DAST / Penetration Testing

- Intercepts HTTP requests and responses.
- Tests authentication and authorization.
- Helps identify session-management vulnerabilities.
- Supports manual security testing.

[SonarQube Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/bQYZ4z2rbA69J59E8kM80s7WxVgOE-3_GdxjnRMX2qQxe3nCK84ABeLsSCjY8MlljZbL6g9E5l5sTjW2Gl7_LePA9oaGFMCPaYZorHNn5ka5x2XtHDeyodOUazCnKk4PBUYUsN-3BGdPtK6h6tbLyFvZfJLFHlM08SrFZQhvBPg?purpose=inline)

**3. [SonarQube](https://www.sonarsource.com/products/sonarqube/?utm_source=chatgpt.com)**

SAST

- Analyzes source code.
- Identifies security hotspots and coding vulnerabilities.
- Helps detect insecure coding patterns.
- Integrates with CI/CD pipelines.

[Snyk Studio CI/CD Integrations: Supported Tools Explained](https://images.openai.com/static-rsc-4/xm8HP-ID-9sfIcE00Yq6jGmpmYnZzX22fzPyST5R_KACHVw9qCIXjSo8C9DhsrhJQEeQycS4Np-3eaMVF-L8CWybplSyQb0BIhjk4tdFEW8A_5pK_Wt7CWhc-EV_ONbgF1XpKofVdKxS_VN5mnWsLPRfk3CwQdhfgSM5d-a44Mw?purpose=inline)

**4. [Snyk](https://snyk.io/?utm_source=chatgpt.com)**

SCA / SAST

- Scans npm dependencies.
- Identifies known vulnerable packages.
- Scans source code and container images.
- Provides remediation recommendations.

[GitHub - semgrep/semgrep: Lightweight static analysis for many languages. Find bug variants with patterns that look like source code. · GitHub](https://images.openai.com/static-rsc-4/k5NbDkA85m4xEUSTVrawpFu6GFjpjNl8SgGCk8da0WLDaf5oiKu-DR3q5nbcT3wKEVDbjE0pcSKMIabRGQ_-5tLUbosb5ntkWbX2maqah5WAyQI8_x4rwvsn15gcC_bzRVDzPhMwRlHXXDtNVLpmTJ_fHop_Sy8ML7Op7HtA39M?purpose=inline)

**5. [Semgrep](https://semgrep.dev/?utm_source=chatgpt.com)**

SAST

- Finds insecure code patterns.
- Supports JavaScript, TypeScript and other languages.
- Can run during pull-request checks.

[GitHub - trufflesecurity/trufflehog: Find, verify, and analyze leaked credentials · GitHub](https://images.openai.com/static-rsc-4/GIlFN_9wYcnNQ95KF89AzBQHeJ5gztrGscnC9rtfC7oAhisddvd59nhPZz-b50FEmwO1aly21m-I6XtVuaoo62Lt23qLyhQxFneFl-wBVRWrxs43EIPKqNKzAt-s1yuZvFlftlklsLHJlOMbUN_0nfevXulOG078tDlf1N74IqU?purpose=inline)

**6. [TruffleHog](https://trufflesecurity.com/trufflehog?utm_source=chatgpt.com)**

Secret Scanning

- Detects accidentally committed API keys.
- Identifies exposed passwords and tokens.
- Scans Git repositories for secrets.

[OWASP Dependency Check — Manual Guide using Maven | by Varadharajan R | Medium](https://images.openai.com/static-rsc-4/gp4BjbxWcpuUB3C--IFJTc2Wp6aZjERTEnA_2-CXi5_EkD0Mlavb54wAeBlWk0C-8qoWxRELsdixbXEFmPdi50EfDKYPj2Gpy_IemjwK9Zh39UWoeEJA7W7VktIbYu10XtNvJlQYLvEhBPZf4LT7O78c-xiNdQYGUTD7buQIbE8?purpose=inline)

**7. [OWASP Dependency-Check](https://owasp.org/www-project-dependency-check/?utm_source=chatgpt.com)**

SCA

- Identifies known vulnerabilities in third-party dependencies.
- Useful for Java and other supported ecosystems.

### **B. Understand the different security testing types**

| Testing type        | Meaning                                       | Example tool           |
| ------------------- | --------------------------------------------- | ---------------------- |
| SAST                | Scans source code without running application | SonarQube, Semgrep     |
| DAST                | Tests a running application                   | OWASP ZAP, Burp Suite  |
| SCA                 | Scans third-party dependencies                | Snyk, Dependency-Check |
| Secret scanning     | Detects exposed credentials                   | TruffleHog             |
| Container scanning  | Identifies vulnerable Docker images           | Snyk, Trivy            |
| Penetration testing | Simulates attacks to discover weaknesses      | Burp Suite, OWASP ZAP  |

These tools complement each other; no single scanner can guarantee that an application is secure. 

[image](https://www.google.com/s2/favicons?domain=https://wstg.owasp.org\&sz=32)

OWASP Web Security Testing Guide+2

## **3. Practical example: React + Vite security analysis**

Suppose I am working on a banking dashboard using React, TypeScript, Node.js and Express.

I would introduce the following checks:

**Step 1: Dependency scanning**

```bash
npm audit
```

Find known vulnerabilities in installed npm packages.

**Step 2: Source-code scanning**

Run SonarQube or Semgrep to identify insecure coding patterns.

**Step 3: Secret scanning**

Run TruffleHog to check whether API keys or credentials have accidentally been committed.

**Step 4: Running application scanning**

Run OWASP ZAP against the authorized staging URL.

**Step 5: Container scanning**

If the application uses Docker, scan the image using Trivy or Snyk.

**Step 6: Security headers verification**

Check whether the server has configured appropriate headers, including:

```http
Content-Security-Policy
Strict-Transport-Security
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
```

Note: `X-Frame-Options` and CSP `frame-ancestors` should be configured consistently. Header values depend on application requirements.

## **4. How would you integrate security tools into CI/CD?**

For example, using Jenkins:

## **Security testing pipeline**

**Developer commits code**

Git / GitHub / Bitbucket

**Build and dependency scan**

npm audit / Snyk

**Static code analysis**

SonarQube / Semgrep

**Secret and container scanning**

TruffleHog / Trivy

**Deploy to staging**

**Dynamic security testing**

OWASP ZAP / Burp Suite

Pass

**Security checks satisfied**

Proceed to production approval

In a real pipeline, I would configure severity thresholds and fail the build for agreed critical or high-risk findings. I would also allow documented exceptions with security-team approval rather than blindly ignoring scanner results.

## **5. Interview-ready answer**

I follow a secure software development lifecycle to make sure our web application is secure.

First, I focus on authentication, authorization, input validation, API security, secure session management, HTTPS and protection against common vulnerabilities such as XSS, CSRF and SQL injection.

From a React perspective, I avoid exposing sensitive information, avoid unsafe HTML rendering, validate inputs, secure API communication and never rely only on frontend route protection.

For security analysis, I use different tools based on the testing requirement:

- OWASP ZAP and Burp Suite for dynamic security testing.
- SonarQube and Semgrep for static code analysis.
- Snyk and OWASP Dependency-Check for dependency vulnerability scanning.
- TruffleHog for detecting exposed secrets.
- Trivy for Docker image scanning.

I would integrate these security checks into our Jenkins CI/CD pipeline so vulnerabilities can be identified early, before production deployment.

Finally, I would review security findings, prioritize vulnerabilities based on severity and business impact, fix them, and perform retesting. For critical applications such as banking portals, I would also involve security specialists for penetration testing.

## **6. Important senior-level interview follow-up questions**

1. What is the difference between SAST and DAST?
2. How do you prevent XSS attacks in React?
3. What is Content Security Policy (CSP)?
4. How do you prevent CSRF attacks?
5. How do you secure JWT tokens?
6. How do you identify vulnerable npm packages?
7. How do you prevent API keys from being exposed in React?
8. What is penetration testing?
9. How do you secure a REST API?
10. What is the difference between authentication and authorization?

**My recommendation for interview preparation:** Learn the OWASP Top 10 (2025) and OWASP Application Security Verification Standard (ASVS). OWASP Top 10 is an awareness guide, while ASVS provides more detailed, verifiable security requirements. 

[image](https://www.google.com/s2/favicons?domain=https://top10.owasp.org\&sz=32)

top10.owasp.org+1

# **Web Application Security – 10 Senior React Developer Interview Questions**

These are important questions for a Senior React Developer, particularly when working on banking, insurance, or financial applications.

I'll explain each with:

- Simple definition.
- Practical implementation.
- Real-world scenario.
- Interview-ready answer.

## **1. What is the difference between SAST and DAST?**

**SAST – Static Application Security Testing**

SAST analyzes application source code without executing the application.

It helps identify security vulnerabilities during development.

Examples:

- SonarQube
- Semgrep
- Checkmarx
- Fortify

**DAST – Dynamic Application Security Testing**

DAST analyzes a running application by sending requests and examining responses.

It helps identify vulnerabilities that can be exploited at runtime.

Examples:

- OWASP ZAP
- Burp Suite

### **Difference**

| SAST                                 | DAST                          |
| ------------------------------------ | ----------------------------- |
| Analyzes source code                 | Tests running application     |
| Does not require running application | Requires running application  |
| Finds insecure coding patterns       | Finds runtime vulnerabilities |
| Can run during development           | Often runs in staging         |
| Example: Semgrep                     | Example: OWASP ZAP            |

**Real-world scenario:**

In a banking application:

- SAST might identify unsafe use of `dangerouslySetInnerHTML`.
- DAST might identify an exploitable XSS vulnerability in a running search page.

Interview answer

"SAST analyzes source code without executing the application, whereas DAST tests the running application from an external perspective. I would integrate SAST into pull-request checks and DAST into the staging deployment pipeline."

## **2. How do you prevent XSS attacks in React?**

**XSS stands for Cross-Site Scripting.**

It occurs when an attacker injects malicious JavaScript into a web application, which executes in another user's browser.

For example, an attacker may try to inject:

```javascript
alert(document.cookie);
```

### **How to prevent XSS in React**

**1. Avoid unsafe HTML rendering**

Avoid using `dangerouslySetInnerHTML` with untrusted data.

Unsafe example:

```javascript
function UserProfile({ userInput }) {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: userInput }}
    />
  );
}
```

Safer approach:

```javascript
function UserProfile({ userInput }) {
  return <div>{userInput}</div>;
}
```

React escapes text content by default.

**2. Sanitize HTML when HTML rendering is necessary**

Use a trusted sanitizer such as DOMPurify.

```javascript
import DOMPurify from "dompurify";

function UserProfile({ htmlContent }) {
  const cleanHTML = DOMPurify.sanitize(htmlContent);

  return (
    <div
      dangerouslySetInnerHTML={{ __html: cleanHTML }}
    />
  );
}
```

**3. Implement Content Security Policy (CSP).**

**4. Validate and sanitize data on the server where appropriate.**

**5. Avoid unsafe DOM manipulation and dangerous URL schemes.**

**Real-world banking scenario:**

Suppose users can add remarks to financial transactions. An attacker enters malicious HTML into the remarks field. I would render remarks as escaped text rather than inserting them as raw HTML.

Interview answer

"In React, I prevent XSS by using JSX's default escaping, avoiding unsafe HTML rendering, sanitizing HTML using DOMPurify when necessary, validating URLs, and implementing CSP. I also ensure that untrusted input is never directly executed as HTML or JavaScript."

## **3. What is Content Security Policy (CSP)?**

CSP is a browser security mechanism that controls which sources are allowed to load scripts, styles, images, fonts, and other resources.

It helps reduce XSS and other injection attacks.

### **Example**

The server sends this HTTP response header:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none';
```

Explanation:

| Directive                | Purpose                                         |
| ------------------------ | ----------------------------------------------- |
| `default-src 'self'`     | Default resources load from same origin         |
| `script-src 'self'`      | Scripts allowed from same origin                |
| `object-src 'none'`      | Blocks object and embed resources               |
| `frame-ancestors 'none'` | Prevents the page from being embedded in frames |

### **Where do we configure CSP?**

Prefer configuring CSP through HTTP response headers on the web server, CDN, or application backend.

It can also be configured using an HTML meta tag, but some directives, such as `frame-ancestors`, require an HTTP header.

**Real-world scenario:**

If a banking application only needs scripts from its own trusted domain, CSP can restrict scripts from being loaded from unauthorized external domains.

**Important:** CSP is defense in depth, not a replacement for safe coding. Avoid blindly using `'unsafe-inline'` or `'unsafe-eval'`.

Interview answer

"CSP is a browser security policy that restricts the sources from which resources can be loaded. I configure it through HTTP response headers, preferably with a strict script policy using nonces or hashes, to reduce the impact of XSS attacks."

## **4. How do you prevent CSRF attacks?**

**CSRF stands for Cross-Site Request Forgery.**

It occurs when an attacker tricks an authenticated user's browser into sending an unwanted request to a website where the user is already logged in.

### **Real-world scenario**

Suppose a customer is logged into their banking application.

An attacker tricks the customer into visiting a malicious website that attempts to initiate a money transfer using the customer's existing authenticated session.

### **How to prevent CSRF**

**1. Use CSRF tokens**

The server generates a unique token and expects it with state-changing requests.

Example:

```javascript
await fetch("/api/transfer", {
  method: "POST",
  credentials: "include",
  headers: {
    "Content-Type": "application/json",
    "X-CSRF-Token": csrfToken
  },
  body: JSON.stringify({
    amount: 5000,
    accountId: "12345"
  })
});
```

The backend validates the token before processing the request.

**2. Configure SameSite cookies**

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax; Path=/
```

**3. Validate Origin and Referer headers** where appropriate.

**4. Never perform state-changing operations using GET requests.**

**Important:** SameSite cookies provide useful protection, but depending on the authentication architecture, CSRF tokens and additional origin checks may still be necessary.

Interview answer

"To prevent CSRF, I use anti-CSRF tokens, configure secure SameSite cookies, validate request origins and ensure state-changing operations use appropriate HTTP methods. For banking applications, I would also ensure that sensitive transactions have additional server-side verification."

## **5. How do you secure JWT tokens?**

**JWT stands for JSON Web Token.**

It is a token format commonly used to transmit claims between a client and server.

A JWT consists of three parts:

```plaintext
Header.Payload.Signature
```

### **How do you secure JWT?**

1. Use HTTPS for all communication.
2. Validate JWT signatures on the backend.
3. Validate expiration (`exp`), issuer (`iss`) and audience (`aud`).
4. Use an appropriate signing algorithm and securely manage signing keys.
5. Keep access tokens short-lived.
6. Implement refresh-token rotation and revocation where appropriate.
7. Avoid storing sensitive information inside JWT payloads.
8. Never log tokens.

### **Where should we store JWT?**

| Storage         | Security consideration                          |
| --------------- | ----------------------------------------------- |
| localStorage    | Accessible to JavaScript; exposed if XSS occurs |
| sessionStorage  | Also accessible to JavaScript                   |
| HttpOnly cookie | Not directly accessible to JavaScript           |
| Secure cookie   | Transmitted only over HTTPS                     |

For a banking application, I would generally prefer server-managed sessions or appropriately configured HttpOnly cookies.

Example:

```http
Set-Cookie: accessToken=TOKEN_VALUE; HttpOnly; Secure; SameSite=Lax; Path=/
```

The browser sends the cookie automatically for matching requests.

**Important:** HttpOnly prevents JavaScript from reading the cookie, but does not eliminate CSRF risks. Cookie-based authentication still needs appropriate CSRF protection.

Interview answer

"I secure JWT-based authentication by using HTTPS, short-lived access tokens, signature and claim validation on the backend, secure token storage, and refresh-token rotation. I avoid storing sensitive tokens in localStorage, and for browser-based applications I prefer secure HttpOnly cookies with appropriate CSRF protection."

## **6. How do you identify vulnerable npm packages?**

In React applications, we use many third-party npm packages. Some packages may contain known security vulnerabilities.

### **Tools and commands**

**1. npm audit**

```bash
npm audit
```

Checks installed dependencies against known vulnerability advisories.

**2. npm audit fix**

```bash
npm audit fix
```

Attempts to resolve vulnerabilities through compatible dependency updates.

**3. Check outdated dependencies**

```bash
npm outdated
```

Shows packages with newer versions available. This does not itself identify security vulnerabilities.

**4. Use Snyk**

[Snyk](https://snyk.io/?utm_source=chatgpt.com) can scan project dependencies and identify known vulnerabilities.

**5. Integrate scanning into CI/CD**

Run dependency checks during pull requests and builds.

Example:

```yaml
# Simplified GitHub Actions workflow
name: Security Check

on:
  pull_request:

jobs:
  security:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - run: npm ci

      - run: npm audit --audit-level=high
```

### **Real-world scenario**

Suppose your React banking dashboard uses an outdated package with a known critical vulnerability.

I would:

1. Identify the affected package.
2. Check the vulnerability severity.
3. Review the recommended fixed version.
4. Update the dependency.
5. Run unit and integration tests.
6. Re-run the security scan.

**Important:** Do not blindly run `npm audit fix --force` because it may introduce breaking dependency changes.

Interview answer

"I use npm audit and tools like Snyk to identify vulnerable dependencies. I review the severity, upgrade to a secure compatible version, run regression tests, and integrate dependency scanning into the CI/CD pipeline."

## **7. How do you prevent API keys from being exposed in React?**

This is a very important frontend security question.

<details><summary>Show Answer</summary>


React is a client-side application. Any environment variable included in the browser bundle can potentially be inspected by users.

For example, in Vite:

```env
VITE_API_KEY=secret123
```

And in React:

```javascript
const apiKey = import.meta.env.VITE_API_KEY;
```

This value is exposed in the client-side application bundle.


</details>

### **Correct approach**

**Never store private API keys in frontend environment variables.**

Instead, use a backend API or proxy.

**Secure architecture**

**React frontend**

User makes API request

**Node.js / Express backend**

Validates request and applies authorization

**External API**

Private API key supplied by backend

Example Node.js backend:

```javascript
app.get("/api/external-data", async (req, res) => {
  const apiKey = process.env.EXTERNAL_API_KEY;

  const response = await fetch(
    "https://external-api.example.com/data",
    {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    }
  );

  const data = await response.json();

  res.json(data);
});
```

The key stays on the server and is not included in the React bundle.

**Additional practices:**

- Use secret managers.
- Rotate exposed credentials.
- Apply API rate limiting.
- Restrict public API keys by domain or API permissions when supported.
- Never commit `.env` files containing secrets to Git.

**Interview point:** Some public identifiers, such as analytics IDs, are designed to be visible in frontend code. The important distinction is between public configuration and private credentials.

Interview answer

"Since React runs in the browser, I never keep private API keys in frontend environment variables. I maintain private credentials in the backend or a secure secret manager and make API calls through backend services. I also use environment-specific configurations and secret scanning."

## **8. What is penetration testing?**

**Penetration testing, or ethical hacking,** is the process of simulating real-world attacks against an application to identify exploitable security vulnerabilities.

The purpose is to discover security weaknesses before malicious attackers exploit them.

### **Types of penetration testing**

| Type      | Description                                        |
| --------- | -------------------------------------------------- |
| Black-box | Tester has little or no internal knowledge         |
| White-box | Tester has source code and architectural knowledge |
| Grey-box  | Tester has partial internal knowledge              |

### **Common tools**

- OWASP ZAP
- Burp Suite
- Nmap
- Metasploit

### **Real-world banking scenario**

A security tester is asked to test a banking application.

They may assess:

- Login and authentication security.
- Session management.
- Access to another customer's account.
- API authorization.
- XSS and injection vulnerabilities.
- Transaction authorization and business logic.

After testing, the security team provides a report containing vulnerabilities, severity, evidence and remediation recommendations.

**Important:** Penetration testing should only be performed with explicit authorization and an agreed scope.

Interview answer

"Penetration testing is an authorized security assessment in which testers simulate real-world attacks to identify exploitable vulnerabilities. After testing, they provide a report with severity levels and remediation recommendations. Developers fix the issues and retest the application."

## **9. How do you secure a REST API?**

REST API security is particularly important in banking and financial applications.

I would implement security at multiple levels.

### **A. Authentication**

Verify the identity of the user using:

- JWT authentication.
- Server-managed sessions.
- OAuth 2.0 / OpenID Connect where appropriate.

### **B. Authorization**

Verify whether the user has permission to access a particular resource.

Example:

```javascript
app.get(
  "/api/accounts/:accountId",
  authenticateUser,
  authorizeAccountOwner,
  getAccountDetails
);
```

### **C. Input validation**

Validate incoming data using libraries such as Zod or Joi.

```javascript
import { z } from "zod";

const transferSchema = z.object({
  amount: z.number().positive().max(100000),
  accountId: z.string().min(1)
});

app.post("/api/transfer", authenticateUser, (req, res) => {
  const result = transferSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid request data"
    });
  }

  // Continue with authorized transfer processing.
});
```

This is only input validation; the backend must additionally verify account ownership, balances, transaction limits and business rules.

### **D. Other security measures**

| Security measure       | Purpose                                              |
| ---------------------- | ---------------------------------------------------- |
| HTTPS                  | Encrypt data in transit                              |
| Rate limiting          | Prevent excessive requests                           |
| CORS                   | Restrict browser cross-origin access                 |
| CSRF protection        | Protect cookie-authenticated state-changing requests |
| Parameterized queries  | Prevent SQL injection                                |
| Security headers       | Reduce browser-based attacks                         |
| Logging and monitoring | Detect suspicious activities                         |
| API versioning         | Manage API changes safely                            |
| Authorization checks   | Prevent unauthorized resource access                 |

### **E. Example Express security middleware**

```javascript
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

app.use(helmet());

app.use(express.json({ limit: "10kb" }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
});

app.use("/api/", limiter);
```

This example adds security headers and basic rate limiting. A production banking API needs additional controls, including authentication, authorization, transaction safeguards and monitoring.

Interview answer

"I secure REST APIs using HTTPS, authentication, authorization, server-side input validation, rate limiting, CORS configuration, secure session management and parameterized database queries. I also implement centralized error handling, logging and monitoring. For banking APIs, I ensure every account and transaction request is authorized against the logged-in user's permissions."

## **10. What is the difference between authentication and authorization?**

**Authentication** verifies who the user is.

**Authorization** verifies what the user is allowed to access or perform.

### **Example: Banking application**

Suppose a customer logs into an online banking application.

**Authentication process:**

1. User enters username and password.
2. Backend validates credentials.
3. Backend establishes an authenticated session.

**Authorization process:**

1. User opens the account dashboard.
2. Backend checks account ownership.
3. Backend verifies whether the user has permission to view or transfer funds.
4. Backend allows or denies the operation.

### **Difference**

| Authentication                              | Authorization                                      |
| ------------------------------------------- | -------------------------------------------------- |
| Verifies identity                           | Verifies permissions                               |
| Happens before authorization                | Follows authentication in a typical protected flow |
| Checks credentials or identity proof        | Checks roles, permissions and resource ownership   |
| Example: Login                              | Example: Access account details                    |
| HTTP 401 commonly indicates unauthenticated | HTTP 403 commonly indicates forbidden access       |

### **React example**

```javascript
function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

Role-based UI example:

```javascript
{user.role === "ADMIN" && (
  <button>Manage Users</button>
)}
```

**Important senior-level point:** React route protection and conditional rendering only control the user interface. The backend must independently enforce authentication and authorization on every protected operation.

Interview answer

"Authentication verifies the identity of a user, whereas authorization determines what resources or operations that user is permitted to access. For example, when a customer logs into a banking application, authentication verifies their credentials, and authorization ensures they can access only their permitted accounts and transactions."

## **Quick revision sheet**

| No. | Topic                           | Remember this                             |
| --- | ------------------------------- | ----------------------------------------- |
| 1   | SAST vs DAST                    | Source code vs running application        |
| 2   | XSS                             | React escaping, DOMPurify, CSP            |
| 3   | CSP                             | Restricts resource sources                |
| 4   | CSRF                            | Tokens, SameSite, origin checks           |
| 5   | JWT                             | Signature, expiry, secure storage         |
| 6   | npm vulnerabilities             | npm audit, Snyk                           |
| 7   | API key security                | Keep private keys on backend              |
| 8   | Penetration testing             | Authorized simulated attacks              |
| 9   | REST API security               | Authentication, authorization, validation |
| 10  | Authentication vs authorization | Who you are vs what you can do            |

## **Test your senior-level security knowledge**

**Security interview quiz**

0/5 answered

**1. Which tool tests a running web application?**

SonarQube

OWASP ZAP

ESLint

TypeScript

**2. What happens when React renders a string using JSX?**

It executes HTML

It escapes text content by default

It automatically sanitizes all URLs

It encrypts the string

**3. Where should a private API key be stored?**

React source code

localStorage

Backend secret manager

Vite VITE\_ variable

**4. What prevents unauthorized users from accessing another customer's account?**

robots.txt

CSS hiding

Backend authorization checks

React route only

**5. What does CSP primarily help protect against?**

XSS and resource injection

Slow rendering

Broken layouts

Database downtime

Submit answers

**Preparation tip:** For a senior interview, don't just explain what XSS, CSRF or JWT means. Explain where the vulnerability occurs, how you prevent it, how you test it, and how you enforce the fix in CI/CD.

# **Senior React Developer – Web Application Security: 10 Scenario-Based Interview Answers**

The interviewer is looking for more than definitions. They want to know whether you can identify a vulnerability in a real application, fix it, prove that the fix works, and prevent the same issue from reaching production.

Let's use a **React + TypeScript + Node.js + Express banking application** throughout.

For every security topic, we'll cover:

1. **Where the vulnerability occurs** – the actual attack surface.
2. **How to prevent it** – frontend, backend and infrastructure controls.
3. **How to test it** – practical security testing.
4. **How to enforce it in CI/CD** – automated checks and deployment gates.

## **1. What is the difference between SAST and DAST?**

### **Where does the vulnerability occur?**

Consider a banking application with a React frontend and Express backend.

A developer writes:

```typescript
const html = userProfile.description;

return <div dangerouslySetInnerHTML={{ __html: html }} />;
```

This could introduce an XSS vulnerability if untrusted HTML is rendered without appropriate sanitization.

There are two ways to detect this:

- **SAST:** Inspect the source code to identify potentially unsafe patterns.
- **DAST:** Run the deployed application and test whether an attacker can exploit the vulnerability.

### **SAST vs DAST**

| SAST                                             | DAST                                 |
| ------------------------------------------------ | ------------------------------------ |
| Static Application Security Testing              | Dynamic Application Security Testing |
| Tests source code                                | Tests a running application          |
| Does not require the application to run          | Requires a running application       |
| Finds potentially unsafe coding patterns         | Finds exploitable runtime weaknesses |
| Usually runs during development or pull requests | Usually runs against staging         |
| Example: SonarQube, Semgrep                      | Example: OWASP ZAP, Burp Suite       |

### **How do you prevent vulnerabilities?**

**SAST approach:**

- Use secure coding standards.
- Avoid unsafe HTML rendering.
- Detect insecure API usage.
- Identify hardcoded credentials.
- Review security hotspots.

**DAST approach:**

- Test authentication and authorization.
- Test input fields with malicious payloads.
- Check security headers.
- Test session management.
- Check for exposed sensitive information.

### **How do you test?**

SAST:

```bash
npx semgrep scan --config auto
```

DAST:

```bash
docker run -t ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py \
  -t https://staging.example.com
```

Run DAST only against applications and environments you are authorized to test.

### **How do you enforce it in CI/CD?**

| Pipeline stage          | Security check           |
| ----------------------- | ------------------------ |
| Pull request            | Semgrep / SonarQube      |
| Dependency installation | npm audit / Snyk         |
| Build                   | Secret scanning          |
| Staging deployment      | OWASP ZAP                |
| Production approval     | Security findings review |

**Senior-level answer:** SAST helps detect security problems in code before deployment, whereas DAST identifies vulnerabilities by testing the running application. I would integrate both into CI/CD because they detect different classes of security issues.

## **2. How do you prevent XSS attacks in React?**

### **Where does the vulnerability occur?**

Cross-Site Scripting (XSS) occurs when an attacker-controlled value is interpreted as executable HTML or JavaScript in a user's browser.

Consider a banking application displaying a customer's profile description.

Unsafe React code:

```typescript
function UserProfile({ description }) {
  return (
    <div dangerouslySetInnerHTML={{
      __html: description
    }} />
  );
}
```

If the description contains malicious HTML, it may execute in the user's browser.

Other possible attack surfaces include:

- `dangerouslySetInnerHTML`.
- Unsafe DOM manipulation.
- Third-party scripts.
- URL handling and unsafe link destinations.
- Rich-text editors.
- Untrusted HTML returned by APIs.

### **How do you prevent it?**

**1. Prefer React's normal rendering**

```typescript
function UserProfile({ description }) {
  return <div>{description}</div>;
}
```

React escapes text values when rendering them as text.

**2. Sanitize HTML when rich HTML is genuinely required**

```typescript
import DOMPurify from "dompurify";

function UserProfile({ description }) {
  const safeHTML = DOMPurify.sanitize(description);

  return (
    <div dangerouslySetInnerHTML={{
      __html: safeHTML
    }} />
  );
}
```

Keep DOMPurify updated and configure allowed HTML elements and attributes according to the application's requirements.

**3. Implement Content Security Policy**

Restrict which scripts the browser can execute.

**4. Avoid unsafe DOM APIs**

Do not assign untrusted strings to `innerHTML` or construct executable script elements from untrusted data.

### **How do you test it?**

Use a harmless test payload in an authorized test environment:

```html
<img src=x onerror=alert(1)>
```

Test:

- Profile descriptions.
- Search inputs and results.
- Comments and reviews.
- Rich-text editor content.
- API-returned HTML.

Expected result: the payload must be displayed as harmless text or safely sanitized. No JavaScript should execute.

Tools:

- OWASP ZAP.
- Burp Suite.
- Semgrep.
- React Testing Library.
- Browser developer tools.

### **How do you enforce it in CI/CD?**

1. Use Semgrep or SonarQube to flag unsafe HTML rendering.
2. Add unit tests for HTML sanitization.
3. Scan dependencies for vulnerable sanitization libraries.
4. Run DAST against staging.
5. Block releases for confirmed exploitable XSS vulnerabilities.

**Senior-level point:** React automatically escapes ordinary text interpolation, but it does not automatically make `dangerouslySetInnerHTML`, unsafe DOM APIs, or third-party scripts safe.

## **3. What is Content Security Policy (CSP)?**

### **Where does the vulnerability occur?**

Suppose an attacker finds an XSS vulnerability in a banking application.

Even if the application has some input sanitization, a browser may still execute injected scripts if its security policy permits them.

CSP is a browser-enforced security policy that restricts where scripts, styles, images, frames and other resources can load from.

### **How do you prevent it?**

Configure CSP using an HTTP response header.

Example:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-{RANDOM_NONCE}';
  style-src 'self';
  img-src 'self' data: https:;
  connect-src 'self' https://api.example.com;
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none';
  form-action 'self';
```

Important directives:

| Directive         | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| `default-src`     | Default resource policy                        |
| `script-src`      | Controls JavaScript sources                    |
| `style-src`       | Controls CSS sources                           |
| `img-src`         | Controls image sources                         |
| `connect-src`     | Controls fetch, XHR and WebSocket connections  |
| `object-src`      | Controls plugins such as object/embed          |
| `frame-ancestors` | Controls which sites can embed the application |
| `base-uri`        | Restricts base URL manipulation                |

For production, use a server-generated, unpredictable nonce for authorized inline scripts when needed. Avoid `'unsafe-inline'` and `'unsafe-eval'` unless there is a thoroughly reviewed reason.

### **How do you test it?**

1. Open browser DevTools.
2. Inspect Network requests.
3. Check the document's response headers.
4. Verify that the CSP header exists.
5. Test whether unauthorized scripts are blocked.
6. Check browser Console for CSP violations.

You can initially deploy a policy using:

```http
Content-Security-Policy-Report-Only: ...
```

This reports violations without enforcing the policy, allowing you to identify legitimate resources before enforcement.

### **How do you enforce it in CI/CD?**

- Validate required security headers in automated tests.
- Run a security-header scan against staging.
- Check CSP violations in monitoring.
- Prevent production deployment if required headers are missing.
- Review CSP changes whenever new third-party scripts are introduced.

**Senior-level point:** CSP is a defense-in-depth control. It reduces the impact of certain XSS attacks but does not replace output encoding, sanitization or secure coding.

## **4. How do you prevent CSRF attacks?**

### **Where does the vulnerability occur?**

Consider a banking application that authenticates users using cookies.

The user logs in to:

```plaintext
https://bank.example.com
```

The browser stores the session cookie.

Now imagine the user visits a malicious website while still logged in.

That website attempts to submit a request to the banking application. The browser may automatically attach the banking session cookie.

If the server does not verify that the request is legitimate, an attacker could cause an unwanted action.

For example:

```http
POST /api/transfer
Cookie: session=authenticated-session
```

### **How do you prevent it?**

**1. SameSite cookies**

Configure session cookies appropriately:

```http
Set-Cookie: session=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

For sensitive applications, evaluate whether `Strict` is suitable. `SameSite=None` requires `Secure` and needs additional CSRF protection.

**2. CSRF tokens**

The server generates a CSRF token and expects it on state-changing requests.

Example:

```typescript
async function transferMoney(data, csrfToken) {
  return fetch("/api/transfer", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken
    },
    body: JSON.stringify(data)
  });
}
```

The server must validate the token against the authenticated session or an equivalent secure mechanism.

**3. Origin validation**

Validate `Origin` and, where appropriate, `Referer` headers on sensitive requests.

**4. Never use GET for state-changing operations.**

### **How do you test it?**

- Log in to the banking application.
- Attempt a state-changing request without a CSRF token.
- Attempt the same request with an invalid token.
- Attempt a cross-origin request.
- Verify that requests with invalid or missing protection are rejected.

Expected result:

```http
403 Forbidden
```

### **How do you enforce it in CI/CD?**

- Add backend integration tests for missing and invalid CSRF tokens.
- Verify cookie attributes using automated tests.
- Run DAST against staging.
- Add tests for sensitive endpoints such as payments and profile changes.
- Block releases if CSRF checks fail.

**Important:** CSRF protection is particularly important for cookie-based authentication. A bearer token explicitly attached by application JavaScript has different CSRF characteristics, but XSS and token theft remain serious risks.

## **5. How do you secure JWT tokens?**

### **Where does the vulnerability occur?**

Consider a React banking application that stores JWT authentication tokens in browser storage.

Unsafe example:

```typescript
localStorage.setItem("token", response.token);
```

If an attacker exploits XSS, malicious JavaScript may read the token and send it to an external server.

Other JWT vulnerabilities include:

- Weak signing secrets.
- Missing signature verification.
- Accepting unexpected signing algorithms.
- Not validating token expiration.
- Not validating issuer and audience.
- Long-lived access tokens.
- Missing revocation or session termination strategy.

### **How do you prevent it?**

**1. Prefer secure, HttpOnly cookies for browser sessions where appropriate.**

Example:

```http
Set-Cookie: session=abc123;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

The browser sends the cookie automatically, but JavaScript cannot read an HttpOnly cookie.

**2. Validate JWTs on the backend.**

The server should validate:

- Signature.
- Allowed signing algorithm.
- Expiration (`exp`).
- Issuer (`iss`).
- Audience (`aud`).
- Not-before time (`nbf`), where applicable.

**3. Use short-lived access tokens where appropriate.**

**4. Implement refresh-token rotation and revocation.**

**5. Never put sensitive personal information or passwords in JWT payloads.**

JWT payloads are normally encoded, not encrypted.

### **How do you test it?**

Test these cases:

| Test              | Expected result          |
| ----------------- | ------------------------ |
| Expired JWT       | Reject request           |
| Invalid signature | Reject request           |
| Modified payload  | Reject request           |
| Wrong issuer      | Reject request           |
| Wrong audience    | Reject request           |
| Missing token     | Reject protected request |
| Revoked session   | Reject request           |
| Unauthorized role | Return 403               |

Example backend authorization middleware:

```typescript
import jwt from "jsonwebtoken";

function authenticate(req, res, next) {
  const token = req.cookies?.accessToken;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!, {
      algorithms: ["HS256"],
      issuer: "banking-api",
      audience: "banking-web"
    });

    req.user = payload;
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired session"
    });
  }
}
```

This is an illustrative example; production systems should use a properly managed signing key, key rotation, robust cookie configuration, and a defined revocation strategy.

### **How do you enforce it in CI/CD?**

- Unit-test token validation.
- Test expired and tampered tokens.
- Scan JWT libraries for vulnerabilities.
- Scan source code for insecure token storage patterns.
- Scan repositories for signing secrets.
- Run API authorization tests before deployment.

**Senior-level point:** JWT is a token format, not a complete authentication solution. Token storage, signing, validation, expiration, rotation and revocation all need to be designed securely.

## **6. How do you identify vulnerable npm packages?**

### **Where does the vulnerability occur?**

Suppose a React application uses:

```json
{
  "dependencies": {
    "some-library": "1.0.0"
  }
}
```

That package may contain a publicly known vulnerability.

Even if our own code is secure, an outdated dependency can introduce vulnerabilities into the application.

Vulnerabilities can exist in:

- Direct dependencies.
- Transitive dependencies.
- Build tools.
- Development dependencies.
- Third-party UI libraries.

### **How do you prevent it?**

**1. Use npm audit**

```bash
npm audit
```

**2. Fix compatible vulnerabilities**

```bash
npm audit fix
```

Review changes carefully. Do not blindly use `--force`, as it can introduce breaking upgrades.

**3. Use Snyk**

Scan dependency trees and identify vulnerable package versions.

**4. Keep dependencies updated**

```bash
npm outdated
```

**5. Commit package-lock.json**

Use reproducible installations:

```bash
npm ci
```

### **How do you test it?**

Run:

```bash
npm audit --audit-level=high
```

Check:

- Package name.
- Vulnerable version.
- Severity.
- CVE/advisory details.
- Whether a patched version exists.
- Whether the vulnerable code is actually reachable.

### **How do you enforce it in CI/CD?**

Example Jenkins shell stage:

```groovy
stage('Dependency Security Scan') {
    steps {
        sh 'npm ci'
        sh 'npm audit --audit-level=high'
    }
}
```

For a real pipeline, configure exceptions with documented risk acceptance and expiry dates. Review both direct and transitive dependency findings.

**Senior-level point:** I don't blindly update every package. I assess severity, exploitability, reachability, available patches and compatibility before deciding remediation.

## **7. How do you prevent API keys from being exposed in React?**

### **Where does the vulnerability occur?**

A common mistake is assuming that environment variables in React are secret.

For example, in Vite:

```env
VITE_API_SECRET=my-secret-key
```

Then:

```typescript
const apiKey = import.meta.env.VITE_API_SECRET;
```

Anything exposed through a client-side bundle can be inspected by users in browser DevTools.

Vite's `VITE_` variables are intended for values that can be exposed to the client.

### **How do you prevent it?**

**1. Never store private API keys in React environment variables.**

**2. Keep secret keys on the backend.**

React:

```typescript
const response = await fetch("/api/customer-data");
```

Node.js backend:

```typescript
app.get("/api/customer-data", async (req, res) => {
  const apiKey = process.env.THIRD_PARTY_SECRET;

  // Call the external service from the backend.
});
```

**3. Use a secrets manager**

Examples:

- AWS Secrets Manager.
- Azure Key Vault.
- Google Secret Manager.
- HashiCorp Vault.

**4. Use restricted browser API keys only when the service is designed for public client-side keys.**

For example, restrict them by domain, API scope and quota.

**5. Rotate exposed credentials immediately.**

### **How do you test it?**

- Inspect the production JavaScript bundle.
- Search for known secret patterns.
- Check source maps and public configuration files.
- Scan Git history.
- Check browser Network requests.
- Run secret-scanning tools.

Example:

```bash
npx trufflehog git file://. --only-verified
```

### **How do you enforce it in CI/CD?**

- Run TruffleHog or Gitleaks on pull requests.
- Scan generated build artifacts.
- Reject commits containing verified secrets.
- Inject private secrets through the deployment platform.
- Rotate any exposed credentials.

**Senior-level point:** Frontend code is public by design. Anything delivered to the browser should be treated as accessible to the user.

## **8. What is penetration testing?**

### **Where does the vulnerability occur?**

Penetration testing is an authorized security assessment in which security professionals simulate attacks to identify weaknesses in an application.

For example, in a banking application, a security tester may investigate:

- Can one customer access another customer's account?
- Can an unauthorized user access transaction APIs?
- Can a user bypass authentication?
- Can an attacker exploit XSS?
- Can a session be hijacked?
- Can sensitive information be exposed?

### **How do you prevent vulnerabilities?**

Penetration testing identifies weaknesses; prevention involves fixing the underlying problems.

For example:

| Finding                     | Remediation                                |
| --------------------------- | ------------------------------------------ |
| Unauthorized account access | Backend object-level authorization         |
| XSS                         | Output encoding and HTML sanitization      |
| Weak authentication         | Strong authentication and session controls |
| Exposed API credentials     | Server-side secrets management             |
| Missing rate limiting       | API throttling                             |
| Insecure HTTP headers       | Secure response-header configuration       |

### **How do you test it?**

Common tools:

- Burp Suite.
- OWASP ZAP.
- Nmap for authorized infrastructure discovery.
- Manual API security testing.
- Postman for API functional and authorization tests.

Example scenario:

A customer is logged in with account ID `1001`.

The tester changes the API request:

```http
GET /api/accounts/1002
```

If the server returns another customer's account information, it indicates a serious broken access control vulnerability.

Expected result:

```http
403 Forbidden
```

The server must verify account ownership rather than trusting the account ID supplied by the client.

### **How do you enforce it in CI/CD?**

- Run automated DAST scans against staging.
- Perform scheduled penetration testing.
- Track vulnerabilities in Jira.
- Assign remediation owners.
- Retest after fixes.
- Require security approval for critical findings.

**Senior-level point:** Penetration testing is not a one-time activity. It should be performed periodically and after significant application or infrastructure changes.

## **9. How do you secure a REST API?**

### **Where does the vulnerability occur?**

Consider a banking API:

```http
GET /api/accounts/1001
```

Possible vulnerabilities:

1. Unauthorized access to customer accounts.
2. SQL injection.
3. Missing input validation.
4. Excessive API requests.
5. Sensitive data exposure.
6. Incorrect CORS configuration.
7. Weak authentication.
8. Broken object-level authorization.

### **How do you prevent it?**

**1. Authentication**

Use secure sessions or appropriately validated access tokens.

**2. Authorization**

Check permissions on every protected endpoint.

```typescript
app.get("/api/accounts/:id", authenticate, async (req, res) => {
  const account = await Account.findOne({
    _id: req.params.id,
    userId: req.user.id
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found"
    });
  }

  res.json(account);
});
```

This illustrates ownership checking. Production code should also validate the ID format, use appropriate database access patterns, and avoid exposing sensitive account fields.

**3. Input validation**

Use Zod or another schema-validation library.

```typescript
import { z } from "zod";

const transferSchema = z.object({
  amount: z.number().positive(),
  accountId: z.string().min(1)
});

const result = transferSchema.safeParse(req.body);

if (!result.success) {
  return res.status(400).json({
    message: "Invalid request"
  });
}
```

Also enforce business rules on the server, such as available balance, transaction limits and account ownership.

**4. Rate limiting**

```typescript
import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
});

app.use("/api/", limiter);
```

Use stricter, account-aware limits for login and sensitive operations.

**5. Secure CORS**

Allow only trusted origins rather than using unrestricted origins with credentials.

**6. Secure HTTP headers**

Use Helmet in Express:

```typescript
import helmet from "helmet";

app.use(helmet());
```

**7. Protect sensitive information**

- Use HTTPS.
- Avoid logging passwords and tokens.
- Return only required fields.
- Use parameterized database queries.
- Encrypt sensitive data where appropriate.

### **How do you test it?**

| Test case                     | Expected result       |
| ----------------------------- | --------------------- |
| No authentication token       | 401                   |
| Invalid token                 | 401                   |
| Unauthorized role             | 403                   |
| Access another user's account | Denied                |
| Invalid input                 | 400                   |
| Excessive requests            | 429                   |
| Invalid CORS origin           | Not permitted         |
| SQL injection payload         | No query manipulation |

Tools:

- Postman.
- OWASP ZAP.
- Burp Suite.
- Jest and Supertest.
- Snyk.

### **How do you enforce it in CI/CD?**

1. Run API unit tests.
2. Run integration tests for authentication and authorization.
3. Run dependency scanning.
4. Run SAST.
5. Run DAST against staging.
6. Verify security headers.
7. Block production releases for unresolved critical vulnerabilities.

**Senior-level point:** API security must be enforced at the backend. Hiding a button or protecting a React route does not prevent someone from directly calling an API.

## **10. What is the difference between authentication and authorization?**

### **Where does the vulnerability occur?**

Consider a banking application.

A customer logs in successfully and receives an authenticated session.

However, that customer should not be able to access an administrator's functionality or another customer's financial information.

This is where authentication and authorization differ.

### **Authentication vs Authorization**

| Authentication                 | Authorization                              |
| ------------------------------ | ------------------------------------------ |
| Verifies who the user is       | Determines what the user can access        |
| Happens during login           | Happens when accessing protected resources |
| Checks credentials or identity | Checks roles and permissions               |
| Example: Username/password     | Example: Admin vs Customer                 |
| Failure generally returns 401  | Failure generally returns 403              |

### **How do you implement it?**

**Authentication example:**

```typescript
app.post("/api/login", async (req, res) => {
  // Validate credentials against the user record.
  // Establish a secure session.
});
```

**Authorization example:**

```typescript
function authorizeAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  next();
}
```

Apply it to protected endpoints:

```typescript
app.get(
  "/api/admin/users",
  authenticate,
  authorizeAdmin,
  getUsers
);
```

For sensitive operations, authorization should also check resource ownership and specific permissions, not just a broad role.

### **How do you test it?**

| Scenario                                     | Expected result |
| -------------------------------------------- | --------------- |
| User enters incorrect password               | 401             |
| Unauthenticated user accesses dashboard API  | 401             |
| Customer accesses admin API                  | 403             |
| Customer accesses another customer's account | Denied          |
| Admin accesses permitted admin API           | 200             |

### **How do you enforce it in CI/CD?**

- Unit-test authentication middleware.
- Test role-based permissions.
- Test object-level authorization.
- Test direct API access, not just frontend navigation.
- Run automated API security tests.
- Block deployment if authorization tests fail.

**Senior-level point:** Authentication establishes identity; authorization establishes permissions. Both must be enforced by the backend.

# **11. Complete security enforcement strategy for a React application**

This is how I would bring all ten topics together in a real project.

## **React banking application – security lifecycle**

1. **Development**

   Secure coding standards, input validation, safe React rendering, authentication and authorization design.
2. **Pull request**

   SAST using Semgrep/SonarQube, dependency scanning using npm audit/Snyk, secret scanning using Gitleaks or TruffleHog.
3. **Build**

   Build verification, security configuration checks and container scanning using Trivy.
4. **Staging**

   DAST using OWASP ZAP, API security tests, CSRF tests, XSS tests and security-header verification.
5. **Security review**

   Review findings, prioritize risks, remediate vulnerabilities and retest.
6. **Production**

   Deploy with security approval, monitor logs, manage secrets and continuously monitor vulnerabilities.

## **12. Security tools – quick revision table**

| Tool                  | What it checks                                         |
| --------------------- | ------------------------------------------------------ |
| SonarQube             | Source code quality and security findings              |
| Semgrep               | Insecure coding patterns                               |
| OWASP ZAP             | Running application vulnerabilities                    |
| Burp Suite            | Manual web/API security testing                        |
| Snyk                  | Dependencies, code and container vulnerabilities       |
| npm audit             | Known npm dependency vulnerabilities                   |
| TruffleHog / Gitleaks | Exposed secrets                                        |
| Trivy                 | Container and other supported artifact vulnerabilities |
| Postman               | API functional and security test scenarios             |
| OWASP ASVS            | Verifiable application security requirements           |

## **13. Senior-level interview answer: How do you manage security end to end?**

I follow a security-first development approach throughout the software development lifecycle.

At the development level, I follow secure coding practices, validate user inputs, prevent XSS, implement appropriate authentication and authorization, and ensure secure API communication.

At the code-review stage, I use static analysis tools such as SonarQube or Semgrep to identify insecure coding patterns. I also use npm audit or Snyk to identify vulnerable dependencies and secret-scanning tools to prevent accidental exposure of credentials.

Once the application is deployed to staging, I use OWASP ZAP or Burp Suite to perform dynamic security testing. I verify authentication, authorization, CSRF protection, XSS protection, security headers and API access controls.

I integrate these checks into our Jenkins CI/CD pipeline. Critical security findings should block the release until they are resolved or formally risk-accepted.

For a banking application, I pay particular attention to customer data protection, object-level authorization, session security, transaction validation and audit logging.

Finally, I ensure that identified vulnerabilities are tracked, assigned, fixed and retested before production deployment.

## **14. Test your senior-level security knowledge**

Try these five real-world scenarios without looking at the answers.

**Interview practice**

5 / 5 reviewed

**Scenario 1**

A React application escapes normal JSX text, but a developer uses dangerouslySetInnerHTML for API content. What is your security concern and how would you test it?

Hide suggested answer

Potential XSS. Prefer normal JSX rendering or sanitize required rich HTML with DOMPurify. Test harmless XSS payloads, add unit tests and run SAST/DAST.

**Scenario 2**

A customer changes accountId from 1001 to 1002 in a REST API request and receives another customer's transactions. What vulnerability is this?

Hide suggested answer

Broken object-level authorization (BOLA/IDOR). Enforce ownership and permissions on the backend for every request. Add cross-user API integration tests.

**Scenario 3**

Your team stores JWT tokens in localStorage. What risks do you identify and what alternative would you consider?

Hide suggested answer

An XSS vulnerability could expose the token. Consider a server-managed session using Secure, HttpOnly, SameSite cookies, with appropriate CSRF protection and session lifecycle controls.

**Scenario 4**

npm audit reports a critical vulnerability in a transitive dependency. What steps would you take before deployment?

Hide suggested answer

Identify the affected dependency and path, assess exploitability and reachability, check patched versions, update safely, rerun tests and scans, and block deployment until the risk is resolved or formally accepted.

**Scenario 5**

OWASP ZAP reports a missing Content-Security-Policy header in staging. How would you fix and enforce it?

Hide suggested answer

Design a policy for required application resources, deploy initially in report-only mode if needed, review violations, enforce the policy, test response headers, and add a CI/CD security-header check.

**My recommendation:** For a senior React interview, don't just memorize vulnerability definitions. Be ready to explain one complete example: how the attack happens, the code or configuration change, the negative test that proves the fix, and the CI/CD gate that prevents regression.
