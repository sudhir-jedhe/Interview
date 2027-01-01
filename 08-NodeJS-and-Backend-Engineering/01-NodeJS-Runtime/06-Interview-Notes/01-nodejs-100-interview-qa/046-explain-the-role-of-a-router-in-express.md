# Explain the role of a router in Express.js

### 46. Explain the role of a router in Express.js

`express.Router` instances act as isolated mini-applications, enabling modular routing structures grouped by resource.

```javascript
// routes/users.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ users: [] }));
router.get('/:id', (req, res) => res.json({ id: req.params.id }));

module.exports = router;

// app.js
const express = require('express');
const app = express();
const userRouter = require('./routes/users');

app.use('/api/v1/users', userRouter);

```

---

