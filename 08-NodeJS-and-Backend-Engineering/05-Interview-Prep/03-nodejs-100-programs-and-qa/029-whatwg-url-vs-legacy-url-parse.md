# WHATWG URL vs Legacy url.parse()

### 29. WHATWG `URL` vs Legacy `url.parse()`

**Deep Dive:**
Legacy `url.parse()` had well-known security vulnerabilities (host spoofing and open-redirect parsing discrepancies compared to browser parsers) and is deprecated in Node documentation. Always use the standards-compliant global **`new URL(input, base)`**, which implements the WHATWG URL Standard identically across Node, Chrome, Firefox, and Edge.

```javascript
// whatwg-url-security.mjs
function parseSafeRequestUrl(rawReqUrl, hostHeader = "localhost") {
  // Prevent protocol-relative open redirects like "//evil.com/path"
  const base = `http://${hostHeader}`;
  const parsed = new URL(rawReqUrl, base);

  if (parsed.origin !== base) {
    throw new Error("Invalid or cross-origin request target");
  }

  return {
    pathname: parsed.pathname,
    params: Object.fromEntries(parsed.searchParams.entries()),
  };
}

console.log(parseSafeRequestUrl("/topics/nodejs?level=advanced&tag=v8"));

```

---

