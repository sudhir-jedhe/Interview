# How can you generate a public key in HTML?

### 3. How can you generate a public key in HTML?

* **Historical Method:** HTML introduced the native `<keygen>` element inside forms:

```html
<keygen name="pubkey" challenge="random_challenge_string" keytype="rsa">

```

When submitted, it generated a public/private keypair, stored the private key in the browser’s keystore, and sent the signed public key to the server.

* **Modern Standard:** The `<keygen>` tag is **deprecated and removed** from all modern browsers due to security and standardization issues. Public key generation is now handled via JavaScript using the **Web Cryptography API** (`window.crypto.subtle.generateKey` / `exportKey`) or hardware-backed credentials via the **WebAuthn API** (`navigator.credentials.create()`).

---

