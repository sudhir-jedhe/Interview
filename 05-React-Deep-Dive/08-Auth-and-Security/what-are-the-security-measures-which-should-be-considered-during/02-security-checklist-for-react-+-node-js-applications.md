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

