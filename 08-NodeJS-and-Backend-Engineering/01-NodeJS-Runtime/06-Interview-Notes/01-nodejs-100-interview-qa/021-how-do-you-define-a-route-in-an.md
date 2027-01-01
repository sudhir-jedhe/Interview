# How do you define a route in an Express.js application to handle an HTTP request?

### 21. How do you define a route in an Express.js application to handle an HTTP request?

Routes pair an HTTP method and a URL path with a handler function.

```javascript
const express = require('express');
const app = express();
app.use(express.json());

// GET Route with URL parameter
app.get('/api/users/:id', (req, res) => {
  const userId = req.params.id;
  res.status(200).json({ id: userId, username: `user_${userId}` });
});

// POST Route with JSON body
app.post('/api/users', (req, res) => {
  const newUser = req.body;
  res.status(201).json({ status: 'created', user: newUser });
});

```

---

