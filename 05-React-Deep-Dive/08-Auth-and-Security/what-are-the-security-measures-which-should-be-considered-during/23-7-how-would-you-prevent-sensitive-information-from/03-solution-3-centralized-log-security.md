# Solution 3: Centralized log security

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

