# How would you handle a large number of database connections efficiently?

### 84. How would you handle a large number of database connections efficiently?

Use an external connection pooler like **PgBouncer** (for PostgreSQL) or configure application-level pooling limits. In serverless environments, use managed proxies (e.g., AWS RDS Proxy) to prevent scaling instances from exhausting database connection limits.

---

