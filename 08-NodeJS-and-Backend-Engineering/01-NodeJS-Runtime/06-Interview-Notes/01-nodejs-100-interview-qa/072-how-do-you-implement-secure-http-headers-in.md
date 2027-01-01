# How do you implement secure HTTP headers in an Express.js application?

### 72. How do you implement secure HTTP headers in an Express.js application?

Use the `helmet` middleware suite to configure defensive HTTP headers:

```javascript
const express = require('express');
const helmet = require('helmet');
const app = express();

// Sets Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, etc.
app.use(helmet());

```

---

