# 7. CORS Attack

## What is CORS?

CORS = Cross-Origin Resource Sharing

Governs how one domain can interact with another.

Browsers block unsafe cross-origin requests by default.

---

## What Attackers Try

- Steal API responses
- Perform actions using user credentials
- Access private data

---

## Correct CORS Configuration

Never do:

```txt
Access-Control-Allow-Origin: *
```

For sensitive APIs.

Instead:

- Whitelist specific origins
- Deny unauthorized requests
- Reject wildcard for credentials

---

## Best Practices

✅ Enforce strict origin lists

✅ Validate credentials

✅ Use CSRF tokens

✅ Avoid overly permissive headers

---

