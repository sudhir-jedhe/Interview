### **Approach 2: Use BigInt**

```javascript
function createBigIntCounter() {
  let count = 0n;

  return {
    increment() {
      return ++count;
    },

    getCount() {
      return count;
    }
  };
}

const counter = createBigIntCounter();

console.log(counter.increment()); // 1n
console.log(counter.increment()); // 2n
```

### **Comparison**

\| Number | BigInt |\
\|---|---|\
\| Supports decimals | Yes |\
\| Safe integer limit | Yes |\
\| Supports very large integers | No, not precisely beyond safe range |\
\| Supports very large integers with precision | Yes |\
\| Mix with Number directly | Yes | No |

BigInt cannot be mixed directly with Number arithmetic and requires conversion when serializing to JSON.

**Recommendation:** Use Number for ordinary counters with an explicit upper limit. Use BigInt when arbitrarily large integer precision is genuinely required.

# **Part 2: Five coding practice solutions**

Now let's implement all five variations from your practice section.

## **Challenge 1: Counter with increment, decrement, reset and getCount**

```javascript
function createCounter(initialValue = 0) {
  let count = initialValue;

  return {
    increment() {
      return ++count;
    },

    decrement() {
      return --count;
    },

    reset() {
      count = initialValue;
      return count;
    },

    getCount() {
      return count;
    }
  };
}
```

Usage:

```javascript
const counter = createCounter(10);

console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.decrement()); // 11
console.log(counter.getCount()); // 11
console.log(counter.reset()); // 10
```

Complexity: O(1) time per operation and O(1) additional space.

## **Challenge 2: Wrapper preserving the original **`this`** context**

```javascript
function createWrapper(fn) {
  return function (...args) {
    return Reflect.apply(fn, this, args);
  };
}
```

Usage:

```javascript
const user = {
  name: "Sudhir",

  greet(message) {
    return `${message}, ${this.name}`;
  }
};

const wrappedGreet = createWrapper(user.greet);

console.log(wrappedGreet.call(user, "Hello"));
// Hello, Sudhir
```

**Why a regular function instead of an arrow function?**

A regular function receives its `this` value from how it is called. An arrow function captures `this` lexically and cannot preserve the wrapper's dynamic calling context in this way.

## **Challenge 3: Count only successful asynchronous executions**

```javascript
function createAsyncCounter(fn) {
  let successCount = 0;

  async function wrapper(...args) {
    const result = await Reflect.apply(fn, this, args);

    successCount++;

    return result;
  }

  wrapper.getCount = () => successCount;

  return wrapper;
}
```

Usage:

```javascript
async function fetchData(id) {
  if (id === 0) {
    throw new Error("Request failed");
  }

  return `Data ${id}`;
}

const trackedFetch = createAsyncCounter(fetchData);

async function main() {
  try {
    await trackedFetch(1);
    await trackedFetch(2);
    await trackedFetch(0);
  } catch (error) {
    console.log(error.message);
  }

  console.log(trackedFetch.getCount()); // 2
}

main();
```

Note: Concurrent calls are supported. Each successful call increments the counter when its promise fulfills.

## **Challenge 4: Count calls per argument**

```javascript
function createArgumentCounter(fn) {
  const counts = new Map();

  function wrapper(arg) {
    counts.set(
      arg,
      (counts.get(arg) ?? 0) + 1
    );

    return Reflect.apply(fn, this, [arg]);
  }

  wrapper.getCount = (arg) => counts.get(arg) ?? 0;

  wrapper.getAllCounts = () => new Map(counts);

  return wrapper;
}
```

Usage:

```javascript
function greet(name) {
  return `Hello ${name}`;
}

const counter = createArgumentCounter(greet);

counter("A");
counter("A");
counter("B");
counter("A");

console.log(counter.getCount("A")); // 3
console.log(counter.getCount("B")); // 1
```

## **Challenge 5: Proxy counting function calls and constructor calls**

```javascript
function Person(name) {
  this.name = name;
}

let functionCallCount = 0;
let constructorCallCount = 0;

const TrackedPerson = new Proxy(Person, {
  apply(target, thisArg, args) {
    functionCallCount++;

    return Reflect.apply(target, thisArg, args);
  },

  construct(target, args, newTarget) {
    constructorCallCount++;

    return Reflect.construct(target, args, newTarget);
  }
});
```

Usage:

```javascript
// Constructor invocation
const person1 = new TrackedPerson("Sudhir");
const person2 = new TrackedPerson("John");

// Normal function invocation
TrackedPerson.call({}, "Mike");

console.log(functionCallCount); // 1
console.log(constructorCallCount); // 2
```

### **How does the Proxy decide which trap to execute?**

| Invocation                | Trap        |
| ------------------------- | ----------- |
| `TrackedPerson()`         | `apply`     |
| `TrackedPerson.call(...)` | `apply`     |
| `new TrackedPerson()`     | `construct` |

`Reflect.construct()` forwards construction while preserving the appropriate constructor behavior and `newTarget`.

# **Part 3: Important senior-level distinctions**

These are the concepts I would prioritize for a senior JavaScript interview.

| Concept    | Key point to remember                                           |
| ---------- | --------------------------------------------------------------- |
| Closure    | Private state and lexical scope                                 |
| HOF        | Function accepts or returns another function                    |
| Decorator  | Adds behavior without changing original business logic          |
| Proxy      | Intercepts operations on an object or function                  |
| Reflect    | Provides standard operations corresponding to object operations |
| `useRef`   | Mutable storage without triggering rendering                    |
| `useState` | State updates schedule rendering                                |
| Map        | Tracks values using keys of any type                            |
| BigInt     | Arbitrary-precision integer arithmetic                          |
| `this`     | Depends on invocation unless lexically captured                 |

## **Final interview challenge**

Try implementing this combined problem:

**Build a reusable function tracker with the following requirements:**

1. Accept any function.
2. Track total invocation attempts.
3. Track successful executions.
4. Track failed executions.
5. Preserve `this` and all arguments.
6. Support synchronous and asynchronous functions.
7. Provide `getStats()` and `reset()` methods.

This is a good senior-level exercise because it combines closures, decorators, promises, error handling and function context.

The key design decision is to preserve the original function's synchronous or asynchronous behavior rather than making every wrapped function return a Promise.

# **Reusable JavaScript Function Tracker – Senior-Level Solution**

The best approach is to use a **higher-order function, closure and function wrapper**.

One important design requirement is that the wrapper must preserve the original function's behavior:

- A synchronous function must still return a synchronous value.
- An asynchronous function must still return a Promise.
- A synchronous exception must remain a synchronous exception.
- A rejected Promise must remain a rejected Promise.
- The original `this` context and all arguments must be preserved.

We can achieve all of this without forcing every function to become `async`.

## **1. Complete implementation**

```javascript
function createFunctionTracker(fn) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  let totalCalls = 0;
  let successfulCalls = 0;
  let failedCalls = 0;

  function wrapper(...args) {
    totalCalls++;

    let result;

    try {
      // Preserve this and all arguments.
      result = Reflect.apply(fn, this, args);
    } catch (error) {
      // Synchronous execution failed.
      failedCalls++;
      throw error;
    }

    // Check whether the result is thenable (Promise-like).
    if (
      result !== null &&
      (typeof result === "object" ||
        typeof result === "function") &&
      typeof result.then === "function"
    ) {
      return result.then(
        (value) => {
          successfulCalls++;
          return value;
        },
        (error) => {
          failedCalls++;
          throw error;
        }
      );
    }

    // Synchronous execution succeeded.
    successfulCalls++;

    return result;
  }

  wrapper.getStats = function () {
    return {
      totalCalls,
      successfulCalls,
      failedCalls,
      pendingCalls: totalCalls - successfulCalls - failedCalls
    };
  };

  wrapper.reset = function () {
    totalCalls = 0;
    successfulCalls = 0;
    failedCalls = 0;
  };

  return wrapper;
}
```

This implementation supports ordinary synchronous functions, async functions and functions that return Promise-like objects.

## **2. Example 1 – Tracking a synchronous function**

```javascript
function add(a, b) {
  return a + b;
}

const trackedAdd = createFunctionTracker(add);

console.log(trackedAdd(10, 20)); // 30
console.log(trackedAdd(5, 15));  // 20
console.log(trackedAdd(2, 3));   // 5

console.log(trackedAdd.getStats());
```

Output:

```javascript
{
  totalCalls: 3,
  successfulCalls: 3,
  failedCalls: 0,
  pendingCalls: 0
}
```

Now test a synchronous failure:

```javascript
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero");
  }

  return a / b;
}

const trackedDivide = createFunctionTracker(divide);

console.log(trackedDivide(10, 2)); // 5

try {
  trackedDivide(10, 0);
} catch (error) {
  console.log(error.message);
}

console.log(trackedDivide.getStats());
```

Output:

```javascript
{
  totalCalls: 2,
  successfulCalls: 1,
  failedCalls: 1,
  pendingCalls: 0
}
```

## **3. Example 2 – Tracking an asynchronous function**

```javascript
async function fetchUser(id) {
  if (id <= 0) {
    throw new Error("Invalid user ID");
  }

  return {
    id,
    name: "Sudhir"
  };
}

const trackedFetch = createFunctionTracker(fetchUser);

async function main() {
  const user1 = await trackedFetch(1);
  console.log(user1);

  const user2 = await trackedFetch(2);
  console.log(user2);

  try {
    await trackedFetch(0);
  } catch (error) {
    console.log(error.message);
  }

  console.log(trackedFetch.getStats());
}

main();
```

Output:

```javascript
{ id: 1, name: "Sudhir" }
{ id: 2, name: "Sudhir" }
Invalid user ID

{
  totalCalls: 3,
  successfulCalls: 2,
  failedCalls: 1,
  pendingCalls: 0
}
```

### **Why do we use **`pendingCalls`**?**

Imagine three API calls are started simultaneously:

```javascript
const p1 = trackedFetch(1);
const p2 = trackedFetch(2);
const p3 = trackedFetch(0);

console.log(trackedFetch.getStats());
```

Before the promises settle, the stats will normally be:

```javascript
{
  totalCalls: 3,
  successfulCalls: 0,
  failedCalls: 0,
  pendingCalls: 3
}
```

After all promises settle, the counts are updated.

`pendingCalls` is calculated rather than stored separately:

\\[ Pending = Total - Successful - Failed \\]

This avoids maintaining redundant state.

## **4. Example 3 – Preserving **`this`** and arguments**

This is particularly important when wrapping object methods.

```javascript
const user = {
  name: "Sudhir",

  greet(message, city) {
    return `${message}, ${this.name} from ${city}`;
  }
};

const trackedGreet = createFunctionTracker(user.greet);

console.log(
  trackedGreet.call(user, "Hello", "Pune")
);

// Hello, Sudhir from Pune

console.log(trackedGreet.getStats());
```

Output:

```javascript
{
  totalCalls: 1,
  successfulCalls: 1,
  failedCalls: 0,
  pendingCalls: 0
}
```

**Why does this work?**

```javascript
Reflect.apply(fn, this, args);
```

- `fn`: Original function.
- `this`: The wrapper's invocation context.
- `args`: All arguments passed to the wrapper.

We use a regular function for `wrapper`, not an arrow function, because a regular function receives its `this` from the invocation.

## **5. Example 4 – Resetting the tracker**

```javascript
const tracked = createFunctionTracker(add);

tracked(10, 20);
tracked(20, 30);

console.log(tracked.getStats());

// Reset all statistics
tracked.reset();

console.log(tracked.getStats());
```

After reset:

```javascript
{
  totalCalls: 0,
  successfulCalls: 0,
  failedCalls: 0,
  pendingCalls: 0
}
```

The original function is not modified. Only the tracker's internal counters are reset.

## **6. Important edge case – Handling Promise-like objects safely**

JavaScript supports thenables: objects that have a `.then()` method, even if they are not native Promises.

For example:

```javascript
const customPromise = {
  then(resolve) {
    resolve("Success");
  }
};
```

Our implementation supports ordinary thenables, but a senior-level implementation should also consider a throwing `then` getter.

Replace the thenable-handling section in the original implementation with this:

```javascript
let then;

try {
  if (
    result !== null &&
    (typeof result === "object" ||
      typeof result === "function")
  ) {
    then = result.then;
  }
} catch (error) {
  failedCalls++;
  throw error;
}

if (typeof then === "function") {
  return new Promise((resolve, reject) => {
    try {
      Reflect.apply(then, result, [resolve, reject]);
    } catch (error) {
      reject(error);
    }
  }).then(
    (value) => {
      successfulCalls++;
      return value;
    },
    (error) => {
      failedCalls++;
      throw error;
    }
  );
}

successfulCalls++;
return result;
```

This reads the `then` property once, handles errors thrown by its getter, and safely adopts the thenable's result.

## **7. What happens if reset is called while requests are pending?**

This is an important senior-level consideration.

Suppose:

```javascript
const p1 = trackedFetch(1);
const p2 = trackedFetch(2);

trackedFetch.reset();

await Promise.all([p1, p2]);

console.log(trackedFetch.getStats());
```

With our current implementation, the counters are reset immediately, but the two previously started requests can still finish and increment `successfulCalls`.

This is a valid design, but the behavior must be documented.

There are two possible reset policies:

| Policy                 | Behavior                                            |
| ---------------------- | --------------------------------------------------- |
| Immediate reset        | Pending calls can update statistics after reset     |
| Generation-based reset | Results from calls started before reset are ignored |

For a monitoring system, immediate reset is often acceptable. For reporting by time period, generation-based reset may be preferable.

## **8. Complexity analysis**

| Operation                    | Complexity |
| ---------------------------- | ---------- |
| Function invocation tracking | O(1)       |
| Successful call update       | O(1)       |
| Failed call update           | O(1)       |
| `getStats()`                 | O(1)       |
| `reset()`                    | O(1)       |
| Additional storage           | O(1)       |

The wrapper adds a small amount of overhead to each invocation. The original function's execution cost is separate.

## **9. Senior interview explanation**

A strong answer would be:

> I would implement this using a higher-order function and closure. The wrapper maintains private counters for total invocations, successful executions and failures.
>
> I increment the total count before invoking the original function. I use `Reflect.apply()` to preserve the original `this` context and arguments.
>
> For synchronous functions, I use try/catch to track success or failure while preserving synchronous return and exception behavior.
>
> For asynchronous functions and thenables, I attach fulfillment and rejection handlers to track their outcomes without converting synchronous functions into asynchronous ones.
>
> Finally, I expose `getStats()` and `reset()` methods on the wrapper function. This separates monitoring concerns from the original business logic.

## **10. Test your understanding**

**Five-question knowledge check**

5/5 answered

**1. A synchronous function throws an exception. Which counters should increase?**

Total and successful

Total and failed

Only failed

None

**Incorrect – Total and failed**

The invocation was attempted and failed, so totalCalls and failedCalls increase.

**2. An async function is invoked but its Promise has not settled. What happens?**

Successful increases

Failed increases

Total and pending increase

Nothing is counted

**Correct**

The invocation is counted immediately. Until it settles, it contributes to pendingCalls.

**3. Why use Reflect.apply()?**

To make a function asynchronous

To preserve this and forward arguments

To reset the counter

To intercept construction

**Correct**

Reflect.apply invokes the original function with the specified receiver and argument list.

**4. What happens when reset() is called while a request is pending in this implementation?**

The request is cancelled

The request is ignored

It can update the counters after reset

The wrapper is destroyed

**Incorrect – It can update the counters after reset**

Reset clears counters but does not cancel in-flight operations.

**5. Why not declare every wrapper as async?**

It prevents closures

It changes synchronous return and exception behavior

It disables Reflect.apply

It prevents counting

**Incorrect – It changes synchronous return and exception behavior**

An async wrapper always returns a Promise and turns synchronous throws into rejected promises.

# **2 / 5 correct**

Try again

**My recommendation:** Master this problem as a reusable decorator pattern. It is a strong interview exercise because it tests closures, function invocation semantics, Promise behavior, exception handling and API design together.
