# Approach 3: Using the p-limit Library (Industry Standard)

### Approach 3: Using the `p-limit` Library (Industry Standard)

If you use external packages, [`p-limit`](https://www.npmjs.com/package/p-limit) is the battle-tested standard in the Node.js / JavaScript ecosystem:

```bash
npm install p-limit

```

```javascript
import pLimit from "p-limit";

const limit = pLimit(3); // Max 3 concurrent tasks

const items = [1, 2, 3, 4, 5, 6, 7, 8];

const tasks = items.map((id) =>
  // Wrap the call inside limit()
  limit(() => mockFetch(id))
);

const results = await Promise.all(tasks);
console.log(results);

```

---

### Summary Comparison

| Strategy                         | Performance                           | Complexity      | Best Used When                                              |
| -------------------------------- | ------------------------------------- | --------------- | ----------------------------------------------------------- |
| **Sliding Window (Worker Pool)** | **Optimal** (no idle slots)           | Low (native JS) | General I/O concurrency limiting (API calls, DB queries)    |
| **Rigid Batching**               | **Sub-optimal** (idles on slow tasks) | Minimal         | APIs that enforce batch endpoints or strict lockstep steps  |
| **`p-limit`**                    | **Optimal**                           | Zero (library)  | Production projects where adding a micro-dependency is fine |
