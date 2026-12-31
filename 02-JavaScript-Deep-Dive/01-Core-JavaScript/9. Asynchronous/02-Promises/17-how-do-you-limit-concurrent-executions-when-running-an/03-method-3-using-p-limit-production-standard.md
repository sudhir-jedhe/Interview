# Method 3: Using p-limit (Production Standard)

### Method 3: Using `p-limit` (Production Standard)

In production environments, the lightweight npm package [`p-limit`](https://www.npmjs.com/package/p-limit) is standard practice:

```bash
npm install p-limit

```

```javascript
import pLimit from "p-limit";

const limit = pLimit(3); // Max 3 concurrent operations

const tasks = [1, 2, 3, 4, 5, 6, 7, 8].map((id) => {
  return limit(() => fetchMock(id));
});

// Promise.all receives promises wrapped by the limiter
const results = await Promise.all(tasks);
console.log(results);

```

---

### Key Requirements for Concurrency Limiting

* **Defer Execution:** Do **not** call `fetch(url)` or create promises prior to enqueueing. Pass factories (`() => fetch(url)`) so promises only instantiate when concurrency allows.
* **Error Semantics:** With `await Promise.all`, if any single task throws an error, the outer promise rejects immediately. If you need all tasks to run regardless of failures, wrap tasks in `.catch()` handlers or use `Promise.allSettled` to gather all settled states.
