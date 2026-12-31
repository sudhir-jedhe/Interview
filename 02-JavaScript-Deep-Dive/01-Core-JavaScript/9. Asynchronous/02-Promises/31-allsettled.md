# Quick Comparison of Promise Combinators

JavaScript’s `Promise.allSettled()` (ES2020) and `Promise.any()` (ES2021) fill critical gaps left by `Promise.all()` and `Promise.race()`—allowing you to handle partial failures cleanly or race for the first *successful* result without letting early rejections abort the operation.

### Quick Comparison of Promise Combinators

| Method                     | Resolves When                                      | Rejects When                                     | Return Value                                         | Best Use Case                                                      |
| -------------------------- | -------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------ |
| **`Promise.allSettled()`** | **All** promises settle (either fulfill or reject) | **Never rejects** (unless input is not iterable) | Array of `{ status, value }` or `{ status, reason }` | Independent batch tasks where partial failures are acceptable      |
| **`Promise.any()`**        | **First** promise fulfills                         | **All** promises reject                          | Single fulfilled value, or `AggregateError`          | Redundant fallbacks (fastest mirror, multi-CDN, cache vs. network) |
| **`Promise.all()`**        | All promises fulfill                               | **First** promise rejects (short-circuits)       | Array of values, or first rejection reason           | Dependent operations where all must succeed                        |
| **`Promise.race()`**       | **First** promise settles (fulfills *or* rejects)  | **First** promise settles as rejected            | First settled value or reason                        | Timeouts (`fetch` raced against a timer)                           |

---

### 1. `Promise.allSettled()`: Handling Batch Operations Safely

Unlike `Promise.all()`, which immediately aborts if a single request fails, `Promise.allSettled()` waits for every promise to finish and returns a status descriptor for each.

```javascript
async function syncUserDashboards(userIds) {
  const tasks = userIds.map((id) => fetchUserMetrics(id));
  const results = await Promise.allSettled(tasks);

  const succeeded = [];
  const failed = [];

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      succeeded.push(result.value);
    } else {
      // Preserve context and underlying reason (compatible with Error.cause!)
      failed.push(
        new Error(`Failed to sync user ${userIds[index]}`, { cause: result.reason })
      );
    }
  });

  return { succeeded, failed };
}

```

**TypeScript Narrowing Tip:**
TypeScript natively narrows `PromiseSettledResult<T>` when checking `result.status === 'fulfilled'` or `'rejected'`, giving you type-safe access to `.value` and `.reason` (`unknown`).

---

### 2. `Promise.any()`: Fastest Success & Failover Strategies

`Promise.any()` ignores rejections until *every* input promise fails. As soon as any single promise fulfills, it resolves with that value. If all promises reject, it throws an `AggregateError` containing all rejection reasons in `err.errors`.

```javascript
async function fetchFromFastestMirror(assetPath) {
  const mirrors = [
    `https://cdn1.example.com/${assetPath}`,
    `https://cdn2.example.com/${assetPath}`,
    `https://backup.example.com/${assetPath}`,
  ];

  try {
    // Resolves with the first 200 OK response; ignores individual 500s or timeouts
    const response = await Promise.any(
      mirrors.map(async (url) => {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Mirror ${url} returned ${res.status}`);
        }
        return res;
      })
    );

    return await response.json();
  } catch (err) {
    if (err instanceof AggregateError) {
      // err.errors holds the array of individual mirror errors in order
      throw new Error(`All mirrors failed for ${assetPath}`, { cause: err });
    }
    throw err;
  }
}

```

---

### 3. Integrating with `Error.cause` and `Result` Patterns

Both methods pair naturally with structured error handling:

* **With `Promise.any()` and `Error.cause`:** When `AggregateError` is thrown, wrapping it via `{ cause: aggregateErr }` preserves the entire array of `aggregateErr.errors` in your logs without exposing internal infrastructure URLs to end users.
* **Converting `Promise.allSettled()` into `Result<T, E>[]`:** You can map `PromiseSettledResult<T>` directly into your `Result` discriminated union so downstream code uses one consistent interface:

```typescript
import { Result, ok, err } from './result';
import { AppError, ensureError } from './errors';

async function settleAsResults<T>(
  promises: Promise<T>[]
): Promise<Result<T, AppError>[]> {
  const settled = await Promise.allSettled(promises);

  return settled.map((item) =>
    item.status === 'fulfilled'
      ? ok(item.value)
      : err(new AppError('Batch task failed', { cause: ensureError(item.reason) }))
  );
}

```

### Key Pitfalls to Avoid

* **Canceling leftover requests in `Promise.any()`:** When the first promise wins in `Promise.any()`, the remaining in-flight `fetch()` calls still run in the background unless you cancel them with an `AbortController`.
* **Passing an empty array `[]`:**
* `Promise.allSettled([])` immediately resolves to `[]`.
* `Promise.any([])` immediately **rejects** with an `AggregateError` (since no promise can ever fulfill).
