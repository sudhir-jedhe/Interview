# 1. Cross-Site Scripting (XSS)

## What is XSS?

XSS lets attackers inject malicious JavaScript into web pages.

If the browser trusts the injected script, the attacker can:

- Steal cookies
- Hijack sessions
- Redirect users
- Modify UI
- Deface websites

XSS is the **#1 web vulnerability**.

---

## Types of XSS

### 1. Reflected XSS

Attacker sends a URL like:

```txt
example.com/?q=<script>alert(1)</script>
```

Server reflects the input into HTML without escaping.

### 2. Stored XSS

Attacker stores malicious script in database.

Every user sees it (blog comments, chat).

### 3. DOM-based XSS

Client-side code writes user input to DOM unsafely:

```js
document.body.innerHTML = window.location.hash;
```

---

## Real-World Example

Twitter suffered from XSS worms that spread across accounts.

Any site using `innerHTML` unsafely is vulnerable.

---

## Prevention

✅ Escape all output

✅ Use `textContent` instead of `innerHTML`

✅ Use frameworks (React auto-escapes)

✅ Sanitize user input (DOMPurify)

✅ Implement CSP

✅ Encode user data

✅ Use `X-XSS-Protection` (limited)

---

## Example — React Auto Escapes

```jsx
<p>{userInput}</p>
```

React escapes HTML by default.

But this is dangerous:

```jsx
<div
  dangerouslySetInnerHTML={{
    __html: userInput,
  }}
/>
```

Only use if input is sanitized.

---

