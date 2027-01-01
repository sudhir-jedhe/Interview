# How do you protect against DDoS attacks on a Node.js server?

### 95. How do you protect against DDoS attacks on a Node.js server?

Node.js processes are vulnerable to resource exhaustion if exposed directly to high traffic. Mitigations include:

* Placing a CDN/WAF (Cloudflare, AWS CloudFront) in front to absorb L3/L4 volumetric attacks.
* Rate limiting requests at a reverse proxy (NGINX) before reaching Node.js.
* Enforcing aggressive socket timeouts and payload limits to defend against Slowloris attacks.

---

