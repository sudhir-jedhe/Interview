# 2. CSP Directives — Complete Deep Dive + Examples

CSP (Content Security Policy) is the **most powerful browser-side protection** against:

✅ XSS

✅ Clickjacking

✅ Data injection

✅ Third-party abuse

✅ Malicious CDN attacks

Enterprises like GitHub, Slack, LinkedIn use CSP aggressively.

---

## What is CSP?

CSP is a response header telling the browser:

```txt
Only load these resources from these origins
```

Sample header:

```txt
Content-Security-Policy:
default-src 'self';
script-src 'self' https://cdn.example.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
connect-src 'self';
frame-ancestors 'none';
```

---

## Common CSP Directives

### 1. `default-src`

The **fallback** for all resource types.

```txt
default-src 'self';
```

Meaning:

- Everything must come from same domain unless overridden.

---

### 2. `script-src`

Controls scripts:

```txt
script-src 'self' https://cdn.example.com;
```

Blocks:

- Inline JS
- Untrusted scripts

Great for XSS prevention.

Enterprise best practice:

```txt
script-src 'self' 'nonce-abc123';
```

Only scripts with matching nonce are executed.

Used by:

- Vercel
- GitHub
- Slack

---

### 3. `style-src`

Controls CSS:

```txt
style-src 'self' 'unsafe-inline';
```

`'unsafe-inline'` is discouraged.

Better:

```txt
style-src 'self' 'nonce-abc123';
```

---

### 4. `img-src`

Controls images:

```txt
img-src 'self' data: https://cdn.example.com;
```

Allow:

- Data URIs
- Whitelisted CDN
- Same origin

---

### 5. `connect-src`

Controls fetch/XHR/WebSocket:

```txt
connect-src 'self' https://api.example.com wss://socket.example.com;
```

Blocks:

- Malicious API calls
- Data exfiltration

---

### 6. `font-src`

Controls fonts:

```txt
font-src 'self' https://fonts.gstatic.com;
```

Prevents:

- Rogue font hosts
- Font-based attacks

---

### 7. `frame-src`

Controls what can be embedded:

```txt
frame-src 'self' https://youtube.com;
```

---

### 8. `frame-ancestors`

Prevents clickjacking:

```txt
frame-ancestors 'none';
```

Only allows same-origin embedding.

Recommended for:

- Banking apps
- Dashboards
- Admin panels

---

### 9. `object-src`

Should almost always be:

```txt
object-src 'none';
```

Blocks Flash, plugins.

---

### 10. `base-uri`

Prevents attackers from changing `<base>` URL:

```txt
base-uri 'self';
```

---

### 11. `form-action`

Restricts form submissions:

```txt
form-action 'self';
```

Prevents:

- Cross-origin form redirection
- Phishing

---

### 12. `worker-src`

Restricts Web Workers:

```txt
worker-src 'self';
```

---

### 13. `manifest-src`

Restricts PWA manifest:

```txt
manifest-src 'self';
```

---

### 14. `upgrade-insecure-requests`

Automatically upgrade HTTP → HTTPS:

```txt
upgrade-insecure-requests;
```

Great for older sites.

---

### 15. `report-to` / `report-uri`

Send CSP violations to a server:

```txt
report-to /csp-endpoint;
```

Used for:

- Monitoring
- Alerts
- Improving policy

---

## Strong Enterprise CSP Example

```txt
Content-Security-Policy:
default-src 'self';
script-src 'self' 'nonce-abc123';
style-src 'self' 'nonce-abc123';
img-src 'self' data: https://cdn.example.com;
font-src 'self' https://fonts.gstatic.com;
connect-src 'self' https://api.example.com wss://socket.example.com;
frame-ancestors 'none';
object-src 'none';
form-action 'self';
base-uri 'self';
upgrade-insecure-requests;
report-to /csp-endpoint;
```

Reduces XSS attacks by \~90%.

Used at:

- LinkedIn
- Vercel
- Slack
- Notion

---

## CSP Best Practices

✅ Avoid `unsafe-inline`

✅ Avoid `unsafe-eval`

✅ Use nonces or hashes

✅ Strict `frame-ancestors 'none'`

✅ Restrict `object-src`

✅ Force HTTPS

✅ Whitelist minimal origins

✅ Monitor violations

Enterprises rely on CSP as one of the strongest defenses.

---

