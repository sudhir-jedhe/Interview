These are excellent senior-level JavaScript interview scenarios. All four answers are fundamentally correct. Let's go deeper into the implementation, cancellation behavior, edge cases, and common interview traps.

# **1. Promise.all — Does rejection cancel remaining promises?**

**No. Promise.all does not cancel other promises.**

```javascript
const api1 = fetch("/api/users");
const api2 = fetch("/api/orders");
const api3 = fetch("/api/products");
const api4 = fetch("/api/payments");
const api5 = fetch("/api/profile");

try {
  const results = await Promise.all([api1, api2, api3, api4, api5]);
} catch (error) {
  console.log("One request failed:", error);
}
```

Suppose:

- API 1 rejects.
- API 2 rejects.
- APIs 3, 4 and 5 are still running.

`Promise.all` rejects when the first rejection is observed. The other promises continue executing.

### **How do you cancel the remaining requests?**

Use `AbortController`.

```javascript
async function fetchAllApis() {
  const controller = new AbortController();

  const urls = [
    "/api/users",
    "/api/orders",
    "/api/products",
    "/api/payments",
    "/api/profile",
  ];

  try {
    return await Promise.all(
      urls.map((url) =>
        fetch(url, {
          signal: controller.signal,
        }),
      ),
    );
  } catch (error) {
    controller.abort();
    throw error;
  }
}
```

Now, when one request rejects, the catch block aborts the other fetch requests using the shared signal.

**Important:** Aborting a fetch stops the client-side request operation where supported. It does not guarantee that the server has stopped processing a request it already received.

### **Senior-level follow-up**

What if you have five different operations?

- Three `fetch()` calls.
- One `setTimeout()`.
- One database operation.

`AbortController` only cancels operations that support its signal. For other operations, implement cancellation explicitly or use an adapter.

# **2. Promise.any — What happens when all promises reject?**

It throws an `AggregateError`.

```javascript
const promises = [
  Promise.reject(new Error("API 1 failed")),
  Promise.reject(new Error("API 2 failed")),
  Promise.reject(new Error("API 3 failed")),
];

try {
  const result = await Promise.any(promises);
  console.log(result);
} catch (error) {
  console.log(error instanceof AggregateError); // true
  console.log(error.errors);
}
```

Output conceptually:

```javascript
true[(Error("API 1 failed"), Error("API 2 failed"), Error("API 3 failed"))];
```

### **Important edge cases**

| Input                               | Promise.any result            |
| ----------------------------------- | ----------------------------- |
| First promise fulfills              | Resolves with its value       |
| All promises reject                 | Rejects with AggregateError   |
| Empty array                         | Rejects with AggregateError   |
| One promise fulfills, others reject | Resolves with fulfilled value |

Notice that `Promise.any([])` rejects, whereas `Promise.all([])` resolves with an empty array.

### **Interview follow-up**

How do you inspect all errors?

```javascript
try {
  await Promise.any(promises);
} catch (error) {
  if (error instanceof AggregateError) {
    error.errors.forEach((reason, index) => {
      console.log(`Failure ${index + 1}:`, reason);
    });
  }
}
```

# **3. Promise.race — Timeout handling**

Your understanding is correct: `Promise.race()` doesn't cancel the losing promise.

A common implementation is:

```javascript
function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("Request timed out"));
    }, ms);
  });
}

const result = await Promise.race([fetch("/api/users"), timeout(5000)]);
```

There are two problems:

1. If the timeout wins, the fetch continues.
2. The timer remains scheduled if the fetch wins early.

### **Production-friendly implementation**

Use `AbortController` and clear the timer.

```javascript
async function fetchWithTimeout(url, ms) {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    controller.abort();
  }, ms);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(`Request timed out after ${ms}ms`);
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
  const users = await fetchWithTimeout("/api/users", 5000);

  console.log(users);
} catch (error) {
  console.error(error.message);
}
```

**Senior-level distinction:** A timeout is not just a promise that rejects. It is a cancellation and resource-management problem.

Also, if the request is aborted for another reason, this simplified implementation labels it as a timeout. In production, distinguish timeout cancellation from caller-initiated cancellation.

# **4. Promise.any — First successful API**

Suppose three replicas provide the same read-only data:

```javascript
const servers = [
  fetch("/api/server-1/users").then((r) => r.json()),
  fetch("/api/server-2/users").then((r) => r.json()),
  fetch("/api/server-3/users").then((r) => r.json()),
];

try {
  const users = await Promise.any(servers);
  console.log(users);
} catch (error) {
  console.error("All servers failed:", error.errors);
}
```

`Promise.any` returns the first fulfilled result, even if other requests reject.

For this use case, remember:

- Use `Promise.any` for first successful result.
- Use `Promise.race` for first settled result.
- Use `Promise.all` when every result is required.
- Use `Promise.allSettled` when every outcome must be collected.

# **5. All four Promise methods compared**

| Method               | Resolves when                           | Rejects when                                       |
| -------------------- | --------------------------------------- | -------------------------------------------------- |
| `Promise.all`        | All fulfill                             | First rejection                                    |
| `Promise.allSettled` | All settle                              | Normally does not reject because an input rejected |
| `Promise.race`       | First settles, fulfillment or rejection | First settlement is rejection                      |
| `Promise.any`        | First fulfills                          | All reject                                         |

**Quick visual memory aid**

Promise.all

All must succeed.

Promise.allSettled

Wait for every outcome.

Promise.race

First outcome wins.

Promise.any

First success wins.

# **6. Five additional senior-level scenarios**

Try these without looking up the answers.

**Promise interview quiz**

0/5

**1. Promise.all receives [Promise.resolve(1), 2, Promise.resolve(3)]. What does it return?**

[1, 2, 3]

[Promise, 2, Promise]

It rejects

undefined

**2. Promise.race([]) does what?**

Resolves undefined

Rejects AggregateError

Remains pending forever

Throws synchronously

**3. Promise.any receives [rejected, fulfilled with 10, fulfilled with 20]. What does it resolve to?**

10

20

AggregateError

undefined

**4. You call Promise.allSettled on three requests. One rejects. What happens?**

The aggregate rejects immediately

It waits for all three to settle

It cancels the other two

It returns only successful values

**5. You use Promise.any for three replica reads. One succeeds, but the other two are still running. What happens to them?**

They are automatically aborted

They continue unless separately cancelled

They become fulfilled

The browser closes their connections

Submit answers

**The key senior-level takeaway:** Promise combinators control how results are observed. They do not automatically control the lifecycle of the underlying operations. Cancellation, timeout handling, cleanup, retries, and idempotency must be designed separately.
