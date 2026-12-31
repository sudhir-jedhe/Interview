# **6 Senior JavaScript Interview Questions – Solutions and Explanations**

These questions test advanced understanding of **Higher-Order Functions, Closures, Promises, Array Internals, Function Composition, and Async Programming**.

Let's solve each with production-oriented examples.

## **1. Implement **`once()`** for an asynchronous function so concurrent calls share the same Promise**

**Scenario:** Your React application loads user configuration from an API. Multiple components call the same initialization function simultaneously.

You want:

- The API to execute only once.
- All concurrent callers to receive the same Promise.
- All callers to receive the same result.
- Failed requests to be retryable (we'll make this configurable through the implementation).

### **Solution**

```javascript
function onceAsync(fn) {
  let promise;

  return function (...args) {
    if (!promise) {
      promise = Promise.resolve().then(() =>
        fn.apply(this, args)
      );
    }

    return promise;
  };
}
```

### **Example**

```javascript
let apiCallCount = 0;

async function fetchUserConfig() {
  apiCallCount++;

  console.log("API called");

  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    theme: "dark",
    language: "en"
  };
}

const initializeConfig = onceAsync(fetchUserConfig);

const request1 = initializeConfig();
const request2 = initializeConfig();
const request3 = initializeConfig();

Promise.all([request1, request2, request3])
  .then(results => {
    console.log(results);
    console.log("API calls:", apiCallCount);
  });
```

Output:

```plaintext
API called

[
  { theme: "dark", language: "en" },
  { theme: "dark", language: "en" },
  { theme: "dark", language: "en" }
]

API calls: 1
```

### **How does it work?**

```plaintext

initializeConfig() - Call 1
        |
        v
     No Promise
        |
        v
Create Promise and call API
        |
        +----------------+
        |                |
        v                v
initializeConfig()   initializeConfig()
     Call 2               Call 3
        |                    |
        v                    v
Return same Promise     Return same Promise
        |                    |
        +----------+---------+
                   |
                   v
             Same API result

```

**Important interview point:** The Promise is cached immediately, before the API function executes. `Promise.resolve().then(...)` also converts a synchronous exception thrown by `fn` into a rejected Promise.

### **What if the API fails?**

The implementation above caches the rejected Promise permanently.

If you want retry-on-failure behavior, reset the cached Promise:

```javascript
function onceAsyncRetryOnFailure(fn) {
  let promise;

  return function (...args) {
    if (!promise) {
      promise = Promise.resolve()
        .then(() => fn.apply(this, args))
        .catch(error => {
          promise = undefined;
          throw error;
        });
    }

    return promise;
  };
}
```

Now:

- Concurrent calls share one Promise.
- Successful results are cached.
- Failed requests clear the cache.
- A later call can retry.

**Complexity:** O(1) additional state, excluding the underlying asynchronous operation.

## **2. Implement custom **`filter()`** that preserves sparse array behavior**

**Scenario:** You receive an array containing missing elements (holes). You need to implement your own filter method with behavior similar to native `Array.prototype.filter()`.

### **What is a sparse array?**

```javascript
const numbers = [10, 20, , 40, 50];

console.log(numbers.length); // 5
console.log(2 in numbers);   // false
```

Index `2` is missing. It is not the same as an explicit `undefined`.

```javascript
const numbers = [10, 20, , 40];

console.log(numbers[2]); // undefined
console.log(2 in numbers); // false
```

### **Solution**

```javascript
function customFilter(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(array);
  const length = source.length >>> 0;
  const result = [];

  for (let i = 0; i < length; i++) {
    if (i in source) {
      const value = source[i];

      if (callback.call(thisArg, value, i, source)) {
        result.push(value);
      }
    }
  }

  return result;
}
```

### **Example**

```javascript
const numbers = [10, 20, , 40, 50];

const result = customFilter(
  numbers,
  num => num >= 30
);

console.log(result);
```

Output:

```plaintext
[40, 50]
```

### **Important: Why use **`i in source`**?**

Because it checks whether the property exists, including inherited properties.

Native `filter()` uses property existence checks, so inherited indexed properties can also be visited.

Compare:

```javascript
const numbers = [10, 20, , 40];

console.log(2 in numbers);
console.log(Object.hasOwn(numbers, 2));
```

Output:

```plaintext
false
false
```

For ordinary arrays, both checks behave identically for existing indexes. But if an indexed property is inherited from the prototype, `in` returns true while `Object.hasOwn()` returns false.

### **More interview points**

| Behavior                           | Native filter |
| ---------------------------------- | ------------- |
| Returns new array                  | Yes           |
| Modifies original array            | No            |
| Visits sparse holes                | No            |
| Preserves holes in result          | No            |
| Preserves matching values in order | Yes           |
| Passes value, index, array         | Yes           |

**Complexity:** O(n) time and O(k) output space, where `k` is the number of matching elements.

Note: This is an interview implementation, not a complete specification-level polyfill. It simplifies array-like length handling and some edge cases involving proxies and mutation.

## **3. Implement **`compose()`** with multiple arguments to the innermost function**

**Scenario:** You have multiple functions, but the first function in the execution pipeline needs two or more arguments.

For example:

```javascript
add(10, 20)
double(30)
square(60)
```

You want to compose them into one function.

### **Solution**

```javascript
function compose(...functions) {
  return function (...args) {
    if (functions.length === 0) {
      return args[0];
    }

    const lastIndex = functions.length - 1;

    const result = functions[lastIndex](...args);

    return functions
      .slice(0, lastIndex)
      .reduceRight(
        (value, fn) => fn(value),
        result
      );
  };
}
```

### **Example**

```javascript
const add = (a, b) => a + b;
const double = num => num * 2;
const square = num => num * num;

const calculate = compose(
  square,
  double,
  add
);

console.log(calculate(10, 20));
```

Output:

```plaintext
3600
```

### **Execution flow**

```plaintext

calculate(10, 20)
       |
       v
add(10, 20)
       |
       v
30
       |
       v
double(30)
       |
       v
60
       |
       v
square(60)
       |
       v
3600

```

Remember:

- `compose()` executes right to left.
- The rightmost function receives all initial arguments.
- Every subsequent function receives the previous function's result.

### **Comparison: pipe vs compose**

| Feature           | compose                              | pipe                                |
| ----------------- | ------------------------------------ | ----------------------------------- |
| Execution order   | Right to left                        | Left to right                       |
| Initial arguments | Usually passed to rightmost function | Usually passed to leftmost function |
| Main use          | Functional composition               | Sequential transformation           |

## **4. Prevent retry mechanism from retrying HTTP 400 errors**

**Scenario:** Your application calls a backend API. Sometimes it fails because of network issues, and sometimes because the request is invalid.

You should retry temporary failures, not permanent client errors.

### **Important HTTP status codes**

| Status | Meaning               | Usually retry?                       |
| ------ | --------------------- | ------------------------------------ |
| 400    | Bad Request           | No                                   |
| 401    | Unauthorized          | No, unless credentials are refreshed |
| 403    | Forbidden             | No                                   |
| 404    | Not Found             | Usually no                           |
| 408    | Request Timeout       | Often yes                            |
| 429    | Too Many Requests     | Yes, respecting Retry-After          |
| 500    | Internal Server Error | Often yes                            |
| 502    | Bad Gateway           | Often yes                            |
| 503    | Service Unavailable   | Often yes                            |
| 504    | Gateway Timeout       | Often yes                            |

### **Solution**

```javascript
function shouldRetry(error) {
  const status = error?.response?.status;

  if (status === 400 || status === 401 ||
      status === 403 || status === 404) {
    return false;
  }

  return (
    status === undefined ||
    status === 408 ||
    status === 429 ||
    status >= 500
  );
}

function retryApi(fn, maxRetries = 3) {
  return async function (...args) {
    let attempts = 0;

    while (true) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        if (
          !shouldRetry(error) ||
          attempts >= maxRetries
        ) {
          throw error;
        }

        attempts++;

        console.log(`Retrying: ${attempts}`);
      }
    }
  };
}
```

### **Example**

```javascript
async function getUser() {
  const response = await fetch("/api/users/101");

  if (!response.ok) {
    const error = new Error("API request failed");

    error.response = {
      status: response.status
    };

    throw error;
  }

  return response.json();
}

const getUserWithRetry = retryApi(getUser, 3);

getUserWithRetry()
  .then(console.log)
  .catch(console.error);
```

### **Interview explanation**

The retry mechanism:

1. Executes the API call.
2. Catches any error.
3. Checks the HTTP status.
4. Stops immediately for non-retryable errors.
5. Retries temporary failures up to the configured limit.
6. Throws the final error if all attempts fail.

**Senior-level considerations:**

- Add exponential backoff.
- Respect the `Retry-After` header for 429 and 503 responses.
- Use request timeouts and cancellation.
- Retry only operations that are safe to retry. For POST requests, consider idempotency keys.
- A native `fetch()` does not reject for HTTP 400 or 500 responses. You must check `response.ok` yourself.

## **5. Difference between HOF, Callback, Closure, and Currying**

This is a very common senior JavaScript interview question.

### **A. Higher-Order Function (HOF)**

A function that accepts another function or returns another function.

```javascript
function execute(callback) {
  return callback();
}

function greet() {
  return "Hello";
}

console.log(execute(greet));
```

Here, `execute` is a HOF.

### **B. Callback**

A function passed to another function to be executed later or as part of that function's operation.

```javascript
function processUser(callback) {
  callback("John");
}

processUser(function (name) {
  console.log(name);
});
```

Here, the anonymous function is the callback.

### **C. Closure**

A function that retains access to variables from its lexical scope, even after the outer function has finished executing.

```javascript
function counter() {
  let count = 0;

  return function () {
    return ++count;
  };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3
```

The inner function remembers `count`.

### **D. Currying**

Transforming a function that accepts multiple arguments into a sequence of functions, each accepting one argument.

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = a => b => c => a + b + c;

console.log(curriedAdd(10)(20)(30));
```

Output:

```plaintext
60
```

### **Complete comparison**

| Concept  | Meaning                                                 | Example                      |
| -------- | ------------------------------------------------------- | ---------------------------- |
| HOF      | Accepts or returns functions                            | `map()`                      |
| Callback | Function passed as an argument                          | `setTimeout(callback, 1000)` |
| Closure  | Function retains lexical variables                      | `counter()`                  |
| Currying | Converts multi-argument function into chained functions | `add(1)(2)`                  |

### **How are they connected?**

**Higher-Order Functions**

A function accepts or returns another function.

**Callback**

A function passed as an argument.

**Closure**

A returned function can retain variables from its outer scope.

**Currying**

A technique that uses functions returning functions.

**Interview tip:** These concepts are related, but they are not interchangeable. A callback does not have to create a closure, and a HOF does not have to use currying.

## **6. Implement a memoization HOF for expensive API calculations**

**Scenario:** Your application repeatedly requests the same user details or performs expensive calculations using the same input.

Instead of executing the operation every time, cache the result and reuse it.

### **Basic implementation**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      console.log("Cache hit");
      return cache.get(key);
    }

    console.log("Cache miss");

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  };
}
```

### **Example**

```javascript
function expensiveCalculation(a, b) {
  console.log("Calculating...");

  return a * b;
}

const memoizedMultiply = memoize(expensiveCalculation);

console.log(memoizedMultiply(10, 20));
console.log(memoizedMultiply(10, 20));
console.log(memoizedMultiply(10, 20));
```

Output:

```plaintext
Cache miss
Calculating...
200

Cache hit
200

Cache hit
200
```

### **How does memoization work?**

```plaintext

memoizedMultiply(10, 20)
          |
          v
      Check cache
          |
      +---+---+
      |       |
    Found   Not found
      |       |
      v       v
 Return     Execute
 cached     original
 result     function
              |
              v
          Store result
              |
              v
          Return result

```

### **Advanced: Memoization for asynchronous API calls**

For API requests, cache the Promise itself. This also prevents duplicate concurrent requests.

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = Promise.resolve()
      .then(() => fn.apply(this, args))
      .catch(error => {
        cache.delete(key);
        throw error;
      });

    cache.set(key, promise);

    return promise;
  };
}
```

### **Example: Fetch user API**

```javascript
let apiCalls = 0;

async function fetchUser(userId) {
  apiCalls++;

  console.log("Calling API...");

  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    id: userId,
    name: "John"
  };
}

const memoizedFetchUser = memoizeAsync(fetchUser);

async function test() {
  const [user1, user2, user3] = await Promise.all([
    memoizedFetchUser(101),
    memoizedFetchUser(101),
    memoizedFetchUser(101)
  ]);

  console.log(user1);
  console.log(user2);
  console.log(user3);

  console.log("Total API calls:", apiCalls);
}

test();
```

Expected result:

```plaintext
Calling API...

{ id: 101, name: "John" }
{ id: 101, name: "John" }
{ id: 101, name: "John" }

Total API calls: 1
```

### **Important production considerations**

The basic implementation is an interview-level example. For production API caching, consider:

1. **Cache expiration (TTL):** Remove old results after a defined duration.
2. **Cache size:** Avoid unlimited memory growth.
3. **Error handling:** Remove rejected Promises so later requests can retry.
4. **Cache keys:** `JSON.stringify()` can have collisions or fail with circular structures and does not handle all types reliably.
5. **User isolation:** Include authentication context or user identity in cache keys where relevant.
6. **Invalidation:** Clear cached data after updates.
7. **Cancellation:** Avoid sharing one caller's abort signal across unrelated callers.

For many API applications, a dedicated data-fetching/cache library is preferable to building all these behaviors yourself.

