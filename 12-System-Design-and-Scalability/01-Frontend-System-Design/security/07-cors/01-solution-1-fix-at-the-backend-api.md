# Solution 1: Fix at the Backend API Server Layer

### Solution 1: Fix at the Backend API Server Layer

Configure your backend server framework to return explicit CORS headers matching your frontend origin.

#### Node.js / Express (`server.js`)

```javascript
import express from 'express';
import cors from 'cors';

const app = express();

// Configure CORS for explicit trusted frontend origin
const corsOptions = {
  origin: ['https://app.mydomain.com', 'https://admin.mydomain.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token'],
  credentials: true, // Allows HttpOnly cookies across origins
  maxAge: 86400, // Cache preflight response for 24 hours (reduces OPTIONS latency)
};

app.use(cors(corsOptions));

```

---

