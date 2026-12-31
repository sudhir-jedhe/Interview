# 3. XSS Prevention Techniques — Complete Deep Dive

XSS (Cross-Site Scripting) is:

✅ The #1 web vulnerability

✅ Extremely dangerous

✅ Present in millions of apps

Attackers can:

- Steal cookies
- Hijack accounts
- Modify UI
- Insert malware
- Redirect users
- Deface content

Prevention requires a **multi-layer approach**.

---

## Types of XSS

### 1. Reflected XSS

Injected input reflected in URL.

Example:

```txt
example.com/?q=<script>alert(1)</script>
```

### 2. Stored XSS

Payload stored in DB.

Every visitor sees it.

Example:

- Blog comments
- Chat messages
- Reviews

### 3. DOM-based XSS

DOM writes untrusted data unsafely:

```js
document.body.innerHTML = window.location.hash;
```

---

## Prevention Techniques

### ✅ 1. Escape All Output

Never insert user data raw.

React automatically escapes:

```jsx
<div>{userInput}</div>
```

Safe.

---

### ✅ 2. Avoid `dangerouslySetInnerHTML`

Bad:

```jsx
<div
  dangerouslySetInnerHTML={{
    __html: userInput,
  }}
/>
```

Only use with:

- DOMPurify sanitization

```js
import DOMPurify from "dompurify";

<div
  dangerouslySetInnerHTML={{
    __html: DOMPurify.sanitize(userInput),
  }}
/>;
```

---

### ✅ 3. Use `textContent` Instead of `innerHTML`

```js
element.textContent = userInput;
```

Never:

```js
element.innerHTML = userInput;
```

---

### ✅ 4. Sanitize Rich Text Input

If your app accepts HTML (blog editor, comments):

Use:

- DOMPurify
- sanitize-html
- js-xss

Whitelisted tags only:

```js
DOMPurify.sanitize(input, {
  ALLOWED_TAGS: ["b", "i", "p"],
});
```

---

### ✅ 5. Use CSP

CSP blocks inline scripts:

```txt
script-src 'self' 'nonce-abc123';
```

Even if attacker injects `<script>`, it won't execute.

Used by all top security-focused enterprises.

---

### ✅ 6. Validate Input on Backend

Enforce:

- Length limits
- Format
- Whitelisted characters
- Type validation

Never rely on frontend validation only.

---

### ✅ 7. Escape Data When Rendering in URL

Bad:

```js
window.location = "/search?q=" + userInput;
```

Fix:

```js
window.location = "/search?q=" + encodeURIComponent(userInput);
```

---

### ✅ 8. Avoid `eval` and `Function()`

Bad:

```js
eval(userInput);
```

XSS vector.

---

### ✅ 9. Use Trusted Types (Chrome)

Trusted Types prevent DOM XSS:

```txt
Content-Security-Policy:
require-trusted-types-for 'script';
```

Chrome enforces safer DOM APIs.

Used by:

- Google
- Vercel
- Cloudflare

---

### ✅ 10. Use Framework Escaping (React / Vue / Angular)

Modern frameworks escape by default.

Never bypass:

- React → avoid `dangerouslySetInnerHTML`
- Vue → avoid `v-html`
- Angular → avoid `bypassSecurityTrustHtml`

---

### ✅ 11. Sanitize URLs

Bad:

```jsx
<a href={userLink}>Click</a>
```

Attackers may inject:

```txt
javascript:alert(1)
```

Fix:

```js
const safeUrl = userLink.startsWith("http") ? userLink : "#";
```

---

### ✅ 12. Add Security Headers

```txt
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 0
Referrer-Policy: same-origin
Permissions-Policy: interest-cohort=()
```

Modern browsers rely more on CSP.

---

### ✅ 13. Prefer JSON APIs Over HTML APIs

JSON is safer than server-side HTML rendering.

React renders JSON as text.

Never inject HTML from server.

---

### ✅ 14. Use HTML Encoding Libraries

Example:

- he.js
- xss-filters

For non-React contexts.

---

### ✅ 15. Monitor CSP Violations

Enterprise apps use:

- Sentry
- Datadog
- Custom endpoints

CSP violations reveal:

- New attack attempts
- Third-party issues
- Compromised dependencies

---

## Real-World XSS Attacks

- Twitter XSS worm (2010)
- MySpace Samy worm (5th largest security incident ever)
- eBay stored XSS
- British Airways XSS attack (Magecart)

Millions of dollars lost.

---

## Modern Enterprise Prevention Strategy

1. React with escaping
2. CSP with nonces
3. Trusted Types
4. Server-side sanitization
5. Input validation
6. Monitoring
7. Continuous dependency audits (Snyk, npm audit)

Used by:

- Amazon
- Google
- Facebook
- Vercel
- Slack
- LinkedIn

---

