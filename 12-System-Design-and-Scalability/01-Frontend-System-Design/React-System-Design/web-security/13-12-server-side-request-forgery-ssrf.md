# 12. Server-Side Request Forgery (SSRF)

SSRF tricks the server into making internal requests:

```txt
GET /fetch?url=http://internal-service
```

Attackers use it to:

- Read AWS metadata
- Access private DBs
- Attack internal APIs

---

## Real-World Example

Capital One breach in 2019 used SSRF to steal 100M records.

---

## Prevention

✅ Whitelist allowed URLs

✅ Block internal IP ranges

✅ Use metadata firewall

✅ Validate URLs strictly

✅ Use IMDSv2 in AWS

Modern serverless platforms (Vercel, AWS Lambda) mitigate SSRF risks.

---

