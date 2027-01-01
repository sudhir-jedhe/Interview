# How would you implement rate-limiting on an API?

### 82. How would you implement rate-limiting on an API?

Use token-bucket or sliding-window algorithms (typically backed by Redis) via middleware like `express-rate-limit` to restrict client requests based on IP address or API key.

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Max 100 requests per IP
  message: 'Too many requests, please try again later.'
});

app.use('/api/', limiter);

```

---

