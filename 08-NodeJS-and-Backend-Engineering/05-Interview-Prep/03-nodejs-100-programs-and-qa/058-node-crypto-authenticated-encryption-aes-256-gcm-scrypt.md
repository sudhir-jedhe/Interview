# node:crypto: Authenticated Encryption (AES-256-GCM), scrypt, and timingSafeEqual

### 58. `node:crypto`: Authenticated Encryption (AES-256-GCM), `scrypt`, and `timingSafeEqual`

**Deep Dive:**

* **Authenticated Encryption (`aes-256-gcm`):** Never use unauthenticated modes like `aes-256-cbc` alone without an HMAC, as they are vulnerable to padding-oracle attacks. `aes-256-gcm` produces an authentication tag (`cipher.getAuthTag()`) alongside a unique 12-byte random IV (`crypto.randomBytes(12)`) to guarantee both confidentiality and tamper detection.
* **Constant-Time Comparison:** Standard `===` string comparison short-circuits on the first mismatched byte, leaking timing side-channels to attackers guessing HMAC tokens. Always compare equal-length `Buffer`s with `crypto.timingSafeEqual()`.

```javascript
// aes-gcm-encryption.mjs
import crypto from "node:crypto";

const KEY = crypto.randomBytes(32); // 256-bit key

export function encryptSecret(plaintext) {
  const iv = crypto.randomBytes(12); // Must be unique per encryption with same key
  const cipher = crypto.createCipheriv("aes-256-gcm", KEY, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return Buffer.concat([iv, authTag, ciphertext]).toString("base64url");
}

export function decryptSecret(encodedPayload) {
  const raw = Buffer.from(encodedPayload, "base64url");
  const iv = raw.subarray(0, 12);
  const authTag = raw.subarray(12, 28);
  const ciphertext = raw.subarray(28);

  const decipher = crypto.createDecipheriv("aes-256-gcm", KEY, iv);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
}

const token = encryptSecret("sensitive-api-key");
console.log("Decrypted:", decryptSecret(token));

```

---

