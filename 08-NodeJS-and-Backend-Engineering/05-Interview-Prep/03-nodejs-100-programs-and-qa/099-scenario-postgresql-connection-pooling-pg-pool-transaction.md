# Scenario: PostgreSQL Connection Pooling (pg.Pool), Transactions & Statement Timeouts

### 99. Scenario: PostgreSQL Connection Pooling (`pg.Pool`), Transactions & Statement Timeouts

**Architecture Breakdown:**

* **Pool Sizing Formula:** PostgreSQL creates an OS backend process (~5–10MB RAM) per connection; excessive connections cause context-switching degradation. Size each Node replica's pool as:

$$\text{pool.max} = \left\lfloor \frac{\text{DB max\_connections} - \text{reserved admin connections}}{\text{number of API + worker instances}} \right\rfloor$$

* **Transactional Integrity:** Never run `BEGIN` / `COMMIT` on `pool.query()` directly—each `pool.query()` may check out a *different* connection from the pool! Always check out a dedicated client via `const client = await pool.connect()`, execute `BEGIN` / `COMMIT` / `ROLLBACK` on that single `client`, and guarantee `client.release()` inside `finally`.

```javascript
// pg-pool-transaction.mjs
import pg from "pg";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
  // Abort runaway SQL queries at the PostgreSQL session level after 10s
  options: "-c statement_timeout=10000",
});

pool.on("error", (err) => {
  console.error("Unexpected idle PostgreSQL client error:", err);
});

export async function withTransaction(fn) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

```

---

