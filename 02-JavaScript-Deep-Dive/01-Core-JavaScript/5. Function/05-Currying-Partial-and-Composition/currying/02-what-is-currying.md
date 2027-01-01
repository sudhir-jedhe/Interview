You've provided a nice example of currying in JavaScript! To expand on it, currying transforms a function that takes multiple arguments into a series of functions that each take one argument. Let's break it down and explain the key concepts:

### 1. **Traditional Function (Non-Curried)**

```javascript
const multiArgFunction = (a, b, c) => a + b + c;
console.log(multiArgFunction(1, 2, 3)); // 6
```

- This function takes three arguments (`a`, `b`, `c`) and returns their sum.
- You call it once with all three arguments and get the result.

### 2. **Curried Function**

```javascript
const curryUnaryFunction = (a) => (b) => (c) => a + b + c;
```

- The function `curryUnaryFunction` is a curried version of `multiArgFunction`.
- It returns a function that accepts the next argument until all arguments have been provided.

### Example Breakdown

- **Step 1**: `curryUnaryFunction(1)` returns a new function that expects the next argument `b`.
- **Step 2**: `curryUnaryFunction(1)(2)` returns another function that expects the final argument `c`.
- **Step 3**: `curryUnaryFunction(1)(2)(3)` finally computes the result, which is `6`.

### Why Use Currying?

- **Improved Reusability**: You can use a curried function partially. For example, if you only need to provide a specific argument later, you can reuse the curried functions.
- **Functional Composition**: Currying makes it easier to compose functions because you can chain them together and apply each function to a single argument.

### Example of Partial Application (Reusability)

```javascript
const add = (a) => (b) => a + b;

const add5 = add(5); // `add5` is a function that adds 5 to any number.
console.log(add5(10)); // 15
```

Here, `add5` is a reusable function that adds `5` to any value passed to it.

### Code Summary

```javascript
const multiArgFunction = (a, b, c) => a + b + c;
console.log(multiArgFunction(1, 2, 3)); // 6

// Curried version of multiArgFunction
const curryUnaryFunction = (a) => (b) => (c) => a + b + c;

console.log(curryUnaryFunction(1)(2)(3)); // 6
```

### Key Takeaways

- **Currying** makes a function more flexible and reusable.
- A curried function returns a series of functions that take one argument at a time.
- **Partial application** allows you to "pre-fill" some arguments, creating new functions.

```js
const curry = (fn) => {
  const args = [];

  const curried = (...newArgs) => {
    args.push(...newArgs);

    if (args.length < fn.length) {
      return curried;
    } else {
      return fn(...args);
    }
  };

  return curried;
};

// Example usage:
const sum = (a, b, c, d) => a + b + c + d;

const curriedSum = curry(sum);
const result = curriedSum(1)(2)(3)(4); // 1 + 2 + 3 + 4 = 10
console.log(result); // Output: 10
```

```js
function curriedSum(a) {
  let sum = a;

  function addNext(b) {
    if (b === undefined) {
      return sum;
    }
    sum += b;
    return addNext;
  }

  return addNext;
}

// Test the curriedSum function
console.log(curriedSum(1)(2)(3)(4)()); // Should output 10

// Let's break it down step by step
const step1 = curriedSum(1);
console.log(step1()); // 1

const step2 = step1(2);
console.log(step2()); // 3

const step3 = step2(3);
console.log(step3()); // 6

const step4 = step3(4);
console.log(step4()); // 10

// We can also use it with different numbers of arguments
console.log(curriedSum(5)(10)(15)()); // 30
console.log(curriedSum(2)(4)(6)(8)(10)()); // 30
```

# **JavaScript Currying — Senior Developer Interview Notes**

Your examples cover eight useful currying patterns. I’ll explain each one, show the expected output, and highlight implementation issues that could appear in interviews.

## **1. Basic currying**

Currying transforms a function that accepts multiple arguments into a sequence of functions, each accepting one argument.

```javascript
const basicCurry = (a) => (b) => (c) => a + b + c;

console.log(basicCurry(1)(2)(3)); // 6
```

Execution:

```javascript
basicCurry(1); // returns (b) => (c) => a + b + c
basicCurry(1)(2); // returns (c) => a + b + c
basicCurry(1)(2)(3); // returns 6
```

**Interview point:** Each returned function closes over the arguments from its outer function.

## **2. Partial application**

Partial application fixes some arguments now and returns a function that accepts the remaining arguments.

```javascript
const partialAdd = (a) => (b) => (c) => a + b + c;

const add5 = partialAdd(5);
const add5and10 = add5(10);

console.log(add5and10(15)); // 30
```

The distinction:

- **Currying:** Converts a multi-argument function into nested single-argument functions.
- **Partial application:** Pre-fills some arguments to create a function requiring fewer arguments.

Your example uses a curried function to achieve partial application.

## **3. Variadic currying**

This implementation supports passing arguments in different groups.

```javascript
function variadicCurry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return function (...args2) {
      return curried.apply(this, args.concat(args2));
    };
  };
}

const sum = (a, b, c) => a + b + c;
const curriedSum = variadicCurry(sum);

console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
console.log(curriedSum(1)(2, 3)); // 6
console.log(curriedSum(1, 2, 3)); // 6
```

**How it works:**

1. Collect arguments.
2. Compare their count with `fn.length`.
3. If enough arguments exist, execute the original function.
4. Otherwise, return another function to collect more arguments.

**Important limitation:** `fn.length` does not reliably represent the number of arguments a function needs when default parameters or rest parameters are involved.

For example:

```javascript
function example(a, b = 10, c) {}

console.log(example.length); // 1
```

The function has three parameters, but its reported length is `1`.

## **4. Infinite currying**

Infinite currying allows arguments to be supplied repeatedly until a termination signal is provided.

```javascript
const infiniteCurry = (fn) => {
  const next = (...args) => {
    return (x) => {
      if (x === undefined) {
        return fn(...args);
      }

      return next(...args, x);
    };
  };

  return next();
};

const infiniteSum = infiniteCurry((args) => args.reduce((a, b) => a + b, 0));

console.log(infiniteSum(1)(2)(3)(4)(5)()); // 15
```

Execution:

```javascript
infiniteSum(1); // collects 1
infiniteSum(1)(2); // collects 1, 2
infiniteSum(1)(2)(3); // collects 1, 2, 3
infiniteSum(1)(2)(3)(); // calculates 6
```

**Edge case:** This implementation uses `undefined` as the termination signal, so `undefined` cannot be treated as an ordinary argument.

## **5. Object-oriented currying**

This example preserves a specific object as the `this` context.

```javascript
const objectCurry = (obj, fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(obj, args);
    }

    return function (...args2) {
      return curried.apply(this, args.concat(args2));
    };
  };
};

const person = {
  name: "John",

  greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  },
};

const curriedGreet = objectCurry(person, person.greet);

console.log(curriedGreet("Hello")("!")); // Hello, John!
```

The important line is:

```javascript
fn.apply(obj, args);
```

It explicitly invokes the original function with `person` as its `this` value.

**Interview point:** Currying must account for `this` when transforming object methods. A function reference alone does not preserve its original receiver.

## **6. Lazy evaluation**

Your implementation collects arguments and executes the original function only when the required number has arrived.

```javascript
const lazyCurry = (fn) => {
  const args = [];

  return function curried(arg) {
    args.push(arg);

    if (args.length === fn.length) {
      const result = fn.apply(this, args);
      args.length = 0;
      return result;
    }

    return curried;
  };
};

const lazySum = lazyCurry((a, b, c) => a + b + c);

console.log(lazySum(1)(2)(3)); // 6
```

**Important limitation:** This implementation shares one mutable `args` array across every call to `lazySum`.

For example, interleaving two sequences can produce incorrect results:

```javascript
const add = lazyCurry((a, b) => a + b);

add(1);
add(10);

console.log(add(2)); // 13, not 3
```

A safer implementation uses a separate argument collection for each chain:

```javascript
function safeLazyCurry(fn) {
  function collect(args) {
    return function (arg) {
      const nextArgs = [...args, arg];

      if (nextArgs.length === fn.length) {
        return fn(...nextArgs);
      }

      return collect(nextArgs);
    };
  }

  return collect([]);
}

const safeAdd = safeLazyCurry((a, b, c) => a + b + c);

console.log(safeAdd(1)(2)(3)); // 6
```

## **7. Currying with default parameters**

```javascript
const defaultCurry =
  (a = 0) =>
  (b = 0) =>
  (c = 0) =>
    a + b + c;

console.log(defaultCurry(1)(2)(3)); // 6
console.log(defaultCurry(1)(2)()); // 3
console.log(defaultCurry(1)()()); // 1
```

Each function applies its default parameter when it is called with no argument or `undefined`.

**Interview point:** Default parameters are applied when a function is invoked, not automatically when a currying chain ends.

## **8. Currying with placeholders**

Your pasted placeholder implementation contains invalid JavaScript syntax:

```javascript
const *= Symbol('placeholder');
```

The placeholder needs a valid variable name. Also, the implementation must consistently use that same symbol.

Here is a working version:

```javascript
const _ = Symbol("placeholder");

function advancedCurry(fn) {
  return function curried(...args) {
    const complete =
      args.length >= fn.length && !args.slice(0, fn.length).includes(_);

    if (complete) {
      return fn.apply(this, args);
    }

    return function (...newArgs) {
      const merged = args.map((arg) => {
        if (arg === _ && newArgs.length) {
          return newArgs.shift();
        }

        return arg;
      });

      return curried.apply(this, merged.concat(newArgs));
    };
  };
}

const curriedDivide = advancedCurry((a, b) => a / b);

console.log(curriedDivide(10, 2)); // 5
console.log(curriedDivide(_, 2)(10)); // 5
console.log(curriedDivide(10)(2)); // 5
console.log(curriedDivide(_)(10)(2)); // 5
```

The placeholder means: "I will provide this argument later."

## **Important comparison**

| Pattern                  | Main idea                      | Main consideration   |
| ------------------------ | ------------------------------ | -------------------- |
| Basic currying           | One argument per function call | Closures             |
| Partial application      | Fix some arguments             | Reuse                |
| Variadic currying        | Accept argument groups         | `fn.length`          |
| Infinite currying        | Continue collecting arguments  | Termination          |
| Object-oriented currying | Preserve `this`                | Function context     |
| Lazy evaluation          | Delay execution                | Shared mutable state |
| Default parameters       | Supply missing values          | Invocation behavior  |
| Placeholder currying     | Fill arguments out of order    | Argument positions   |

## **Senior-level interview questions**

1. What is the difference between currying and partial application?
2. How do closures help implement currying?
3. Why can `fn.length` cause problems?
4. How would you preserve `this` in a generic curry utility?
5. How would you implement placeholders?
6. How would you avoid shared mutable state in a currying implementation?
7. How would you support functions with zero arguments?
8. How would you support asynchronous functions?
9. How would you support multiple arguments in each call?
10. How would you test a curry utility with nested calls and independent chains?

## **Practice problems**

Try these in order:

1. Implement `curry(fn)` supporting one argument per call.
2. Extend it to support multiple arguments per call.
3. Implement `add(1)(2)(3)()` for infinite summation.
4. Implement `multiply(2)(3)(4)`.
5. Implement placeholder currying for `subtract(_, 5)(20)`.
6. Implement a curry utility that preserves `this`.
7. Implement currying for an asynchronous function.
8. Implement a reusable `compose` utility using curried functions.

**One important interview takeaway:** Currying is primarily about function transformation and argument collection. Closures retain the collected arguments, while the returned functions determine when the original function executes.

# **JavaScript Currying — 10 Senior-Level Interview Answers**

These questions test more than currying syntax. They assess closures, function execution, `this`, argument collection, immutability, asynchronous behavior, and edge cases.

## **1. What is the difference between currying and partial application?**

**Currying** transforms a function that accepts multiple arguments into a sequence of functions.

**Partial application** fixes some arguments and returns a function that accepts the remaining arguments.

```javascript
// Normal function
const add = (a, b, c) => a + b + c;

// Currying
const curriedAdd = (a) => (b) => (c) => a + b + c;

console.log(curriedAdd(1)(2)(3)); // 6

// Partial application
const partialAdd = (a, b) => (c) => a + b + c;

const add5and10 = partialAdd(5, 10);

console.log(add5and10(15)); // 30
```

| Currying                      | Partial application                                |
| ----------------------------- | -------------------------------------------------- |
| Transforms function structure | Fixes some arguments                               |
| Usually one argument per call | Can fix multiple arguments                         |
| Produces nested functions     | Produces a function with fewer remaining arguments |

**Interview answer:** Currying is a function transformation, whereas partial application is an argument-binding technique. Currying can be used to achieve partial application.

## **2. How do closures help implement currying?**

A closure allows an inner function to access variables from its outer lexical scope, even after the outer function has returned.

Currying uses this behavior to remember previously supplied arguments.

```javascript
function curryAdd(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

const result = curryAdd(10);

console.log(result(20)(30)); // 60
```

Execution:

1. `curryAdd(10)` stores `a = 10` in its lexical environment.
2. The returned function retains access to `a`.
3. Calling `(20)` creates another function that retains access to `a` and `b`.
4. Calling `(30)` calculates the result.

**Interview answer:** Closures preserve access to previously supplied arguments through lexical environments. Each returned function can access the arguments collected by earlier calls.

## **3. Why can&#x20;**`fn.length`**&#x20;cause problems?**

`fn.length` returns the number of formal parameters before the first parameter with a default value.

It does not always represent the number of arguments required to execute a function.

```javascript
function add(a, b, c) {}

function addWithDefault(a, b = 10, c) {}

function addRest(a, ...numbers) {}

console.log(add.length); // 3
console.log(addWithDefault.length); // 1
console.log(addRest.length); // 1
```

Problems:

- Default parameters change the reported length.
- Rest parameters count as one parameter position only if they precede no other parameters.
- Optional arguments may make the intended completion condition ambiguous.
- Functions can inspect `arguments` or use custom validation.

**Better approach:** Allow the caller to provide an explicit arity.

```javascript
function curryN(fn, arity) {
  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const add = (a, b, c) => a + b + c;

const curriedAdd = curryN(add, 3);

console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
```

## **4. How would you preserve&#x20;**`this`**&#x20;in a generic curry utility?**

Use `apply()` or `call()` to explicitly preserve the intended receiver.

```javascript
function curry(fn) {
  function collect(args, context) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= fn.length) {
        return fn.apply(context, allArgs);
      }

      return collect(allArgs, context);
    };
  }

  return function (...args) {
    return collect(args, this);
  };
}

const user = {
  name: "John",

  greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  },
};

const curriedGreet = curry(user.greet);

console.log(curriedGreet.call(user, "Hello")("!"));
// Hello, John!
```

**Important:** This implementation captures `this` from the initial call. That is a deliberate design choice. A production curry utility should document whether it captures the initial receiver or uses the receiver from the final call.

Also, an arrow function does not have its own dynamic `this`, so `apply()` cannot change its `this` value.

## **5. How would you implement placeholders?**

Placeholders allow arguments to be supplied out of order.

Example:

```javascript
const subtract = (a, b) => a - b;

// Desired usage:
subtract(_, 5)(20); // 15
```

Implementation:

```javascript
const _ = Symbol("placeholder");

function curryWithPlaceholder(fn, arity = fn.length) {
  function collect(args) {
    return function (...newArgs) {
      const merged = [...args];

      for (const value of newArgs) {
        const placeholderIndex = merged.indexOf(_);

        if (placeholderIndex !== -1) {
          merged[placeholderIndex] = value;
        } else {
          merged.push(value);
        }
      }

      const complete =
        merged.length >= arity &&
        merged.slice(0, arity).every((value) => value !== _);

      if (complete) {
        return fn(...merged);
      }

      return collect(merged);
    };
  }

  return collect([]);
}

const subtract = curryWithPlaceholder((a, b) => a - b);

console.log(subtract(_, 5)(20)); // 15
console.log(subtract(20)(5)); // 15
```

**How it works:**

1. Maintain collected arguments.
2. Find the first placeholder.
3. Replace it with the next supplied argument.
4. Append additional arguments.
5. Execute when all required positions are filled.

## **6. How would you avoid shared mutable state in a currying implementation?**

Avoid storing arguments in a shared array outside the returned function.

**Problematic implementation:**

```javascript
function badCurry(fn) {
  const args = [];

  return function (arg) {
    args.push(arg);

    if (args.length === fn.length) {
      return fn(...args);
    }

    return badCurry;
  };
}
```

Every invocation shares the same `args` array.

**Better implementation:**

```javascript
function curry(fn) {
  function collect(args) {
    return function (...newArgs) {
      const nextArgs = [...args, ...newArgs];

      if (nextArgs.length >= fn.length) {
        return fn(...nextArgs);
      }

      return collect(nextArgs);
    };
  }

  return collect([]);
}

const add = curry((a, b) => a + b);

const first = add(10);
const second = add(100);

console.log(first(20)); // 30
console.log(second(200)); // 300
```

Each chain gets its own argument array.

**Interview answer:** Use immutable argument collection. Each invocation creates a new array instead of modifying shared state. This makes independent chains safe to interleave.

## **7. How would you support functions with zero arguments?**

A zero-argument function should execute immediately when the curry utility is created or invoked, depending on the API contract.

One possible design:

```javascript
function curry(fn, arity = fn.length) {
  if (arity === 0) {
    return fn();
  }

  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const getMessage = curry(() => "Hello");

console.log(getMessage); // "Hello"
```

Another common API expects an explicit call:

```javascript
const getMessage = () => "Hello";

console.log(getMessage()); // "Hello"
```

**Interview point:** Define the expected behavior clearly. A zero-arity function has no arguments to collect, so waiting for another argument would otherwise create an infinite collection chain.

## **8. How would you support asynchronous functions?**

The good news is that a curry utility does not need special asynchronous logic to collect arguments.

When the original function executes, it can return a Promise normally.

```javascript
function curry(fn, arity = fn.length) {
  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const fetchUser = curry(async (userId, role) => {
  const response = await fetch(`/api/users/${userId}?role=${role}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}, 2);

async function main() {
  try {
    const user = await fetchUser(101)("admin");
    console.log(user);
  } catch (error) {
    console.error(error.message);
  }
}

main();
```

The returned value is a Promise once the original asynchronous function executes.

**Interview answer:** Currying and asynchronous execution are separate concerns. Argument collection happens first; the original async function then returns a Promise. Promise resolution and rejection are handled by the caller.

## **9. How would you support multiple arguments in each call?**

Use rest parameters and concatenate the arguments.

```javascript
function curry(fn, arity = fn.length) {
  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const sum = curry((a, b, c, d) => a + b + c + d);

console.log(sum(1)(2)(3)(4)); // 10
console.log(sum(1, 2)(3, 4)); // 10
console.log(sum(1)(2, 3, 4)); // 10
console.log(sum(1, 2, 3)(4)); // 10
```

The key operation is:

```javascript
const allArgs = [...args, ...newArgs];
```

It combines previous and current arguments.

**Edge case:** This simple implementation treats reaching the required arity as completion. Extra arguments are passed to the original function. It does not support placeholders or distinguish an intentional zero-argument call from an incomplete chain.

## **10. How would you test a curry utility with nested calls and independent chains?**

A good test suite should cover normal usage, grouped arguments, independent chains, edge cases, and error behavior.

Example using Node.js's built-in test runner:

```javascript
const test = require("node:test");
const assert = require("node:assert/strict");

function curry(fn, arity = fn.length) {
  if (arity === 0) return fn();

  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const add = curry((a, b, c) => a + b + c, 3);

test("supports one argument per call", () => {
  assert.equal(add(1)(2)(3), 6);
});

test("supports multiple arguments per call", () => {
  assert.equal(add(1, 2)(3), 6);
});

test("supports different argument groupings", () => {
  assert.equal(add(1)(2, 3), 6);
  assert.equal(add(1, 2, 3), 6);
});

test("supports independent chains", () => {
  const first = add(1);
  const second = add(10);

  assert.equal(first(2)(3), 6);
  assert.equal(second(20)(30), 60);
});

test("does not mutate previous chains", () => {
  const partial = add(1);

  assert.equal(partial(2)(3), 6);
  assert.equal(partial(4)(5), 10);
});
```

Run it with:

```bash
node --test curry.test.js
```

### **What should a senior developer test?**

| Test category      | What to verify                         |
| ------------------ | -------------------------------------- |
| Basic              | One argument per call                  |
| Grouped arguments  | Multiple arguments per call            |
| Nested calls       | Deeply chained functions               |
| Independent chains | No shared mutable state                |
| Arity              | Explicit and inferred arity            |
| Zero arguments     | Defined zero-arity behavior            |
| Placeholders       | Correct argument positions             |
| `this`             | Correct receiver preservation          |
| Async              | Promise resolution and rejection       |
| Errors             | Original function exceptions propagate |
| Extra arguments    | Consistent handling                    |

## **Final interview revision**

**Remember these six implementation principles**

1. Closures retain previously supplied arguments.
2. Partial application and currying are related but different.
3. `fn.length` is not always a reliable arity.
4. Use `apply()` when receiver preservation is required.
5. Use immutable argument arrays to prevent shared-state bugs.
6. Test independent chains, placeholders, async functions, and edge cases.

## **Test your understanding**

**Currying knowledge check**

0/5 answered

**1. What is the main purpose of a closure in currying?**

To execute functions asynchronously

To retain previously supplied arguments

To change the function prototype

**2. What is the main risk of a shared arguments array?**

Stack overflow

Independent chains can interfere

Promises stop resolving

**3. What does fn.length return for function f(a, b = 2, c) {}?**

1

2

3

**4. How should a generic curry utility support known arity?**

Use only arguments.length

Accept an explicit arity option

Use setTimeout

**5. What does an async function return?**

Always a callback

A Promise

A generator

Check answers

# **JavaScript Currying — 8 Coding Problems with Solutions**

These problems progress from basic currying to senior-level implementations. Each solution includes working JavaScript code, expected output, and important edge cases.

## **1. Implement&#x20;**`curry(fn)`**&#x20;supporting one argument per call**

**Problem:** Convert a normal function into a curried function that accepts one argument per call.

Beginner

**Solution**

```javascript
function curry(fn) {
  function collect(args) {
    return function (arg) {
      const nextArgs = [...args, arg];

      if (nextArgs.length === fn.length) {
        return fn(...nextArgs);
      }

      return collect(nextArgs);
    };
  }

  return collect([]);
}

const sum = (a, b, c) => a + b + c;

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
```

**How it works:**

1. `collect([])` starts with an empty argument array.
2. Every call adds one argument.
3. When the number of arguments reaches `fn.length`, execute the original function.
4. Otherwise, return another function.

**Edge case:** This version expects ordinary positional arguments and does not support default parameters or placeholders.

## **2. Extend currying to support multiple arguments per call**

**Problem:** Support all these calling styles:

```javascript
sum(1)(2)(3);
sum(1, 2)(3);
sum(1)(2, 3);
sum(1, 2, 3);
```

Intermediate

**Solution**

```javascript
function curry(fn, arity = fn.length) {
  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const sum = (a, b, c) => a + b + c;

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
console.log(curriedSum(1)(2, 3)); // 6
console.log(curriedSum(1, 2, 3)); // 6
```

**Important improvement:** We accept an optional `arity` parameter because `fn.length` can be misleading for functions with default parameters.

```javascript
const add = curry((a, b = 10, c) => a + b + c, 3);
```

## **3. Implement&#x20;**`add(1)(2)(3)()`**&#x20;for infinite summation**

**Problem:** Accept any number of arguments through repeated calls. An empty call terminates the chain and returns the sum.

Intermediate

**Solution**

```javascript
function add(...initialArgs) {
  let total = initialArgs.reduce((sum, value) => sum + value, 0);

  function next(...args) {
    if (args.length === 0) {
      return total;
    }

    total += args.reduce((sum, value) => sum + value, 0);

    return next;
  }

  return next;
}

console.log(add(1)(2)(3)()); // 6
console.log(add(1)(2)(3)(4)()); // 10
console.log(add(10, 20)(30)()); // 60
console.log(add(5)()); // 5
```

**How it works:**

- The initial call creates a private `total`.
- Every subsequent call updates the total.
- An empty call returns the accumulated result.

**Interview follow-up:** What is the difference between this implementation and immutable currying?

This implementation uses a shared mutable `total` inside each chain. Each call to `add()` creates a separate total, so independent chains do not interfere.

## **4. Implement&#x20;**`multiply(2)(3)(4)`

**Problem:** Multiply an arbitrary number of supplied values and terminate with an empty call.

Intermediate

**Solution**

```javascript
function multiply(...initialArgs) {
  let result = initialArgs.reduce((product, value) => product * value, 1);

  function next(...args) {
    if (args.length === 0) {
      return result;
    }

    result *= args.reduce((product, value) => product * value, 1);

    return next;
  }

  return next;
}

console.log(multiply(2)(3)(4)()); // 24
console.log(multiply(2, 3)(4)()); // 24
console.log(multiply(5)(2)()); // 10
console.log(multiply(10)()); // 10
```

**Why use&#x20;**`1`**&#x20;as the initial value?**

Because `1` is the multiplicative identity:

\\[ 1 \times n = n \\]

For summation, we use `0` because:

\\[ 0 + n = n \\]

**Interview follow-up:** Can you create a reusable function that supports both addition and multiplication? Yes. Pass the initial value and operation as arguments.

## **5. Implement placeholder currying**

**Problem:** Support:

```javascript
subtract(_, 5)(20); // 15
subtract(20)(5); // 15
subtract(_, _)(20)(5); // 15
```

Advanced

**Solution**

```javascript
const _ = Symbol("placeholder");

function curryPlaceholder(fn, arity = fn.length) {
  function collect(args) {
    return function (...newArgs) {
      const merged = [...args];

      for (const value of newArgs) {
        const index = merged.indexOf(_);

        if (index !== -1) {
          merged[index] = value;
        } else {
          merged.push(value);
        }
      }

      const complete =
        merged.length >= arity &&
        merged.slice(0, arity).every((value) => value !== _);

      if (complete) {
        return fn(...merged);
      }

      return collect(merged);
    };
  }

  return collect([]);
}

const subtract = curryPlaceholder((a, b) => a - b);

console.log(subtract(_, 5)(20)); // 15
console.log(subtract(20)(5)); // 15
console.log(subtract(_, _)(20)(5)); // 15
console.log(subtract(20, 5)); // 15
```

**How it works:**

1. Use a unique `Symbol` to represent a placeholder.
2. Collect arguments.
3. Replace the first available placeholder with each new argument.
4. Append arguments when no placeholder remains.
5. Execute when all required positions are filled.

**Important:** This is a simple positional placeholder implementation. It does not support changing the `this` context or special handling of extra arguments.

## **6. Implement currying that preserves&#x20;**`this`

**Problem:** Curry an object method without losing its `this` context.

Advanced

**Solution**

```javascript
function curryWithThis(fn, arity = fn.length) {
  function collect(args, context) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn.apply(context, allArgs);
      }

      return collect(allArgs, context);
    };
  }

  return function (...args) {
    return collect(args, this);
  };
}

const user = {
  name: "John",

  greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  },
};

const curriedGreet = curryWithThis(user.greet);

const result = curriedGreet.call(user, "Hello")("!");

console.log(result); // Hello, John!
```

**Important line:**

```javascript
return fn.apply(context, allArgs);
```

It invokes the original function using the captured receiver.

**Senior interview discussion:**

There are two possible designs:

- Capture `this` from the first call.
- Use `this` from the final call that completes the arguments.

The implementation above uses the first design. Document this behavior in a reusable utility.

## **7. Implement currying for an asynchronous function**

**Problem:** Curry an async function that accepts a user ID and role.

Advanced

**Solution**

```javascript
function curry(fn, arity = fn.length) {
  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const fetchUser = curry(async (userId, role) => {
  const response = await fetch(`/api/users/${userId}?role=${role}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
});

async function main() {
  try {
    const user = await fetchUser(101)("admin");

    console.log(user);
  } catch (error) {
    console.error(error.message);
  }
}

main();
```

**Execution flow:**

**fetchUser(101)**

Collect user ID

**("admin")**

Collect role and execute function

**Promise returned**

Asynchronous API request

**await**

Receive data or handle rejection

**Interview answer:** Currying does not need to await each argument. It collects arguments synchronously and returns the Promise produced by the original async function once the required arguments are supplied.

## **8. Implement reusable&#x20;**`compose`**&#x20;using curried functions**

**Problem:** Implement `compose` so functions execute from right to left.

For example:

```javascript
compose(fn1, fn2, fn3)(value);

// Equivalent to:
fn1(fn2(fn3(value)));
```

Senior-level

**Solution**

```javascript
function compose(...functions) {
  return function (initialValue) {
    return functions.reduceRight((result, fn) => fn(result), initialValue);
  };
}

const multiplyBy2 = (x) => x * 2;
const add5 = (x) => x + 5;
const square = (x) => x * x;

const calculate = compose(multiplyBy2, add5, square);

console.log(calculate(3)); // 28
```

Execution:

```javascript
square(3); // 9
add5(9); // 14
multiplyBy2(14); // 28
```

### **Compose with curried functions**

```javascript
const add = (a) => (b) => a + b;
const multiply = (a) => (b) => a * b;

const add5 = add(5);
const multiplyBy2 = multiply(2);

const calculate = compose(multiplyBy2, add5);

console.log(calculate(10)); // 30
```

### **Bonus: Implement&#x20;**`pipe`

`pipe` works in the opposite direction: left to right.

```javascript
function pipe(...functions) {
  return function (initialValue) {
    return functions.reduce((result, fn) => fn(result), initialValue);
  };
}

const calculate = pipe(
  (x) => x + 5,
  (x) => x * 2,
  (x) => x * x,
);

console.log(calculate(3)); // 256
```

| Compose         | Pipe          |
| --------------- | ------------- |
| Right to left   | Left to right |
| `f(g(h(x)))`    | `h(g(f(x)))`  |
| `reduceRight()` | `reduce()`    |

**Important:** These implementations support synchronous, unary functions. Supporting asynchronous composition requires Promise-aware chaining.

# **Final comparison: 8 problems**

| #   | Problem                 | Main concept           |
| --- | ----------------------- | ---------------------- |
| 1   | Basic curry             | Closures               |
| 2   | Multiple arguments      | Rest parameters        |
| 3   | Infinite addition       | Accumulation           |
| 4   | Infinite multiplication | Identity values        |
| 5   | Placeholders            | Argument positioning   |
| 6   | Preserve `this`         | Function context       |
| 7   | Async currying          | Promises               |
| 8   | Compose and pipe        | Functional composition |

## **Senior-level additional challenges**

Once these eight implementations are comfortable, try these variations:

1. Implement `curryRight(fn)` — collect arguments from right to left.
2. Implement `uncurry(fn)` — convert a curried function into a normal function.
3. Implement `composeAsync()` — compose Promise-returning functions.
4. Implement `memoizeCurry()` — cache completed function results.
5. Implement a curry utility that supports placeholders, multiple arguments, explicit arity, and `this` together.

**Recommended next step:** Build one production-quality `curry(fn, options)` utility combining problems 2, 5, and 6, then test it with independent chains, default parameters, and edge cases.

# **Advanced JavaScript Functional Programming — 5 Interview Challenges**

These five implementations build on currying, closures, argument collection, function composition, memoization, and `this`.

## **1. Implement&#x20;**`curryRight(fn)`

Advanced

**Problem:** Implement right-to-left currying, where arguments are collected from right to left.

Expected behavior:

```javascript
const divide = (a, b, c) => a / b / c;

const curriedDivide = curryRight(divide);

console.log(curriedDivide(2)(4)(100)); // 12.5
```

The arguments are collected in reverse order:

```javascript
curriedDivide(2)(4)(100);

// Original function receives:
divide(100, 4, 2);

// Result:
12.5;
```

**Solution**

```javascript
function curryRight(fn, arity = fn.length) {
  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...newArgs, ...args];

      if (allArgs.length >= arity) {
        return fn(...allArgs);
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}

const divide = (a, b, c) => a / b / c;

const curriedDivide = curryRight(divide);

console.log(curriedDivide(2)(4)(100)); // 12.5
console.log(curriedDivide(4, 2)(100)); // 12.5
console.log(curriedDivide(2)(100, 4)); // 50
```

**How it works:**

The important difference from normal currying is:

```javascript
// Normal curry
const allArgs = [...args, ...newArgs];

// Right curry
const allArgs = [...newArgs, ...args];
```

Arguments are prepended instead of appended.

**Interview follow-up:** What happens if a call supplies more arguments than the required arity?

This implementation passes all collected arguments to the original function. A production implementation should explicitly define how extra arguments are handled.

## **2. Implement&#x20;**`uncurry(fn)`

Advanced

**Problem:** Convert a curried function into a normal function that accepts multiple arguments.

Expected behavior:

```javascript
const curriedAdd = (a) => (b) => (c) => a + b + c;

const normalAdd = uncurry(curriedAdd);

console.log(normalAdd(10, 20, 30)); // 60
```

**Solution**

```javascript
function uncurry(fn) {
  return function (...args) {
    let result = fn;

    for (const arg of args) {
      result = result(arg);
    }

    return result;
  };
}

const curriedAdd = (a) => (b) => (c) => a + b + c;

const normalAdd = uncurry(curriedAdd);

console.log(normalAdd(10, 20, 30)); // 60
```

**How it works:**

1. Start with the original curried function.
2. Pass the first argument.
3. The function returns another function.
4. Pass the second argument.
5. Continue until all supplied arguments are consumed.

**Important limitation:** This version assumes every intermediate call returns another function. It does not support early termination, zero-argument functions, or a known arity contract.

A version with explicit arity:

```javascript
function uncurryN(fn, arity) {
  return function (...args) {
    if (args.length < arity) {
      throw new Error("Insufficient arguments");
    }

    let result = fn;

    for (let i = 0; i < arity; i++) {
      result = result(args[i]);
    }

    return result;
  };
}

const curriedMultiply = (a) => (b) => (c) => a * b * c;

const multiply = uncurryN(curriedMultiply, 3);

console.log(multiply(2, 3, 4)); // 24
```

## **3. Implement&#x20;**`composeAsync()`

Advanced

**Problem:** Compose asynchronous functions from right to left.

Expected behavior:

```javascript
const result = await composeAsync(fn1, fn2, fn3)(value);
```

Equivalent to:

```javascript
await fn1(await fn2(await fn3(value)));
```

**Solution**

```javascript
function composeAsync(...functions) {
  return function (initialValue) {
    return functions.reduceRight(
      (promise, fn) => promise.then(fn),
      Promise.resolve(initialValue),
    );
  };
}
```

**Example**

```javascript
const fetchUser = async (id) => {
  return { id, name: "John" };
};

const getName = async (user) => {
  return user.name;
};

const uppercase = async (name) => {
  return name.toUpperCase();
};

const processUser = composeAsync(uppercase, getName, fetchUser);

processUser(101).then(console.log);

// JOHN
```

**Execution flow:**

**fetchUser(101)**

Returns a Promise of a user

**getName(user)**

Extracts the name

**uppercase(name)**

Transforms the name

**"JOHN"**

Final resolved result

**Error handling:**

```javascript
const safeProcess = composeAsync(
  async (value) => value.toUpperCase(),
  async () => {
    throw new Error("Something failed");
  },
);

safeProcess("hello")
  .then(console.log)
  .catch((error) => console.error(error.message));
```

The rejection propagates through the Promise chain.

**Interview follow-up:** What is the difference between `composeAsync` and `Promise.all`?

- `composeAsync` executes dependent functions sequentially.
- `Promise.all` executes independent Promise-producing operations concurrently.

## **4. Implement&#x20;**`memoizeCurry()`

Advanced

**Problem:** Cache completed results of a curried function so repeated argument combinations do not execute the original function again.

Expected behavior:

```javascript
const add = memoizeCurry((a, b, c) => {
  console.log("Calculating...");
  return a + b + c;
});

console.log(add(1)(2)(3)); // Calculating... 6
console.log(add(1)(2)(3)); // 6 (cached)
```

**Solution**

```javascript
function memoizeCurry(fn, arity = fn.length) {
  const cache = new Map();

  function collect(args) {
    return function (...newArgs) {
      const allArgs = [...args, ...newArgs];

      if (allArgs.length >= arity) {
        const key = JSON.stringify(allArgs.slice(0, arity));

        if (cache.has(key)) {
          return cache.get(key);
        }

        const result = fn(...allArgs);

        cache.set(key, result);

        return result;
      }

      return collect(allArgs);
    };
  }

  return collect([]);
}
```

**Example**

```javascript
let count = 0;

const add = memoizeCurry((a, b, c) => {
  count++;
  return a + b + c;
});

console.log(add(1)(2)(3)); // 6
console.log(add(1)(2)(3)); // 6
console.log(add(2)(3)(4)); // 9

console.log(count); // 2
```

**Important production considerations:**

The simple JSON-based cache key has limitations:

- Different values such as `undefined`, `NaN`, and `null` can produce problematic key collisions.
- Object properties and object identity may not be represented correctly.
- Circular objects cannot be serialized using `JSON.stringify`.
- If `fn` depends on `this`, the receiver must also be included in the cache strategy.
- The cache can grow indefinitely.

For primitive-only arguments, a nested `Map` is safer:

```javascript
function getNestedCache(root, args) {
  let current = root;

  for (const arg of args) {
    if (!current.has(arg)) {
      current.set(arg, new Map());
    }

    current = current.get(arg);
  }

  return current;
}
```

This uses `Map` key identity rather than JSON serialization. For a complete production cache, distinguish a cached `undefined` result from a missing entry using `Map.has()`.

## **5. Implement a production-style curry utility**

Senior-level challenge

**Requirements:**

- Support placeholders.
- Support multiple arguments per call.
- Support explicit arity.
- Preserve `this` from the initial call.
- Avoid shared mutable argument arrays.
- Execute only when all required argument positions are filled.

### **Expected usage**

```javascript
const _ = Symbol("placeholder");

const user = {
  name: "John",

  calculate(a, b, c) {
    return `${this.name}: ${a + b + c}`;
  },
};

const curriedCalculate = curryAdvanced(user.calculate, 3);

const result = curriedCalculate.call(user, _, 20)(10, 30);

console.log(result); // John: 60
```

### **Complete solution**

```javascript
const PLACEHOLDER = Symbol("placeholder");

function curryAdvanced(fn, arity = fn.length) {
  function collect(args, context) {
    return function (...newArgs) {
      const merged = [...args];

      for (const value of newArgs) {
        const placeholderIndex = merged.indexOf(PLACEHOLDER);

        if (placeholderIndex !== -1) {
          merged[placeholderIndex] = value;
        } else {
          merged.push(value);
        }
      }

      const complete =
        merged.length >= arity &&
        merged.slice(0, arity).every((value) => value !== PLACEHOLDER);

      if (complete) {
        return fn.apply(context, merged);
      }

      return collect(merged, context);
    };
  }

  return function (...args) {
    if (arity === 0) {
      return fn.apply(this, args);
    }

    return collect(args, this);
  };
}
```

### **Test cases**

```javascript
const _ = PLACEHOLDER;

const user = {
  name: "John",

  calculate(a, b, c) {
    return `${this.name}: ${a + b + c}`;
  },
};

const curriedCalculate = curryAdvanced(user.calculate, 3);

// 1. One argument at a time
console.log(curriedCalculate.call(user, 10)(20)(30));
// John: 60

// 2. Multiple arguments
console.log(curriedCalculate.call(user, 10, 20)(30));
// John: 60

// 3. Placeholder
console.log(curriedCalculate.call(user, _, 20)(10, 30));
// John: 60

// 4. Multiple placeholders
console.log(curriedCalculate.call(user, _, _, 30)(10)(20));
// John: 60

// 5. Independent chains
const first = curriedCalculate.call(user, 10);
const second = curriedCalculate.call(user, 100);

console.log(first(20)(30)); // John: 60
console.log(second(200)(300)); // John: 600
```

### **How this implementation works**

| Feature             | Implementation                    |
| ------------------- | --------------------------------- |
| Multiple arguments  | `...newArgs`                      |
| Placeholder         | `PLACEHOLDER` symbol              |
| Argument collection | `merged` array                    |
| Explicit arity      | `arity` parameter                 |
| Preserve `this`     | `fn.apply(context, merged)`       |
| Independent chains  | New array for each invocation     |
| Completion          | All required positions are filled |

**Design decision:** This utility captures `this` from the initial invocation and retains it for the entire chain. If a different receiver is required, start a new chain.

# **Interview revision: Complexity and edge cases**

| Problem         | Main concept                 | Important edge case                |
| --------------- | ---------------------------- | ---------------------------------- |
| `curryRight`    | Reverse argument collection  | Extra arguments                    |
| `uncurry`       | Repeated function invocation | Non-function intermediate result   |
| `composeAsync`  | Promise chaining             | Rejection propagation              |
| `memoizeCurry`  | Cache completed results      | Cache-key collisions               |
| `curryAdvanced` | Argument merging             | Placeholder positions and receiver |

## **Practice quiz**

**Advanced currying quiz**

0/5 answered

**1. In curryRight, where are new arguments inserted?**

At the beginning

At the end

They replace all previous arguments

**2. What does uncurry do?**

Converts a normal function to a Promise

Converts a curried function into a multi-argument function

Reverses arguments

**3. What does composeAsync use to preserve sequential execution?**

Promise.all

Promise.then

setTimeout

**4. Why is JSON.stringify not an ideal universal memoization key?**

It cannot serialize every value safely

It always creates random strings

It only works with numbers

**5. When should a placeholder-curried function execute?**

Whenever any argument arrives

When all required positions are filled

Only after a timer

Check answers

**Senior developer recommendation:** The most valuable implementation to master is `curryAdvanced`. It combines closures, lexical scope, argument collection, symbols, function context, and immutable state management—the concepts interviewers are looking for beyond basic currying syntax.

**Currying** is a functional programming technique where a function with multiple arguments is transformed into a sequence of functions, each taking **one argument at a time**. Currying is commonly discussed alongside closures, higher-order functions, and functional programming concepts in JavaScript interview guidelines. [\[Interview...JavaScript \| PDF\]](https://persistentsystems.sharepoint.com/sites/Pi/HR/Talent-Management/Documents/Interview%20Guidelines%20and%20Standards-HTML-CSS-JavaScript.pdf?web=1)

# Normal Function

```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(add(10, 20, 30));
```

Output:

```text
60
```

---

# Curried Version

```javascript
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add(10)(20)(30));
```

Output:

```text
60
```

---

# Arrow Function Version

```javascript
const add = (a) => (b) => (c) => a + b + c;

console.log(add(10)(20)(30));
```

Output:

```text
60
```

---

# How Does It Work?

```javascript
add(10);
```

returns:

```javascript
function(b) {
  return function(c) {
    return 10 + b + c;
  }
}
```

Then:

```javascript
add(10)(20);
```

returns:

```javascript
function(c) {
  return 10 + 20 + c;
}
```

Finally:

```javascript
add(10)(20)(30);
```

returns:

```text
60
```

This works because of **closures**.

---

# Currying and Closures

```javascript
function multiply(a) {
  return function (b) {
    return a * b;
  };
}

const double = multiply(2);

console.log(double(5));
```

Output:

```text
10
```

The inner function remembers:

```javascript
a = 2;
```

through closure.

---

# Real World Example

## Tax Calculator

```javascript
function tax(rate) {
  return function (amount) {
    return amount * rate;
  };
}
```

Create reusable functions:

```javascript
const gst18 = tax(0.18);

const gst5 = tax(0.05);

console.log(gst18(1000));

console.log(gst5(1000));
```

Output:

```text
180
50
```

---

# React Example

Imagine different button handlers.

Without currying:

```js
<button onClick={() => handleClick(1)}>Edit</button>
```

Using currying:

```js
const handleClick = (id) => () => console.log(id);
```

```js
<button onClick={handleClick(1)}>Edit</button>
```

---

# Generic Curry Function

Interview Favourite:

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return function (...nextArgs) {
      return curried(...args, ...nextArgs);
    };
  };
}
```

Usage:

```javascript
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3));

console.log(curriedSum(1, 2)(3));

console.log(curriedSum(1)(2, 3));
```

Output:

```text
6
6
6
```

---

# Currying vs Partial Application

### Currying

```javascript
add(10)(20)(30);
```

One argument at a time.

---

### Partial Application

```javascript
function add(a, b, c) {
  return a + b + c;
}

const partial = add.bind(null, 10);

partial(20, 30);
```

Output:

```text
60
```

---

# Interview Use Cases

```text
✅ Reusable functions
✅ Event handlers in React
✅ Functional programming
✅ Dependency injection
✅ Configuration APIs
✅ Function composition
```

---

# Senior React Interview Answer

> Currying is a technique where a function taking multiple arguments is transformed into a chain of functions that each accept a single argument. It relies on closures to preserve previously supplied arguments. Currying improves reusability, supports function composition, and is commonly used in React event handlers, functional programming patterns, and utility libraries. A curried function like `add(1)(2)(3)` is equivalent to calling a normal function `add(1, 2, 3)`, but allows partial application of arguments over time.
> **Currying has several practical uses in React**, especially for event handlers, reusable logic, and component configuration. It's closely related to **closures** and **higher-order functions**, which are listed as important JavaScript interview topics in the frontend interview guidelines. [\[Interview...Algorithms \| PDF\]](https://persistentsystems.sharepoint.com/sites/Pi/HR/Talent-Management/Documents/Interview%20Guidelines%20and%20Standards%20-%20Design%20Patterns%20and%20Algorithms.pdf?web=1)

# 1. Event Handlers with Parameters

One of the most common React use cases.

### Without Currying

```js
function UserList() {
  const handleDelete = (id) => {
    console.log("Delete:", id);
  };

  return <button onClick={() => handleDelete(101)}>Delete</button>;
}
```

---

### With Currying

```js
function UserList() {
  const handleDelete = (id) => () => {
    console.log("Delete:", id);
  };

  return <button onClick={handleDelete(101)}>Delete</button>;
}
```

### Flow

```text
handleDelete(101)
      ↓
returns function
      ↓
React executes it
when clicked
```

---

# 2. Reusable Form Handlers

For large forms.

```js
function Form() {

  const [form, setForm] =
    useState({
      firstName: "",
      lastName: ""
    });

  const handleChange =
    field =>
      e => {

        setForm(prev => ({
          ...prev,
          e.target.value
        }));

      };

  return (
    <>
      <input
        onChange={
          handleChange(
            "firstName"
          )
        }
      />

      <input
        onChange={
          handleChange(
            "lastName"
          )
        }
      />
    </>
  );
}
```

### Benefit

Instead of:

```javascript
handleFirstNameChange;
handleLastNameChange;
handleEmailChange;
```

you create:

```javascript
handleChange(field);
```

once.

---

# 3. Role-Based Actions

Very useful given your frequent RBAC discussions.

```js
const performAction = (role) => (action) => () => {
  console.log(`${role} can ${action}`);
};
```

Usage:

```js
<button onClick={performAction("admin")("delete")}>Delete User</button>
```

Output:

```text
admin can delete
```

---

# 4. API Service Configuration

```javascript
const createApiClient = (baseUrl) => (endpoint) =>
  fetch(`${baseUrl}${endpoint}`);
```

Usage:

```javascript
const api = createApiClient("https://api.com");

api("/users");
api("/posts");
```

This is currying plus partial application.

---

# 5. React Table Actions

Common in enterprise dashboards.

```js
const handleRowAction = (action) => (rowId) => () => {
  console.log(action, rowId);
};
```

Usage:

```js
<button
  onClick={
    handleRowAction(
      "edit"
    )(101)
  }
>
  Edit
</button>

<button
  onClick={
    handleRowAction(
      "delete"
    )(101)
  }
>
  Delete
</button>
```

Output:

```text
edit 101
delete 101
```

---

# 6. Custom Hooks

Currying is useful when building reusable hooks.

```js
const usePermission = (role) => (permission) => role === permission;
```

Usage:

```javascript
const checkAdmin = usePermission("admin");

console.log(checkAdmin("admin"));
```

Output:

```text
true
```

---

# 7. Redux Action Creators

```javascript
const updateField = (field) => (value) => ({
  type: "UPDATE",
  payload: {
    field,
    value,
  },
});
```

Usage:

```javascript
dispatch(updateField("name")("Sudhir"));
```

---

# Interview Comparison

### Normal Function

```javascript
handleClick(id);
```

Call immediately.

---

### Curried Function

```javascript
handleClick(id)();
```

Returns another function.

Useful for:

```text
✅ Event handlers
✅ Form updates
✅ API configuration
✅ Reusable hooks
✅ Redux actions
✅ Permission checks
```

# Senior React Interview Answer

> Currying is particularly useful in React for creating reusable event handlers, form field handlers, role-based actions, and configurable APIs. It allows arguments to be supplied progressively while leveraging closures to retain state. Common examples include `handleChange(field)(event)`, `handleDelete(id)()`, and Redux action creators. Currying improves code reuse and helps avoid repetitive handler definitions in large React applications. [\[Interview...Algorithms \| PDF\]](https://persistentsystems.sharepoint.com/sites/Pi/HR/Talent-Management/Documents/Interview%20Guidelines%20and%20Standards%20-%20Design%20Patterns%20and%20Algorithms.pdf?web=1)

const createApi =
baseUrl =>
endpoint =>
`${baseUrl}${endpoint}`;

const api =
createApi(
"<https://api.company.com>"
);

console.log(
api("/users")
);

console.log(
api("/orders")
);

const updateField =
field =>
value => ({
type: "UPDATE",
payload: {
field,
value
}
});

console.log(
updateField(
"name"
)("Sudhir")
);

Absolutely. **Currying shines in large React and enterprise applications** because it helps create reusable, configurable functions.

# 1. Permission-Based Access (RBAC)

Very relevant for admin/manager/user roles.

```javascript
const hasPermission = (role) => (permission) =>
  permissions[role]?.includes(permission);

const adminAccess = hasPermission("admin");

console.log(adminAccess("delete-user"));

console.log(adminAccess("edit-user"));
```

Output:

```text
true
true
```

Benefits:

```text
✅ Reusable
✅ Cleaner RBAC logic
✅ Easy testing
```

---

# 2. Logger Factory

Enterprise applications often need different loggers.

```javascript
const logger = (level) => (message) => console.log(`[${level}] ${message}`);

const info = logger("INFO");

const error = logger("ERROR");

info("Application Started");
error("Database Failed");
```

Output:

```text
[INFO] Application Started
[ERROR] Database Failed
```

---

# 3. API Client Builder

```javascript
const createApiClient = (baseUrl) => (endpoint) =>
  fetch(`${baseUrl}${endpoint}`);

const githubApi = createApiClient("https://api.github.com");

githubApi("/users");
githubApi("/repos");
```

---

# 4. Feature Flags

```javascript
const isEnabled = (config) => (feature) => config[feature];

const checkFeature = isEnabled({
  darkMode: true,
  betaFeature: false,
});

console.log(checkFeature("darkMode"));
```

Output:

```text
true
```

---

# 5. React Table Actions

Common in enterprise dashboards.

```js
const handleAction =
  action =>
    id =>
      () =>
        console.log(
          action,
          id
        );

<button
  onClick={
    handleAction(
      "edit"
    )(101)
  }
>
  Edit
</button>

<button
  onClick={
    handleAction(
      "delete"
    )(101)
  }
>
  Delete
</button>
```

Output:

```text
edit 101
delete 101
```

---

# 6. Form Validation Rules

```javascript
const minLength = (min) => (value) => value.length >= min;

const validatePassword = minLength(8);

console.log(validatePassword("password123"));
```

Output:

```text
true
```

---

# 7. React Hook Configuration

```javascript
const createFetcher = (baseUrl) => async (endpoint) => {
  const response = await fetch(`${baseUrl}${endpoint}`);

  return response.json();
};

const fetchApi = createFetcher("/api");

fetchApi("/users");
fetchApi("/orders");
```

---

# 8. Redux Middleware Style

Redux itself uses currying extensively. The training material in your environment shows middleware implemented as:

```javascript
const myLogger = (store) => (next) => (action) => {
  console.log(action);
  next(action);
};
```

and notes that `connect()` is a currying-based API.

General shape:

```javascript
const middleware = (store) => (next) => (action) => {
  console.log(action.type);

  next(action);
};
```

---

# 9. Internationalisation (i18n)

```javascript
const translate = (language) => (key) => dictionary[language][key];

const t = translate("en");

console.log(t("welcome"));
```

Output:

```text
Welcome
```

---

# 10. Theme Provider

```javascript
const theme = (themeName) => (property) => themes[themeName][property];

const darkTheme = theme("dark");

console.log(darkTheme("background"));
```

Output:

```text
#000
```

---

# Senior React Interview Answer

Real-world currying use cases include:

```text
✅ Event Handlers
✅ Form Handlers
✅ Validation Functions
✅ API Client Builders
✅ Redux Middleware
✅ Permission Checks (RBAC)
✅ Feature Flags
✅ Logging Utilities
✅ Internationalisation (i18n)
✅ Theme Configuration
✅ Custom Hooks
```

The biggest advantage is **reusability through closures**. You configure a function once:

```javascript
const adminCheck = hasPermission("admin");
```

and reuse it throughout the application without repeatedly passing the same arguments. This pattern is heavily used in React, Redux middleware, functional programming utilities, and enterprise-scale frontend architectures.

---

# **What Is Currying in JavaScript?**

Your notes cover basic currying, generic currying, infinite currying, placeholders, partial application, closures, and React use cases.

The central concept is:

**Currying is a functional programming technique that transforms a function accepting multiple arguments into a sequence of functions, where each function accepts one argument at a time.**

It allows us to supply arguments progressively and create reusable functions.

For a senior JavaScript / React interview, it is important to understand not only the definition but also the differences between currying, partial application, closures, and higher-order functions.

## **1. Normal function vs curried function**

### **Normal function**

A normal function accepts multiple arguments in a single invocation.

```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(add(10, 20, 30)); // 60
```

All three arguments are supplied together.

### **Curried function**

The same function can be written using nested functions:

```javascript
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add(10)(20)(30)); // 60
```

Arrow function equivalent:

```javascript
const add = (a) => (b) => (c) => a + b + c;

console.log(add(10)(20)(30)); // 60
```

### **What happens internally?**

## **Currying execution flow**

**add(10)**

Captures a = 10

Returns function

**add(10)(20)**

Captures b = 20

Returns function

**add(10)(20)(30)**

Uses a = 10, b = 20, c = 30

Returns 60

The inner functions remember previously supplied arguments through **closures**.

## **2. Currying and closures**

A closure is one of the fundamental concepts behind currying.

Consider:

```javascript
function multiply(a) {
  return function (b) {
    return a * b;
  };
}

const double = multiply(2);

console.log(double(5)); // 10
console.log(double(10)); // 20
console.log(double(15)); // 30
```

When we execute:

```javascript
const double = multiply(2);
```

The outer function returns an inner function that retains access to `a = 2`.

Even after `multiply()` finishes execution, the inner function can still access that variable.

**Why is this useful?**

We can configure a function once and reuse it with different inputs.

## **3. Currying vs partial application**

This is one of the most frequently asked interview questions.

Although they are related, they are not the same.

### **Currying**

Converts a multi-argument function into a sequence of single-argument functions.

```javascript
const add = (a) => (b) => (c) => a + b + c;

console.log(add(10)(20)(30)); // 60
```

### **Partial application**

Pre-fills some arguments of a function and returns a function accepting the remaining arguments.

```javascript
function add(a, b, c) {
  return a + b + c;
}

const add10 = add.bind(null, 10);

console.log(add10(20, 30)); // 60
```

### **Comparison**

| Feature          | Currying                              | Partial application                          |
| ---------------- | ------------------------------------- | -------------------------------------------- |
| Purpose          | Transform function argument structure | Pre-fill some arguments                      |
| Argument passing | One at a time in classic currying     | Remaining arguments can be supplied together |
| Output           | Nested functions                      | Function with some arguments already applied |
| Example          | `add(10)(20)(30)`                     | `add10(20, 30)`                              |

Important: Currying can enable partial application, but partial application does not necessarily require currying.

## **4. Generic curry function — interview favourite**

In real applications, we cannot manually write nested functions for every operation. We can create a reusable `curry()` utility.

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}
```

### **Example**

```javascript
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
console.log(curriedSum(1)(2, 3)); // 6
console.log(curriedSum(1, 2, 3)); // 6
```

### **How does it work?**

The generic curry function checks:

```javascript
args.length >= fn.length;
```

- `fn.length` tells us how many declared parameters the original function has.
- If enough arguments have been collected, execute the original function.
- Otherwise, return another function to collect more arguments.

For `sum(a, b, c)`, `fn.length` is `3`.

| Invocation            | Arguments collected | Result   |
| --------------------- | ------------------- | -------- |
| `curriedSum(1)`       | 1                   | Function |
| `curriedSum(1)(2)`    | 2                   | Function |
| `curriedSum(1)(2)(3)` | 3                   | 6        |

**Important distinction:** This generic implementation supports both single-argument currying and grouped argument collection. Strict mathematical currying accepts one argument at each stage.

### **Limitations of**`fn.length`

```javascript
function example(a, b = 10, c) {}

console.log(example.length); // 1
```

Default parameters and rest parameters can make `fn.length` unsuitable for determining the intended arity.

A more flexible implementation accepts explicit arity:

```javascript
function curry(fn, arity = fn.length) {
  return function curried(...args) {
    if (args.length >= arity) {
      return fn.apply(this, args);
    }

    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
}
```

Usage:

```javascript
const sum = (...numbers) => numbers.reduce((total, num) => total + num, 0);

const curriedSum = curry(sum, 3);

console.log(curriedSum(1)(2)(3)); // 6
```

This works because we explicitly specify that three arguments are required.

## **5. Different types of currying**

Your notes contain several variations. They should be understood as different currying patterns rather than interchangeable implementations.

### **A. Basic currying**

The number of arguments is known in advance.

```javascript
const add = (a) => (b) => (c) => a + b + c;

console.log(add(1)(2)(3)); // 6
```

### **B. Variadic or grouped-argument currying**

Multiple arguments can be supplied in each invocation.

```javascript
function curry(fn) {
  function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return (...nextArgs) => curried(...args, ...nextArgs);
  }

  return curried;
}

const sum = (a, b, c, d) => a + b + c + d;

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)(4)); // 10
console.log(curriedSum(1, 2)(3, 4)); // 10
console.log(curriedSum(1)(2, 3, 4)); // 10
```

### **C. Infinite currying**

The number of arguments is not predefined. An explicit termination condition is used.

```javascript
function sum(a) {
  let total = a;

  function next(b) {
    if (arguments.length === 0) {
      return total;
    }

    total += b;
    return next;
  }

  return next;
}

console.log(sum(1)(2)(3)()); // 6
console.log(sum(5)(10)(15)()); // 30
```

Here, `arguments.length === 0` means only an empty invocation terminates the chain.

### **D. Currying with primitive conversion**

Instead of using an empty call, JavaScript's primitive conversion mechanism can retrieve the result.

```javascript
function sum(a) {
  let total = a;

  function next(b) {
    total += b;
    return next;
  }

  next.valueOf = () => total;
  next.toString = () => String(total);

  return next;
}

console.log(+sum(1)(2)(3)); // 6
```

The unary `+` operator requests numeric conversion.

### **E. Currying with placeholders**

Placeholders allow arguments to be supplied later, even when earlier positions are not yet known.

For example, we want to divide 10 by 2:

```javascript
divide(10, 2); // 5
```

We can also create a partially configured function:

```javascript
const divideBy = divide(10);

divideBy(2); // 5
```

Or use a placeholder to fill an argument position later.

A working implementation:

```javascript
const PLACEHOLDER = Symbol("placeholder");

function curryWithPlaceholder(fn) {
  function mergeArgs(previousArgs, newArgs) {
    const merged = [...previousArgs];
    const remaining = [...newArgs];

    for (let i = 0; i < merged.length; i++) {
      if (merged[i] === PLACEHOLDER && remaining.length > 0) {
        merged[i] = remaining.shift();
      }
    }

    return [...merged, ...remaining];
  }

  function curried(...args) {
    const complete =
      args.length >= fn.length &&
      args.slice(0, fn.length).every((arg) => arg !== PLACEHOLDER);

    if (complete) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      return curried.apply(this, mergeArgs(args, nextArgs));
    };
  }

  return curried;
}

const divide = curryWithPlaceholder((a, b) => a / b);

console.log(divide(10, 2)); // 5
console.log(divide(10)(2)); // 5
console.log(divide(PLACEHOLDER, 2)(10)); // 5
console.log(divide(PLACEHOLDER, PLACEHOLDER)(10, 2)); // 5
```

This is a more advanced form of currying. Placeholder support is not part of basic JavaScript currying and must be implemented explicitly.

### **Comparison of the patterns**

| Pattern              | Example            | How it finishes               |
| -------------------- | ------------------ | ----------------------------- |
| Basic                | `add(1)(2)(3)`     | Required arguments collected  |
| Grouped arguments    | `add(1, 2)(3)`     | Required arguments collected  |
| Infinite             | `sum(1)(2)(3)()`   | Empty invocation              |
| Primitive conversion | `+sum(1)(2)(3)`    | Numeric conversion            |
| Placeholder          | `divide(_, 2)(10)` | All required positions filled |

## **6. React use cases for currying**

Currying is useful in React when we want to create reusable handlers by configuring arguments ahead of time.

### **A. Event handlers with parameters**

Without currying:

```js
function UserList() {
  const handleDelete = (id) => {
    console.log("Delete:", id);
  };

  return <button onClick={() => handleDelete(101)}>Delete</button>;
}
```

With currying:

```js
function UserList() {
  const handleDelete = (id) => () => {
    console.log("Delete:", id);
  };

  return <button onClick={handleDelete(101)}>Delete</button>;
}
```

Execution flow:

1. React renders the component.
2. `handleDelete(101)` executes and returns a function.
3. React receives that returned function as the event handler.
4. When clicked, React invokes the returned function.

**Important:** Currying does not eliminate the need to create a function. Both approaches create a callback; currying provides a reusable way to configure it.

### **B. Reusable form handlers**

This is especially useful for large forms with multiple fields.

```js
import { useState } from "react";

function UserForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleChange = (field) => (event) => {
    const value = event.target.value;

    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <>
      <input
        value={form.firstName}
        onChange={handleChange("firstName")}
        placeholder="First name"
      />

      <input
        value={form.lastName}
        onChange={handleChange("lastName")}
        placeholder="Last name"
      />

      <input
        value={form.email}
        onChange={handleChange("email")}
        placeholder="Email"
      />
    </>
  );
}
```

Notice the computed property:

```javascript
[field]: value
```

It dynamically updates the selected field without creating separate event handlers for every input.

### **C. Role-based actions (RBAC)**

```javascript
const createPermissionChecker = (permissions) => (role) => (permission) =>
  permissions[role]?.includes(permission) ?? false;

const checkPermission = createPermissionChecker({
  admin: ["delete-user", "edit-user"],
  manager: ["edit-user"],
  user: ["view-profile"],
});

const isAdmin = checkPermission("admin");

console.log(isAdmin("delete-user")); // true
console.log(isAdmin("edit-user")); // true
```

This allows permission configuration to be reused.

**Enterprise security note:** Frontend permission checks only control UI visibility and interactions. Actual authorization must always be enforced by the backend.

### **D. API client configuration**

```javascript
const createApiClient = (baseUrl) => (endpoint) =>
  fetch(`${baseUrl}${endpoint}`);

const api = createApiClient("/api");

api("/users");
api("/orders");
api("/products");
```

The base URL is configured once and reused.

A production API client should also handle authentication, response validation, error handling, and request cancellation where appropriate.

### **E. Redux middleware**

Redux middleware demonstrates nested function composition:

```javascript
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Previous state:", store.getState());
  console.log("Action:", action);

  const result = next(action);

  console.log("Next state:", store.getState());

  return result;
};
```

The structure is:

```plaintext
middleware
    |
    v
store =>
    |
    v
next =>
    |
    v
action =>
    |
    v
Execute middleware logic
```

This is a practical example of currying combined with higher-order functions.

### **F. Validation functions**

```javascript
const minLength = (min) => (value) => value.length >= min;

const maxLength = (max) => (value) => value.length <= max;

const validatePassword = minLength(8);
const validateUsername = maxLength(20);

console.log(validatePassword("password123")); // true
console.log(validateUsername("sudhir")); // true
```

Each validation function is configured once and reused.

## **7. Important corrections to your original code**

Some implementations in your notes demonstrate useful ideas but have bugs or design limitations. These are worth correcting before using them in interviews.

### **A. Generic curry with a shared arguments array**

Your original implementation:

```javascript
const curry = (fn) => {
  const args = [];

  const curried = (...newArgs) => {
    args.push(...newArgs);

    if (args.length < fn.length) {
      return curried;
    }

    return fn(...args);
  };

  return curried;
};
```

It works for this example:

```javascript
const sum = (a, b, c) => a + b + c;

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
```

However, it has an important problem: **the shared arguments array is mutable**.

```javascript
const add = curry((a, b) => a + b);

const first = add(10); // Function
const result = add(20); // 30
```

The second call uses the same stored arguments, so independent invocations cannot be safely created.

Prefer the immutable argument accumulation implementation shown earlier, which creates a new argument array at every stage.

### **B. Infinite currying implementation**

Your original implementation:

```javascript
const infiniteCurry = (fn) => {
  const next = (...args) => {
    return (x) => {
      if (x === undefined) {
        return fn(...args);
      }

      return next(...args, x);
    };
  };

  return next();
};
```

There is a mismatch in your example:

```javascript
const infiniteSum = infiniteCurry((args) => args.reduce((a, b) => a + b, 0));
```

The implementation calls `fn(...args)`, passing individual arguments, but the callback expects one array.

Correct implementation:

```javascript
const infiniteCurry = (fn) => {
  const next = (...args) => {
    return function (...nextArgs) {
      if (nextArgs.length === 0) {
        return fn(...args);
      }

      return next(...args, ...nextArgs);
    };
  };

  return next();
};

const infiniteSum = infiniteCurry((...args) => args.reduce((a, b) => a + b, 0));

console.log(infiniteSum(1)(2)(3)(4)(5)()); // 15
```

This version also supports multiple arguments per invocation and uses an empty call as the termination condition.

### **C. Lazy currying**

Your lazy implementation stores arguments in a shared array and resets it after execution.

The issue is that after the required arguments are collected, it returns a number instead of the reusable function. It also shares mutable state between independent chains.

For ordinary reusable currying, prefer the immutable generic curry implementation.

Also, remember that currying is not the same as lazy evaluation. Lazy evaluation means delaying computation until the result is actually needed.

### **D. Object-oriented currying**

Your implementation:

```javascript
const objectCurry = (obj, fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(obj, args);
    }

    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
};
```

This is a valid way to preserve a specified object as `this` when the original function is eventually executed.

Example:

```javascript
const person = {
  name: "John",

  greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  },
};

const curriedGreet = objectCurry(person, person.greet);

console.log(curriedGreet("Hello")("!"));
// Hello, John!
```

The important part is:

```javascript
fn.apply(obj, args);
```

It explicitly supplies `person` as the execution context.

### **E. Custom hook example**

Your example:

```javascript
const usePermission = (role) => (permission) => role === permission;
```

This is a normal curried function, not really a custom React hook because it does not use React hooks.

A better name is:

```javascript
const createPermissionChecker = (role) => (permission) => role === permission;
```

Also, custom hooks must follow the Rules of Hooks when they use React hooks internally.

## **8. Real-world enterprise use cases**

Here are the most useful places to recognize currying in enterprise React applications.

| Use case             | Example                       | Benefit                        |
| -------------------- | ----------------------------- | ------------------------------ |
| Event handlers       | `handleDelete(id)`            | Reusable event callbacks       |
| Form handling        | `handleChange(field)`         | Dynamic field updates          |
| Validation           | `minLength(8)`                | Configurable validation        |
| API configuration    | `createApiClient(baseUrl)`    | Reusable API clients           |
| RBAC                 | `checkPermission(role)`       | Reusable permission checks     |
| Logging              | `logger("ERROR")`             | Configurable loggers           |
| Feature flags        | `isEnabled(config)`           | Reusable feature configuration |
| Redux middleware     | `store => next => action`     | Composable middleware          |
| Internationalization | `translate("en")`             | Language-specific translation  |
| Function composition | `pipe(filter(...), map(...))` | Declarative data processing    |

One additional example is a logger factory:

```javascript
const logger = (level) => (message) => console.log(`[${level}] ${message}`);

const info = logger("INFO");
const error = logger("ERROR");

info("Application started");
error("API request failed");
```

Output:

```plaintext
[INFO] Application started
[ERROR] API request failed
```

## **9. Currying vs related JavaScript concepts**

This comparison is particularly useful for senior interviews.

| Concept               | Meaning                                                 | Example              |
| --------------------- | ------------------------------------------------------- | -------------------- |
| Closure               | Remembers lexical variables                             | `multiply(2)`        |
| Higher-order function | Accepts or returns functions                            | `map(callback)`      |
| Currying              | Converts multi-argument functions into nested functions | `add(1)(2)`          |
| Partial application   | Pre-fills some arguments                                | `add.bind(null, 10)` |
| Function composition  | Combines multiple functions                             | `pipe(f, g, h)`      |
| Infinite currying     | Accepts an indefinite number of chained arguments       | `sum(1)(2)(3)()`     |
| Placeholder currying  | Allows arguments to be filled out of order              | `divide(_, 2)(10)`   |

## **10. Senior React interview answer**

If the interviewer asks, "What is currying in JavaScript and where have you used it in React?", you can answer:

**Interview-ready answer**

Currying is a functional programming technique in which a function accepting multiple arguments is transformed into a sequence of functions, each accepting one argument at a time.

It uses closures to retain previously supplied arguments.

In React applications, I can use currying to create reusable event handlers, dynamic form handlers, configurable validation functions, API clients, and permission-checking utilities.

For example, `handleChange(field)(event)` allows me to create a reusable form handler for multiple input fields without writing separate handlers for each field.

Currying also works well with higher-order functions and function composition, particularly when building reusable utility libraries and declarative data pipelines.

## **11. Interview practice questions**

Test your understanding with these questions.

**Currying knowledge check**

5/5 answered

**1. What is the main difference between currying and partial application?**

They are exactly the same

Currying transforms function arguments into nested functions; partial application pre-fills arguments

Partial application always accepts one argument

Currying only works with arrow functions

Correct

Currying changes the function's argument structure. Partial application fixes some arguments and returns a function for the remaining arguments.

**2. What JavaScript concept allows a curried function to remember previously supplied arguments?**

Prototype inheritance

Event bubbling

Closure

Hoisting

Incorrect — Closure

Closures preserve access to variables from the outer lexical environment.

**3. What does fn.length represent in a generic curry implementation?**

Number of arguments supplied so far

Number of declared parameters before the first default parameter

Number of functions returned

Number of arguments in the arguments object

Correct

Function.length has special rules: rest parameters are excluded, and counting stops before the first default parameter.

**4. Why is an immutable argument array useful in generic currying?**

It makes JavaScript synchronous

It avoids shared mutable argument state between independent chains

It eliminates closures

It automatically supports placeholders

Incorrect — It avoids shared mutable argument state between independent chains

Each branch gets its own accumulated arguments, so partially applied functions can be reused safely.

**5. What is the benefit of handleChange(field)(event) in React?**

It avoids React rendering

It creates a reusable handler configured for a particular field

It automatically validates every field

It replaces useState

Incorrect — It creates a reusable handler configured for a particular field

The first call configures the field; the returned function handles the change event.

# **2 / 5 correct**

Try again

## **12. Final revision notes**

Remember these five points for your interview:

1. **Currying:** Converts a multi-argument function into nested single-argument functions.
2. **Closure:** Retains previously supplied arguments.
3. **Partial application:** Preconfigures a function with some arguments.
4. **Generic curry:** Uses argument accumulation and often `fn.length`.
5. **React applications:** Useful for reusable event handlers, form handlers, validation, API configuration, and middleware.

**Most important distinction:** `add(1)(2)(3)` is classic currying, while `add.bind(null, 1)` is partial application. Both improve function reuse, but they solve the problem differently.
