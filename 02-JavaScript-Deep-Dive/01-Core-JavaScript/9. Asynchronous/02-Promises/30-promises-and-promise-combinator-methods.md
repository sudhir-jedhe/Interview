# Promise Lifecycle & States

A JavaScript **Promise** represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It avoids "callback hell" by letting you chain asynchronous actions cleanly.

---

### Promise Lifecycle & States

A Promise exists in one of three mutually exclusive states:

* **`pending`**: Initial state; neither fulfilled nor rejected.
* **`fulfilled`**: The operation completed successfully (yields a resolved value).
* **`rejected`**: The operation failed (yields an error or rejection reason).

Once a promise moves from `pending` to either `fulfilled` or `rejected`, it is **settled** and becomes immutable.

```javascript
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Data retrieved successfully");
  } else {
    reject(new Error("Operation failed"));
  }
});

myPromise
  .then((result) => console.log(result))
  .catch((err) => console.error(err))
  .finally(() => console.log("Promise settled"));

```

---

### Promise Combinators

Combinators are static methods on `Promise` that take an iterable (usually an array) of promises and coordinate their concurrency. JavaScript provides four built-in combinators:

| Method                   | Settles When...                                     | Resolves With                                                                                  | Rejects When / With                                                        | Best Used For                                                                                   |
| ------------------------ | --------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **`Promise.all`**        | All fulfill OR the first one rejects                | Array of all resolved values                                                                   | **Fails fast:** Rejects immediately on the first rejection with that error | "All-or-nothing" operations (e.g., loading required initial dashboard data)                     |
| **`Promise.allSettled`** | **All** promises settle (never short-circuits)      | Array of outcome objects: `{ status: "fulfilled", value }` or `{ status: "rejected", reason }` | Never rejects                                                              | Independent tasks where partial success is acceptable (e.g., sending batch notification emails) |
| **`Promise.race`**       | The **first** promise settles (fulfills or rejects) | The value of the fastest fulfilled promise                                                     | Rejects if the fastest promise rejects                                     | Setting network timeouts or racing fallback endpoints                                           |
| **`Promise.any`**        | The **first** promise fulfills                      | The value of the fastest fulfilled promise                                                     | Rejects only if **all** promises reject, yielding an `AggregateError`      | Redundant sources (e.g., fetching a file from the fastest mirror CDN)                           |

---

### Code Examples for Each Combinator

#### 1. `Promise.all` (All-or-Nothing)

```javascript
const fetchUser = Promise.resolve({ id: 1, name: "Alice" });
const fetchPosts = Promise.resolve(["Post 1", "Post 2"]);
const fetchSettings = Promise.reject(new Error("Failed to load settings"));

Promise.all([fetchUser, fetchPosts])
  .then(([user, posts]) => console.log({ user, posts }))
  .catch((err) => console.error(err));

// Short-circuits immediately on fetchSettings:
Promise.all([fetchUser, fetchPosts, fetchSettings])
  .then(console.log)
  .catch((err) => console.error("Failed fast:", err.message));

```

#### 2. `Promise.allSettled` (Complete Audit)

```javascript
const p1 = Promise.resolve("Service A up");
const p2 = Promise.reject(new Error("Service B down"));

Promise.allSettled([p1, p2]).then((results) => {
  results.forEach((res) => {
    if (res.status === "fulfilled") {
      console.log("Success:", res.value);
    } else {
      console.log("Failed:", res.reason.message);
    }
  });
});

```

#### 3. `Promise.race` (Fastest to Settle)

```javascript
const request = fetch("/api/data");
const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error("Request timed out")), 5000)
);

// Whichever finishes first determines the outcome:
Promise.race([request, timeout])
  .then((response) => response.json())
  .catch((err) => console.error(err.message));

```

#### 4. `Promise.any` (Fastest to Succeed)

```javascript
const mirrorA = new Promise((_, reject) => setTimeout(() => reject("A down"), 100));
const mirrorB = new Promise((resolve) => setTimeout(() => resolve("B response"), 200));
const mirrorC = new Promise((resolve) => setTimeout(() => resolve("C response"), 300));

Promise.any([mirrorA, mirrorB, mirrorC])
  .then((value) => console.log("Resolved by:", value)) // "Resolved by: B response"
  .catch((err) => {
    // If all fail:
    console.error(err instanceof AggregateError); // true
    console.error(err.errors); // Array of individual rejection reasons
  });

```
