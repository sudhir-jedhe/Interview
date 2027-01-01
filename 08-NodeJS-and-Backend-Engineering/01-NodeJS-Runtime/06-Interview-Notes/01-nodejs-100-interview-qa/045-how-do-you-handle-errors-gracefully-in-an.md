# How do you handle errors gracefully in an Express.js application?

### 45. How do you handle errors gracefully in an Express.js application?

Register a specialized 4-argument error-handling middleware function at the very bottom of the Express middleware stack.

```javascript
const express = require('express');
const app = express();

app.get('/data', (req, res, next) => {
  const err = new Error('Resource not accessible');
  err.status = 404;
  next(err); // Forward error down the chain
});

// Centralized error handler
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: {
      message: err.message,
      status: statusCode
    }
  });
});

```

---

