# Advanced Routing Mechanics, Parameter Validation & ReDoS Protection

### 44. Advanced Routing Mechanics, Parameter Validation & ReDoS Protection

**Deep Dive:**
Route matching order determines precedence: static routes (`/topics/featured`) must always precede dynamic parameters (`/topics/:slug`).

* **ReDoS Hazard:** In Express 4, inline regex patterns like `/users/:id(\\d+)` or complex wildcard patterns can suffer from **Regular Expression Denial of Service (ReDoS)** if an attacker sends crafted paths causing catastrophic backtracking on the single-threaded event loop. Express 5 (`path-to-regexp` v8) removes arbitrary inline regexes for security; validate parameter formats using JSON Schema / Zod instead.

```javascript
// safe-router-params.mjs
import express from "express";

const app = express();
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Reusable parameter precondition middleware
app.param("slug", (req, res, next, value) => {
  if (value.length > 100 || !SLUG_REGEX.test(value)) {
    res.status(400).json({ error: "Invalid slug format" });
    return;
  }
  next();
});

app.get("/topics/featured", (_req, res) => res.json({ featured: true }));
app.get("/topics/:slug", (req, res) => res.json({ slug: req.params.slug }));

```

---

