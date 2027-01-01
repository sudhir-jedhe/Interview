# What is the crypto module, and what is it used for?

### 58. What is the crypto module, and what is it used for?

The built-in `crypto` module exposes OpenSSL cryptographic functions, including hash generation, HMAC signing, cipher encryption/decryption, and public-key infrastructure.

```javascript
const crypto = require('crypto');

// Generate SHA-256 hash
const hash = crypto.createHash('sha256').update('secretData').digest('hex');

// Generate cryptographically secure random token
const token = crypto.randomBytes(32).toString('hex');

```

---

