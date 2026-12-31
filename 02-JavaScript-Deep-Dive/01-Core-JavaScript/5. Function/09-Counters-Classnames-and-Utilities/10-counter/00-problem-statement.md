### Task Overview

We need to create a `counter` function that behaves differently based on the context:

1. **Counter Object with Methods**: A counter object should be created that can be incremented or decremented with specific methods, and the current value should be retrievable.
2. **Counter with a Closure**: Another version uses closures to keep the state of the counter private.
3. **Counter with Read-Only Property**: A version that increments a counter each time it's accessed, but does not allow direct modification of the counter.
4. **Counter with Increment and Reset**: A counter that increments and resets, based on given instructions.

### 1. **Counter Object with Methods**

This creates a counter object with methods to increment, decrement, and get the value.

```javascript
function Counter() {
  let count = 0;

  return {
    get() {
      return count;
    },
    increment() {
      count++;
    },
    decrement() {
      count--;
    },
  };
}

// Example usage:
const counter = Counter();

console.log(counter.get()); // 0
counter.increment();
console.log(counter.get()); // 1
counter.decrement();
console.log(counter.get()); // 0
```

### 2. **Counter with Closure**

This version creates a closure where the counter's state is private, and the `modify` function handles incrementing or decrementing the count.

```javascript
function counter() {
  let count = 0;

  function increment() {
    count++;
  }

  function decrement() {
    count--;
  }

  function modify(val) {
    if (val === "1") increment();
    else if (val === "0") decrement();
    return count;
  }

  return modify;
}

const closure = counter();
console.log(closure("1")); // Increment and returns 1
console.log(closure("0")); // Decrement and returns 0
```

### 3. **Counter with Read-Only Property**

This version returns an object where the `count` property increments automatically each time it's accessed. The value can't be modified directly.

```javascript
function createCounter() {
  let count = 0;

  return {
    get count() {
      return count++;
    }
  };
}

// Example usage:
const counter = createCounter();
console.log(counter.count); // 0
console.log(counter.count); // 1
console.log(counter.count); // 2
counter.count = 100; // This won't change the value
console.log(counter.count); // 3
```

### 4. **Counter with Increment, Decrement, and Reset**

This version allows incrementing, decrementing, and resetting the counter to its initial value.

```javascript
var createCounter = function(init) {
  let cnt = init;
  return {
    increment: () => cnt += 1,
    decrement: () => cnt -= 1,
    reset: () => cnt = init,
    get: () => cnt
  };
};

// Example usage:
const counter = createCounter(5);
console.log(counter.get()); // 5
console.log(counter.increment()); // 6
console.log(counter.reset()); // 5
console.log(counter.decrement()); // 4
```

### Summary of Solutions

- **Counter Object**: Use methods like `get`, `increment`, and `decrement` to control the count.
- **Counter with Closure**: A closure maintains the counter's state privately, and external functions interact with it.
- **Counter with Read-Only Property**: The `count` property increments automatically on each access.
- **Counter with Increment, Decrement, and Reset**: This implementation includes all three actions — `increment`, `decrement`, and `reset`.

These are all valid approaches depending on how you want the counter to behave and whether you need to maintain encapsulation, control access, or expose the counter directly.

/******************/

# Function Call Counter (JavaScript Interview)

A **Function Call Counter** is a common interview problem that tests:

- Closures
- Higher-Order Functions
- Function Wrappers (Decorators)
- Proxies
- JavaScript Function Objects

Common approaches include using a counter variable, wrapper functions, closures, or ES6 Proxy objects. [\[geeksforgeeks.org\]](https://www.geeksforgeeks.org/javascript/how-to-find-out-how-many-times-a-function-is-called-with-javascript/), [\[xjavascript.com\]](https://www.xjavascript.com/blog/how-do-i-find-out-how-many-times-a-function-is-called-with-javascript-jquery/)

***

# Problem Statement

Implement:

```js
const fn = createCounter(myFunction);

fn();
fn();
fn();

console.log(fn.getCount());
```

Output:

```text
3
```

***

# Solution 1: Closure-Based Counter (Most Common)

```js
function createCounter(fn) {
  let count = 0;

  function wrapper(...args) {
    count++;

    return fn(...args);
  }

  wrapper.getCount = () => count;

  return wrapper;
}
```

### Usage

```js
function greet(name) {
  console.log(
    `Hello ${name}`
  );
}

const countedGreet =
  createCounter(greet);

countedGreet("Sudhir");
countedGreet("John");
countedGreet("Mike");

console.log(
  countedGreet.getCount()
);
```

Output:

```text
Hello Sudhir
Hello John
Hello Mike

3
```

This uses a closure to keep a private counter while forwarding calls to the original function. [\[stackoverflow.com\]](https://stackoverflow.com/questions/7243101/function-count-calls), [\[github.com\]](https://github.com/javascript-tutorial/en.javascript.info/blob/master/1-js/06-advanced-functions/09-call-apply-decorators/article.md)

***

# Solution 2: Return Call Count Every Time

```js
function createCounter() {
  let count = 0;

  return function () {
    return ++count;
  };
}
```

Usage:

```js
const counter =
  createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

Output:

```js
1
2
3
```

***

# Solution 3: Function Property

JavaScript functions are objects, so they can store state.

```js
function greet() {
  greet.count =
    (greet.count || 0) + 1;

  console.log("Hello");
}
```

Usage:

```js
greet();
greet();
greet();

console.log(
  greet.count
);
```

Output:

```text
3
```

Function-object counters are another frequently used technique. [\[stackoverflow.com\]](https://stackoverflow.com/questions/31740692/count-functions-calls-with-javascript), [\[stackoverflow.com\]](https://stackoverflow.com/questions/7243101/function-count-calls)

***

# Solution 4: Proxy Based (Senior Level)

```js
function greet(name) {
  console.log(
    `Hello ${name}`
  );
}

let count = 0;

const trackedGreet =
  new Proxy(greet, {
    apply(
      target,
      thisArg,
      args
    ) {
      count++;

      console.log(
        "Call:",
        count
      );

      return Reflect.apply(
        target,
        thisArg,
        args
      );
    },
  });
```

Usage:

```js
trackedGreet("Sudhir");
trackedGreet("John");
trackedGreet("Mike");
```

Output:

```text
Call: 1
Hello Sudhir

Call: 2
Hello John

Call: 3
Hello Mike
```

Using a Proxy allows interception of function calls without modifying the original function. [\[geeksforgeeks.org\]](https://www.geeksforgeeks.org/javascript/how-to-find-out-how-many-times-a-function-is-called-with-javascript/), [\[xjavascript.com\]](https://www.xjavascript.com/blog/how-do-i-find-out-how-many-times-a-function-is-called-with-javascript-jquery/)

***

# React Hook Version

```tsx
import { useRef } from "react";

function useCallCounter() {
  const countRef =
    useRef(0);

  const increment =
    () => {
      countRef.current++;
    };

  return {
    increment,
    getCount: () =>
      countRef.current,
  };
}
```

Usage:

```tsx
const {
  increment,
  getCount,
} = useCallCounter();

increment();
increment();

console.log(
  getCount()
);
```

***

# TypeScript Version

```ts
function createCounter<T>(
  fn: (...args: any[]) => T
) {
  let count = 0;

  const wrapper = (
    ...args: any[]
  ): T => {
    count++;

    return fn(...args);
  };

  wrapper.getCount =
    (): number => count;

  return wrapper;
}
```

***

# Follow-Up Interview Question

### Count Calls Per Argument

```js
counter("A");
counter("A");
counter("B");
```

Output:

```js
{
  A: 2,
  B: 1
}
```

```js
function trackCalls(fn) {
  const calls =
    new Map();

  return function (
    arg
  ) {
    calls.set(
      arg,
      (calls.get(arg) ||
        0) + 1
    );

    console.log(
      calls
    );

    return fn(arg);
  };
}
```

***

# Complexity

### Per Function Call

```text
Time:  O(1)

Space: O(1)
```

***

# Senior Interview Answer

> The cleanest solution is to create a higher-order function that wraps the original function and stores a private counter inside a closure. Every invocation increments the counter before forwarding the call. This keeps counting logic separate from business logic and follows the decorator pattern. [\[github.com\]](https://github.com/javascript-tutorial/en.javascript.info/blob/master/1-js/06-advanced-functions/09-call-apply-decorators/article.md), [\[geeksforgeeks.org\]](https://www.geeksforgeeks.org/javascript/how-to-find-out-how-many-times-a-function-is-called-with-javascript/)

**************************

# `counter.md`** – JavaScript Counter Patterns Explained**

Your notes cover several important JavaScript interview concepts:

1. Closures and private state.
2. Factory functions and object methods.
3. Getters and property descriptors.
4. Higher-order functions and decorators.
5. Function properties.
6. Proxies and function interception.
7. React `useRef`.
8. TypeScript generics.
9. Tracking function calls by argument.

The examples are mostly correct, but a few need improvements, particularly around `this`, read-only properties, React re-rendering, and preserving the original function's behavior.

## **1. Counter object with methods**

```javascript
function Counter() {
  let count = 0;

  return {
    get() {
      return count;
    },
    increment() {
      count++;
    },
    decrement() {
      count--;
    }
  };
}

const counter = Counter();

console.log(counter.get()); // 0

counter.increment();
console.log(counter.get()); // 1

counter.decrement();
console.log(counter.get()); // 0
```

### **Explanation**

- `count` is a local variable.
- The returned methods retain access to `count` through closures.
- External code cannot directly access or modify `count`.
- Each invocation of `Counter()` creates an independent counter.

**Important:** This is a factory function, not necessarily a constructor. You can call it without `new`.

For example:

```javascript
const counter1 = Counter();
const counter2 = Counter();

counter1.increment();

console.log(counter1.get()); // 1
console.log(counter2.get()); // 0
```

This demonstrates independent closure environments.

## **2. Counter using a closure and modify function**

```javascript
function counter() {
  let count = 0;

  function increment() {
    count++;
  }

  function decrement() {
    count--;
  }

  function modify(val) {
    if (val === "1") {
      increment();
    } else if (val === "0") {
      decrement();
    }

    return count;
  }

  return modify;
}

const closure = counter();

console.log(closure("1")); // 1
console.log(closure("0")); // 0
```

### **What is happening?**

The outer function returns the inner `modify` function.

Even after `counter()` finishes execution, `modify()` remembers the `count` variable.

This is a practical example of a closure.

### **Suggested improvement**

Using `"1"` and `"0"` as commands is less readable. Prefer explicit commands:

```javascript
function createCounter() {
  let count = 0;

  return function modify(action) {
    switch (action) {
      case "increment":
        count++;
        break;

      case "decrement":
        count--;
        break;

      default:
        throw new Error("Invalid counter action");
    }

    return count;
  };
}

const counter = createCounter();

console.log(counter("increment")); // 1
console.log(counter("increment")); // 2
console.log(counter("decrement")); // 1
```

This is easier to extend with additional operations.

## **3. Counter with a getter property**

Your example:

```javascript
function createCounter() {
  let count = 0;

  return {
    get count() {
      return count++;
    }
  };
}

const counter = createCounter();

console.log(counter.count); // 0
console.log(counter.count); // 1
console.log(counter.count); // 2
```

### **Important concept: Getter**

A getter allows a function to execute when a property is accessed.

Instead of:

```javascript
counter.count();
```

You can write:

```javascript
counter.count;
```

The getter executes automatically.

### **Important correction: Is the property really read-only?**

Your example has no setter, so direct assignment does not invoke a setter.

However, behavior depends on strict mode:

```javascript
"use strict";

counter.count = 100; // TypeError
```

Without strict mode, assignment to an accessor property with no setter is generally ignored.

Also, the getter itself changes the internal state because it uses `count++`.

This means reading the property is not a pure operation.

For a production API, I would usually prefer:

```javascript
function createCounter() {
  let count = 0;

  return {
    increment() {
      return ++count;
    },

    get count() {
      return count;
    }
  };
}
```

Here, reading the value does not modify it.

## **4. Counter with increment, decrement and reset**

This is a common interview question and closely resembles the previous `count()` problem.

```javascript
function createCounter(init) {
  let cnt = init;

  return {
    increment: () => ++cnt,
    decrement: () => --cnt,
    reset: () => (cnt = init),
    get: () => cnt
  };
}

const counter = createCounter(5);

console.log(counter.get());       // 5
console.log(counter.increment()); // 6
console.log(counter.reset());     // 5
console.log(counter.decrement()); // 4
```

### **How does it work?**

- `init` stores the initial value.
- `cnt` stores the current value.
- `increment()` increases the value and returns it.
- `decrement()` decreases the value and returns it.
- `reset()` restores the original value.
- `get()` reads the current value.

### **Important closure concept**

The returned arrow functions retain access to `cnt` and `init`.

Neither variable needs to be global or attached to the returned object.

### **Follow-up: What if the initial value is invalid?**

You can add input validation:

```javascript
function createCounter(init = 0) {
  if (!Number.isFinite(init)) {
    throw new TypeError("Initial value must be a finite number");
  }

  let count = init;

  return {
    increment() {
      return ++count;
    },

    decrement() {
      return --count;
    },

    reset() {
      count = init;
      return count;
    },

    get() {
      return count;
    }
  };
}
```

Notice that I used regular methods rather than arrow functions. This also avoids accidentally depending on the returned object's `this` value.

## **5. Function call counter – Higher-order function**

This is one of the most important interview problems in your notes.

### **Problem statement**

We have an existing function. We want to count how many times it is called without modifying its original implementation.

```javascript
function greet(name) {
  console.log(`Hello ${name}`);
}

const countedGreet = createCounter(greet);

countedGreet("Sudhir");
countedGreet("John");
countedGreet("Mike");

console.log(countedGreet.getCount()); // 3
```

### **Recommended implementation**

```javascript
function createCounter(fn) {
  let count = 0;

  function wrapper(...args) {
    count++;

    return Reflect.apply(fn, this, args);
  }

  wrapper.getCount = () => count;

  return wrapper;
}
```

### **Why use **`Reflect.apply()`**?**

Your original implementation was:

```javascript
return fn(...args);
```

This forwards arguments, but it does not preserve the original function's calling context.

Consider:

```javascript
const user = {
  name: "Sudhir",

  greet(message) {
    return `${message}, ${this.name}`;
  }
};

const countedGreet = createCounter(user.greet);

console.log(countedGreet("Hello"));
```

With `fn(...args)`, the original method does not receive `user` as its `this` value.

Instead, use:

```javascript
const countedGreet = createCounter(user.greet);

console.log(countedGreet.call(user, "Hello"));
// Hello, Sudhir
```

`Reflect.apply(fn, this, args)` forwards:

- The original function.
- The current `this` context.
- All arguments.

**Important:** Wrapping a method does not automatically bind it to its original object. If you need the original receiver, call the wrapper with `.call()`, `.apply()`, or `.bind()`.

### **Complete execution**

```javascript
function greet(name) {
  console.log(`Hello ${name}`);
}

const countedGreet = createCounter(greet);

countedGreet("Sudhir");
countedGreet("John");
countedGreet("Mike");

console.log(countedGreet.getCount()); // 3
```

Output:

```plaintext
Hello Sudhir
Hello John
Hello Mike
3
```

### **What happens if the original function throws an error?**

Because the count is incremented before calling `fn`, the attempted invocation is counted even if the original function throws.

```javascript
function test() {
  throw new Error("Something went wrong");
}

const countedTest = createCounter(test);

try {
  countedTest();
} catch (error) {
  console.log(error.message);
}

console.log(countedTest.getCount()); // 1
```

This counts invocation attempts, not successful executions.

If you want to count only successful synchronous executions, increment after the function returns.

For asynchronous functions, you must decide whether to count invocations, fulfilled promises, or completed calls.

## **6. Function property approach**

JavaScript functions are objects, so you can attach properties directly to them.

```javascript
function greet() {
  greet.count = (greet.count || 0) + 1;

  console.log("Hello");
}

greet();
greet();
greet();

console.log(greet.count); // 3
```

### **Advantages**

- Simple implementation.
- No separate wrapper function.
- Useful when you own the original function.

### **Disadvantages**

- The counter is publicly accessible.
- External code can modify or reset it.
- It couples the counting logic with the original function.
- Reusing the function in different contexts shares the same counter.

For example:

```javascript
greet.count = 100;

greet();

console.log(greet.count); // 101
```

For production code, a closure-based wrapper is usually better.

## **7. Proxy-based function counter**

A `Proxy` allows us to intercept operations on an existing object, including function calls.

```javascript
function greet(name) {
  console.log(`Hello ${name}`);
}

let count = 0;

const trackedGreet = new Proxy(greet, {
  apply(target, thisArg, args) {
    count++;

    console.log("Call:", count);

    return Reflect.apply(target, thisArg, args);
  }
});
```

Usage:

```javascript
trackedGreet("Sudhir");
trackedGreet("John");
trackedGreet("Mike");
```

Output:

```plaintext
Call: 1
Hello Sudhir
Call: 2
Hello John
Call: 3
Hello Mike
```

### **What is the **`apply`** trap?**

The `apply` trap intercepts a function invocation.

Its parameters are:

| Parameter | Meaning                            |
| --------- | ---------------------------------- |
| `target`  | Original function                  |
| `thisArg` | Context used for the function call |
| `args`    | Arguments passed to the function   |

### **Why use **`Reflect.apply()`**?**

It forwards the invocation while preserving the original `this` value and arguments.

### **Proxy vs closure wrapper**

| Feature                    | Closure wrapper      | Proxy                     |
| -------------------------- | -------------------- | ------------------------- |
| Counts function calls      | Yes                  | Yes                       |
| Private counter            | Yes                  | Yes, if stored in closure |
| Preserves `this`           | With `Reflect.apply` | With `Reflect.apply`      |
| Intercepts property access | No                   | Yes, with `get` trap      |
| Intercepts construction    | Not automatically    | With `construct` trap     |
| Complexity                 | Lower                | Higher                    |

**Senior interview point:** The `apply` trap only intercepts function calls. If the original function is also used with `new`, construction is a separate operation and requires a `construct` trap to intercept.

## **8. React hook version using **`useRef`

Your original example:

```typescript
import { useRef } from "react";

function useCallCounter() {
  const countRef = useRef(0);

  const increment = () => {
    countRef.current++;
  };

  return {
    increment,
    getCount: () => countRef.current
  };
}
```

This is valid as a custom hook.

### **Important: Why useRef instead of useState?**

`useRef` stores a value between renders without triggering a re-render when the value changes.

For example:

```typescript
import { useRef } from "react";

function CounterComponent() {
  const countRef = useRef(0);

  const handleClick = () => {
    countRef.current++;
    console.log(countRef.current);
  };

  return (
    <button onClick={handleClick}>
      Increment
    </button>
  );
}
```

The counter increases, but React does not automatically update the UI with the new value.

If you want the counter displayed on the screen, use `useState`:

```typescript
import { useState } from "react";

function CounterComponent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>

      <button onClick={() => setCount(prev => prev + 1)}>
        Increment
      </button>
    </div>
  );
}
```

**Interview takeaway:**

- `useRef`: Store mutable values without triggering rendering.
- `useState`: Store values that should trigger rendering when updated.

## **9. TypeScript version – Generic function counter**

Your original TypeScript solution uses `any[]`. It works, but we can improve the typing to preserve the original function's parameter and return types.

```typescript
function createCounter<T extends (...args: any[]) => any>(fn: T) {
  let count = 0;

  function wrapper(
    this: ThisParameterType<T>,
    ...args: Parameters<T>
  ): ReturnType<T> {
    count++;

    return Reflect.apply(fn, this, args);
  }

  return Object.assign(wrapper, {
    getCount: (): number => count
  });
}
```

### **Example**

```typescript
function add(a: number, b: number): number {
  return a + b;
}

const countedAdd = createCounter(add);

console.log(countedAdd(10, 20)); // 30
console.log(countedAdd(5, 10));  // 15

console.log(countedAdd.getCount()); // 2
```

### **TypeScript concepts involved**

| Type                   | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `T`                    | Represents the original function type       |
| `Parameters<T>`        | Extracts the function's parameter types     |
| `ReturnType<T>`        | Extracts the function's return type         |
| `ThisParameterType<T>` | Extracts the explicit `this` parameter type |
| `Object.assign()`      | Attaches `getCount()` to the wrapper        |

Note: This preserves the parameter and return types, but it does not preserve every property of the original function, such as its overload signatures or custom properties.

## **10. Follow-up: Count calls per argument**

### **Problem**

Track how many times a function is called with each argument.

```javascript
counter("A");
counter("A");
counter("B");
counter("C");
counter("A");
```

Expected result:

```javascript
{
  A: 3,
  B: 1,
  C: 1
}
```

### **Implementation using Map**

```javascript
function trackCalls(fn) {
  const calls = new Map();

  function wrapper(arg) {
    calls.set(
      arg,
      (calls.get(arg) || 0) + 1
    );

    return Reflect.apply(fn, this, [arg]);
  }

  wrapper.getCounts = () => new Map(calls);

  return wrapper;
}
```

### **Usage**

```javascript
function greet(name) {
  return `Hello ${name}`;
}

const counter = trackCalls(greet);

counter("A");
counter("A");
counter("B");
counter("C");
counter("A");

console.log(Object.fromEntries(counter.getCounts()));
```

Output:

```javascript
{
  A: 3,
  B: 1,
  C: 1
}
```

### **Why use Map instead of an object?**

- Map supports keys of any type, including objects.
- Map does not have inherited property-name conflicts.
- Map provides convenient methods such as `get()`, `set()`, and `has()`.
- Map preserves insertion order.

**Important:** This example counts calls based on the first argument only. If you need to track combinations of multiple arguments, you need a different keying strategy, such as nested Maps or a carefully designed serialization scheme.

## **11. Important real-world applications**

These patterns are useful beyond interview questions.

| Application            | Counter use case                                         |
| ---------------------- | -------------------------------------------------------- |
| API monitoring         | Count how many times an API function is invoked          |
| Debugging              | Identify frequently called functions                     |
| Performance monitoring | Track invocation frequency                               |
| Retry mechanism        | Track retry attempts                                     |
| Rate limiting          | Limit requests within a time window                      |
| Analytics              | Track user interactions                                  |
| React                  | Track events without unnecessary renders                 |
| Logging                | Intercept function calls without changing business logic |

For example, in an API service:

```javascript
function trackApiCalls(apiFunction) {
  let count = 0;

  return {
    execute: async (...args) => {
      count++;

      console.log("API invocation:", count);

      return apiFunction(...args);
    },

    getCount: () => count
  };
}
```

This tracks invocation attempts, not successful API responses. In production, distinguish requests started, succeeded, failed, and retried.

## **12. Complexity analysis**

| Implementation     | Call time    | Additional space |
| ------------------ | ------------ | ---------------- |
| Closure counter    | O(1)         | O(1)             |
| Object methods     | O(1)         | O(1)             |
| Function property  | O(1)         | O(1)             |
| Proxy counter      | O(1)         | O(1)             |
| Calls per argument | O(1) average | O(k)             |

Here, `k` represents the number of distinct arguments tracked.

These complexities exclude the execution time and memory consumption of the original function.

## **13. Senior React/JavaScript interview questions**

These are useful follow-up questions to practice.

1. What is the difference between a closure-based counter and a function-property counter?
2. Why is `Reflect.apply()` useful when creating function wrappers?
3. What is the difference between `call()`, `apply()`, and `bind()`?
4. Can a Proxy intercept both function calls and object construction?
5. What happens to the counter if the original function throws an exception?
6. How would you count successful asynchronous function executions rather than invocation attempts?
7. How would you implement a counter that tracks calls separately for each user?
8. Why doesn't changing `useRef.current` trigger a React re-render?
9. How would you implement a function call counter with a reset method?
10. How would you prevent a counter from exceeding `Number.MAX_SAFE_INTEGER`?

## **14. Quick coding practice**

Try these five variations without looking at the solutions.

**Interview practice**

5/5 revealed

**1. Implement a function counter with increment(), decrement(), reset(), and getCount().**

**HINT**

Use a closure with a private count variable and return an object containing four methods.

Hide hint

**2. Create a wrapper that counts calls and preserves the original function's this context.**

**HINT**

Use a normal function wrapper, rest parameters, and Reflect.apply(fn, this, args).

Hide hint

**3. Count only successfully resolved asynchronous function calls.**

**HINT**

Await the original function inside a try block and increment the success counter only after it resolves. Re-throw errors.

Hide hint

**4. Create a function counter that counts calls per argument.**

**HINT**

Use a Map with the argument as the key and its invocation count as the value.

Hide hint

**5. Implement a Proxy that counts both function calls and constructor calls.**

**HINT**

Use both apply and construct traps, forwarding with Reflect.apply and Reflect.construct.

Hide hint

**Final interview takeaway:** The most important solution to remember is the closure-based higher-order function. It separates counting from business logic, maintains private state, supports arbitrary arguments, and can preserve the original function's `this` context using `Reflect.apply()`.

# **Senior JavaScript Interview Answers – Counter Patterns**

Below are the answers to all 10 theoretical questions, followed by implementations for the five coding challenges.

# **Part 1: Interview questions and answers**

## **1. Difference between closure-based counter and function-property counter?**

Both approaches store state, but they differ in encapsulation.

**Closure-based counter**

```javascript
function createCounter() {
  let count = 0;

  function counter() {
    return ++count;
  }

  counter.reset = () => {
    count = 0;
  };

  counter.getCount = () => count;

  return counter;
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2

counter.reset();

console.log(counter()); // 1
```

**Function-property counter**

```javascript
function counter() {
  counter.count = (counter.count ?? 0) + 1;
  return counter.count;
}

counter.reset = () => {
  counter.count = 0;
};

console.log(counter()); // 1
console.log(counter()); // 2
```

| Feature                        | Closure                  | Function property           |
| ------------------------------ | ------------------------ | --------------------------- |
| State storage                  | Private lexical variable | Public function property    |
| Encapsulation                  | Stronger                 | Weaker                      |
| External modification          | Not directly possible    | Possible                    |
| Reset support                  | Yes                      | Yes                         |
| Multiple independent instances | Easy                     | Requires separate functions |

**Interview answer:** I prefer closures because they provide private state and controlled access through methods.

## **2. Why is **`Reflect.apply()`** useful when creating function wrappers?**

It invokes a function with an explicitly supplied `this` value and arguments.

Syntax:

```javascript
Reflect.apply(targetFunction, thisArgument, argumentsList);
```

Example:

```javascript
function greet(message) {
  return `${message}, ${this.name}`;
}

const user = {
  name: "Sudhir"
};

console.log(Reflect.apply(greet, user, ["Hello"]));
// Hello, Sudhir
```

Consider a wrapper:

```javascript
function wrapper(fn) {
  return function (...args) {
    return Reflect.apply(fn, this, args);
  };
}
```

It preserves:

- Original arguments.
- Original calling context.
- Original return value.
- Synchronous exceptions.

Without preserving `this`, methods that depend on their owning object may behave incorrectly.

**Real-world use case:** Logging, analytics, performance monitoring, decorators and API instrumentation.

## **3. Difference between **`call()`**, **`apply()`**, and **`bind()`**?**

All three control the `this` value of a function.

```javascript
const user = {
  name: "Sudhir"
};

function greet(city, country) {
  return `${this.name} from ${city}, ${country}`;
}
```

### `call()`

Invokes the function immediately. Arguments are passed individually.

```javascript
console.log(
  greet.call(user, "Pune", "India")
);

// Sudhir from Pune, India
```

### `apply()`

Invokes the function immediately. Arguments are passed as an array-like object.

```javascript
console.log(
  greet.apply(user, ["Pune", "India"])
);

// Sudhir from Pune, India
```

### `bind()`

Returns a new function with the specified `this` value and optionally prefilled arguments. It does not invoke the function immediately.

```javascript
const boundGreet = greet.bind(user, "Pune");

console.log(boundGreet("India"));
// Sudhir from Pune, India
```

### **Comparison**

| Feature              | call            | apply           | bind         |
| -------------------- | --------------- | --------------- | ------------ |
| Executes immediately | Yes             | Yes             | No           |
| Sets `this`          | Yes             | Yes             | Yes          |
| Arguments            | Individual      | Array-like      | Individual   |
| Returns              | Function result | Function result | New function |

**Important interview point:** Arrow functions have lexical `this`. Their `this` cannot be changed using `call()`, `apply()`, or `bind()`.

## **4. Can a Proxy intercept both function calls and object construction?**

Yes

A Proxy provides two important traps:

- `apply`: Intercepts normal function calls.
- `construct`: Intercepts constructor calls using `new`.

Example:

```javascript
function Person(name) {
  this.name = name;
}

const TrackedPerson = new Proxy(Person, {
  apply(target, thisArg, args) {
    console.log("Function called");

    return Reflect.apply(target, thisArg, args);
  },

  construct(target, args, newTarget) {
    console.log("Constructor called");

    return Reflect.construct(target, args, newTarget);
  }
});
```

Usage:

```javascript
const person = new TrackedPerson("Sudhir");

console.log(person.name); // Sudhir
```

Output:

```plaintext
Constructor called
Sudhir
```

Normal function call:

```javascript
TrackedPerson.call({ name: "Old" }, "John");
```

Output:

```plaintext
Function called
```

Note that calling a constructor function without `new` does not automatically construct an object.

**Real-world use case:** Dependency injection, constructor instrumentation, logging and validation.

## **5. What happens to the counter if the original function throws an exception?**

It depends on where you increment the counter.

### **Case 1: Count every invocation attempt**

```javascript
function createCounter(fn) {
  let count = 0;

  function wrapper(...args) {
    count++;

    return Reflect.apply(fn, this, args);
  }

  wrapper.getCount = () => count;

  return wrapper;
}
```

Example:

```javascript
function test() {
  throw new Error("Failed");
}

const countedTest = createCounter(test);

try {
  countedTest();
} catch (error) {
  console.log(error.message);
}

console.log(countedTest.getCount()); // 1
```

The counter increments before the original function executes.

### **Case 2: Count only successful synchronous executions**

```javascript
function createCounter(fn) {
  let count = 0;

  function wrapper(...args) {
    const result = Reflect.apply(fn, this, args);

    count++;

    return result;
  }

  wrapper.getCount = () => count;

  return wrapper;
}
```

If `fn` throws, execution never reaches `count++`.

**Interview takeaway:** Always clarify whether the requirement is to count invocation attempts or successful executions.

## **6. How would you count successful asynchronous function executions rather than invocation attempts?**

For asynchronous functions, we should increment the counter only after the returned promise fulfills.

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

### **Example**

```javascript
async function fetchUser(id) {
  if (id < 0) {
    throw new Error("Invalid user ID");
  }

  return { id, name: "Sudhir" };
}

const countedFetch = createAsyncCounter(fetchUser);

async function main() {
  try {
    await countedFetch(1);
    await countedFetch(2);
    await countedFetch(-1);
  } catch (error) {
    console.log(error.message);
  }

  console.log(countedFetch.getCount()); // 2
}

main();
```

### **Execution flow**

**Asynchronous function counter**

Function invoked

Execute original function

**Resolved**

Increment counter

**Rejected**

Do not increment

### **Important distinction**

| Counter type     | What it counts                |
| ---------------- | ----------------------------- |
| Invocation count | Every call                    |
| Success count    | Fulfilled promises            |
| Failure count    | Rejected promises             |
| Completion count | Fulfilled + rejected promises |

Also, this wrapper returns a Promise even if the original function returns a synchronous value. That is appropriate for an asynchronous counter, but it changes the original function's return contract.

## **7. How would you implement a counter that tracks calls separately for each user?**

Use a `Map` to store each user's count.

```javascript
function createUserCallCounter() {
  const userCounts = new Map();

  function trackCall(userId) {
    userCounts.set(
      userId,
      (userCounts.get(userId) ?? 0) + 1
    );

    return userCounts.get(userId);
  }

  trackCall.getCount = (userId) => {
    return userCounts.get(userId) ?? 0;
  };

  trackCall.getAllCounts = () => {
    return new Map(userCounts);
  };

  return trackCall;
}
```

### **Usage**

```javascript
const trackCall = createUserCallCounter();

trackCall("user1");
trackCall("user1");
trackCall("user2");
trackCall("user1");
trackCall("user2");

console.log(trackCall.getCount("user1")); // 3
console.log(trackCall.getCount("user2")); // 2

console.log(trackCall.getAllCounts());
```

Output:

```plaintext
Map {
  'user1' => 3,
  'user2' => 2
}
```

### **Complexity**

- Updating one user's count: O(1) average.
- Reading one user's count: O(1) average.
- Storing all user counts: O(U), where U is the number of unique users.

**Real-world application:** Per-user API usage tracking, analytics and rate limiting.

For production rate limiting, a simple lifetime counter is insufficient. You need time windows, distributed storage, concurrency handling and server-side enforcement.

## **8. Why doesn't changing **`useRef.current`** trigger a React re-render?**

React does not track changes to `.current` as state updates.

Example:

```javascript
import { useRef } from "react";

function Counter() {
  const countRef = useRef(0);

  function increment() {
    countRef.current++;
    console.log(countRef.current);
  }

  return (
    <button onClick={increment}>
      Increment
    </button>
  );
}
```

Changing `countRef.current`:

- Updates the stored value.
- Does not schedule a React render.
- Does not automatically update the displayed UI.

### **Why?**

`useRef` is designed for mutable values that need to survive renders without causing renders.

React state behaves differently:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
}
```

Calling `setCount()` schedules a render.

| Feature                        | useRef                | useState       |
| ------------------------------ | --------------------- | -------------- |
| Persists between renders       | Yes                   | Yes            |
| Changing value triggers render | No                    | Yes            |
| Mutable directly               | Yes                   | No, use setter |
| Common use                     | DOM refs, timers, IDs | UI state       |

**Senior interview point:** Don't use `useRef` as a replacement for state when the UI must reflect the value. Also, avoid reading or writing refs during rendering except for initialization patterns explicitly supported by React.

## **9. How would you implement a function call counter with a reset method?**

Use a closure and attach `getCount()` and `reset()` methods to the returned wrapper.

```javascript
function createCounter(fn) {
  let count = 0;

  function wrapper(...args) {
    count++;

    return Reflect.apply(fn, this, args);
  }

  wrapper.getCount = () => count;

  wrapper.reset = () => {
    count = 0;
  };

  return wrapper;
}
```

### **Usage**

```javascript
function add(a, b) {
  return a + b;
}

const countedAdd = createCounter(add);

console.log(countedAdd(10, 20)); // 30
console.log(countedAdd(5, 10));  // 15

console.log(countedAdd.getCount()); // 2

countedAdd.reset();

console.log(countedAdd.getCount()); // 0

console.log(countedAdd(1, 2)); // 3
console.log(countedAdd.getCount()); // 1
```

### **What concepts does this test?**

- Closures.
- Higher-order functions.
- Rest parameters.
- Function objects.
- Method attachment.
- `Reflect.apply()`.
- Encapsulation.

## **10. How would you prevent a counter from exceeding **`Number.MAX_SAFE_INTEGER`**?**

JavaScript's maximum safe integer is:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

Beyond this limit, integer values may no longer be represented precisely.

