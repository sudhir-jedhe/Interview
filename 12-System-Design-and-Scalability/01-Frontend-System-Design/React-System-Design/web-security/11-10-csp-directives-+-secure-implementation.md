# 10. CSP Directives + Secure Implementation

## What is CSP?

Content Security Policy prevents:

- XSS
- Clickjacking
- Data injection

Example:

```txt
Content-Security-Policy:
default-src 'self';
script-src 'self' https://cdn.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
```

Restricts what can load.

---

## Common Directives

- `default-src`
- `script-src`
- `style-src`
- `img-src`
- `font-src`
- `connect-src`
- `frame-ancestors`

---

## Best Practices

✅ Avoid `unsafe-inline`

✅ Use nonces or hashes

✅ Whitelist minimal sources

✅ Use strict CSP

✅ Enforce via headers

---

## Real-World Example

Vercel, GitHub, Notion, Slack enforce strict CSP.

Reduces XSS attacks by 90%+.

---

