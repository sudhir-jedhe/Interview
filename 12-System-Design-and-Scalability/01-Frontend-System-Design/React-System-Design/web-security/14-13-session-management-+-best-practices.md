# 13. Session Management + Best Practices

Sessions are essential for user identification.

---

## Best Practices

✅ Use secure session cookies

✅ SameSite=Lax or Strict

✅ HttpOnly cookies

✅ Secure flag

✅ Rotate session IDs

✅ Enforce session expiration

✅ Detect concurrent sessions

✅ Use refresh token rotation

✅ Kill session on password change

✅ Log all session activity

---

## Modern Session Strategies

- Short-lived JWT + refresh token
- Session ID stored in HttpOnly cookies
- Auth server issues new session on refresh

Used by:

- Google
- Facebook
- LinkedIn
- Slack

---

## Inactivity Session Timeout

Enterprise apps auto-logout after inactivity.

Great for banking apps.

Example:

```js
let timer;

document.addEventListener("mousemove", () => {
  clearTimeout(timer);

  timer = setTimeout(logout, 15 * 60 * 1000);
});
```

---

