# 1. Session Management Best Practices

Session management is one of the **most attacked layers** of web apps.

Poor session security causes:

- Account hijacking
- Data leaks
- CSRF vulnerabilities
- Token theft
- Persistent unauthorized access

Modern apps must follow strict rules to avoid these issues.

---

## What is a Session?

A session is a **user's authenticated state** on a website.

The server or client stores identifiers such as:

- Session ID (cookie)
- Access token (JWT)
- Refresh token

Whenever the user makes a request, the server identifies them.

---

## Types of Session Storage

### 1. Server-side Sessions

- Server stores session data
- Client stores only session ID (in cookie)
- Great for high-security apps

### 2. Client-side Sessions

- JWT stored in browser
- Signed by server
- Great for scalability

### 3. Hybrid Sessions

- JWT + refresh token
- HttpOnly cookies + short-lived access token
- Enterprise pattern

---

## Best Practices

### ✅ 1. Use HttpOnly Cookies

Prevents JavaScript from accessing cookies:

```txt
Set-Cookie: session=xyz; HttpOnly; Secure; SameSite=Lax
```

Blocks:

- XSS token theft
- Session hijacking

Used by:

- Google
- Facebook
- Vercel

---

### ✅ 2. Enable Secure Flag

Cookie sent only over HTTPS.

Prevents leakage over HTTP.

```txt
Set-Cookie: session=xyz; Secure;
```

---

### ✅ 3. Use SameSite Cookies

Prevents CSRF attacks:

- `Strict` = strongest
- `Lax` = safe default
- `None` = required for cross-origin only

```txt
SameSite=Lax
```

Most banking apps use `Strict`.

---

### ✅ 4. Rotate Session IDs

On:

- Login
- Logout
- Privilege change

Prevents:

- Session fixation attacks
- Reuse of leaked IDs

---

### ✅ 5. Use Short-Lived Access Tokens

Access tokens should expire in:

- 5–15 minutes

Reduces damage if leaked.

Refresh tokens issue new access tokens.

---

### ✅ 6. Use Refresh Token Rotation

Every refresh should:

- Issue new refresh token
- Revoke old one

Prevents:

- Token replay attacks
- Persistent hijacking

Used by:

- Vercel
- LinkedIn
- Slack

---

### ✅ 7. Bind Sessions to Device Fingerprint

Optional but strong:

- Device ID
- IP range
- Browser fingerprint

If mismatch → force logout.

Used by:

- Banking apps
- Coinbase
- PayPal

---

### ✅ 8. Enforce Session Expiration

Two types:

- Absolute expiration (24h max)
- Idle expiration (15–30 min inactivity)

Balance security + UX.

---

### ✅ 9. Multi-Device Session Management

Enterprise apps allow:

- View active sessions
- Log out from other devices
- Kill single session

Used by:

- Gmail
- WhatsApp
- LinkedIn

---

### ✅ 10. Automatic Logout on Suspicious Activity

Enterprise systems detect:

- New location
- New device
- Failed logins
- Unusual IP

Force logout and require MFA.

---

### ✅ 11. Prevent Session Hijacking

Techniques:

✅ HttpOnly cookies

✅ CSRF token

✅ Same-origin requests

✅ SSL pinning (mobile)

✅ Token rotation

✅ Detect anomalies

---

### ✅ 12. Log Session Activity

Enterprise systems log:

- Login attempts
- Refresh events
- IP changes
- User-agent changes

Used for:

- Threat detection
- Compliance
- Auditing

---

### ✅ 13. Use OAuth 2.1 + OIDC

Modern authentication uses:

- OAuth 2.1 (secure defaults)
- OIDC for identity
- PKCE for public clients
- Rotating refresh tokens

Used by:

- Google
- Auth0
- Okta
- Vercel

---

### ✅ 14. Use Passkeys / WebAuthn

Modern secure authentication:

- Public key cryptography
- Phishing resistant
- No shared secrets
- Better UX

Used by:

- Google
- Apple
- Microsoft
- Notion

---

### ✅ 15. Kill Session on Password Change

If user updates password:

- All existing sessions must be invalidated
- Force re-login

Important for:

- Preventing session takeover
- Compliance rules

---

