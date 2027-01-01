# What are some common security vulnerabilities in Node.js applications, and how can you mit

### 39. What are some common security vulnerabilities in Node.js applications, and how can you mitigate them?

* **SQL/NoSQL Injection:** Mitigate using parameterized queries or trusted ORMs.
* **Cross-Site Scripting (XSS):** Sanitize output and set strict `Content-Security-Policy` headers.
* **Insecure Dependencies:** Run `npm audit` regularly in CI/CD pipelines.
* **Prototype Pollution:** Freeze Object prototypes (`Object.freeze`) or use `Map` structures over raw objects.

---

