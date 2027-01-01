# What is CORS (Cross-Origin Resource Sharing), and how do you handle it with a Node.js HTTP

### 41. What is CORS (Cross-Origin Resource Sharing), and how do you handle it with a Node.js HTTP server?

CORS is a browser security mechanism that restricts HTTP requests initiated from scripts running in a different origin (domain, protocol, or port). The server must return specific `Access-Control-Allow-*` headers to permit access.

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

// Enable CORS for specific origin
app.use(cors({
  origin: 'https://client.example.com',
  methods: ['GET', 'POST'],
  credentials: true
}));

```

---

