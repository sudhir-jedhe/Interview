# **JavaScript Closures — Complete Senior Interview Guide**

The infographic explains closures well. Let's expand it with practical examples, execution flow, common mistakes, and interview questions.

## **1. What is a closure?**

A **closure is a function bundled with references to variables from its lexical environment**.

It allows an inner function to access variables from its outer function, even after the outer function has completed execution.

```javascript
function outer() {
  let count = 0;

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
```

Why does this work?

1. `outer()` creates `count`.
2. `outer()` returns `inner`.
3. `outer()` finishes execution.
4. `inner` still has access to `count`.
5. Each call updates the same variable.

**Important:** A closure retains access to its lexical environment; it doesn't make a snapshot or copy of the variables.

## **2. How closures work internally**

**outer() executes**

Creates count = 0

**inner() is created**

Retains access to count

**outer() returns**

Its execution context is removed from the call stack

Closure remains accessible

**inner() can still access count**

Technically, the outer function's execution context is removed from the call stack, but its lexical environment remains reachable while the returned function needs it.

## **3. Real-world use cases**

### **A. Data privacy**

```javascript
function createBankAccount() {
  let balance = 1000;

  return {
    deposit(amount) {
      balance += amount;
    },

    getBalance() {
      return balance;
    },
  };
}

const account = createBankAccount();

account.deposit(500);

console.log(account.getBalance()); // 1500
console.log(account.balance); // undefined
```

The balance isn't directly exposed through the returned object.

### **B. Counter**

```javascript
function createCounter() {
  let count = 0;

  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

const counter = createCounter();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
```

### **C. Function factory**

```javascript
function multiplyBy(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

### **D. Debouncing**

Closures maintain the timer reference between function calls.

```javascript
function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback.apply(this, args);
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

Only the final call executes if no further call occurs within 500ms.

### **E. Memoization**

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

const square = memoize((n) => {
  console.log("Calculating...");
  return n * n;
});

console.log(square(5)); // Calculates, 25
console.log(square(5)); // Cached, 25
```

Note: `JSON.stringify` is only a simple key strategy. It can be unsuitable for circular objects, complex arguments and certain values.

## **4. Common interview traps**

### **Question 1: What is the output?**

```javascript
function outer() {
  let x = 10;

  return function () {
    console.log(x);
  };
}

const fn = outer();

fn();
```

Answer: 10

The inner function retains access to `x`.

### **Question 2: Does a closure capture a snapshot?**

```javascript
function outer() {
  let count = 0;

  return {
    increment() {
      count++;
    },

    print() {
      console.log(count);
    },
  };
}

const obj = outer();

obj.increment();
obj.increment();
obj.print();
```

Answer: 2

It accesses the current value of the retained variable, not its original value.

### **Question 3: Multiple closures**

```javascript
function outer() {
  let count = 0;

  return function () {
    return ++count;
  };
}

const a = outer();
const b = outer();

console.log(a()); // 1
console.log(a()); // 2
console.log(b()); // 1
```

Each call to `outer()` creates a separate lexical environment.

### **Question 4: Shared closure**

```javascript
function outer() {
  let count = 0;

  function increment() {
    count++;
  }

  function print() {
    console.log(count);
  }

  return { increment, print };
}

const obj = outer();

obj.increment();
obj.increment();
obj.print();
```

Answer: 2

Both returned functions share the same `count` variable.

### **Question 5: Closure inside a loop**

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 100);
}
```

Output:

```plaintext
3
3
3
```

Why? `var` is function-scoped, so all callbacks access the same `i`.

Fix with `let`:

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 100);
}
```

Output:

```plaintext
0
1
2
```

`let` creates a separate loop binding for each iteration.

## **5. Closures in React**

Closures are fundamental to React hooks.

Consider:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      console.log(count);
    }, 1000);
  }

  return (
    <>
      <p>{count}</p>

      <button onClick={handleClick}>Log count</button>

      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </>
  );
}
```

The timeout callback captures the `count` value from the render in which `handleClick` was created.

If you click Log count and then increment, the callback still logs the earlier render's count.

This is called a **stale closure**.

A common solution when the callback needs the latest value is `useRef`:

```javascript
import { useEffect, useRef, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  function handleClick() {
    setTimeout(() => {
      console.log(countRef.current);
    }, 1000);
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={handleClick}>Log count</button>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </>
  );
}
```

Now the timeout reads the latest committed count after the effect updates the ref.

## **6. Closure vs scope vs execution context**

| Concept           | Meaning                                                  |
| ----------------- | -------------------------------------------------------- |
| Scope             | Where variables can be accessed                          |
| Lexical scope     | Scope determined by where code is written                |
| Execution context | Environment in which code executes                       |
| Closure           | Function plus access to its retained lexical environment |
| Call stack        | Tracks currently executing function calls                |

## **7. Common mistakes**

- Thinking closures copy variables.
- Assuming outer variables disappear immediately when a function returns.
- Confusing lexical scope with `this`.
- Creating unnecessary long-lived references.
- Forgetting stale closures in React.
- Assuming every callback automatically has the latest React state.

**Memory note:** A closure does not automatically cause a memory leak. Memory remains reachable while references exist; unnecessary long-lived references can prevent garbage collection.

# **8. Senior JavaScript interview quiz**

Try these questions before revealing the answers.

**Closure quiz**

6/6 revealed

**1. What is the output?**

function outer(){ let x=10; return () => ++x; } const fn=outer(); console.log(fn(),fn());

Hide answer

Answer

**11 12**

Both calls access the same retained variable.

**2. What is the output?**

function outer(){ let x=10; return () => console.log(x); } const fn=outer(); fn();

Hide answer

Answer

**10**

The returned function retains access to x.

**3. What is the output?**

function create(){ let x=0; return { inc(){x++}, get(){return x} }; } const a=create(); const b=create(); a.inc(); console.log(a.get(),b.get());

Hide answer

Answer

**1 0**

Each create() call creates an independent lexical environment.

**4. What is the output?**

let x=1; function outer(){ return () => console.log(x); } const fn=outer(); x=5; fn();

Hide answer

Answer

**5**

The closure accesses the live binding of the outer variable.

**5. What is the output?**

for(var i=0;i<3;i++){ setTimeout(()=>console.log(i),0); }

Hide answer

Answer

**3 3 3**

All callbacks access the same function-scoped i.

**6. What is the output?**

function outer(){ let x=1; return function(){ x+=2; return x; }; } const fn=outer(); console.log(fn(),fn());

Hide answer

Answer

**3 5**

The same retained x is updated on each invocation.

## **9. Senior-level scenario questions**

1. How would you implement a private counter without using global variables?
2. Why does a React event handler sometimes read stale state?
3. How would you implement debounce using closures?
4. How would you implement a memoization utility?
5. What happens when multiple closures share the same variable?
6. How can closures contribute to memory leaks?
7. How do closures work inside event listeners?
8. How would you implement a once-only function using a closure?
9. How would you implement a rate limiter using closures?
10. What is the difference between a closure and a module?

**Final interview definition to remember:**

> A closure is a function together with its lexical environment. It allows the function to retain access to variables from its outer scope even after that outer function has completed execution. Closures are useful for data privacy, state management, callbacks, memoization, debouncing and React hooks.

# **10 Senior JavaScript Closure Scenarios — Practical Implementations**

These questions test whether you understand closures beyond definitions. For each one, focus on implementation, execution flow, edge cases and real-world usage.

## **1. How would you implement a private counter without using global variables?**

**Solution: Use a closure to maintain private state.**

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

    getValue() {
      return count;
    },

    reset() {
      count = initialValue;
    },
  };
}

const counter = createCounter(10);

console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.decrement()); // 11
console.log(counter.getValue()); // 11

console.log(counter.count); // undefined
```

**How it works:**

1. `createCounter()` creates the private variable.
2. Returned methods close over `count`.
3. External code cannot directly access `count`.
4. Methods can read and modify it.

**Senior follow-up: What if you create two counters?**

```javascript
const counter1 = createCounter(0);
const counter2 = createCounter(100);

counter1.increment();

console.log(counter1.getValue()); // 1
console.log(counter2.getValue()); // 100
```

Each invocation has an independent closure.

## **2. Why does a React event handler sometimes read stale state?**

**Answer:** A React function component creates new closures during each render. An asynchronous callback can retain values from an earlier render.

Example:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      console.log(count);
    }, 2000);
  }

  return (
    <>
      <p>{count}</p>

      <button onClick={handleClick}>Log count</button>

      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </>
  );
}
```

Scenario:

```plaintext
Initial count = 0

Click Log count
Click Increment
Click Increment

UI count = 2

Timeout logs = 0
```

Why? The timeout callback captured `count = 0` from the render in which it was created.

### **Solution A: Use functional state updates**

When the next state depends on the previous state:

```javascript
setCount((previous) => previous + 1);
```

This solves stale state in the update itself.

### **Solution B: Use useRef for the latest value**

```javascript
import { useEffect, useRef, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  function handleClick() {
    setTimeout(() => {
      console.log(countRef.current);
    }, 2000);
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={handleClick}>Log count</button>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </>
  );
}
```

The ref provides access to the latest committed value after the effect updates it.

**Senior follow-up:** When should you use `useRef` instead of `useState`?

- `useState`: When changing a value should trigger rendering.
- `useRef`: When you need to retain a mutable value without triggering rendering.

## **3. How would you implement debounce using closures?**

**Answer:** Store the timer ID inside the closure so that multiple calls can access and reset the same timer.

```javascript
function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    const context = this;

    timer = setTimeout(() => {
      callback.apply(context, args);
    }, delay);
  };
}
```

Usage:

```javascript
const search = debounce((value) => {
  console.log("API call:", value);
}, 500);

search("R");
search("Re");
search("Rea");
search("React");
```

Only the last call executes after 500ms of inactivity.

**Execution flow:**

```plaintext
Call 1 → Start timer
Call 2 → Clear timer 1, start timer 2
Call 3 → Clear timer 2, start timer 3
Call 4 → Clear timer 3, start timer 4
Wait 500ms
Call callback
```

### **Advanced: Debounce with cancel and flush**

```javascript
function debounce(fn, delay) {
  let timer;
  let lastArgs;
  let lastThis;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      timer = null;
      fn.apply(lastThis, lastArgs);
      lastArgs = lastThis = undefined;
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = null;
    lastArgs = lastThis = undefined;
  };

  debounced.flush = () => {
    if (timer === undefined || timer === null) return;

    clearTimeout(timer);
    timer = null;

    const args = lastArgs;
    const context = lastThis;

    lastArgs = lastThis = undefined;

    return fn.apply(context, args);
  };

  return debounced;
}
```

Use cases:

- Search autocomplete.
- Window resize.
- Form validation.
- Search filters.

## **4. How would you implement a memoization utility?**

**Answer:** Use a closure to retain a cache between function calls.

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    if (cache.has(args[0])) {
      console.log("Cache hit");
      return cache.get(args[0]);
    }

    console.log("Calculating");

    const result = fn.apply(this, args);

    cache.set(args[0], result);

    return result;
  };
}
```

Usage:

```javascript
function square(n) {
  return n * n;
}

const memoizedSquare = memoize(square);

console.log(memoizedSquare(5)); // Calculates: 25
console.log(memoizedSquare(5)); // Cache hit: 25
console.log(memoizedSquare(6)); // Calculates: 36
```

### **Advanced: Support multiple arguments**

The previous version only uses the first argument as its cache key.

For primitive arguments, a nested Map is a safer general approach than stringifying arguments:

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    let current = cache;

    for (const arg of args) {
      if (!current.has(arg)) {
        current.set(arg, new Map());
      }

      current = current.get(arg);
    }

    if (current.has("result")) {
      return current.get("result");
    }

    const result = fn.apply(this, args);

    current.set("result", result);

    return result;
  };
}
```

This handles multiple arguments using Map key identity.

**Senior considerations:**

- Cache invalidation.
- Memory growth.
- Object identity.
- Async results and rejected promises.
- Whether function arguments affect the result.
- Whether `this` affects the result.

## **5. What happens when multiple closures share the same variable?**

**Answer:** They share the same lexical binding, not separate copies.

```javascript
function createActions() {
  let count = 0;

  function increment() {
    count++;
  }

  function decrement() {
    count--;
  }

  function getCount() {
    return count;
  }

  return {
    increment,
    decrement,
    getCount,
  };
}

const actions = createActions();

actions.increment();
actions.increment();
actions.decrement();

console.log(actions.getCount()); // 1
```

Both `increment` and `decrement` access the same `count`.

Compare this with two separate invocations:

```javascript
const first = createActions();
const second = createActions();

first.increment();

console.log(first.getCount()); // 1
console.log(second.getCount()); // 0
```

**Interview takeaway:** Closures created within the same lexical environment can share state. Separate outer-function invocations create separate environments.

## **6. How can closures contribute to memory leaks?**

**Answer:** Closures can keep objects reachable longer than necessary.

A closure itself is not a memory leak. The problem occurs when something retains a reference to a function that retains a large object.

Example:

```javascript
function initialize() {
  const largeData = new Array(1000000).fill("data");

  window.addEventListener("resize", function () {
    console.log(largeData.length);
  });
}

initialize();
```

The global event listener retains the callback, which references `largeData`.

If the listener is no longer needed but isn't removed, the data may remain reachable.

### **Better implementation**

```javascript
function initialize() {
  const largeData = new Array(1000000).fill("data");

  function handleResize() {
    console.log(largeData.length);
  }

  window.addEventListener("resize", handleResize);

  return function cleanup() {
    window.removeEventListener("resize", handleResize);
  };
}

const cleanup = initialize();

// When the functionality is no longer needed:
cleanup();
```

### **React example**

```javascript
import { useEffect } from "react";

function ResizeTracker() {
  useEffect(() => {
    function handleResize() {
      console.log(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return null;
}
```

**Senior debugging tools:**

- Chrome DevTools Memory panel.
- Heap snapshots.
- Allocation timelines.
- Detached DOM tree inspection.
- Event listener inspection.

## **7. How do closures work inside event listeners?**

A callback can access variables from the scope in which it was created.

```javascript
function setupButton() {
  let count = 0;

  const button = document.querySelector("#increment");

  function handleClick() {
    count++;

    console.log(count);
  }

  button.addEventListener("click", handleClick);

  return function cleanup() {
    button.removeEventListener("click", handleClick);
  };
}

const cleanup = setupButton();
```

Clicking the button:

```plaintext
First click  → 1
Second click → 2
Third click  → 3
```

The event handler retains access to `count`.

### **Important: Closure and&#x20;**`this`**&#x20;are different**

```javascript
const button = document.querySelector("button");

const user = {
  name: "Alex",

  attach() {
    button.addEventListener("click", () => {
      console.log(this.name);
    });
  },
};

user.attach();
```

Output:

```plaintext
Alex
```

The arrow function inherits `this` from `attach()`.

A regular function listener behaves differently:

```javascript
button.addEventListener("click", function () {
  console.log(this); // button element
});
```

The callback's closure provides lexical variable access, while its `this` follows the callback invocation rules.

## **8. How would you implement a once-only function using a closure?**

**Answer:** Maintain a private boolean flag.

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) {
      return result;
    }

    called = true;

    result = fn.apply(this, args);

    return result;
  };
}
```

Usage:

```javascript
const initialize = once(() => {
  console.log("Initialized");

  return "Success";
});

console.log(initialize()); // Initialized, Success
console.log(initialize()); // Success
console.log(initialize()); // Success
```

The original function executes only once.

### **Senior follow-up: What if the function throws?**

In this implementation, `called` becomes true before the function executes. Therefore, if it throws, subsequent calls won't retry.

If you want retry-on-failure behavior:

```javascript
function onceRetryOnError(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) return result;

    const value = fn.apply(this, args);

    result = value;
    called = true;

    return result;
  };
}
```

This also works with synchronous errors, but asynchronous functions require special handling if a rejected Promise should allow retry.

## **9. How would you implement a rate limiter using closures?**

**Answer:** Store the timestamp of the last permitted execution inside a closure.

### **A. Simple rate limiter**

Allow a function to execute once every specified interval.

```javascript
function rateLimit(fn, interval) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution < interval) {
      return;
    }

    lastExecution = now;

    return fn.apply(this, args);
  };
}
```

Usage:

```javascript
const save = rateLimit(() => {
  console.log("Saving...");
}, 2000);

save();
save();
save();
```

Only the first call executes immediately. Further calls within two seconds are ignored.

### **B. Rate limiter with a leading and trailing execution**

If you want the latest call to execute after the interval, use a throttle-style implementation.

```javascript
function throttle(fn, interval) {
  let lastExecution = 0;
  let timer = null;
  let lastArgs;
  let lastThis;

  return function (...args) {
    const now = Date.now();
    const remaining = interval - (now - lastExecution);

    lastArgs = args;
    lastThis = this;

    if (remaining <= 0) {
      clearTimeout(timer);
      timer = null;
      lastExecution = now;

      fn.apply(lastThis, lastArgs);
      lastArgs = lastThis = undefined;
    } else if (!timer) {
      timer = setTimeout(() => {
        timer = null;
        lastExecution = Date.now();

        fn.apply(lastThis, lastArgs);
        lastArgs = lastThis = undefined;
      }, remaining);
    }
  };
}
```

**Important distinction:**

| Debounce                   | Throttle                        |
| -------------------------- | ------------------------------- |
| Executes after inactivity  | Limits execution frequency      |
| Resets timer on every call | Maintains an execution interval |
| Useful for search          | Useful for scroll/resize        |

For production API rate limiting, a closure-based in-memory limiter is not enough across multiple Node.js instances. Use a shared store such as Redis and an appropriate algorithm, such as token bucket or sliding window.

## **10. What is the difference between a closure and a module?**

Both can help encapsulate data, but they solve different organizational problems.

| Closure                                     | Module                                                     |
| ------------------------------------------- | ---------------------------------------------------------- |
| Function plus lexical environment           | Reusable unit of code                                      |
| Retains access to outer variables           | Can expose selected exports                                |
| Often used for private state                | Organizes code and dependencies                            |
| Can be created dynamically                  | Usually defined as a file/package                          |
| Each factory call can create separate state | Module-level state is typically shared per module instance |

### **Closure example**

```javascript
function createUser(name) {
  let privateName = name;

  return {
    getName() {
      return privateName;
    },
  };
}

const user = createUser("Alex");

console.log(user.getName()); // Alex
```

### **ES module example**

`counter.js`

```javascript
let count = 0;

export function increment() {
  return ++count;
}

export function getCount() {
  return count;
}
```

`app.js`

```javascript
import { increment, getCount } from "./counter.js";

increment();
increment();

console.log(getCount()); // 2
```

The module's exported functions retain access to its module-level lexical bindings.

**Senior takeaway:** Modules organize and expose code across files; closures retain access to lexical state. Modules can use closures internally.

# **11. Quick revision — all 10 concepts**

| Scenario          | Main concept                         |
| ----------------- | ------------------------------------ |
| Private counter   | Closure + encapsulation              |
| React stale state | Render-specific closures             |
| Debounce          | Persistent timer variable            |
| Memoization       | Closure + cache                      |
| Shared closures   | Shared lexical binding               |
| Memory leaks      | Retained references                  |
| Event listeners   | Callback + lexical environment       |
| Once function     | Private boolean flag                 |
| Rate limiter      | Persistent timestamp                 |
| Closure vs module | State retention vs code organization |

# **12. Test yourself — senior-level coding questions**

**Coding practice**

0/6 completed

**1. Implement a function that can only execute once, even if called 100 times.**

Hint: Use a private boolean variable.

**2. Implement a counter with increment, decrement, reset and getValue methods.**

Hint: Return an object whose methods share a private variable.

**3. Implement debounce with cancel() and flush().**

Hint: Keep timer and latest arguments in the closure.

**4. Implement memoize() that supports multiple primitive arguments.**

Hint: Use nested Maps or a carefully designed cache key.

**5. Implement a function that allows only 3 calls within a 5-second window.**

Hint: Think sliding window, not just a single timestamp.

**6. Create two independent bank account instances using a factory function.**

Hint: Each factory call should create separate private state.

Reset progress

**My recommendation for senior interviews:** Master questions 2, 3, 4, 6 and 9 especially. They connect closure fundamentals to React rendering, asynchronous JavaScript, memory management, caching and backend scalability.

# **JavaScript Closure Coding Challenges — All 6 Solutions**

Here are the complete implementations with explanations, edge cases and complexity.

Your previous practice checklist is reset.&#x20;

Progress reset

## **1. Implement a function that executes only once**

**Concept:** Closure + private boolean variable.

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) {
      return result;
    }

    called = true;
    result = fn.apply(this, args);

    return result;
  };
}

// Usage
const initialize = once(() => {
  console.log("Initialized");
  return "Success";
});

console.log(initialize()); // Initialized, Success
console.log(initialize()); // Success
console.log(initialize()); // Success
```

**How it works:**

- `called` is private.
- First call executes the original function.
- Subsequent calls return the cached result.
- All calls share the same closure.

**Edge case:** If `fn` throws, this implementation considers it already called. If you want retry-on-error behavior, set `called = true` only after successful execution.

**Complexity:** O(1) per call, excluding the original function.

## **2. Implement a private counter**

**Concept:** Multiple methods sharing one closure variable.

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

    getValue() {
      return count;
    },
  };
}

// Usage
const counter = createCounter(10);

console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.decrement()); // 11
console.log(counter.getValue()); // 11
console.log(counter.reset()); // 10
```

**Important interview question:** Are multiple counters independent?

```javascript
const counter1 = createCounter(0);
const counter2 = createCounter(100);

counter1.increment();

console.log(counter1.getValue()); // 1
console.log(counter2.getValue()); // 100
```

Yes. Every invocation creates a separate lexical environment.

**Complexity:** O(1) per operation.

## **3. Implement debounce with cancel() and flush()**

**Concept:** Closure + timer + latest arguments.

```javascript
function debounce(fn, delay) {
  let timer = null;
  let lastArgs;
  let lastThis;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      timer = null;

      fn.apply(lastThis, lastArgs);

      lastArgs = undefined;
      lastThis = undefined;
    }, delay);
  }

  debounced.cancel = function () {
    clearTimeout(timer);

    timer = null;
    lastArgs = undefined;
    lastThis = undefined;
  };

  debounced.flush = function () {
    if (timer === null) {
      return;
    }

    clearTimeout(timer);
    timer = null;

    const args = lastArgs;
    const context = lastThis;

    lastArgs = undefined;
    lastThis = undefined;

    return fn.apply(context, args);
  };

  return debounced;
}
```

**Usage:**

```javascript
const search = debounce((value) => {
  console.log("Searching:", value);
}, 1000);

search("React");
search("React hooks");
search("React interview");

// Execute immediately with latest arguments:
search.flush();

// Cancel pending execution:
search.cancel();
```

| Method            | Behavior                              |
| ----------------- | ------------------------------------- |
| `search()`        | Resets the timer                      |
| `search.cancel()` | Cancels pending execution             |
| `search.flush()`  | Executes pending callback immediately |

**Important edge cases:**

- Multiple calls: only the latest arguments are used.
- `flush()` without pending work: does nothing.
- `cancel()` prevents pending execution.
- The callback's `this` context is preserved.

**Complexity:** O(1) per invocation, excluding the callback.

## **4. Implement memoization supporting multiple primitive arguments**

**Concept:** Closure + nested Maps.

A nested Map avoids many problems associated with using `JSON.stringify(args)` as a cache key.

```javascript
function memoize(fn) {
  const cache = new Map();
  const RESULT = Symbol("result");

  return function (...args) {
    let current = cache;

    // Traverse the cache using each argument
    for (const arg of args) {
      if (!current.has(arg)) {
        current.set(arg, new Map());
      }

      current = current.get(arg);
    }

    // Check whether a result exists
    if (current.has(RESULT)) {
      console.log("Cache hit");
      return current.get(RESULT);
    }

    console.log("Calculating");

    const result = fn.apply(this, args);

    current.set(RESULT, result);

    return result;
  };
}
```

**Usage:**

```javascript
function add(a, b) {
  return a + b;
}

const memoizedAdd = memoize(add);

console.log(memoizedAdd(10, 20)); // Calculates: 30
console.log(memoizedAdd(10, 20)); // Cache hit: 30
console.log(memoizedAdd(20, 30)); // Calculates: 50
console.log(memoizedAdd(10, 30)); // Calculates: 40
```

The nested Map supports:

- Multiple arguments.
- Different argument types.
- `undefined`, `null` and `NaN`.
- Object identity if object arguments are used.

**Senior-level edge cases:**

1. Cache invalidation.
2. Unbounded cache growth.
3. Whether the result depends on `this`.
4. Async functions and rejected Promises.
5. Mutable object arguments.

This implementation assumes the function produces a reusable result for the same arguments. It does not distinguish different `this` contexts.

**Complexity:** O(k) cache lookup, where k is the number of arguments.

## **5. Allow only 3 calls within a 5-second sliding window**

**Concept:** Closure + timestamp queue.

This is different from a simple throttle. We need to track the timestamps of recent successful calls.

```javascript
function rateLimit(fn, limit, interval) {
  const timestamps = [];

  return function (...args) {
    const now = Date.now();

    // Remove calls outside the current window
    while (timestamps.length > 0 && now - timestamps[0] >= interval) {
      timestamps.shift();
    }

    // Reject if limit is reached
    if (timestamps.length >= limit) {
      return {
        allowed: false,
        message: "Rate limit exceeded",
      };
    }

    // Record permitted call
    timestamps.push(now);

    return {
      allowed: true,
      result: fn.apply(this, args),
    };
  };
}
```

**Usage:**

```javascript
const apiCall = rateLimit(() => "API executed", 3, 5000);

console.log(apiCall());
console.log(apiCall());
console.log(apiCall());

console.log(apiCall());
// Rate limit exceeded
```

**Sliding-window example**

Limit: 3 calls per 5 seconds

1. **Call 1 — 0 seconds**

   Allowed

2. **Call 2 — 1 second**

   Allowed

3. **Call 3 — 2 seconds**

   Allowed

4. **Call 4 — 3 seconds**

   Rejected

5. **Call 5 — 5 seconds**

   Allowed

   The call at 0 seconds has expired from the window.

**Why sliding window?**

At every call, we remove timestamps outside the latest five-second window.

The function only executes when fewer than three valid timestamps remain.

**Complexity:** O(1) amortized per call with a queue implemented using a head index; this simple array implementation can require O(n) for `shift()`.

**Senior follow-up:** Is this suitable for distributed Node.js servers?

No. Each server would have its own timestamps. Use Redis or another shared store for a distributed rate limiter.

## **6. Create independent bank account instances**

**Concept:** Factory function + private closure state.

```javascript
function createBankAccount(initialBalance = 0) {
  if (initialBalance < 0) {
    throw new Error("Initial balance cannot be negative");
  }

  let balance = initialBalance;

  return {
    deposit(amount) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error("Invalid deposit amount");
      }

      balance += amount;

      return balance;
    },

    withdraw(amount) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error("Invalid withdrawal amount");
      }

      if (amount > balance) {
        throw new Error("Insufficient balance");
      }

      balance -= amount;

      return balance;
    },

    getBalance() {
      return balance;
    },
  };
}
```

**Usage:**

```javascript
const account1 = createBankAccount(1000);
const account2 = createBankAccount(5000);

account1.deposit(500);
account1.withdraw(200);

console.log(account1.getBalance()); // 1300
console.log(account2.getBalance()); // 5000

console.log(account1.balance); // undefined
```

Each account maintains its own private balance.

**Senior-level considerations:**

- Validate all input.
- Handle floating-point precision for monetary amounts. Prefer integer minor units, such as paise, or a suitable decimal library.
- Prevent unauthorized access through a proper application-level authorization layer.
- For real banking systems, use transactional database operations; in-memory closures aren't persistent or concurrency-safe.

# **Final interview revision**

| No. | Problem       | Closure variable    |
| --- | ------------- | ------------------- |
| 1   | Once function | `called`, `result`  |
| 2   | Counter       | `count`             |
| 3   | Debounce      | `timer`, `lastArgs` |
| 4   | Memoization   | `cache`             |
| 5   | Rate limiter  | `timestamps`        |
| 6   | Bank account  | `balance`           |

## **What should you remember?**

All six problems use the same underlying pattern:

```javascript
function outer() {
  let privateVariable = "some state";

  return function inner() {
    // Access and update privateVariable
  };
}
```

The outer function creates private state. The returned function retains access to that state through a closure.

**This is one of the most reusable patterns in JavaScript interviews.**
