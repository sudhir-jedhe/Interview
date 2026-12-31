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

