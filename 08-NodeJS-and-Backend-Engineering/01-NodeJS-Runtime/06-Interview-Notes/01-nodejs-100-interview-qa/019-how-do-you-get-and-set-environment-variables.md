# How do you get and set environment variables in a Node.js application?

### 19. How do you get and set environment variables in a Node.js application?

Environment variables are accessed through the global `process.env` object. For development, the `dotenv` package loads key-value pairs from a `.env` file into `process.env`.

```bash
# .env file
PORT=8080
DATABASE_URL=postgres://user:pass@localhost:5432/appdb

```

```javascript
// Application script
require('dotenv').config();

const port = process.env.PORT || 3000;
console.log(`Configured Port: ${port}`);

// Dynamic assignment in memory:
process.env.APP_ENV = 'staging';

```

---

