# 2. Cross-Site Request Forgery (CSRF)

## What is CSRF?

CSRF tricks a logged-in user into performing unwanted actions.

Example:

- User logs into bank
- Visits malicious site
- Site auto-submits form:

<https://bank.com/transfer>&nbsp; &lt;input name="to" value="attacker" /&gt;&nbsp; &lt;input name="amount" value="10000" /&gt;&lt;/form&gt;![Visualization](../../../../Assets/images/extracted/03-2-cross-site-request-forgery-csrf-538f8189-01.png)

Bank cookies are sent automatically.

Money gets transferred.

---

## Prevention

✅ Use SameSite cookies (`Lax`/`Strict`)

✅ Use CSRF tokens

✅ Use custom headers (X-CSRF-Token)

✅ Double-submit cookie pattern

✅ Origin/Referer validation

✅ Avoid GET for state-changing operations

---

## Example — CSRF Token

Backend sends token → Frontend adds it to request:

```js
fetch("/api/transfer", {
  method: "POST",
  headers: {
    "X-CSRF-Token": token
  },
  body: JSON.stringify({...})
});
```

Server verifies token before processing.

---

