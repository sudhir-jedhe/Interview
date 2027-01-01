# Approach 1: Token blacklist using Redis

### **Approach 1: Token blacklist using Redis**

When a user logs out, store the token identifier (`jti`) in Redis until the token expires.

JWT payload:

```json
{
  "sub": "12345",
  "jti": "unique-token-id",
  "exp": 1798700900
}
```

Logout:

```javascript
await redis.set(`revoked:${decoded.jti}`, "1", {
  EX: Math.max(1, decoded.exp - Math.floor(Date.now() / 1000)),
});
```

Authentication middleware:

```javascript
const decoded = jwt.verify(token, secret);

const isRevoked = await redis.exists(`revoked:${decoded.jti}`);

if (isRevoked) {
  return res.sendStatus(401);
}

req.user = decoded;
next();
```

This is illustrative; use a verified token and validated `jti`, and ensure Redis failures have a deliberate security policy.

