# **Why do we need Currying in JavaScript?**

**Currying** is a technique in JavaScript where a function accepting multiple arguments is transformed into a sequence of functions, each accepting one argument at a time.

### **1. Normal function vs Curried function**

**Normal function**

```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(add(10, 20, 30)); // 60
```

**Curried function**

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

The execution happens step by step:

```javascript
add(10)(20)(30);

// First call:  a = 10
// Second call: b = 20
// Third call:  c = 30
// Result:      60
```

## **2. Why do we need currying?**

There are four important benefits.

### **Reason 1: Function reusability**

Suppose we want to create different discount calculators.

Without currying:

```javascript
function calculateDiscount(price, discount) {
  return price - (price * discount) / 100;
}

console.log(calculateDiscount(1000, 10));
console.log(calculateDiscount(2000, 10));
console.log(calculateDiscount(3000, 10));
```

With currying:

```javascript
function calculateDiscount(discount) {
  return function (price) {
    return price - (price * discount) / 100;
  };
}

const tenPercentDiscount = calculateDiscount(10);

console.log(tenPercentDiscount(1000)); // 900
console.log(tenPercentDiscount(2000)); // 1800
console.log(tenPercentDiscount(3000)); // 2700
```

We create the discount function once and reuse it.

### **Reason 2: Avoid passing the same arguments repeatedly**

Example: Logging messages with different log levels.

```javascript
function logger(level) {
  return function (message) {
    console.log(`[${level}] ${message}`);
  };
}

const errorLog = logger("ERROR");
const infoLog = logger("INFO");

errorLog("API failed");
// [ERROR] API failed

infoLog("User logged in");
// [INFO] User logged in
```

### **Reason 3: Function composition and configuration**

We can configure a function first and execute it later.

```javascript
function multiply(a) {
  return function (b) {
    return a * b;
  };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

### **Reason 4: Reusable validation functions**

```javascript
function minLength(min) {
  return function (value) {
    return value.length >= min;
  };
}

const validateUsername = minLength(5);
const validatePassword = minLength(8);

console.log(validateUsername("Sudhir")); // true
console.log(validatePassword("hello")); // false
```

## **3. Practical example: Currying in React**

Imagine a financial dashboard where we need to check permissions.

```javascript
function hasPermission(user) {
  return function (permission) {
    return user.permissions.includes(permission);
  };
}

const user = {
  permissions: ["portfolio:read", "transfer:create"],
};

const checkPermission = hasPermission(user);

console.log(checkPermission("portfolio:read")); // true
console.log(checkPermission("transfer:approve")); // false
```

We configure the user once and reuse the permission checker.

## **4. Implement your own curry function**

This is a common JavaScript interview question.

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

Usage:

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(curriedAdd(10)(20)(30)); // 60

console.log(curriedAdd(10, 20)(30)); // 60

console.log(curriedAdd(10)(20, 30)); // 60
```

This implementation supports passing multiple arguments per call.

Note: It uses `fn.length` to determine the expected number of arguments, so default and rest parameters can require special handling.

## **5. Currying vs Partial Application**

These concepts are related but different.

| Currying                                                 | Partial application                |
| -------------------------------------------------------- | ---------------------------------- |
| Converts a multi-argument function into nested functions | Fixes some arguments of a function |
| Usually one argument per function call                   | Can fix one or multiple arguments  |
| `add(1)(2)(3)`                                           | `addWithOne(1)(2, 3)`              |

Example:

```javascript
// Currying
const add = (a) => (b) => (c) => a + b + c;

console.log(add(1)(2)(3)); // 6

// Partial application
function sum(a, b, c) {
  return a + b + c;
}

const addOne = sum.bind(null, 1);

console.log(addOne(2, 3)); // 6
```

## **6. Senior-level interview questions**

1. What is the difference between currying and closure?
2. Can currying be implemented using `reduce()`?
3. How do you curry a function with unlimited arguments?
4. How does currying help with function composition?
5. What is the difference between currying and partial application?
6. What happens when a curried function receives more arguments than expected?
7. How would you implement `curry(fn)` supporting `curry(fn)(1, 2)(3)`?

**Interview-ready answer:**

Currying allows us to transform a function with multiple arguments into a sequence of single-argument functions. It improves reusability, avoids repeatedly passing common configuration values, and supports function composition. It is particularly useful in validation, logging, configuration, and reusable business logic.

# **JavaScript Currying – 7 Senior Interview Questions**

## **1. Difference between currying and closure?**

They are related concepts, but they solve different problems.

**Closure:** A function remembers variables from its outer lexical scope, even after the outer function has finished executing.

```javascript
function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3
```

The inner function remembers `count`. That's closure.

**Currying:** Transforming a function with multiple arguments into a sequence of functions.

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

The returned functions use closures to remember previously supplied arguments.

| Closure                                 | Currying                                 |
| --------------------------------------- | ---------------------------------------- |
| JavaScript language behavior            | Function transformation technique        |
| Remembers outer variables               | Accepts arguments incrementally          |
| Used for data privacy and state         | Used for reusable/configurable functions |
| Doesn't require multiple function calls | Usually involves multiple function calls |

**Interview point:** Currying commonly uses closures, but every closure is not currying.

## **2. Can currying be implemented using&#x20;**`reduce()`**?**

Yes. We can use `reduce()` to transform a list of arguments into nested function calls.

```javascript
function curryUsingReduce(fn) {
  return (...args) => args.reduce((result, arg) => result(arg), fn);
}
```

However, this implementation assumes every intermediate function accepts one argument and doesn't handle incomplete argument lists.

A more practical implementation using `reduce()`:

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
```

Usage:

```javascript
function add(a, b, c) {
  return a + b + c;
}

const sum = curry(add);

console.log(sum(10)(20)(30)); // 60
console.log(sum(10, 20)(30)); // 60
```

**Interview takeaway:** `reduce()` can help with function transformations, but a recursive implementation is generally clearer for implementing a reusable curry utility.

## **3. How do you curry a function with unlimited arguments?**

First, understand the requirement.

We want:

```javascript
add(1)(2)(3)(4)();
```

Output:

```javascript
10;
```

The empty function call tells us to calculate the result.

Implementation:

```javascript
function add(...initialArgs) {
  const sum = [...initialArgs];

  function inner(...nextArgs) {
    if (nextArgs.length === 0) {
      return sum.reduce((total, value) => total + value, 0);
    }

    sum.push(...nextArgs);

    return inner;
  }

  return inner;
}

console.log(add(1)(2)(3)(4)()); // 10

console.log(add(1, 2)(3)(4)()); // 10
```

**How does it work?**

1. First call stores initial arguments.
2. Each subsequent call adds more arguments.
3. An empty call calculates the total.

Important: This is a specific unlimited-argument chaining pattern, not the usual fixed-arity curry implementation.

## **4. How does currying help with function composition?**

Function composition combines smaller functions to create a larger function.

Consider:

```javascript
const multiply = (x) => x * 2;
const add = (x) => x + 10;

const result = add(multiply(5));

console.log(result); // 20
```

We can create a reusable composition function:

```javascript
const compose =
  (...functions) =>
  (value) =>
    functions.reduceRight((result, fn) => fn(result), value);

const result = compose(
  (x) => x + 10,
  (x) => x * 2,
);

console.log(result(5)); // 20
```

Currying helps by allowing functions to be configured independently.

Example:

```javascript
const multiply = (a) => (b) => a * b;

const add = (a) => (b) => a + b;

const double = multiply(2);
const addTen = add(10);

console.log(double(5)); // 10
console.log(addTen(5)); // 15
```

We can now compose these unary functions:

```javascript
const compose =
  (...fns) =>
  (value) =>
    fns.reduceRight((result, fn) => fn(result), value);

const calculate = compose(addTen, double);

console.log(calculate(5)); // 20
```

The execution is:

```plaintext
5 → multiply by 2 → 10 → add 10 → 20
```

## **5. Difference between currying and partial application?**

Both allow us to create reusable functions by supplying arguments in advance.

But their approaches differ.

**Currying**

Transforms a function into nested functions.

```javascript
const add = (a) => (b) => (c) => a + b + c;

console.log(add(1)(2)(3)); // 6
```

**Partial application**

Fixes some arguments of an existing function, leaving the remaining arguments to be supplied later.

```javascript
function add(a, b, c) {
  return a + b + c;
}

function partial(fn, ...fixedArgs) {
  return (...remainingArgs) => fn(...fixedArgs, ...remainingArgs);
}

const addOne = partial(add, 1);

console.log(addOne(2, 3)); // 6
```

| Currying                       | Partial application                      |
| ------------------------------ | ---------------------------------------- |
| Converts function structure    | Fixes some arguments                     |
| Usually one argument per stage | Can accept multiple arguments per stage  |
| `add(1)(2)(3)`                 | `addOne(2, 3)`                           |
| Produces nested functions      | Produces a function with fewer arguments |

## **6. What happens when a curried function receives more arguments than expected?**

It depends on the implementation.

Consider:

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

function add(a, b) {
  return a + b;
}

const sum = curry(add);

console.log(sum(10, 20, 30)); // 30
```

Why `30`?

JavaScript ignores extra arguments if the original function doesn't use them.

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(10, 20, 30)); // 30
```

Here, `fn.length` is `2`. Once two or more arguments are supplied, the curried function invokes the original function.

Other implementations might reject extra arguments or collect them.

**Senior interview point:** Always clarify the expected behavior for extra arguments before implementing a curry utility.

## **7. Implement&#x20;**`curry(fn)`**&#x20;supporting&#x20;**`curry(fn)(1, 2)(3)`**.**

Interview implementation

Requirements:

```javascript
curry(fn)(1)(2)(3);

curry(fn)(1, 2)(3);

curry(fn)(1)(2, 3);

curry(fn)(1, 2, 3);
```

All should work.

### **Implementation**

```javascript
function curry(fn) {
  function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  }

  return curried;
}
```

### **Test**

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3)); // 6

console.log(curriedAdd(1, 2)(3)); // 6

console.log(curriedAdd(1)(2, 3)); // 6

console.log(curriedAdd(1, 2, 3)); // 6
```

### **Execution flow**

For:

```javascript
curriedAdd(1, 2)(3);
```

**First call**

`curriedAdd(1, 2)`

Received 2 arguments; expected 3.

Returns another function.

**Second call**

`(3)`

Arguments are combined: [1, 2, 3].

Complete

`fn(1, 2, 3)`

**Result: 6**

### **Important edge cases**

This implementation is suitable for common interview questions, but has some limitations:

1. `fn.length` doesn't count parameters after the first default parameter.
2. Rest parameters don't contribute to `fn.length`.
3. Zero-argument functions need special consideration.
4. It doesn't support placeholder arguments such as `curry(fn)(_, 2)(1)`.
5. It preserves `this` from the final invocation, not necessarily the original invocation.

## **Test your understanding**

**Currying mini quiz**

0/4 answered

**1. What does a closure remember?**

Only the return value

Variables from its lexical scope

Only global variables

**2. Does calling useCounter() in two components automatically share state?**

Yes

No, each call has independent state

Only in StrictMode

**3. What does fn.length represent in a basic curry implementation?**

Number of calls

Declared parameter count

Number of returned functions

**4. Which is partial application?**

add(1)(2)(3)

Fixing one argument and returning a function for the rest

Combining two functions

Check answers

**Senior interview takeaway:** Currying is especially useful when you want to configure a function once and reuse it with different inputs. Understand closures, argument accumulation, function arity (`fn.length`), and partial application to implement it confidently.
