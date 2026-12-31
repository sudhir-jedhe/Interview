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

