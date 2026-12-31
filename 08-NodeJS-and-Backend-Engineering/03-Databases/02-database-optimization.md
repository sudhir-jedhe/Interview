# **Database Performance & Scalability — 5 Senior Developer Scenarios**

These questions focus on database connection management, MongoDB query optimization, CPU bottlenecks, N+1 queries, and practical performance improvements.

A senior developer should follow this approach:

**Measure → Diagnose → Identify root cause → Optimize → Validate.**

I'll use Node.js, MongoDB, PostgreSQL and React-related examples where useful.

## **6. Your database connection pool is exhausted. How do you identify the root cause?**

Production incident

### **What does connection pool exhaustion mean?**

A connection pool maintains reusable database connections.

Instead of creating a new connection for every request, the application borrows an available connection, executes a query, and returns it to the pool.

When all connections are busy, new requests must wait or fail.

**Connection pool**

Connection 1

Connection 2

Connection 3

Connection 4

Connection 5

Connection 6

All connections occupied

New database requests wait for an available connection.

### **Step 1: Check pool metrics**

I would inspect:

| Metric                      | What to investigate                            |
| --------------------------- | ---------------------------------------------- |
| Total connections           | Configured pool capacity                       |
| Active connections          | Currently executing or checked-out connections |
| Idle connections            | Available connections                          |
| Waiting requests            | Requests waiting for connections               |
| Connection acquisition time | Time needed to obtain a connection             |
| Query duration              | Slow database operations                       |
| Connection errors           | Timeouts and failed acquisitions               |

### **Step 2: Check common root causes**

**A. Connections are not released**

Example with PostgreSQL:

```javascript
const client = await pool.connect();

try {
  const result = await client.query("SELECT * FROM users");

  return result.rows;
} finally {
  client.release();
}
```

The `finally` block ensures the connection is released even if the query fails.

A common mistake:

```javascript
const client = await pool.connect();

const result = await client.query("SELECT * FROM users");

// Missing client.release()
```

Repeated execution can exhaust the pool.

**B. Slow queries hold connections for too long**

```sql
SELECT *
FROM transactions
WHERE customer_id = 1001;
```

If this query scans millions of rows, connections remain occupied longer.

Investigate query plans and indexes.

**C. Long-running transactions**

Transactions may retain connections while application code performs unrelated work.

Avoid:

```javascript
await client.query("BEGIN");

await client.query("UPDATE accounts SET ...");

// Unnecessary external API call while transaction is open
await externalPaymentService();

await client.query("COMMIT");
```

Keep transactions short and avoid waiting on external services inside them.

**D. Too many application instances**

Suppose:

- 10 Node.js instances.
- Each instance has a pool maximum of 30.

Potential total connections:

\\[ 10 \times 30 = 300 \\]

The database must be able to handle this total alongside other consumers.

### **Step 3: Monitor PostgreSQL connections**

```sql
SELECT
  state,
  COUNT(*)
FROM pg_stat_activity
GROUP BY state;
```

Find long-running queries:

```sql
SELECT
  pid,
  usename,
  state,
  NOW() - query_start AS duration,
  query
FROM pg_stat_activity
WHERE state = 'active'
ORDER BY duration DESC;
```

### **Step 4: Fix the actual problem**

- Release connections correctly.
- Optimize slow queries.
- Reduce transaction duration.
- Configure pool limits according to database capacity.
- Add connection acquisition timeouts.
- Use a database connection proxy when appropriate.
- Monitor connection usage across all application instances.

**Senior interview answer:**

"I would first check active, idle and waiting connections, then inspect long-running queries and transactions. I would verify that every acquired connection is released, especially on error paths. I would also calculate total potential connections across all application instances. Increasing pool size without investigating database capacity could make the situation worse."

## **7. A MongoDB query becomes significantly slower overnight. What would you check?**

**Answer: Investigate query execution, index usage, data growth, workload changes and infrastructure.**

If a query was fast yesterday but slow today, I wouldn't immediately rewrite it. First, I would compare the execution environment before and after the slowdown.

### **Step 1: Check the query execution plan**

MongoDB provides `explain()`.

```javascript
db.orders
  .find({
    customerId: 1001,
    status: "PENDING",
  })
  .explain("executionStats");
```

Important fields:

| Field                 | Meaning             |
| --------------------- | ------------------- |
| `nReturned`           | Documents returned  |
| `totalDocsExamined`   | Documents scanned   |
| `totalKeysExamined`   | Index keys scanned  |
| `executionTimeMillis` | Execution time      |
| `winningPlan`         | Selected query plan |

For example:

**Example: Query execution comparison**

**Before**

Efficient

Returned 100 documents; examined 100 documents.

**After**

Potential full scan

Returned 100 documents; examined 1,000,000 documents.

Illustrative numbers. Check the actual execution plan before concluding that an index is missing.

### **Step 2: Check indexes**

Suppose the query is:

```javascript
db.orders.find({
  customerId: 1001,
  status: "PENDING",
});
```

A possible compound index:

```javascript
db.orders.createIndex({
  customerId: 1,
  status: 1,
});
```

The correct index depends on query patterns, sorting, selectivity and workload. Indexes also consume storage and add write overhead.

### **Step 3: Investigate overnight changes**

I would check:

1. Did a scheduled batch job insert millions of records?
2. Did an index get dropped or become unavailable?
3. Did a new application release change the query?
4. Did a reporting job create heavy database load?
5. Did database CPU, disk I/O or memory usage increase?
6. Did the query plan change?
7. Is the application connecting to a different database or replica?

MongoDB's database profiler and Atlas Query Profiler can help identify slow operations.

### **Step 4: Optimize the query**

Avoid returning unnecessary fields:

```javascript
db.orders.find(
  {
    customerId: 1001,
    status: "PENDING",
  },
  {
    orderId: 1,
    total: 1,
    createdAt: 1,
  },
);
```

Use pagination:

```javascript
db.orders
  .find({
    customerId: 1001,
  })
  .sort({ _id: -1 })
  .limit(20);
```

For large datasets, prefer cursor-based pagination over large `skip()` offsets.

**Senior interview answer:**

"I would compare the query execution plans and execution statistics before and after the slowdown. Then I would inspect index usage, document growth, query changes, scheduled jobs, database resource utilization and query-plan changes. I would optimize the query based on evidence and verify it with realistic production-like data."

## **8. Database CPU utilization suddenly reaches 90%. How would you troubleshoot it?**

High database resource utilization

First, I would identify whether the CPU spike comes from one expensive query or many concurrent queries.

### **Step 1: Check database metrics**

| Metric          | What it indicates     |
| --------------- | --------------------- |
| CPU utilization | Query processing load |
| Active queries  | Concurrent workload   |
| Query duration  | Expensive operations  |
| Connections     | Connection pressure   |
| Disk I/O        | Storage bottlenecks   |
| Cache hit ratio | Memory efficiency     |
| Lock waits      | Query contention      |

### **Step 2: Identify expensive queries**

For PostgreSQL, enable and use `pg_stat_statements`.

```sql
SELECT
  query,
  calls,
  total_exec_time,
  mean_exec_time,
  rows
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;
```

This helps identify queries consuming the most cumulative execution time.

For MongoDB, use the slow query profiler and Atlas performance tools.

### **Step 3: Inspect query execution plans**

PostgreSQL:

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT *
FROM orders
WHERE customer_id = 1001;
```

Look for:

- Sequential scans on large tables.
- Expensive joins.
- Incorrect row estimates.
- Sort operations.
- Large numbers of rows scanned.
- Excessive disk reads.

`EXPLAIN ANALYZE` actually executes the query, so use care with expensive production queries.

### **Step 4: Common causes and solutions**

| Root cause                  | Solution                      |
| --------------------------- | ----------------------------- |
| Missing indexes             | Add appropriate indexes       |
| Inefficient joins           | Optimize join strategy        |
| N+1 queries                 | Batch related data fetching   |
| Too many concurrent queries | Limit concurrency             |
| Repeated reads              | Introduce caching             |
| Large aggregations          | Precompute or optimize        |
| Reporting workloads         | Separate analytical workloads |
| Unbounded queries           | Pagination and limits         |

### **Step 5: Stabilize production**

If the database is overloaded:

- Stop or throttle noncritical batch jobs.
- Reduce unnecessary query concurrency.
- Apply appropriate request limits.
- Scale database resources if capacity is genuinely insufficient.
- Review recent releases and scheduled jobs.
- Verify recovery using query and infrastructure metrics.

**Important:** Adding database CPU capacity can help, but it doesn't fix an inefficient query that will continue getting more expensive as data grows.

**Senior interview answer:**

"I would identify the top CPU-consuming queries using database monitoring and query statistics. I would inspect execution plans, index usage, query concurrency and scheduled jobs. Then I would optimize expensive queries, reduce unnecessary reads and isolate analytical workloads where appropriate. I would validate improvements using database CPU, query latency and throughput."

## **9. How do you detect and eliminate N+1 query issues?**

**Answer: N+1 occurs when an application executes one query to retrieve a list and then executes another query for each item.**

### **Step 1: Understand the problem**

Imagine a dashboard displaying 100 orders and their customer names.

Bad implementation:

```javascript
const orders = await db.order.findMany();

for (const order of orders) {
  order.customer = await db.customer.findUnique({
    where: {
      id: order.customerId,
    },
  });
}
```

If there are 100 orders:

- 1 query to retrieve orders.
- 100 queries to retrieve customers.

Total = 101 database queries.

**N+1 query pattern**

Query 1: Fetch 100 orders

Customer query 1

Customer query 2

Customer query 3

Customer query 4

The same pattern repeats for all 100 orders.

101 database queries

### **Step 2: Detect the issue**

I would use:

- Database query logs.
- APM distributed traces.
- ORM query logging.
- Query counts per HTTP request.
- Database monitoring tools.

For example, if one dashboard API consistently triggers 101 SQL queries, that is a strong indication of an N+1 problem.

### **Step 3: Solution A — Use JOIN**

Instead of separate queries:

```sql
SELECT
  orders.id,
  orders.total,
  customers.name
FROM orders
JOIN customers
  ON customers.id = orders.customer_id;
```

One query retrieves the related information.

### **Step 4: Solution B — Use batch fetching**

When a join isn't suitable:

```javascript
const orders = await db.order.findMany();

const customerIds = [...new Set(orders.map((order) => order.customerId))];

const customers = await db.customer.findMany({
  where: {
    id: {
      in: customerIds,
    },
  },
});

const customerMap = new Map(
  customers.map((customer) => [customer.id, customer]),
);

const result = orders.map((order) => ({
  ...order,
  customer: customerMap.get(order.customerId),
}));
```

Now we have:

1. One query for orders.
2. One query for all required customers.

Total = 2 queries instead of 101.

### **Step 5: Solution C — Use DataLoader**

DataLoader is useful for batching and caching repeated data access, especially in GraphQL resolvers.

```javascript
const DataLoader = require("dataloader");

const customerLoader = new DataLoader(async (ids) => {
  const customers = await db.customer.findMany({
    where: {
      id: {
        in: ids,
      },
    },
  });

  const customerMap = new Map(
    customers.map((customer) => [customer.id, customer]),
  );

  return ids.map((id) => customerMap.get(id) || null);
});
```

Usage:

```javascript
const customer = await customerLoader.load(order.customerId);
```

DataLoader batches requests made within its batching window and memoizes loads within its loader instance. Typically, create loaders per request to avoid leaking cached or authorization-sensitive data across users.

### **Comparison**

| Approach           | Queries               |
| ------------------ | --------------------- |
| N+1 implementation | 101                   |
| JOIN               | 1                     |
| Batch fetching     | 2                     |
| DataLoader         | Batches related loads |

**Senior interview answer:**

"I detect N+1 problems using query logs and distributed traces. I look for repeated queries with similar SQL patterns within one request. Depending on the relationship and data access pattern, I use JOINs, batch fetching or DataLoader. Then I compare query counts and response latency before and after optimization."

## **10. Which database optimization techniques have improved performance in your projects?**

This is a behavioral + technical interview question.

The interviewer wants to know whether you have applied optimizations, measured results and understood trade-offs.

A good answer should follow:

**Problem → Investigation → Solution → Measurable result.**

Here are six practical examples you can use to prepare your own project explanation.

### **A. Database indexing**

**Problem:** Transaction listing API was slow because the database scanned too many records.

Before:

```sql
SELECT *
FROM transactions
WHERE customer_id = 1001
ORDER BY created_at DESC;
```

Optimization:

```sql
CREATE INDEX idx_transactions_customer_created
ON transactions(customer_id, created_at DESC);
```

Result to measure:

- Query execution time.
- Rows scanned.
- Database CPU.
- Index storage and write overhead.

### **B. Pagination**

**Problem:** API returned thousands of transaction records in one response.

Before:

```javascript
const transactions = await db.transaction.findMany();
```

After:

```javascript
const transactions = await db.transaction.findMany({
  take: 20,
  skip: 0,
  orderBy: {
    createdAt: "desc",
  },
});
```

For large datasets, cursor-based pagination is generally preferable:

```javascript
const transactions = await db.transaction.findMany({
  take: 20,
  cursor: {
    id: lastTransactionId,
  },
  skip: 1,
  orderBy: {
    id: "desc",
  },
});
```

Result to measure:

- Response payload size.
- Query latency.
- Memory consumption.
- Time to render the frontend table.

### **C. Redis caching**

**Problem:** Dashboard repeatedly fetched the same customer profile and summary information.

Solution:

```javascript
async function getCustomer(customerId) {
  const key = `customer:${customerId}`;

  const cached = await redis.get(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const customer = await db.customer.findUnique({
    where: {
      id: customerId,
    },
  });

  if (customer) {
    await redis.set(key, JSON.stringify(customer), {
      EX: 300,
    });
  }

  return customer;
}
```

Result to measure:

- Cache hit ratio.
- Database read reduction.
- API p95 latency.
- Cache invalidation correctness.

### **D. Avoiding N+1 queries**

**Problem:** An API fetched transactions and then fetched customer details individually.

Solution:

- Use SQL JOINs.
- Use batch fetching.
- Use DataLoader where appropriate.

Result to measure:

- Query count per request.
- Database CPU.
- API response time.

### **E. Selecting only required columns**

**Problem:** The frontend needed only transaction ID, date and amount, but the API retrieved every column.

Before:

```sql
SELECT *
FROM transactions;
```

After:

```sql
SELECT id, created_at, amount
FROM transactions;
```

Result to measure:

- Data transferred.
- Serialization time.
- Memory usage.

### **F. Connection pooling**

**Problem:** Creating database connections frequently caused unnecessary overhead and connection pressure.

Solution:

- Reuse connections.
- Configure pool limits.
- Release connections reliably.
- Monitor acquisition wait time.

Result to measure:

- Connection creation overhead.
- Connection wait time.
- Pool utilization.
- Database connection count.

### **Interview-ready answer**

You can adapt this response to match optimizations you have actually implemented:

In my backend and full-stack projects, I focus on database performance at both the query and application levels.

Some of the optimization techniques I consider are:

1. **Indexing:** Creating appropriate single-column and compound indexes for frequently used filters, joins and sorting operations.
2. **Pagination:** Avoiding large database responses by implementing limit-based or cursor-based pagination.
3. **Caching:** Using Redis for frequently accessed data to reduce repeated database queries.
4. **N+1 query optimization:** Replacing individual database calls with JOINs or batch fetching.
5. **Query optimization:** Selecting only required columns and analyzing execution plans to identify expensive queries.
6. **Connection pooling:** Reusing database connections and managing pool sizes according to database capacity.

I validate these optimizations by comparing query execution time, API p95 latency, database CPU utilization, connection usage and the number of queries executed per request.

My approach is to identify the actual bottleneck first rather than applying optimization techniques without measurement.

# **11. Quick senior interview revision**

| Scenario                    | What to investigate first                       |
| --------------------------- | ----------------------------------------------- |
| Connection pool exhausted   | Active connections, leaks, slow queries         |
| MongoDB query suddenly slow | `explain()`, indexes, workload changes          |
| Database CPU at 90%         | Expensive queries, concurrency, execution plans |
| N+1 queries                 | Query logs, repeated queries, ORM behavior      |
| Database optimization       | Indexing, pagination, caching, batching         |

## **12. Practical challenge**

Imagine a financial dashboard with:

- 1 million transaction records.
- 10,000 concurrent users.
- A transaction listing API.
- Customer details displayed beside each transaction.
- Database CPU at 90%.
- API p95 latency of 2 seconds.

**How would you redesign the data-access layer?**

My expected senior-level design would consider:

1. Appropriate compound indexes.
2. Cursor-based pagination.
3. Batch fetching or JOINs for customer details.
4. Redis caching for suitable frequently accessed data.
5. Connection pool sizing and query concurrency.
6. Read replicas if the workload and consistency requirements justify them.
7. Query performance monitoring and load testing.

The important distinction: don't optimize only for fewer queries. Optimize for total database workload, correctness, consistency, and predictable response times.
