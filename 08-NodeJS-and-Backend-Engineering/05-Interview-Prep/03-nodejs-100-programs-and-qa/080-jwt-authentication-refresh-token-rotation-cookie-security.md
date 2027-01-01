# JWT Authentication, Refresh Token Rotation & Cookie Security

### 80. JWT Authentication, Refresh Token Rotation & Cookie Security

**Deep Dive:**

* **Storage:** Store session tokens in **`HttpOnly; Secure; SameSite=Lax`** cookies rather than `localStorage` so XSS scripts cannot exfiltrate tokens via `document.cookie` or `localStorage.getItem()`.
* **Algorithm Confusion Prevention:** Always explicitly specify `algorithms: ['HS256']` or `['RS256']` when calling `jwt.verify()` so an attacker cannot forge a token signed with an RSA public key using HMAC (`HS256`) or `alg: "none"`.
* **Refresh Token Reuse Detection:** Store hashed refresh tokens in PostgreSQL/Redis with a token family ID. If an already-rotated refresh token is presented again (indicating token theft), immediately revoke the entire token family and force re-authentication.

```javascript
// jwt-cookie-auth.mjs
import jwt from "jsonwebtoken";
import crypto from "node:crypto";

const SECRET = process.env.JWT_SECRET ?? "dev-only-secret-at-least-32-chars-long";

export function issueSessionTokens(userId) {
  const accessToken = jwt.sign({ sub: userId }, SECRET, {
    algorithm: "HS256",
    issuer: "acedevhub-api",
    audience: "acedevhub-web",
    expiresIn: "15m",
  });

  const refreshToken = crypto.randomBytes(48).toString("base64url");
  const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  return { accessToken, refreshToken, refreshTokenHash };
}

export function verifyAccess(token) {
  return jwt.verify(token, SECRET, {
    algorithms: ["HS256"],
    issuer: "acedevhub-api",
    audience: "acedevhub-web",
  });
}

```

---

