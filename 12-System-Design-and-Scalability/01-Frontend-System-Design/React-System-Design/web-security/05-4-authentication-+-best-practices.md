# 4. Authentication + Best Practices

## What is Authentication?

Authentication verifies **who the user is**.

Examples:

- Password
- OTP
- Biometric
- Passkey
- OAuth

---

## Best Practices

✅ Hash passwords with bcrypt/argon2

✅ Use HTTPS everywhere

✅ Use secure session tokens

✅ Enforce multi-factor authentication (MFA)

✅ Use OAuth 2 / OIDC

✅ Rotate refresh tokens

✅ Avoid storing JWT in localStorage

✅ Use HttpOnly + Secure + SameSite cookies

✅ Enforce password strength

✅ Rate-limit login attempts

✅ Detect account takeover attempts

---

## Modern Authentication Stack

- OAuth 2.0
- OpenID Connect
- WebAuthn / Passkeys
- Refresh tokens
- HttpOnly cookies
- Silent refresh with interceptor

Used in enterprise apps like:

- Vercel
- Slack
- LinkedIn
- Notion

---

