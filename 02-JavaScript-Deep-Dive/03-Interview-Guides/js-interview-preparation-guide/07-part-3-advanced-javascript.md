# **Part 3 — Advanced JavaScript**

## **1. What is the JavaScript execution context?**

An execution context is the environment in which JavaScript code executes.

Three commonly discussed types:

1. Global Execution Context.
2. Function Execution Context.
3. Eval Execution Context.

Each execution context has environment records, a `this` binding where applicable, and other execution state.

Example:

```javascript
var a = 10;

function add() {
  var b = 20;
  return a + b;
}

console.log(add()); // 30
```

Conceptually:

```plaintext
Global Execution Context
  |
  |-- a = 10
  |
  |-- add()
        |
        v
     Function Execution Context
        |
        |-- b = 20
        |
        |-- returns 30
```

## **2. What is the call stack?**

The call stack tracks active function execution.

```javascript
function first() {
  second();
}

function second() {
  third();
}

function third() {
  console.log("Hello");
}

first();
```

Execution:

```plaintext
first()
  |
  v
second()
  |
  v
third()
  |
  v
console.log()
```

After `third()` finishes, its execution context is removed, followed by `second()` and `first()`.

## **3. What is the event loop?**

The event loop coordinates JavaScript execution with asynchronous tasks.

Important components:

- Call stack.
- Runtime APIs.
- Task queues.
- Microtask queue.
- Event loop.

Example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```plaintext
Start
End
Promise
Timeout
```

Why?

1. Synchronous code runs first.
2. Promise callbacks are scheduled as microtasks.
3. Timer callbacks are scheduled as tasks.
4. After the current stack finishes, microtasks are processed before the next task.

## **4. Difference between microtasks and macrotasks**

| Microtasks           | Tasks (often called macrotasks) |
| -------------------- | ------------------------------- |
| Promise `.then()`    | `setTimeout()`                  |
| Promise `.catch()`   | `setInterval()`                 |
| Promise `.finally()` | Many event callbacks            |
| `queueMicrotask()`   | Message events                  |

Example:

```javascript
console.log(1);

setTimeout(() => console.log(2), 0);

queueMicrotask(() => console.log(3));

Promise.resolve().then(() => console.log(4));

console.log(5);
```

Output:

```plaintext
1
5
3
4
2
```

Microtasks are drained before the next task. Continuously scheduling microtasks can starve other tasks and delay rendering.

## **5. What is a Promise?**

A Promise represents the eventual completion or failure of an asynchronous operation.

States:

- Pending.
- Fulfilled.
- Rejected.

```javascript
const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Success");
  } else {
    reject(new Error("Failed"));
  }
});

promise
  .then((result) => console.log(result))
  .catch((error) => console.error(error))
  .finally(() => console.log("Completed"));
```

## **6. Difference between **`Promise.all()`** and **`Promise.allSettled()`

**Promise.all():**

- Resolves when all promises fulfill.
- Rejects as soon as one input rejects.
- Preserves input order in its result.

```javascript
const results = await Promise.all([
  fetch("/api/users"),
  fetch("/api/products"),
  fetch("/api/orders"),
]);
```

**Promise.allSettled():**

- Waits until every input settles.
- Returns each result's status and value or reason.

```javascript
const results = await Promise.allSettled([
  Promise.resolve("Users"),
  Promise.reject(new Error("Products failed")),
  Promise.resolve("Orders"),
]);

console.log(results);
```

## **7. Difference between **`Promise.race()`** and **`Promise.any()`

| `Promise.race()`           | `Promise.any()`                           |
| -------------------------- | ----------------------------------------- |
| First settled promise wins | First fulfilled promise wins              |
| Can reject immediately     | Ignores rejections until all reject       |
| Returns first settlement   | Rejects with AggregateError if all reject |

```javascript
const result = await Promise.any([
  Promise.reject("Server 1 failed"),
  Promise.resolve("Server 2 success"),
  Promise.resolve("Server 3 success"),
]);

console.log(result); // Server 2 success
```

## **8. What is async/await?**

`async` and `await` provide syntax for working with promises.

```javascript
async function getUsers() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const users = await response.json();

    return users;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
```

Important interview points:

- An `async` function always returns a Promise.
- `await` pauses that async function's progress, not the entire JavaScript thread.
- Errors can be handled with `try/catch`.
- `await` does not automatically make independent requests parallel.

## **9. Sequential versus parallel API calls**

**Sequential:**

```javascript
const users = await fetch("/api/users");
const products = await fetch("/api/products");
const orders = await fetch("/api/orders");
```

Each request starts after the previous `await` completes.

**Parallel:**

```javascript
const [users, products, orders] = await Promise.all([
  fetch("/api/users"),
  fetch("/api/products"),
  fetch("/api/orders"),
]);
```

Use parallel execution when the requests are independent.

For dependent calls:

```javascript
const user = await fetch("/api/user/1").then((r) => r.json());

const orders = await fetch(`/api/orders/${user.id}`).then((r) => r.json());
```

The second request depends on the first response.

## **10. What is debouncing?**

Debouncing delays execution until a period of inactivity has passed.

Example: Search API calls.

```javascript
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

const search = debounce((value) => {
  console.log("Searching:", value);
}, 500);

search("React");
search("React hooks");
search("React hooks interview");
```

Only the final call runs if no further calls happen during the delay.

## **11. What is throttling?**

Throttling limits how frequently a function can execute.

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;
      fn.apply(this, args);
    }
  };
}

const handleScroll = throttle(() => {
  console.log("Scroll event");
}, 500);

window.addEventListener("scroll", handleScroll);
```

| Debounce                  | Throttle                           |
| ------------------------- | ---------------------------------- |
| Executes after inactivity | Executes at most once per interval |
| Search input              | Scroll and resize                  |
| Waits for last event      | Controls event frequency           |

For production event handlers, also consider trailing execution, leading execution, cancellation, and cleanup.

## **12. What is memoization?**

Memoization caches function results for previously seen inputs.

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  };
}

const square = memoize((num) => num * num);

console.log(square(5)); // 25
console.log(square(5)); // Cached 25
```

This is an introductory implementation. `JSON.stringify()` is not a universal cache-key strategy for arbitrary objects, cyclic structures, or special values.

## **13. What is **`AbortController`**?**

It allows supported asynchronous operations, such as fetch requests, to be cancelled.

```javascript
const controller = new AbortController();

async function getUsers() {
  try {
    const response = await fetch("/api/users", {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Request cancelled");
      return;
    }

    throw error;
  }
}

getUsers();

// Cancel the request
controller.abort();
```

**React interview connection:** Abort obsolete requests when a component unmounts or its query changes. This prevents unnecessary work and stale results.

## **14. What is a generator function?**

A generator function can pause and resume execution.

```javascript
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const iterator = numbers();

console.log(iterator.next()); // { value: 1, done: false }
console.log(iterator.next()); // { value: 2, done: false }
console.log(iterator.next()); // { value: 3, done: false }
console.log(iterator.next()); // { value: undefined, done: true }
```

Use cases include iterators, lazy sequences, and controlled workflows.

## **15. What is a Proxy?**

A Proxy allows interception of operations on an object.

```javascript
const user = {
  name: "Alex",
};

const proxy = new Proxy(user, {
  get(target, property, receiver) {
    console.log("Reading:", property);

    return Reflect.get(target, property, receiver);
  },

  set(target, property, value, receiver) {
    console.log("Updating:", property);

    return Reflect.set(target, property, value, receiver);
  },
});

console.log(proxy.name);

proxy.name = "John";
```

Common traps:

- `get`
- `set`
- `has`
- `deleteProperty`
- `ownKeys`
- `apply`
- `construct`

## **16. What is **`WeakMap`**?**

A WeakMap stores key-value pairs where keys are objects or non-registered symbols where supported, and the keys are weakly held.

```javascript
const cache = new WeakMap();

const user = { id: 1 };

cache.set(user, {
  permissions: ["read", "write"],
});

console.log(cache.get(user));
```

Useful for:

- Private metadata.
- Object-associated caches.
- Avoiding strong references that unnecessarily keep objects alive.

## **17. What is the difference between synchronous and asynchronous code?**

**Synchronous:**

```javascript
console.log("One");
console.log("Two");
console.log("Three");
```

Output:

```plaintext
One
Two
Three
```

**Asynchronous:**

```javascript
console.log("One");

setTimeout(() => {
  console.log("Two");
}, 1000);

console.log("Three");
```

Output:

```plaintext
One
Three
Two
```

Asynchronous operations allow the application to continue while waiting for work to complete.

