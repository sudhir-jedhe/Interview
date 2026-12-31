# **Higher-Order Functions – Solutions to All 6 Coding Exercises**

Below are interview-ready JavaScript solutions with explanations, execution examples, edge cases, and time complexity.

## **1. Implement a custom **`map()`** method**

**Requirement:** Create a custom map method that returns a new array without modifying the original array.

```javascript
function customMap(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (Object.hasOwn(array, i)) {
      result[i] = callback(array[i], i, array);
    }
  }

  return result;
}

const numbers = [1, 2, 3, 4];

const result = customMap(numbers, (num, index, arr) => {
  return num * 2;
});

console.log(result);
console.log(numbers);
```

Output:

```plaintext
[2, 4, 6, 8]
[1, 2, 3, 4]
```

**Execution flow:**

| Iteration | Value | Index | Result |
| --------- | ----- | ----- | ------ |
| 1         | 1     | 0     | 2      |
| 2         | 2     | 1     | 4      |
| 3         | 3     | 2     | 6      |
| 4         | 4     | 3     | 8      |

Important interview points:

- `callback` receives value, index, and original array.
- The original array is not modified.
- Sparse array holes are preserved, as with native `map()`.
- Native `map()` also supports an optional `thisArg`, which this simplified implementation does not implement.

**Complexity:** O(n) time and O(n) output space.

## **2. Create a discount calculator using HOF**

**Requirement:** Accept a discount percentage and return a function that calculates the discounted price.

```javascript
function createDiscount(discountPercentage) {
  if (
    typeof discountPercentage !== "number" ||
    discountPercentage < 0 ||
    discountPercentage > 100
  ) {
    throw new RangeError("Discount must be between 0 and 100");
  }

  return function (price) {
    if (typeof price !== "number" || price < 0) {
      throw new TypeError("Price must be a non-negative number");
    }

    return price - (price * discountPercentage / 100);
  };
}

const festivalDiscount = createDiscount(20);
const premiumDiscount = createDiscount(30);

console.log(festivalDiscount(1000));
console.log(premiumDiscount(1000));
```

Output:

```plaintext
800
700
```

**Execution flow:**

```plaintext
createDiscount(20)
        |
        v
Returns inner function
        |
        v
festivalDiscount(1000)
        |
        v
1000 - (1000 * 20 / 100)
        |
        v
800
```

**Important concept: Closure**

The inner function remembers `discountPercentage`, even after `createDiscount()` has completed execution.

Real-world use cases:

- E-commerce discount engines.
- Tax calculators.
- Configurable pricing.
- Banking interest calculators.

**Complexity:** O(1) time and O(1) additional space per calculation.

## **3. Implement **`withLogger()`** HOF**

**Requirement:** Log function arguments and the returned result.

```javascript
function withLogger(fn) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  return function (...args) {
    console.log("Arguments:", args);

    const result = fn.apply(this, args);

    console.log("Result:", result);

    return result;
  };
}

function add(a, b) {
  return a + b;
}

const loggedAdd = withLogger(add);

console.log(loggedAdd(10, 20));
```

Output:

```plaintext
Arguments: [10, 20]
Result: 30
30
```

**Why use **`apply()`**?**

```javascript
fn.apply(this, args);
```

It:

- Passes all arguments to the original function.
- Preserves the calling `this` value.
- Supports functions with different numbers of arguments.

Real-world applications:

- API request logging.
- Debugging.
- Performance monitoring.
- Audit logging.

**Senior-level follow-up:** What if the original function is asynchronous?

```javascript
function withAsyncLogger(fn) {
  return async function (...args) {
    console.log("Arguments:", args);

    try {
      const result = await fn.apply(this, args);
      console.log("Result:", result);
      return result;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  };
}
```

This version logs resolved values and rejected errors. It also returns a Promise, so it is intended for asynchronous functions.

## **4. Create a function that executes another function only once**

**Requirement:** Even if the returned function is called multiple times, execute the original function only once.

```javascript
function once(fn) {
  let executed = false;
  let result;

  return function (...args) {
    if (!executed) {
      executed = true;
      result = fn.apply(this, args);
    }

    return result;
  };
}

function initializeApp() {
  console.log("Application initialized");
  return "Initialized";
}

const initializeOnce = once(initializeApp);

console.log(initializeOnce());
console.log(initializeOnce());
console.log(initializeOnce());
```

Output:

```plaintext
Application initialized
Initialized
Initialized
Initialized
```

**Execution flow:**

| Call   | executed before call | Original function runs? |
| ------ | -------------------- | ----------------------- |
| First  | false                | Yes                     |
| Second | true                 | No                      |
| Third  | true                 | No                      |

Why does it work?

The closure remembers the `executed` variable between calls.

**Real-world applications:**

- Application initialization.
- Registering global event listeners.
- Loading configuration once.
- Preventing duplicate initialization.

**Senior-level edge case:** This implementation does not retry if the original function throws. The `executed` flag is set before invocation, so an exception still consumes the one allowed execution.

If you want retry-on-error behavior:

```javascript
function onceSuccessful(fn) {
  let executed = false;
  let result;

  return function (...args) {
    if (!executed) {
      result = fn.apply(this, args);
      executed = true;
    }

    return result;
  };
}
```

Here, if `fn` throws, `executed` remains false.

## **5. Implement a **`pipe()`** function**

**Requirement:** Accept multiple functions and execute them from left to right.

```javascript
function pipe(...functions) {
  return function (initialValue) {
    return functions.reduce(
      (result, fn) => fn(result),
      initialValue
    );
  };
}

const increment = num => num + 1;
const double = num => num * 2;
const square = num => num * num;

const calculate = pipe(
  increment,
  double,
  square
);

console.log(calculate(3));
```

Output:

```plaintext
64
```

**Execution flow:**

```plaintext

Input: 3
  |
  v
increment(3) = 4
  |
  v
double(4) = 8
  |
  v
square(8) = 64
  |
  v
Output: 64

```

Why is `pipe()` a HOF?

1. It accepts multiple functions.
2. It returns a new function.

**Senior-level follow-up: What about asynchronous functions?**

For asynchronous operations, use an async pipeline:

```javascript
function asyncPipe(...functions) {
  return initialValue =>
    functions.reduce(
      (promise, fn) => promise.then(fn),
      Promise.resolve(initialValue)
    );
}

const getUser = async id => ({ id, name: "John" });

const getUserName = user => user.name;

const greet = name => `Hello ${name}`;

const pipeline = asyncPipe(
  getUser,
  getUserName,
  greet
);

pipeline(101).then(console.log);
```

Output:

```plaintext
Hello John
```

## **6. Implement a retry HOF for asynchronous functions**

**Requirement:** Retry an asynchronous operation a specified number of times when it fails.

```javascript
function retry(fn, maxRetries = 3) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  if (!Number.isInteger(maxRetries) || maxRetries < 0) {
    throw new RangeError("maxRetries must be a non-negative integer");
  }

  return async function (...args) {
    let attempts = 0;

    while (true) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        attempts++;

        if (attempts > maxRetries) {
          throw error;
        }

        console.log(`Retry attempt: ${attempts}`);
      }
    }
  };
}
```

### **Example: API request retry**

```javascript
let apiCallCount = 0;

async function fetchUser() {
  apiCallCount++;

  if (apiCallCount < 3) {
    throw new Error("API temporarily unavailable");
  }

  return {
    id: 101,
    name: "John"
  };
}

const fetchUserWithRetry = retry(fetchUser, 3);

fetchUserWithRetry()
  .then(user => console.log(user))
  .catch(error => console.error(error.message));
```

Expected output:

```plaintext
Retry attempt: 1
Retry attempt: 2
{ id: 101, name: "John" }
```

### **How retry works**

| Attempt | API result | Action      |
| ------- | ---------- | ----------- |
| 1       | Failure    | Retry       |
| 2       | Failure    | Retry       |
| 3       | Success    | Return data |

Note: `maxRetries = 3` means one initial attempt plus up to three additional attempts, for a maximum of four calls.

### **Senior-level improvement: Add retry delay**

In production, immediate retries can overload an API. Use a delay between attempts.

```javascript
const delay = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

function retryWithDelay(fn, maxRetries = 3, delayMs = 1000) {
  return async function (...args) {
    let attempts = 0;

    while (true) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        if (attempts >= maxRetries) {
          throw error;
        }

        attempts++;

        await delay(delayMs * 2 ** (attempts - 1));
      }
    }
  };
}
```

This uses exponential backoff:

| Retry | Delay     |
| ----- | --------- |
| 1     | 1 second  |
| 2     | 2 seconds |
| 3     | 4 seconds |

In real applications, also consider:

- Retrying only transient errors (timeouts, rate limits, selected server errors).
- Not retrying most client errors such as HTTP 400 or 401.
- Respecting `Retry-After` headers.
- Adding a maximum delay and cancellation support.
- Avoiding automatic retries for non-idempotent operations unless they have an idempotency mechanism.

## **10. Interview revision table**

| Exercise            | Main concept         | Important JavaScript feature |
| ------------------- | -------------------- | ---------------------------- |
| Custom map          | HOF                  | Callback                     |
| Discount calculator | HOF                  | Closure                      |
| withLogger          | Function wrapping    | Rest parameters, `apply()`   |
| once                | HOF                  | Closure                      |
| pipe                | Function composition | `reduce()`                   |
| retry               | Async HOF            | Promise, async/await         |

## **11. Additional senior interview questions**

1. How would you implement `once()` for an asynchronous function so concurrent calls share the same Promise?
2. How would you implement a custom `filter()` that preserves sparse array behavior?
3. How would you implement `compose()` with multiple arguments to the innermost function?
4. How would you prevent a retry mechanism from retrying HTTP 400 errors?
5. What is the difference between a HOF, callback, closure, and currying?
6. How would you implement a memoization HOF for expensive API calculations?

**Recommended next topic:** Implementing `memoize()`, `debounce()`, `throttle()`, and `once()` as reusable HOFs. These are especially valuable practical coding questions for senior JavaScript and React interviews.

