***counter.md***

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

# `counter.md`**&#x20;– JavaScript Counter Patterns Explained**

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

### **Why use&#x20;**`Reflect.apply()`**?**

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

### **What is the&#x20;**`apply`**&#x20;trap?**

The `apply` trap intercepts a function invocation.

Its parameters are:

| Parameter | Meaning                            |
| --------- | ---------------------------------- |
| `target`  | Original function                  |
| `thisArg` | Context used for the function call |
| `args`    | Arguments passed to the function   |

### **Why use&#x20;**`Reflect.apply()`**?**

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

## **8. React hook version using&#x20;**`useRef`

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

## **2. Why is&#x20;**`Reflect.apply()`**&#x20;useful when creating function wrappers?**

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

## **3. Difference between&#x20;**`call()`**,&#x20;**`apply()`**, and&#x20;**`bind()`**?**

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

## **8. Why doesn't changing&#x20;**`useRef.current`**&#x20;trigger a React re-render?**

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

## **10. How would you prevent a counter from exceeding&#x20;**`Number.MAX_SAFE_INTEGER`**?**

JavaScript's maximum safe integer is:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

Beyond this limit, integer values may no longer be represented precisely.

### **Approach 1: Throw an error**

```javascript
function createCounter() {
  let count = 0;

  return {
    increment() {
      if (count >= Number.MAX_SAFE_INTEGER) {
        throw new RangeError("Counter limit exceeded");
      }

      return ++count;
    },

    getCount() {
      return count;
    }
  };
}
```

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

## **Challenge 2: Wrapper preserving the original&#x20;**`this`**&#x20;context**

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

### **Why do we use&#x20;**`pendingCalls`**?**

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

## **4. Example 3 – Preserving&#x20;**`this`**&#x20;and arguments**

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
