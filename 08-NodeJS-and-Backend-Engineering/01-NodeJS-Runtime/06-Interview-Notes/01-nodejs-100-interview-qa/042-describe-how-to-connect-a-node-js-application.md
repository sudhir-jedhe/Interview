# Describe how to connect a Node.js application to a database

### 42. Describe how to connect a Node.js application to a database

Use driver libraries (e.g., `pg` for PostgreSQL, `mongoose` for MongoDB) configured with a **connection pool** to manage concurrent connections efficiently without connection thrashing.

```javascript
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // Max clients in pool
  idleTimeoutMillis: 30000
});

async function queryUser(id) {
  const client = await pool.connect();
  try {
    const res = await client.query('SELECT * FROM users WHERE id = $1', [id]);
    return res.rows[0];
  } finally {
    client.release(); // Return client to pool
  }
}

```

---

