# **4. How would you prevent SSRF when users submit external URLs?**

## **What is SSRF?**

SSRF stands for Server-Side Request Forgery.

It occurs when an attacker tricks your backend into making requests to unintended destinations.

Example:

Your application provides:

```http
POST /api/preview
```

```json
{
  "url": "https://example.com/article"
}
```

The backend fetches the supplied URL.

An attacker might submit a URL pointing to:

- Internal network services.
- Cloud metadata endpoints.
- Localhost.
- Private IP addresses.
- Internal administrative APIs.

This can expose sensitive infrastructure.

## **Vulnerable code**

```javascript
app.post("/preview", async (req, res) => {
  const response = await fetch(req.body.url);

  const data = await response.text();

  res.send(data);
});
```

Never directly fetch arbitrary user-provided URLs without destination controls.

## **Secure approach**

### **Step 1: Validate protocol and hostname**

```javascript
function validateUrl(input) {
  const url = new URL(input);

  if (!["https:"].includes(url.protocol)) {
    throw new Error("Unsupported protocol");
  }

  const allowedHosts = ["example.com", "news.example.com"];

  if (!allowedHosts.includes(url.hostname)) {
    throw new Error("Host not allowed");
  }

  return url;
}
```

### **Step 2: Prevent private network access**

Also validate:

- IPv4 private ranges.
- IPv6 private and loopback ranges.
- Link-local addresses.
- DNS resolution results.
- DNS rebinding.
- Redirect destinations.

### **Step 3: Disable uncontrolled redirects**

An initially allowed public URL could redirect to an internal service.

### **Step 4: Apply network-level restrictions**

Use:

- Outbound firewall rules.
- Network segmentation.
- Egress proxies.
- Restricted DNS resolution.
- Timeouts.
- Response-size limits.

### **Secure architecture**

**User-provided URL**

**URL Validation**

Protocol + hostname allowlist

**DNS and IP Validation**

Public destination only

**Restricted Egress Proxy**

**External Website**

**Important:** Checking a hostname before calling `fetch()` is not enough. DNS can resolve differently later. Enforce destination restrictions at connection time using a trusted egress proxy or equivalent network controls.

