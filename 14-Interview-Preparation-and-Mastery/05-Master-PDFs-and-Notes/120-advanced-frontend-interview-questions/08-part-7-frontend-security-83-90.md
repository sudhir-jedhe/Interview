# **Part 7: Frontend security (83–90)**

## **83. Explain XSS beyond **`dangerouslySetInnerHTML`**.**

Cross-site scripting occurs when untrusted content is interpreted as executable script or unsafe markup.

It's not limited to React's `dangerouslySetInnerHTML`.

Potential sources:

- Unsafe DOM APIs.
- Third-party scripts.
- URL handling.
- HTML parsing libraries.
- Template rendering.
- Unsafe browser integrations.

Example of risky code:

```javascript
element.innerHTML = userInput;
```

If untrusted input contains malicious markup, it can execute in the page context.

**Protection:**

- Avoid unsafe HTML insertion.
- Sanitize rich HTML using a maintained sanitizer.
- Validate URL schemes.
- Use Content Security Policy.
- Avoid unsafe script execution patterns.
- Keep dependencies updated.
- Use context-appropriate output encoding.

React escapes ordinary string children, but this doesn't make every DOM interaction automatically safe.

## **84. How can frontend source maps become a security risk?**

Source maps connect minified production code back to original source code.

They can expose:

- Original source structure.
- Internal filenames.
- API route names.
- Comments.
- Implementation details.
- Sometimes accidentally embedded source content.

Source maps do not automatically expose secret credentials, unless secrets were already included in the client bundle or map.

**Best practice:**

- Never put secrets in frontend code.
- Review source map contents.
- Restrict access to private source maps where appropriate.
- Upload maps to monitoring tools with controlled access.
- Ensure public production bundles contain no private configuration.

Minification is not a security boundary.

## **85. Explain prototype pollution in JavaScript.**

Prototype pollution occurs when attacker-controlled input modifies an object's prototype or prototype-related properties.

Example of risky recursive merging:

```javascript
function merge(target, source) {
  for (const key in source) {
    if (source[key] && typeof source[key] === "object") {
      target[key] = target[key] || {};
      merge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }

  return target;
}
```

If untrusted input includes special property names such as `__proto__`, `constructor` or `prototype`, poorly designed merge logic may affect prototype-related behavior.

**Protection:**

- Avoid unsafe deep merge implementations.
- Reject dangerous keys.
- Use `Object.create(null)` for dictionaries when suitable.
- Use maintained libraries.
- Validate untrusted input.
- Avoid assigning arbitrary user-controlled keys into sensitive objects.

## **86. What happens during CORS preflight internally?**

CORS controls whether browser JavaScript can access cross-origin responses.

For certain cross-origin requests, the browser sends an OPTIONS preflight request before the actual request.

Example:

```http
OPTIONS /api/users HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: authorization, content-type
```

The server may respond:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: authorization, content-type
```

If the response satisfies the browser's CORS requirements, the browser can proceed with the actual request.

**Important:**

- CORS is enforced by browsers.
- It isn't authentication.
- It isn't authorization.
- It doesn't stop non-browser clients from making HTTP requests.
- Credentialed requests require explicit compatible origin and credential headers; wildcard origin cannot be used for credentialed access.

## **87. Explain CSP (Content Security Policy) with real production use cases.**

CSP is a browser security policy that restricts which sources can provide scripts, styles, images, frames and other resources.

Example:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-randomValue';
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none';
```

Possible benefits:

- Reduces XSS impact.
- Restricts unexpected script execution.
- Limits plugin and object embedding.
- Controls frame embedding.
- Restricts resource loading.

**Production rollout:**

1. Start with report-only mode.
2. Collect violation reports.
3. Identify legitimate third-party resources.
4. Remove unsafe dependencies.
5. Add nonces or hashes where appropriate.
6. Enforce the policy.
7. Monitor violations.

Avoid relying on `'unsafe-inline'` or `'unsafe-eval'` unless there's a carefully justified requirement.

## **88. How can third-party scripts destroy frontend performance?**

Third-party scripts can:

- Block or compete for main-thread execution.
- Add large JavaScript bundles.
- Perform expensive DOM operations.
- Send excessive network requests.
- Register many event listeners.
- Create memory leaks.
- Trigger layout changes.
- Affect privacy and security.

Examples:

- Analytics.
- Chat widgets.
- Advertising.
- A/B testing.
- Customer support widgets.

**Optimization:**

- Load non-critical scripts asynchronously or defer them.
- Load widgets on demand.
- Remove unused vendors.
- Measure third-party CPU time.
- Isolate appropriate content in iframes.
- Monitor Web Vitals by script source where possible.

`async` and `defer` change loading/execution behavior; they don't make the script's execution cost disappear.

## **89. Explain iframe isolation and sandboxing.**

An iframe embeds another browsing context.

```html
<iframe src="https://example.com" sandbox title="Embedded content"></iframe>
```

The `sandbox` attribute restricts capabilities unless specific permissions are granted.

Possible restrictions include:

- Scripts.
- Forms.
- Popups.
- Top-level navigation.
- Origin behavior.

Example:

```html
<iframe
  src="https://widget.example.com"
  sandbox="allow-scripts"
  title="Widget"
></iframe>
```

**Important:** Adding permissions increases capability. Combining `allow-scripts` and `allow-same-origin` for same-origin content can undermine some sandbox protections.

For cross-origin communication, use `postMessage` with strict origin validation.

## **90. What are supply-chain attacks in frontend ecosystems?**

Frontend applications depend on many third-party packages and build tools.

A supply-chain attack can compromise:

- npm packages.
- Package maintainers' accounts.
- Build pipelines.
- Dependency update systems.
- CI/CD credentials.
- Downloaded scripts.
- Compromised development tools.

Potential outcomes:

- Malicious code in production bundles.
- Credential theft.
- Data exfiltration.
- Unauthorized deployment.
- Dependency tampering.

**Defenses:**

- Lockfile management.
- Dependency review.
- Automated vulnerability scanning.
- Minimal dependencies.
- Trusted package sources.
- CI/CD least privilege.
- Secret protection.
- Reproducible builds.
- Software bill of materials (SBOM).
- Package provenance and integrity verification.

