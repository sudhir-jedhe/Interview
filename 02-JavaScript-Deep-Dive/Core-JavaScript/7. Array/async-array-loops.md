***async-array-loops.md***

Asynchronous array loops in JavaScript

Asynchronous operations seem to trip up a lot of developers. This is especially true when combined with looping over arrays, as there are some caveats that come with each option available.

You're on the right track with your examples! You've outlined three different ways to handle asynchronous operations while iterating over arrays, each with its advantages and caveats. Let's break down and improve each of them to ensure clarity and correctness.

### 1. **Using `for` or `for...of` Loop with `await`**

Using a `for` or `for...of` loop with `await` is one of the most reliable ways to handle asynchronous operations sequentially. As you mentioned, `await` inside a loop pauses the execution of the loop until the promise resolves, which means the operations are performed one by one (sequentially).

Here's your example, with slight improvements:

```javascript
const asyncUppercase = item =>
  new Promise(resolve =>
    setTimeout(
      () => resolve(item.toUpperCase()),
      Math.floor(Math.random() * 1000)
    )
  );

const uppercaseItems = async () => {
  const items = ['a', 'b', 'c'];

  for (const item of items) {
    const uppercaseItem = await asyncUppercase(item);
    console.log(uppercaseItem);
  }

  console.log('Items processed');
};

uppercaseItems();
// LOGS: 'A', 'B', 'C', 'Items processed'
```

**Key Notes:**

- The `for...of` loop is used here because it allows `await` to be properly handled, pausing the loop until each asynchronous operation completes.
- The `console.log('Items processed')` is logged after all promises are resolved.

### 2. **Using `Promise.all()` for Parallel Execution**

When you want all asynchronous operations to run in parallel (not waiting for each one to finish before starting the next), `Promise.all()` is a great choice. However, as you pointed out, this means that the operations will complete in an unpredictable order because they are executed concurrently.

```javascript
const asyncUppercase = item =>
  new Promise(resolve =>
    setTimeout(
      () => resolve(item.toUpperCase()),
      Math.floor(Math.random() * 1000)
    )
  );

const uppercaseItems = () => {
  const items = ['a', 'b', 'c'];

  return Promise.all(
    items.map(item =>
      asyncUppercase(item).then(uppercaseItem => {
        console.log(uppercaseItem);
      })
    )
  ).then(() => {
    console.log('Items processed');
  });
};

uppercaseItems();
// LOGS: 'A', 'C', 'B', 'Items processed'
```

**Key Notes:**

- `Promise.all()` is used to execute all promises in parallel.
- Since the operations are asynchronous, their completion order depends on when each promise resolves (hence the logs appear in an unpredictable order).

**Potential Issue:**
If any promise in the `Promise.all()` array fails, the entire `Promise.all()` will fail, and you won't reach the `"Items processed"` log. You might want to handle errors or prevent unhandled promise rejections.

### 3. **Using `Array.prototype.forEach()` (Problematic with `async/await`)**

`Array.prototype.forEach()` does not work well with `async/await` because it doesn't wait for promises to resolve. This results in the rest of the code executing before the asynchronous operations finish. You correctly noted that this is a problem.

```javascript
const asyncUppercase = item =>
  new Promise(resolve =>
    setTimeout(
      () => resolve(item.toUpperCase()),
      Math.floor(Math.random() * 1000)
    )
  );

const uppercaseItems = async () => {
  const items = ['a', 'b', 'c'];

  // This won't work as expected because forEach doesn't handle async properly
  await items.forEach(async (item) => {
    const uppercaseItem = await asyncUppercase(item);
    console.log(uppercaseItem);
  });

  console.log('Items processed'); // This will likely run before async operations are completed
};

uppercaseItems();
// LOGS: 'Items processed', 'B', 'A', 'C'
```

**Problem:**

- `forEach()` does not await asynchronous operations. Even though `await` is inside the callback, `forEach()` does not wait for promises to resolve before continuing, causing the `"Items processed"` log to print before the asynchronous operations finish.

### **Correcting the Issue with `forEach` Using `Promise.all()`**

If you want to use `forEach` but need to ensure that promises are handled correctly, you can use `Promise.all()` like so:

```javascript
const asyncUppercase = item =>
  new Promise(resolve =>
    setTimeout(
      () => resolve(item.toUpperCase()),
      Math.floor(Math.random() * 1000)
    )
  );

const uppercaseItems = async () => {
  const items = ['a', 'b', 'c'];

  await Promise.all(
    items.map(async (item) => {
      const uppercaseItem = await asyncUppercase(item);
      console.log(uppercaseItem);
    })
  );

  console.log('Items processed');
};

uppercaseItems();
// LOGS: 'A', 'B', 'C', 'Items processed'
```

**Key Notes:**

- Using `Promise.all()` with `map()` ensures that all asynchronous operations are awaited properly.
- This approach ensures that `"Items processed"` is only logged after all promises have been resolved.

---

### **Other Considerations**

1. **Error Handling:**
   With `Promise.all()`, if any of the promises rejects, the entire `Promise.all()` will reject. It's often useful to handle errors with `try/catch` or `catch()` on the promise:

   ```javascript
   try {
     await Promise.all(items.map(item => asyncUppercase(item)));
   } catch (error) {
     console.error('Error processing items:', error);
   }
   ```

2. **Use of `map()` Instead of `forEach()` with `async`:**
   As shown above, `map()` is a better alternative when you need to handle asynchronous operations since it can return a promise array that can be awaited using `Promise.all()`.

---

### Conclusion

- Use `for` or `for...of` loops for sequential asynchronous operations where the order matters.
- Use `Promise.all()` for parallel execution, where the order doesn't matter but you want all operations to complete.
- Avoid `Array.prototype.forEach()` with `async/await` since it doesn’t handle promises as you might expect.

These are some of the best practices when working with asynchronous loops in JavaScript.

********************

# **Asynchronous Array Loops in JavaScript – Senior Interview Preparation**

Your notes cover the three important approaches: `for...of`, `Promise.all()` with `map()`, and `forEach()`.

There are a few important corrections and additional concepts worth understanding for senior React/JavaScript interviews.

## **1. Sequential execution –&#x20;**`for...of`**&#x20;with&#x20;**`await`

Use this when each operation must finish before the next one starts.

```javascript
const asyncUppercase = item =>
    new Promise(resolve => {
        setTimeout(() => {
            resolve(item.toUpperCase());
        }, 500);
    });

async function processItems() {
    const items = ["a", "b", "c"];
    const results = [];

    for (const item of items) {
        const result = await asyncUppercase(item);
        results.push(result);

        console.log(result);
    }

    console.log("All items processed");
    return results;
}

processItems();
```

Output:

```plaintext
A
B
C
All items processed
```

**Execution flow:**

## **Sequential execution**

1. Start processing A
2. Wait for A to complete
3. Start processing B
4. Wait for B to complete
5. Start processing C
6. Wait for C to complete
7. Print completion message

- Time: approximately O(n × task duration), assuming similar task durations.
- Extra space: O(n) for the results array.

**Real-world example:** Uploading multiple files sequentially when the server or business process requires ordered processing.

## **2. Parallel execution –&#x20;**`Promise.all()`**&#x20;with&#x20;**`map()`

Use this when operations are independent and can run concurrently.

```javascript
async function processItems() {
    const items = ["a", "b", "c"];

    const results = await Promise.all(
        items.map(item => asyncUppercase(item))
    );

    console.log(results);
    console.log("All items processed");

    return results;
}

processItems();
```

Output:

```plaintext
["A", "B", "C"]
All items processed
```

**Important correction to your notes:** `Promise.all()` preserves the original input order in its returned results, even if promises complete in a different order.

For example:

```javascript
const results = await Promise.all([
    asyncUppercase("a"),
    asyncUppercase("b"),
    asyncUppercase("c")
]);
```

The promises may finish in the order C, A, B, but `results` remains:

```javascript
["A", "B", "C"]
```

If you log inside each promise callback, however, the log order can differ.

- Time: approximately O(maximum task duration), assuming independent tasks and sufficient resources.
- Extra space: O(n) for the promise and result arrays.

## **3. Why&#x20;**`forEach()`**&#x20;does not work with&#x20;**`await`

Your example:

```javascript
async function processItems() {
    const items = ["a", "b", "c"];

    await items.forEach(async item => {
        const result = await asyncUppercase(item);
        console.log(result);
    });

    console.log("All items processed");
}
```

The issue is that `forEach()` returns `undefined`.

Therefore:

```javascript
const result = items.forEach(async item => {
    await asyncUppercase(item);
});

console.log(result);
// undefined
```

The `await` outside `forEach()` has nothing useful to wait for.

The callback itself returns a Promise, but `forEach()` ignores those return values.

**Correct alternative:**

```javascript
await Promise.all(
    items.map(async item => {
        const result = await asyncUppercase(item);
        console.log(result);
        return result;
    })
);
```

## **4. Comparison of asynchronous looping methods**

| Approach                    | Execution  | Waits for completion? | Preserves result order? |
| --------------------------- | ---------- | --------------------- | ----------------------- |
| `for...of` + `await`        | Sequential | Yes                   | Yes                     |
| `for` + `await`             | Sequential | Yes                   | Yes                     |
| `Promise.all(map())`        | Concurrent | Yes                   | Yes                     |
| `forEach(async)`            | Concurrent | No                    | No returned results     |
| `Promise.allSettled(map())` | Concurrent | Yes                   | Yes                     |

Remember: concurrent execution does not necessarily mean operations run in parallel on different CPU cores. For network requests, it generally means multiple requests are in flight at the same time.

## **5. Error handling – Promise.all vs Promise.allSettled**

This is an important senior-level interview topic.

### **A. Promise.all()**

If any promise rejects, `Promise.all()` rejects with that error.

```javascript
async function processItems() {
    const items = ["a", "b", "c"];

    try {
        const results = await Promise.all(
            items.map(async item => {
                if (item === "b") {
                    throw new Error("Failed to process B");
                }

                return asyncUppercase(item);
            })
        );

        console.log(results);
    } catch (error) {
        console.error(error.message);
    }
}
```

Important: Other operations that have already started are not automatically cancelled when one promise rejects.

### **B. Promise.allSettled()**

Use this when you want the result of every operation, including failures.

```javascript
async function processItems() {
    const items = ["a", "b", "c"];

    const results = await Promise.allSettled(
        items.map(async item => {
            if (item === "b") {
                throw new Error("Failed to process B");
            }

            return asyncUppercase(item);
        })
    );

    console.log(results);
}
```

Example result structure:

```javascript
[
    { status: "fulfilled", value: "A" },
    { status: "rejected", reason: Error("Failed to process B") },
    { status: "fulfilled", value: "C" }
]
```

| Method                 | Behavior                                                         |
| ---------------------- | ---------------------------------------------------------------- |
| `Promise.all()`        | Rejects when one promise rejects                                 |
| `Promise.allSettled()` | Waits for all promises to settle                                 |
| `Promise.race()`       | Settles with the first settled promise                           |
| `Promise.any()`        | Fulfills with the first fulfilled promise; rejects if all reject |

## **6. Limit concurrent API requests**

**Real-world scenario:** You have 1,000 employee records and need to call an API for every employee.

Using `Promise.all()` starts all 1,000 operations immediately. This might overload the server or hit API rate limits.

A concurrency limit is a better solution.

```javascript
async function asyncMapLimit(items, limit, callback) {
    if (!Number.isInteger(limit) || limit < 1) {
        throw new RangeError("Limit must be a positive integer");
    }

    const results = new Array(items.length);
    let nextIndex = 0;

    async function worker() {
        while (true) {
            const index = nextIndex++;

            if (index >= items.length) return;

            results[index] = await callback(items[index], index);
        }
    }

    const workers = Array.from(
        { length: Math.min(limit, items.length) },
        () => worker()
    );

    await Promise.all(workers);

    return results;
}
```

Usage:

```javascript
const employees = [1, 2, 3, 4, 5, 6];

const results = await asyncMapLimit(
    employees,
    2,
    async employeeId => {
        const response = await fetch(`/api/employees/${employeeId}`);
        if (!response.ok) {
            throw new Error(`Request failed: ${employeeId}`);
        }
        return response.json();
    }
);
```

Only two requests are processed concurrently.

**Concurrency limit = 2**

**Worker 1**

Task 1

Task 3

Task 5

**Worker 2**

Task 2

Task 4

Task 6

Each worker starts its next task after its previous task completes. Results remain in input order.

Complexity: O(n) scheduling overhead, with at most `limit` active operations. Actual execution time depends on task durations.

Note: If one worker rejects, `Promise.all()` rejects, but other already-running operations are not cancelled. Production implementations may need explicit cancellation and per-task error handling.

## **7. React real-world scenarios**

### **Scenario A: Fetch multiple APIs concurrently**

```javascript
import { useEffect, useState } from "react";

function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadDashboard() {
            try {
                const [users, products, orders] = await Promise.all([
                    fetch("/api/users", { signal: controller.signal }),
                    fetch("/api/products", { signal: controller.signal }),
                    fetch("/api/orders", { signal: controller.signal })
                ]);

                if (!users.ok || !products.ok || !orders.ok) {
                    throw new Error("Failed to load dashboard");
                }

                const result = await Promise.all([
                    users.json(),
                    products.json(),
                    orders.json()
                ]);

                setData({
                    users: result[0],
                    products: result[1],
                    orders: result[2]
                });
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadDashboard();

        return () => controller.abort();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return <div>Dashboard loaded</div>;
}
```

### **Scenario B: Sequential API requests**

Suppose the second API requires an ID returned by the first API.

```javascript
async function loadUserOrders() {
    const userResponse = await fetch("/api/user");

    if (!userResponse.ok) {
        throw new Error("Unable to load user");
    }

    const user = await userResponse.json();

    const orderResponse = await fetch(
        `/api/orders/${user.id}`
    );

    if (!orderResponse.ok) {
        throw new Error("Unable to load orders");
    }

    return orderResponse.json();
}
```

Here, sequential execution is necessary because the second request depends on the first response.

## **8. Additional advanced interview questions**

**Senior JavaScript interview practice**

0/10

1\. Why doesn't await inside forEach work?

2\. Does Promise.all preserve input order?

3\. Does Promise.all cancel remaining requests after a rejection?

4\. When should you use Promise.allSettled?

5\. How do you execute async operations sequentially?

6\. How do you execute 1,000 requests with only five concurrent requests?

7\. What is the difference between Promise.all and Promise.race?

8\. Can map() return promises?

9\. How do you handle an error for each item without stopping other tasks?

10\. What happens if an async callback throws inside map()?

Reveal all answers

## **9. Practical coding challenges**

Try implementing these without looking at the solutions:

1. Execute five API requests sequentially and return their results.
2. Execute five API requests concurrently using `Promise.all()`.
3. Execute five API requests and collect both success and failure results.
4. Implement `asyncMap()` from scratch.
5. Implement `asyncFilter()` using `Promise.all()`.
6. Implement an async task queue with a concurrency limit.
7. Retry a failed API request up to three times.
8. Implement a timeout for an API request using `AbortController`.
9. Process 100 employees in batches of 10.
10. Execute dependent API requests where the second request uses the first response.

**Final interview takeaway:**

- Use `for...of` + `await` for sequential execution.
- Use `Promise.all()` + `map()` for concurrent execution.
- Use `Promise.allSettled()` when every result matters, including failures.
- Use a concurrency-limited queue for large workloads.
- Avoid `forEach(async ...)` when you need to wait for completion.

These distinctions are particularly important in senior React interviews involving API integration, dashboards, bulk uploads, and performance optimization.

# **10 Advanced JavaScript Async Coding Problems – Solutions**

These are practical senior JavaScript interview exercises. I'll cover each with working code, explanation, example usage, and time/space complexity.

First, one reusable helper for API requests:

```javascript
async function fetchJSON(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${url}`);
    }

    return response.json();
}
```

This helper handles HTTP errors because `fetch()` does not automatically reject for HTTP 404 or 500 responses.

## **1. Execute five API requests sequentially**

**Requirement:** Execute one API request, wait for its response, then execute the next request. Return all results in their original order.

```javascript
async function fetchSequentially(urls) {
    const results = [];

    for (const url of urls) {
        const result = await fetchJSON(url);
        results.push(result);
    }

    return results;
}

// Usage
const urls = [
    "/api/users/1",
    "/api/users/2",
    "/api/users/3",
    "/api/users/4",
    "/api/users/5"
];

fetchSequentially(urls)
    .then(console.log)
    .catch(console.error);
```

**Execution flow:**

```plaintext
Request 1 → Wait → Request 2 → Wait
          → Request 3 → Wait → Request 4
          → Wait → Request 5 → Wait
          → Return results
```

**Why use&#x20;**`for...of`**?**

Because `await` pauses the current async function until each request settles.

- Time: approximately sum of all request durations.
- Space: O(n) for results.

**Interview follow-up:** What if request 3 fails?

The function rejects, and requests 4 and 5 are not started. If you want to continue after failures, catch errors inside the loop.

```javascript
async function fetchSequentiallySafe(urls) {
    const results = [];

    for (const url of urls) {
        try {
            results.push({
                status: "fulfilled",
                value: await fetchJSON(url)
            });
        } catch (error) {
            results.push({
                status: "rejected",
                reason: error.message
            });
        }
    }

    return results;
}
```

## **2. Execute five API requests concurrently using Promise.all()**

**Requirement:** Start all requests without waiting for previous requests to finish.

```javascript
async function fetchConcurrently(urls) {
    const promises = urls.map(url => fetchJSON(url));

    return Promise.all(promises);
}

// Usage
fetchConcurrently(urls)
    .then(console.log)
    .catch(console.error);
```

**Execution flow:**

```plaintext
Request 1 ────────────────┐
Request 2 ──────────┐     │
Request 3 ─────────────┐  │
Request 4 ───────┐     │  │
Request 5 ────────────────┘
                  ↓
           Promise.all()
                  ↓
             All results
```

Important interview point:

Even if request 5 completes first and request 2 completes last, the returned array preserves the original URL order.

```javascript
const results = await Promise.all([
    fetchJSON("/api/users/1"),
    fetchJSON("/api/users/2"),
    fetchJSON("/api/users/3"),
    fetchJSON("/api/users/4"),
    fetchJSON("/api/users/5")
]);
```

- Time: approximately the duration of the slowest request.
- Space: O(n) for promises and results.
- Failure: rejects when an input promise rejects; other requests are not automatically cancelled.

## **3. Execute five API requests and collect success and failure results**

**Requirement:** Even if some API requests fail, collect the results of every request.

Use `Promise.allSettled()`.

```javascript
async function fetchAllResults(urls) {
    const results = await Promise.allSettled(
        urls.map(url => fetchJSON(url))
    );

    return results.map((result, index) => {
        if (result.status === "fulfilled") {
            return {
                url: urls[index],
                status: "success",
                data: result.value
            };
        }

        return {
            url: urls[index],
            status: "failed",
            error: result.reason.message
        };
    });
}
```

Example output:

```javascript
[
    {
        url: "/api/users/1",
        status: "success",
        data: { id: 1 }
    },
    {
        url: "/api/users/2",
        status: "failed",
        error: "HTTP 500"
    },
    {
        url: "/api/users/3",
        status: "success",
        data: { id: 3 }
    }
]
```

**Difference between Promise.all and Promise.allSettled:**

| Promise.all                          | Promise.allSettled                    |
| ------------------------------------ | ------------------------------------- |
| Rejects if one rejects               | Collects every outcome                |
| Useful when all results are required | Useful for independent operations     |
| Returns values                       | Returns status/value or status/reason |

- Time: approximately the slowest request.
- Space: O(n).

## **4. Implement asyncMap() from scratch**

**Requirement:** Accept an array and an asynchronous callback. Apply the callback to every element and return a new array of resolved results in the original order.

```javascript
async function asyncMap(arr, callback) {
    const promises = arr.map((item, index) => {
        return callback(item, index, arr);
    });

    return Promise.all(promises);
}
```

Usage:

```javascript
const numbers = [1, 2, 3, 4, 5];

const results = await asyncMap(numbers, async (num) => {
    return num * 2;
});

console.log(results);
// [2, 4, 6, 8, 10]
```

You can also perform API requests:

```javascript
const employeeIds = [1, 2, 3];

const employees = await asyncMap(
    employeeIds,
    async id => fetchJSON(`/api/employees/${id}`)
);
```

**How it works:**

1. `map()` calls the callback for every present array element.
2. Each callback returns a Promise.
3. `Promise.all()` waits for all promises.
4. Results are returned in input order.

- Time: depends on callback durations; concurrent execution.
- Space: O(n) for promises and results.

**Important:** This implementation preserves result order, but it does not preserve sparse array holes. `Promise.all()` produces a dense result array. If sparse-array compatibility matters, it needs additional handling.

## **5. Implement asyncFilter() using Promise.all()**

**Requirement:** Filter an array using an asynchronous condition.

Normal JavaScript `filter()` does not wait for asynchronous callbacks.

Incorrect:

```javascript
const result = numbers.filter(async num => num > 2);
```

Why is this incorrect?

An async callback returns a Promise. A Promise is truthy, so the filter callback does not evaluate the resolved boolean.

**Correct implementation:**

```javascript
async function asyncFilter(arr, predicate) {
    const decisions = await Promise.all(
        arr.map((item, index) => predicate(item, index, arr))
    );

    return arr.filter((item, index) => decisions[index]);
}
```

Usage:

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = await asyncFilter(
    numbers,
    async num => {
        return num > 2;
    }
);

console.log(result);
// [3, 4, 5]
```

### **Real-world example: Filter active employees from an API**

```javascript
const employees = [
    { id: 1, name: "John" },
    { id: 2, name: "Alice" },
    { id: 3, name: "David" }
];

async function isEmployeeActive(employee) {
    const response = await fetchJSON(
        `/api/employees/${employee.id}/status`
    );

    return response.active;
}

const activeEmployees = await asyncFilter(
    employees,
    isEmployeeActive
);
```

- Time: approximately the slowest predicate.
- Space: O(n) for decisions and output.
- Error handling: if any predicate rejects, `asyncFilter()` rejects.

**Interview takeaway:** `asyncMap()` transforms elements asynchronously; `asyncFilter()` evaluates asynchronous conditions and retains elements whose conditions resolve to `true`.

## **6. Implement an async task queue with a concurrency limit**

**Requirement:** Execute many asynchronous tasks, but never run more than a specified number at the same time.

```javascript
async function runTaskQueue(tasks, limit) {
    if (!Number.isInteger(limit) || limit < 1) {
        throw new RangeError("Limit must be a positive integer");
    }

    const results = new Array(tasks.length);
    let nextIndex = 0;

    async function worker() {
        while (true) {
            const index = nextIndex++;

            if (index >= tasks.length) {
                return;
            }

            try {
                const value = await tasks[index]();

                results[index] = {
                    status: "fulfilled",
                    value
                };
            } catch (error) {
                results[index] = {
                    status: "rejected",
                    reason: error
                };
            }
        }
    }

    const workerCount = Math.min(limit, tasks.length);

    await Promise.all(
        Array.from({ length: workerCount }, () => worker())
    );

    return results;
}
```

Usage:

```javascript
const tasks = [
    () => fetchJSON("/api/users/1"),
    () => fetchJSON("/api/users/2"),
    () => fetchJSON("/api/users/3"),
    () => fetchJSON("/api/users/4"),
    () => fetchJSON("/api/users/5"),
    () => fetchJSON("/api/users/6")
];

const results = await runTaskQueue(tasks, 2);

console.log(results);
```

**Concurrency limit: 2**

**Worker 1**

Task 1

Task 3

Task 5

**Worker 2**

Task 2

Task 4

Task 6

Each worker picks up another task when its current task finishes. The actual completion order can vary.

**Why use a worker pool?**

- Prevents too many simultaneous API calls.
- Helps avoid server overload and rate limits.
- Keeps results in the original task order.
- Captures individual failures without stopping other tasks.

Complexity: O(n) scheduling overhead, O(n) result storage, and at most `limit` active tasks.

**Senior-level distinction:** This implementation waits for all tasks and returns settled results. A fail-fast queue would need a different error policy.

## **7. Retry a failed API request up to three times**

**Requirement:** If an API request fails, retry it up to three times before returning an error.

Here, three retries means up to **four total attempts**: one initial attempt plus three retries.

```javascript
const delay = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

async function retryRequest(
    requestFn,
    retries = 3,
    delayMs = 1000
) {
    let lastError;

    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            return await requestFn();
        } catch (error) {
            lastError = error;

            if (attempt === retries) {
                break;
            }

            await delay(delayMs * (2 ** attempt));
        }
    }

    throw lastError;
}
```

Usage:

```javascript
const user = await retryRequest(
    () => fetchJSON("/api/users/1"),
    3,
    1000
);
```

Retry delays:

| Attempt         | Delay before next attempt |
| --------------- | ------------------------- |
| Initial request | 1 second                  |
| First retry     | 2 seconds                 |
| Second retry    | 4 seconds                 |
| Third retry     | No further retry          |

This uses exponential backoff.

**Important interview point:** Not every failure should be retried.

- Network failures: often worth retrying.
- HTTP 500 or 503: may be worth retrying.
- HTTP 400 or 404: usually not worth retrying.
- HTTP 429: respect the server's `Retry-After` header when available.

Also, retrying a POST request can create duplicate operations unless the API supports idempotency keys or otherwise guarantees safe retries.

## **8. Implement an API request timeout using AbortController**

**Requirement:** If an API request takes longer than five seconds, cancel it.

```javascript
async function fetchWithTimeout(url, timeoutMs = 5000) {
    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, timeoutMs);

    try {
        return await fetchJSON(url, {
            signal: controller.signal
        });
    } catch (error) {
        if (controller.signal.aborted) {
            throw new Error(`Request timed out after ${timeoutMs}ms`);
        }

        throw error;
    } finally {
        clearTimeout(timer);
    }
}
```

Usage:

```javascript
try {
    const user = await fetchWithTimeout(
        "/api/users/1",
        5000
    );

    console.log(user);
} catch (error) {
    console.error(error.message);
}
```

**Execution flow:**

```plaintext
Start API request
       |
       v
Start timeout timer
       |
       v
Does API finish before timeout?
       |
   Yes | No
       | 
       v
 Return   AbortController.abort()
 result          |
                 v
           Throw timeout error
```

Important points:

- `AbortController` sends an abort signal to `fetch()`.
- `clearTimeout()` prevents an unnecessary timer after completion.
- Aborting a client request does not guarantee that the server has stopped processing it.
- This example treats any abort on its controller as a timeout. If you also support user-triggered cancellation, distinguish the two cases.

Complexity: O(1) additional space per request, excluding response data.

## **9. Process 100 employees in batches of 10**

**Requirement:** Process 100 employees, but execute only 10 employee operations concurrently at a time.

```javascript
async function processInBatches(items, batchSize, callback) {
    if (!Number.isInteger(batchSize) || batchSize < 1) {
        throw new RangeError("Batch size must be positive");
    }

    const results = [];

    for (let i = 0; i < items.length; i += batchSize) {
        const batch = items.slice(i, i + batchSize);

        const batchResults = await Promise.allSettled(
            batch.map((item, index) =>
                callback(item, i + index)
            )
        );

        results.push(...batchResults);
    }

    return results;
}
```

Usage:

```javascript
const employees = Array.from(
    { length: 100 },
    (_, index) => ({
        id: index + 1,
        name: `Employee ${index + 1}`
    })
);

const results = await processInBatches(
    employees,
    10,
    async employee => {
        return fetchJSON(
            `/api/employees/${employee.id}/process`
        );
    }
);

console.log(results);
```

**Execution flow:**

**100 employees – batch size 10**

Batch 1

1–10

Batch 2

11–20

Batch 3

21–30

Batch 4

31–40

Batch 5

41–50

Batch 6

51–60

Batch 7

61–70

Batch 8

71–80

Batch 9

81–90

Batch 10

91–100

Each batch waits for all ten operations to settle before the next batch starts.

Important: `Promise.allSettled()` allows the next batch to proceed even if some employees fail.

- Time: approximately the sum of the slowest task in each batch.
- Space: O(n) for all results.
- Maximum concurrent operations: 10.

**Interview follow-up:** What is the difference between batching and a concurrency-limited queue?

- Batching waits for the entire current group before starting the next group.
- A worker queue starts a new task whenever any worker becomes available.

The worker queue generally makes better use of resources when task durations vary significantly.

## **10. Execute dependent API requests**

**Requirement:** The second API request depends on the response from the first API request.

Real-world example:

1. Fetch user details.
2. Extract the user ID.
3. Fetch that user's orders.

```javascript
async function fetchUserOrders() {
    // First API request
    const user = await fetchJSON("/api/user");

    // Extract user ID
    const userId = user.id;

    // Second API request depends on first response
    const orders = await fetchJSON(
        `/api/users/${userId}/orders`
    );

    return {
        user,
        orders
    };
}
```

Usage:

```javascript
const result = await fetchUserOrders();

console.log(result.user);
console.log(result.orders);
```

**Execution flow:**

**API 1: Fetch User**

GET /api/user

**Extract user.id**

Example: userId = 101

**API 2: Fetch Orders**

GET /api/users/101/orders

Return user + orders

**Why not Promise.all()?**

Because the second API request needs the user ID returned by the first request. Both requests cannot be started independently.

However, if two API requests do not depend on each other, use `Promise.all()` to execute them concurrently.

## **Final comparison – All 10 problems**

| #   | Problem                     | Recommended approach               |
| --- | --------------------------- | ---------------------------------- |
| 1   | Sequential requests         | `for...of` + `await`               |
| 2   | Concurrent requests         | `Promise.all()`                    |
| 3   | Collect success and failure | `Promise.allSettled()`             |
| 4   | Async map                   | `map()` + `Promise.all()`          |
| 5   | Async filter                | `Promise.all()` + `filter()`       |
| 6   | Task queue                  | Worker pool                        |
| 7   | Retry failed request        | `try/catch` + exponential backoff  |
| 8   | Request timeout             | `AbortController`                  |
| 9   | Process in batches          | `slice()` + `Promise.allSettled()` |
| 10  | Dependent requests          | Sequential `await`                 |

## **Senior-level interview practice: test yourself**

**Async JavaScript quiz**

0/8 answered

**1. You need to call 20 independent APIs and wait for all results. Which approach?**

forEach(async...)

Promise.all()

Sequential for loop

**2. One of five API requests fails, but you need all five outcomes. Which approach?**

Promise.race()

Promise.all()

Promise.allSettled()

**3. You need to process 1,000 files with a maximum of five active uploads. Which approach?**

Promise.all() for all files

Worker pool with concurrency 5

forEach(async...)

**4. Why does async forEach not wait for its callbacks?**

forEach returns undefined

await is invalid in callbacks

forEach runs synchronously only

**5. The second API needs an ID returned by the first API. Which approach?**

Promise.all()

Sequential await

Promise.race()

**6. What happens when Promise.all receives one rejected promise?**

It waits for all and returns partial results

It rejects

It retries automatically

**7. What does AbortController do with fetch?**

Retries a request

Cancels the client-side request through an abort signal

Changes HTTP status

**8. You want the first successful promise, ignoring earlier failures. Which method?**

Promise.any()

Promise.all()

Promise.allSettled()

Submit answers

**My recommendation for interview preparation:** Be particularly comfortable implementing problems 4, 5, 6, 7 and 9 without referring to notes. They test whether you understand promises, execution order, failure handling, and concurrency rather than just knowing Promise API names.
