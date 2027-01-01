# What is a middleware function in the context of Express.js?

### 20. What is a middleware function in the context of Express.js?

A middleware function has access to the request object (`req`), response object (`res`), and the `next` function in the application’s request-response cycle. It can execute logic, modify `req`/`res`, terminate the request, or call `next()` to pass control down the chain.

```javascript
const express = require('express');
const app = express();

// Custom logger middleware
const requestLogger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Pass to next handler
};

app.use(requestLogger);

app.get('/health', (req, res) => {
  res.send('OK');
});

```

---

