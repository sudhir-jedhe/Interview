# **Senior-level interview follow-up questions**

These are common security scenarios interviewers ask after the 14 questions.

| Interview question                 | Expected answer                                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Authentication vs Authorization?   | Authentication verifies identity; authorization verifies permissions.                                         |
| JWT vs Session authentication?     | JWT uses signed tokens; sessions maintain server-side state.                                                  |
| XSS vs CSRF?                       | XSS executes malicious scripts; CSRF tricks an authenticated browser into making unwanted requests.           |
| Helmet vs CORS?                    | Helmet configures security headers; CORS controls browser cross-origin access.                                |
| SQL injection vs NoSQL injection?  | Both exploit unsafe query construction, but target different database query languages.                        |
| 401 vs 403?                        | 401 means authentication is required or invalid; 403 means access is forbidden.                               |
| Encryption vs Hashing?             | Encryption is reversible with a key; hashing is designed to be one-way.                                       |
| Rate limiting vs Account lockout?  | Rate limiting controls request frequency; account lockout restricts authentication after suspicious failures. |
| Access token vs Refresh token?     | Access tokens authorize API requests; refresh tokens obtain new access tokens.                                |
| How do you protect sensitive APIs? | Authentication, authorization, validation, rate limiting, audit logging and secure transport.                 |

## **Interview-ready spoken answer**

**Question: How do you secure a Node.js application in production?**

I follow a defense-in-depth approach to secure Node.js applications.

At the infrastructure level, I enforce HTTPS and configure secure HTTP headers using Helmet.

At the application level, I validate and sanitize incoming data, use parameterized database queries, and implement proper authentication and authorization.

For authentication, I use secure sessions or JWT-based authentication depending on the application requirements. For authorization, I implement role-based and resource-level access controls.

I also configure CORS with trusted origins, rate limiting for sensitive endpoints, and CSRF protection where cookie-based authentication requires it.

For sensitive information, I use secure secret management, encryption, password hashing and data masking.

I regularly scan dependencies for vulnerabilities, avoid exposing sensitive information in logs, and implement centralized security monitoring and audit logging.

Finally, I include security checks in the CI/CD pipeline and perform regular security reviews and testing.

## **Test your understanding – Security interview quiz**

**5 security questions**

0/5 answered

**1. A user is logged in but tries to access another customer's bank account. Which security control prevents this?**

Authentication only

Resource-level authorization

CORS

Helmet

**2. Which HTTP header mechanism helps prevent a trusted website from being embedded in an attacker's iframe?**

Content-Security-Policy frame-ancestors

Access-Control-Allow-Origin

Authorization

Cache-Control

**3. Which approach is best for preventing SQL injection?**

String concatenation

Parameterized queries

Base64 encoding

CORS

**4. Which attack is particularly associated with browsers automatically sending authentication cookies?**

CSRF

SQL injection

Memory leak

DoS only

**5. Your Node.js API runs on four servers. Which approach supports a shared rate limit across all instances?**

A local JavaScript variable

Redis-backed distributed counters

A browser cookie only

A global array

Submit answers

**Important current reference:** The latest OWASP Web Application Top 10 is the **2025 edition**, which includes Software Supply Chain Failures and Mishandling of Exceptional Conditions. Review the official [OWASP Top 10:2025](https://top10.owasp.org/?trk=public_post-text\&utm_source=chatgpt.com) before your interview. 

[image](https://www.google.com/s2/favicons?domain=https://top10.owasp.org\&sz=32)

OWASP Top 10:2025+1

My recommendation: Give extra attention to **JWT security, RBAC vs ABAC, XSS vs CSRF, SQL/NoSQL injection, rate limiting and secure file uploads**. These are particularly common in practical Node.js security discussions.

