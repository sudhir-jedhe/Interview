# How would you handle sessions and authentication in a Node.js application?

### 40. How would you handle sessions and authentication in a Node.js application?

* **Stateless (JWT):** The server issues a cryptographically signed token containing claims; clients send it in the `Authorization: Bearer <token>` header.
* **Stateful Sessions:** Store session state in an external cache (Redis) and send a signed session ID in an `HttpOnly`, `SameSite`, `Secure` cookie.

```javascript
const jwt = require('jsonwebtoken');

// Generating a token
const token = jwt.sign({ userId: 'u_123', role: 'admin' }, process.env.JWT_SECRET, {
  expiresIn: '1h'
});

// Verifying token in middleware
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return res.sendStatus(401);
  
  try {
    const payload = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    res.sendStatus(403);
  }
}

```

---

