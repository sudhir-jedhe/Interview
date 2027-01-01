# Approach 1: Express rate limiter

### **Approach 1: Express rate limiter**

Install:

```bash
npm install express-rate-limit
```

Implementation:

```javascript
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 5,

  standardHeaders: "draft-8",

  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many login attempts. Try again later."
  }
});

app.use("/api/login", loginLimiter);
```

This is a simple example of limiting requests to the login endpoint.

