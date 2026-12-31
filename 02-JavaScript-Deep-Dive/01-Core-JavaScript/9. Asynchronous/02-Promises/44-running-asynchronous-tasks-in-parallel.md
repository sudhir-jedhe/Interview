# Sequential vs. Parallel Execution

Running asynchronous tasks in parallel allows you to execute multiple non-blocking operations—such as network requests, file reads, or database queries—simultaneously rather than waiting for each one to finish sequentially.

JavaScript provides built-in `Promise` combinators to manage parallel execution depending on your error-handling requirements.

---

## 1. Sequential vs. Parallel Execution

### Sequential Execution (Anti-Pattern for Independent Tasks)

Using `await` on each task individually forces JavaScript to wait for Task 1 to complete before starting Task 2, doubling total execution time.

```javascript
// Total time = 2s + 2s = 4 seconds
async function loadSequentially() {
  const user = await fetchUser();   // Takes 2s
  const posts = await fetchPosts(); // Takes 2s (Waits for fetchUser to complete)
  return { user, posts };
}

```

### Parallel Execution (Optimal Performance)

Initiating promises simultaneously and awaiting them together allows them to run concurrently in the background.

```javascript
// Total time = max(2s, 2s) = 2 seconds
async function loadInParallel() {
  // Start both operations concurrently
  const userPromise = fetchUser();
  const postsPromise = fetchPosts();

  // Await results together
  const user = await userPromise;
  const posts = await postsPromise;

  return { user, posts };
}

```

---

## 2. Standard Parallel Combinators

### A. `Promise.all()` (All-or-Nothing)

Runs tasks in parallel. If **all** promises succeed, it returns an array of resolved values. If **any** promise rejects, `Promise.all` immediately rejects with that error, ignoring all other pending promises.

```javascript
async function fetchDashboardData() {
  try {
    const [user, posts, Analytics] = await Promise.all([
      fetch("/api/user").then((r) => r.json()),
      fetch("/api/posts").then((r) => r.json()),
      fetch("/api/analytics").then((r) => r.json()),
    ]);

    console.log("All data loaded successfully:", { user, posts, Analytics });
  } catch (error) {
    // Triggers if ANY of the requests fail
    console.error("Dashboard load failed:", error.message);
  }
}

```

---

### B. `Promise.allSettled()` (Fault-Tolerant Parallelism)

Runs tasks in parallel and waits for **every** promise to settle, regardless of whether they succeed or fail. It returns an array of objects describing the outcome of each promise.

```javascript
async function fetchPartialData() {
  const results = await Promise.allSettled([
    fetch("/api/user").then((r) => r.json()),
    fetch("/api/non-existent-endpoint").then((r) => r.json()),
    fetch("/api/config").then((r) => r.json()),
  ]);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`Task ${index} succeeded:`, result.value);
    } else {
      console.warn(`Task ${index} failed:`, result.reason);
    }
  });
}

```

---

## 3. Parallel Processing with Array Maps

When processing an array of items asynchronously (e.g., fetching 10 user IDs), combine `Array.prototype.map()` with `Promise.all()`.

> **Note:** Never use `Array.prototype.forEach()` with `async/await` for parallel tasks—`forEach` ignores promises and runs synchronously without waiting for results.

```javascript
const userIds = [1, 2, 3, 4, 5];

async function fetchAllUsers(ids) {
  // 1. Map array items to an array of pending Promises
  const userPromises = ids.map((id) =>
    fetch(`https://api.example.com/users/${id}`).then((res) => res.json())
  );

  // 2. Resolve all promises concurrently
  const users = await Promise.all(userPromises);
  return users;
}

```

---

## 4. Bounded Concurrency (Rate Limiting Parallel Tasks)

Launching thousands of parallel operations simultaneously (e.g., downloading 1,000 files) can crash browsers, exhaust network sockets, or cause HTTP `429 Too Many Requests` rate limits.

To limit parallel execution to $N$ active tasks at a time, implement a concurrency queue or batching function:

```javascript
/**
 * Processes items in parallel with a strict concurrency limit.
 * @param {Array} items - Array of data items to process.
 * @param {number} limit - Maximum parallel operations allowed.
 * @param {Function} asyncWorker - Async processing function.
 */
async function asyncPool(items, limit, asyncWorker) {
  const results = [];
  const executingTasks = new Set();

  for (const item of items) {
    // Create and start worker task
    const taskPromise = Promise.resolve().then(() => asyncWorker(item));
    results.push(taskPromise);
    executingTasks.add(taskPromise);

    // Clean up finished task
    const cleanUp = () => executingTasks.delete(taskPromise);
    taskPromise.then(cleanUp, cleanUp);

    // If active pool hits capacity, wait for AT LEAST ONE task to resolve
    if (executingTasks.size >= limit) {
      await Promise.race(executingTasks);
    }
  }

  return Promise.all(results);
}

// Usage Example: Fetch 10 items, max 2 concurrent requests
const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const fetchItem = (id) =>
  new Promise((res) => setTimeout(() => res(`Item ${id}`), 1000));

async function runBoundedPipeline() {
  console.log("Starting bounded pool...");
  const results = await asyncPool(items, 2, fetchItem);
  console.log("All bounded tasks finished:", results);
}

runBoundedPipeline();

```

---

## Summary Matrix

| Method                         | Behavior                                                  | Fail Fast?                     | Best Used For                                           |
| ------------------------------ | --------------------------------------------------------- | ------------------------------ | ------------------------------------------------------- |
| **`Promise.all()`**            | Runs all tasks concurrently.                              | **Yes** (Rejects on 1st error) | Critical dependencies where all data is required.       |
| **`Promise.allSettled()`**     | Runs all tasks concurrently; never rejects.               | **No** (Waits for all)         | Independent tasks where partial results are acceptable. |
| **`Promise.race()`**           | Returns the first settled result (fulfilled or rejected). | **Yes**                        | Timeouts, fallback mirrors.                             |
| **Bounded Pool / Concurrency** | Processes items in parallel up to limit $N$.              | Configurable                   | Web scraping, batching file uploads, rate-limited APIs. |

Compare Promise.race vs Promise.any with code examples and use cases

While both **`Promise.race()`** and **`Promise.any()`** take an iterable of Promises and run them concurrently, they treat resolution and rejection completely differently:

* **`Promise.race()`** settles as soon as the **first promise settles** (whether fulfilled **OR** rejected). It literally "races" them to see which finishes first.
* **`Promise.any()`** settles as soon as the **first promise fulfills** (succeeds). It ignores rejections unless **all** promises reject.

---

## 1. Quick Feature Comparison

| Feature                     | `Promise.race()`                                                        | `Promise.any()`                                                     |
| --------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Short-circuits On**       | First settlement (**Success or Failure**)                               | First **Fulfillment (Success)**                                     |
| **Ignores Rejections?**     | ❌ No — A single fast error causes `Promise.race` to reject immediately. | ✅ Yes — Ignores early failures, waiting for a succeeding promise.   |
| **When Does it Reject?**    | If the fastest promise rejects.                                         | **Only if ALL promises reject.**                                    |
| **Error Format on Failure** | Standard `Error` or rejection reason from the fastest promise.          | `AggregateError` containing an array of errors from *all* promises. |

---

## 2. Code Example: `Promise.race()`

`Promise.race()` resolves or rejects as soon as *any* promise changes state.

```javascript
const fastFailure = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("Fast Failure")), 100)
);

const slowSuccess = new Promise((resolve) =>
  setTimeout(() => resolve("Slow Success"), 500)
);

// Promise.race rejects because fastFailure settled first!
Promise.race([fastFailure, slowSuccess])
  .then((result) => console.log("Race Winner:", result))
  .catch((err) => console.error("Race Rejected:", err.message));

// Output: Race Rejected: Fast Failure

```

### Primary Use Case: Request Timeouts

The classic use case for `Promise.race()` is imposing a strict deadline on an asynchronous task by racing it against a timer promise that rejects:

```javascript
function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`Operation timed out after ${ms}ms`)), ms)
  );
}

async function fetchWithTimeout(url, timeLimitMs) {
  try {
    // Race the API call against the timeout promise
    const response = await Promise.race([
      fetch(url).then((res) => res.json()),
      timeout(timeLimitMs)
    ]);
    return response;
  } catch (error) {
    console.error("Fetch failed or timed out:", error.message);
  }
}

// If fetch takes longer than 2000ms, Promise.race rejects via timeout()
fetchWithTimeout("https://api.example.com/data", 2000);

```

---

## 3. Code Example: `Promise.any()`

`Promise.any()` ignores rejections until it finds a fulfilling promise.

```javascript
const fastFailure = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("Fast Failure")), 100)
);

const slowSuccess = new Promise((resolve) =>
  setTimeout(() => resolve("Slow Success"), 500)
);

// Promise.any IGNORES fastFailure and waits for slowSuccess!
Promise.any([fastFailure, slowSuccess])
  .then((result) => console.log("Any Winner:", result))
  .catch((err) => console.error("All Rejected:", err));

// Output: Any Winner: Slow Success

```

### Primary Use Case: Redundant Multi-Mirror Requests

The primary use case for `Promise.any()` is querying multiple redundant mirrors or fallback endpoints simultaneously, using whichever server returns successful data first:

```javascript
async function fetchFromFastestMirror() {
  const mirrors = [
    "https://mirror-us.example.com/data.json", // Might fail or be slow
    "https://mirror-eu.example.com/data.json", // Might respond fastest
    "https://mirror-asia.example.com/data.json" // Fallback
  ];

  try {
    // Triggers all fetches simultaneously
    const response = await Promise.any(
      mirrors.map((url) =>
        fetch(url).then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status} at ${url}`);
          return res.json();
        })
      )
    );

    console.log("Successfully retrieved data from fastest available mirror:", response);
  } catch (aggregateError) {
    // Only triggers if ALL mirrors failed!
    console.error("All mirrors failed to respond!");
    console.error("Individual errors:", aggregateError.errors);
  }
}

```

---

## 4. Error Handling: `AggregateError` in `Promise.any()`

When every promise passed to `Promise.any()` rejects, it throws an **`AggregateError`**—a special error subclass containing an `.errors` array property holding all rejected errors:

```javascript
const fail1 = Promise.reject(new Error("Server A down"));
const fail2 = Promise.reject(new Error("Server B 404"));

Promise.any([fail1, fail2])
  .catch((err) => {
    console.log(err instanceof AggregateError); // true
    console.log(err.message); // "All promises were rejected"
    
    // Inspect individual rejection reasons
    err.errors.forEach((e) => console.error("Reason:", e.message));
  });

```

---

## Summary Cheat Sheet

* Use **`Promise.race()`** when you want an operation to cancel or throw an error immediately if a condition (like a timeout or abort signal) occurs first.
* Use **`Promise.any()`** when you have redundant sources or fallback strategies and only care that **at least one** succeeds.
