***currying.md***

You've provided various implementations and examples of currying in JavaScript. Let's break down each approach and understand the differences, advantages, and applications.

### 1. **Basic Curry Function (with Arity Check)**

```javascript
function curry(fn, arity = fn.length) {
  return function curried(...args) {
    if (args.length >= arity) {
      return fn(...args);
    } else {
      return function (...nextArgs) {
        return curried(...args, ...nextArgs);
      };
    }
  };
}
```

**Explanation:**

- This approach works by checking if the number of arguments passed (`args.length`) meets or exceeds the function's expected arity (`fn.length`).
- If so, it invokes the original function (`fn`). Otherwise, it returns a new function that accepts additional arguments.

**Example:**

```javascript
const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // Output: 6
```

**Pros:**

- Flexible and reusable for various functions.
- Handles different arities effectively.

### 2. **Simplified Curry Without Arity Check**

```javascript
function curry(fn) {
  return (first, ...args) =>
    args.length ? fn(first, ...args) : (...args2) => fn(first, ...args2);
}
```

**Explanation:**

- A simplified version of currying where it immediately checks if arguments are present. If so, it invokes the function; otherwise, it returns another function that takes the next arguments.

**Pros:**

- Shorter and more elegant for simpler cases.
- Avoids manual arity management.

### 3. **Currying with Reverse Argument Order**

```javascript
function curryr(fn) {
  return (first, ...args) =>
    args.length
      ? fn(first, ...args)
      : (innerFirst, ...args2) => fn(innerFirst, first, ...args2);
}
```

**Explanation:**

- This version changes the order in which arguments are passed to the original function. It’s essentially a reversal in how arguments are currying.

**Pros:**

- Useful if you need to reverse the argument order for some specific use cases.

### 4. **Currying with Immediate Invocation**

```javascript
function multiply(a, b, c) {
  return a * b * c;
}

function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      return function (...args2) {
        return curried.apply(this, args.concat(args2));
      };
    }
  };
}
```

**Explanation:**

- This implementation uses `apply` to invoke the function once enough arguments are provided.
- It collects arguments into an array and recursively invokes the curried function.

**Pros:**

- Simple and easy-to-understand approach to currying.
- Uses `apply` for flexible argument handling.

### 5. **Manual Function Nesting for Currying**

```javascript
function multiply_curried(a) {
  return function (b) {
    return function (c) {
      return a * b * c;
    };
  };
}
```

**Explanation:**

- This is a manual, multi-layered curried version where each function returns the next function with one parameter.
- It's straightforward but verbose compared to the more generic curried function.

**Pros:**

- Easy to understand and works well with simple use cases.
- Explicit control over each curried layer.

### 6. **Concise Arrow Function Currying**

```javascript
let multiply_curried = (a) => (b) => (c) => {
  return a * b * c;
};
```

**Explanation:**

- The arrow function style condenses the previous example, but still provides the same behavior.

**Pros:**

- Shorter and more concise than traditional function syntax.

### 7. **Recursive Currying with Reduced Arguments**

```javascript
function curry(func) {
  return function curriedFunc(...args) {
    if (args.length >= func.length) {
      return func(...args);
    } else {
      return function (...next) {
        return curriedFunc(...args, ...next);
      };
    }
  };
}
```

**Explanation:**

- This approach handles the function recursively, checking if the number of arguments provided meets the expected number.
- If not, it recursively collects more arguments until the function is ready to be invoked.

**Pros:**

- Works well for variadic functions where the number of arguments is variable.

### 8. **Flexible Currying with Sum Function**

```javascript
function sum(a, b, c) {
  if (a !== undefined && b !== undefined && c !== undefined) {
    return a + b + c;
  }
  if (a !== undefined && b !== undefined) {
    return function (c) {
      return sum(a, b, c);
    };
  }
  return function (b, c) {
    if (b !== undefined && c !== undefined) {
      return sum(a, b, c);
    }
    return function (c) {
      return sum(a, b, c);
    };
  };
}
```

**Explanation:**

- This implementation manages partial application and currying for the sum of three numbers. It returns functions as needed and ensures that the sum is computed when all arguments are provided.

**Pros:**

- Handles partial application effectively.
- Allows flexibility in how the function is called.

### 9. **Sum with Recursion for Multiple Arguments**

```javascript
function sum() {
  const args = arguments;

  if (args.length === countOfValues) {
    return Array.prototype.reduce.call(args, (a, b) => a + b);
  }

  return function () {
    return sum(...args, ...arguments);
  };
}
```

**Explanation:**

- This approach allows the `sum` function to accumulate values recursively until it has enough arguments to perform the calculation.
- The function keeps collecting arguments until it has all the expected ones.

**Pros:**

- Flexible and can handle an arbitrary number of arguments.

### 10. **Curry with Placeholder**

```javascript
function curry(func) {
  return function curried(...args) {
    const complete =
      args.length >= func.length &&
      !args.slice(0, func.length).includes(curry.placeholder);
    if (complete) return func.apply(this, args);
    return function (...newArgs) {
      const res = args.map((arg) =>
        arg === curry.placeholder && newArgs.length ? newArgs.shift() : arg
      );
      return curried(...res, ...newArgs);
    };
  };
}

curry.placeholder = Symbol();
```

**Explanation:**

- This version of currying supports placeholders (represented by `curry.placeholder`), allowing for more flexible partial application.
- It replaces placeholders with actual arguments when they are provided.

**Pros:**

- Extremely flexible, as placeholders can be used to specify which arguments to fill in later.

### 11. **Variadic Function for Multiple Arguments**

```javascript
function variadic(fn) {
  return function (...args) {
    return fn.apply(this, args);
  };
}
```

**Explanation:**

- A function that accepts a variable number of arguments and invokes the original function with those arguments.

**Example:**

```javascript
const add = variadic((...args) => args.reduce((sum, num) => sum + num, 0));
console.log(add(1, 2, 3, 4, 5)); // Output: 15
```

**Pros:**

- Useful for functions that can take a variable number of arguments.
- Allows the original function to accept and process variadic arguments.

### Conclusion

- **Basic currying** is useful for breaking down functions that take multiple arguments into multiple stages.
- **Placeholders** enhance flexibility, allowing for partial application without worrying about argument order.
- **Variadic functions** are useful for scenarios where the number of arguments is not fixed and may vary from call to call.
- The most common and effective use of currying is in scenarios like building reusable functions or partial application, especially when dealing with highly dynamic or configurable functions.

***************************************

# **JavaScript Currying – Complete Explanation and Code Review**

Currying is a technique in JavaScript where a function that normally accepts multiple arguments is transformed into a sequence of functions, each accepting arguments incrementally.

For example:

```javascript
// Normal function
function add(a, b, c) {
  return a + b + c;
}

console.log(add(1, 2, 3)); // 6

// Curried function
const curriedAdd = a => b => c => a + b + c;

console.log(curriedAdd(1)(2)(3)); // 6
```

The key idea is that each function remembers the arguments supplied in earlier calls through **closures**.

Let's review all 11 approaches, including where they work, where they fail, and which implementations are suitable for interviews.

## **1. Basic currying with an arity check**

```javascript
function curry(fn, arity = fn.length) {
  return function curried(...args) {
    if (args.length >= arity) {
      return fn(...args);
    }

    return function (...nextArgs) {
      return curried(...args, ...nextArgs);
    };
  };
}
```

**How it works:**

1. `fn.length` determines the expected number of parameters.
2. `args` stores arguments received so far.
3. If enough arguments are available, the original function executes.
4. Otherwise, another function is returned to collect more arguments.

Example:

```javascript
const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6
console.log(curriedAdd(1, 2, 3)); // 6
```

**Important correction:** This implementation does not preserve the original function's `this` context. A more robust version is:

```javascript
function curry(fn, arity = fn.length) {
  function curried(...args) {
    if (args.length >= arity) {
      return Reflect.apply(fn, this, args);
    }

    const context = this;

    return function (...nextArgs) {
      return curried.apply(
        context,
        [...args, ...nextArgs]
      );
    };
  }

  return curried;
}
```

Note that `fn.length` has limitations:

- Default parameters can reduce the reported length.
- Rest parameters are not counted.
- An explicit arity is useful when the function's expected argument count differs from `fn.length`.

For example:

```javascript
function calculate(a, b = 10, c) {}

console.log(calculate.length); // 1
```

## **2. Simplified currying without an arity check**

```javascript
function curry(fn) {
  return (first, ...args) =>
    args.length
      ? fn(first, ...args)
      : (...args2) => fn(first, ...args2);
}
```

This implementation is not a general-purpose curry function.

For example:

```javascript
const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);

console.log(curriedAdd(1, 2, 3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6
```

But:

```javascript
console.log(curriedAdd(1)(2)(3));
```

This fails because the second call invokes the original function with only two arguments. It doesn't return another function to collect the third argument.

**Interview takeaway:** A generic curry implementation needs to keep collecting arguments until its completion condition is satisfied.

## **3. Reverse argument order with&#x20;**`curryr`

```javascript
function curryr(fn) {
  return (first, ...args) =>
    args.length
      ? fn(first, ...args)
      : (innerFirst, ...args2) =>
          fn(innerFirst, first, ...args2);
}
```

This is a specialized form of partial application that changes where the initially supplied argument is placed.

Example:

```javascript
function divide(a, b) {
  return a / b;
}

const divideBy = curryr(divide);

console.log(divideBy(2)(10)); // 5
```

The first call supplies `2`, and the returned function receives `10`. The original function is called as `divide(10, 2)`.

**Important distinction:** This is not ordinary currying. It is a reverse-argument partial application technique.

## **4. Currying with&#x20;**`apply()`**&#x20;and immediate invocation**

```javascript
function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    }

    return function (...args2) {
      return curried.apply(
        this,
        args.concat(args2)
      );
    };
  };
}
```

This is another general-purpose implementation.

`apply()` invokes a function with:

- A specified `this` value.
- Arguments supplied as an array-like object.

Example:

```javascript
function multiply(a, b, c) {
  return a * b * c;
}

const curriedMultiply = curry(multiply);

console.log(curriedMultiply(2)(3)(4)); // 24
console.log(curriedMultiply(2, 3)(4)); // 24
console.log(curriedMultiply(2)(3, 4)); // 24
```

This implementation is similar to Approach 1. The main difference is that it uses `apply()` to invoke the original function and recursively collect arguments.

## **5 and 6. Manual currying and arrow-function currying**

Traditional syntax:

```javascript
function multiplyCurried(a) {
  return function (b) {
    return function (c) {
      return a * b * c;
    };
  };
}
```

Arrow-function syntax:

```javascript
const multiplyCurried = a => b => c => a * b * c;

console.log(multiplyCurried(2)(3)(4)); // 24
```

Both implementations work identically.

**Why does this work?**

Each returned function retains access to variables from its outer lexical scope.

For example:

- The first function remembers `a`.
- The second function remembers `a` and `b`.
- The third function receives `c` and calculates the result.

This is a practical example of closures.

## **7. Recursive currying with accumulated arguments**

```javascript
function curry(func) {
  return function curriedFunc(...args) {
    if (args.length >= func.length) {
      return func(...args);
    }

    return function (...next) {
      return curriedFunc(...args, ...next);
    };
  };
}
```

This is effectively the same algorithm as Approach 1.

The important concept is **argument accumulation**.

Dry run:

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

curriedAdd(10)(20)(30);
```

| Call             | Accumulated arguments | Result           |
| ---------------- | --------------------- | ---------------- |
| `curriedAdd(10)` | `[10]`                | Returns function |
| `(20)`           | `[10, 20]`            | Returns function |
| `(30)`           | `[10, 20, 30]`        | Returns `60`     |

This approach supports passing multiple arguments at each stage.

## **8. Manually handling different argument combinations**

```javascript
function sum(a, b, c) {
  if (a !== undefined && b !== undefined && c !== undefined) {
    return a + b + c;
  }

  if (a !== undefined && b !== undefined) {
    return function (c) {
      return sum(a, b, c);
    };
  }

  return function (b, c) {
    if (b !== undefined && c !== undefined) {
      return sum(a, b, c);
    }

    return function (c) {
      return sum(a, b, c);
    };
  };
}
```

This implementation manually handles different argument combinations.

Examples:

```javascript
console.log(sum(1, 2, 3)); // 6
console.log(sum(1, 2)(3)); // 6
console.log(sum(1)(2, 3)); // 6
console.log(sum(1)(2)(3)); // 6
```

**Limitations:**

- It is tightly coupled to three arguments.
- It becomes complicated as the number of parameters increases.
- It uses `undefined` to identify missing arguments, so explicitly passing `undefined` is ambiguous.

A generic curry implementation is preferable.

## **9. Recursive currying using&#x20;**`arguments`

```javascript
function sum() {
  const args = arguments;

  if (args.length === countOfValues) {
    return Array.prototype.reduce.call(
      args,
      (a, b) => a + b
    );
  }

  return function () {
    return sum(...args, ...arguments);
  };
}
```

This approach accumulates arguments until a predefined count is reached.

However, `countOfValues` is not defined in the supplied code. It must be provided.

For example:

```javascript
const countOfValues = 3;

function sum() {
  const args = [...arguments];

  if (args.length >= countOfValues) {
    return args
      .slice(0, countOfValues)
      .reduce((total, value) => total + value, 0);
  }

  return function (...nextArgs) {
    return sum(...args, ...nextArgs);
  };
}

console.log(sum(1)(2)(3)); // 6
console.log(sum(1, 2)(3)); // 6
```

Using `arguments` is valid, but rest parameters (`...args`) are generally cleaner and easier to work with.

## **10. Currying with placeholders**

Placeholders allow us to leave an argument position empty and fill it in later.

For example:

```javascript
function greet(greeting, title, name) {
  return `${greeting} ${title} ${name}`;
}
```

We might want to provide the greeting and name first, then supply the title later.

```javascript
const _ = Symbol("placeholder");
```

Implementation:

```javascript
function curry(fn, arity = fn.length) {
  function curried(...args) {
    const complete =
      args.length >= arity &&
      args.slice(0, arity).every(
        arg => arg !== curry.placeholder
      );

    if (complete) {
      return Reflect.apply(fn, this, args);
    }

    const context = this;

    return function (...nextArgs) {
      const merged = [...args];
      let nextIndex = 0;

      for (let i = 0; i < merged.length; i++) {
        if (
          merged[i] === curry.placeholder &&
          nextIndex < nextArgs.length
        ) {
          merged[i] = nextArgs[nextIndex++];
        }
      }

      merged.push(...nextArgs.slice(nextIndex));

      return curried.apply(context, merged);
    };
  }

  return curried;
}

curry.placeholder = Symbol("placeholder");
```

Example:

```javascript
function greet(greeting, title, name) {
  return `${greeting} ${title} ${name}`;
}

const curriedGreet = curry(greet);
const _ = curry.placeholder;

console.log(curriedGreet("Hello", _, "Sudhir")("Mr."));
// Hello Mr. Sudhir

console.log(curriedGreet(_, "Mr.", _)("Hello", "Sudhir"));
// Hello Mr. Sudhir
```

**How placeholder replacement works:**

1. The placeholder marks an argument position that is not yet supplied.
2. The next call provides replacement arguments.
3. Replacement happens from left to right.
4. Once all required positions are filled, the original function executes.

This is a useful interview problem because it tests argument accumulation, closures, recursion, and array manipulation.

**Limitation:** This is an educational implementation. Production-grade placeholder currying needs clearly defined behavior for extra arguments, repeated placeholders, and `this` binding.

## **11. Variadic functions**

```javascript
function variadic(fn) {
  return function (...args) {
    return fn.apply(this, args);
  };
}
```

A variadic function accepts a variable number of arguments.

Example:

```javascript
const add = variadic((...args) =>
  args.reduce((sum, num) => sum + num, 0)
);

console.log(add(1, 2, 3));       // 6
console.log(add(1, 2, 3, 4, 5)); // 15
```

**Important:** Variadic functions and currying are different concepts.

| Currying                                                         | Variadic function                       |
| ---------------------------------------------------------------- | --------------------------------------- |
| Converts a multi-argument function into a sequence of functions. | Accepts a variable number of arguments. |
| Usually has a known arity or completion rule.                    | Number of arguments can vary.           |
| Example: `add(1)(2)(3)`                                          | Example: `add(1, 2, 3, 4)`              |

The `variadic()` wrapper above does not perform currying. It simply forwards all arguments.

## **12. Currying vs partial application**

These concepts are often confused in senior JavaScript interviews.

**Currying**

Transforms a function accepting multiple arguments into nested functions.

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = a => b => c => a + b + c;

console.log(curriedAdd(1)(2)(3)); // 6
```

**Partial application**

Pre-fills some arguments and returns a function accepting the remaining arguments.

```javascript
function multiply(a, b, c) {
  return a * b * c;
}

function partial(fn, ...presetArgs) {
  return function (...remainingArgs) {
    return fn.apply(
      this,
      [...presetArgs, ...remainingArgs]
    );
  };
}

const multiplyByTwo = partial(multiply, 2);

console.log(multiplyByTwo(3, 4)); // 24
```

The distinction:

- Currying changes the function's calling structure.
- Partial application fixes some arguments in advance.

## **13. Real-world applications of currying**

### **Example 1: Reusable validation functions**

Suppose a banking application has different minimum transaction amounts.

```javascript
function minAmount(minimum, amount) {
  return amount >= minimum;
}

const validateMinimum = minimum => amount =>
  amount >= minimum;

const validateDeposit = validateMinimum(500);
const validateWithdrawal = validateMinimum(1000);

console.log(validateDeposit(600));      // true
console.log(validateDeposit(300));      // false

console.log(validateWithdrawal(1500));  // true
console.log(validateWithdrawal(500));  // false
```

Instead of repeatedly passing the minimum amount, we configure it once and reuse the returned function.

### **Example 2: API request configuration**

```javascript
const fetchData = baseUrl => endpoint => options =>
  fetch(`${baseUrl}${endpoint}`, options);

const api = fetchData("https://api.example.com");

const getUsers = api("/users");
const getProducts = api("/products");

getUsers({ method: "GET" });
getProducts({ method: "GET" });
```

The base URL is configured once and reused across API calls.

### **Example 3: React event handlers**

```javascript
function UserList({ users, onDelete }) {
  const handleDelete = userId => () => {
    onDelete(userId);
  };

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name}
          <button onClick={handleDelete(user.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
```

Here, `handleDelete(user.id)` returns a function that React executes when the button is clicked.

This is a practical use of closures and partial application. It is not necessarily a generic curry implementation.

## **14. Important JavaScript concepts tested in currying interviews**

| Concept                | Why it matters                           |
| ---------------------- | ---------------------------------------- |
| Closures               | Retain previously supplied arguments.    |
| Rest parameters        | Collect variable numbers of arguments.   |
| `Function.length`      | Determines default expected arity.       |
| Recursion              | Repeatedly collects arguments.           |
| `call()` / `apply()`   | Controls function invocation and `this`. |
| Placeholder            | Supports missing argument positions.     |
| Higher-order functions | Return functions from other functions.   |
| Partial application    | Preconfigures arguments for reuse.       |

## **15. Senior JavaScript interview questions**

These are useful follow-up questions to practise.

1. What is the difference between currying and partial application?
2. Why does currying depend on closures?
3. How does `Function.length` behave with default and rest parameters?
4. How would you implement currying when multiple arguments are supplied at once?
5. How would you implement placeholder-based currying?
6. How would you preserve `this` inside a generic curry function?
7. What happens when the original function returns another function?
8. How would you curry a function with an unknown number of arguments?
9. Can currying work with asynchronous functions returning Promises?
10. What are the performance implications of repeatedly creating closures?
11. How would you support a configurable arity?
12. How would you write a TypeScript curry function with proper types?

## **16. Recommended implementation for interview preparation**

I recommend mastering this implementation first. It supports multiple arguments per call and uses an explicit arity option.

```javascript
function curry(fn, arity = fn.length) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  if (!Number.isInteger(arity) || arity < 0) {
    throw new TypeError("Arity must be a non-negative integer");
  }

  function curried(...args) {
    if (args.length >= arity) {
      return Reflect.apply(fn, this, args);
    }

    const context = this;

    return function (...nextArgs) {
      return curried.apply(context, [
        ...args,
        ...nextArgs
      ]);
    };
  }

  return curried;
}
```

Test it:

```javascript
function calculate(a, b, c) {
  return a + b + c;
}

const curriedCalculate = curry(calculate);

console.log(curriedCalculate(1)(2)(3)); // 6
console.log(curriedCalculate(1, 2)(3)); // 6
console.log(curriedCalculate(1)(2, 3)); // 6
console.log(curriedCalculate(1, 2, 3)); // 6
```

**One limitation to remember:** This implementation uses argument count to determine completion. It cannot distinguish a missing argument from an explicitly supplied `undefined`.

For production code, also define how you want to handle extra arguments, placeholders, and method context.

## **17. Practice quiz**

**Test your understanding**

5/5 answered

**1. What makes a function a curried function?**

It accepts unlimited arguments

It transforms multiple arguments into successive function calls

It always returns a Promise

It uses recursion only

Correct

Correct answer: It transforms multiple arguments into successive function calls

Currying transforms a multi-argument function into a sequence of functions.

**2. What allows a curried function to remember earlier arguments?**

Hoisting

Prototype inheritance

Closures

Event loop

Correct

Correct answer: Closures

Closures retain access to variables from the outer lexical scope.

**3. What is the output of add(1)(2)(3), where add is properly curried?**

123

6

3

NaN

Correct

Correct answer: 6

The three arguments are accumulated and added: 1 + 2 + 3 = 6.

**4. What does fn.length return?**

Number of arguments passed in the latest call

Number of declared parameters before the first default parameter

Number of returned functions

Number of arguments in the arguments object

Incorrect

Correct answer: Number of declared parameters before the first default parameter

Function.length generally counts declared parameters before the first default parameter and excludes rest parameters.

**5. Is a variadic wrapper automatically a curry function?**

Yes

No

Only for arrow functions

Only for async functions

Incorrect

Correct answer: No

Variadic functions accept a variable number of arguments; currying changes the calling structure.

# **3/5**

Try again

**Interview tip:** Be able to write the generic curry function without memorizing it. Explain argument accumulation, the arity check, and closure behavior while coding. Those are the concepts interviewers are really testing.

******************

Let's build a **generic curry function from scratch**, the way you would explain and write it during a senior JavaScript developer interview.

The goal is to understand the logic rather than memorize the implementation.

## **1. Understand the requirement**

Suppose we have a normal function:

```javascript
function add(a, b, c) {
  return a + b + c;
}
```

Normally, we call it like this:

```javascript
add(10, 20, 30); // 60
```

We want to support these calling styles:

```javascript
addCurried(10)(20)(30); // 60

addCurried(10, 20)(30); // 60

addCurried(10)(20, 30); // 60

addCurried(10, 20, 30); // 60
```

**Our requirement:** Keep collecting arguments until we have enough arguments to invoke the original function.

## **2. Step 1 – Understand the arity**

Arity means the number of parameters a function declares.

```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(add.length); // 3
```

Therefore:

```javascript
const expectedArguments = add.length;

console.log(expectedArguments); // 3
```

Our curry function needs to know when to execute the original function.

The condition is:

```javascript
if (args.length >= fn.length) {
  // Execute original function
}
```

For example:

| Arguments received | Argument count | Action                    |
| ------------------ | -------------- | ------------------------- |
| `[10]`             | 1              | Return another function   |
| `[10, 20]`         | 2              | Return another function   |
| `[10, 20, 30]`     | 3              | Execute original function |

## **3. Step 2 – Collect arguments using rest parameters**

We need to accept arguments in different combinations.

```javascript
function curried(...args) {
  console.log(args);
}
```

Examples:

```javascript
curried(10);       // [10]
curried(10, 20);   // [10, 20]
curried(10, 20, 30); // [10, 20, 30]
```

The rest parameter collects all supplied arguments into an array.

This array is the foundation of our argument accumulation.

## **4. Step 3 – Return another function when arguments are insufficient**

Suppose we receive only one argument:

```javascript
function curried(...args) {
  if (args.length < 3) {
    return function (...nextArgs) {
      // Collect more arguments
    };
  }
}
```

Why return another function?

Because the caller should be able to make another call:

```javascript
curried(10)(20);
```

The first call returns a function. The second call invokes that returned function.

## **5. Step 4 – Understand argument accumulation**

This is the most important part.

We need to combine the arguments from previous calls with the arguments from the next call.

```javascript
return function (...nextArgs) {
  return curried(...args, ...nextArgs);
};
```

Let's dry-run this:

```javascript
curried(10)(20)(30);
```

**Argument accumulation**

1. **First call:&#x20;**`curried(10)`

   `args = [10]`

   1 of 3 arguments

   Returns another function.
2. **Second call:&#x20;**`(20)`

   `nextArgs = [20]`

   Combined arguments: `[10, 20]`

   2 of 3 arguments

   Returns another function.
3. **Third call:&#x20;**`(30)`

   `nextArgs = [30]`

   Combined arguments: `[10, 20, 30]`

   3 of 3 arguments

   Executes the original function and returns `60`.

The important expression is:

```javascript
[...args, ...nextArgs]
```

It creates a new array containing both sets of arguments.

## **6. Step 5 – Understand closures**

Why does the second function still know about the first argument?

Consider:

```javascript
function curried(...args) {
  return function (...nextArgs) {
    console.log(args);
    console.log(nextArgs);
  };
}

const result = curried(10);

result(20);
```

Output:

```plaintext
[10]
[20]
```

Even though the outer function has finished executing, the returned inner function retains access to its lexical environment.

This is called a **closure**.

In our curry implementation:

- `args` remembers previously supplied arguments.
- `nextArgs` contains newly supplied arguments.
- Both are combined to continue the process.

Without closures, the returned function would not retain access to the previous arguments.

## **7. Combine everything – Generic curry implementation**

Now that we understand the three concepts, we can write the complete implementation.

Interview-ready implementation

```javascript
function curry(fn, arity = fn.length) {
  return function curried(...args) {

    // Step 1: Check whether enough arguments are available
    if (args.length >= arity) {
      return fn(...args);
    }

    // Step 2: Return another function to collect arguments
    return function (...nextArgs) {

      // Step 3: Combine old and new arguments
      return curried(...args, ...nextArgs);
    };
  };
}
```

### **Test the implementation**

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(curriedAdd(10)(20)(30)); // 60

console.log(curriedAdd(10, 20)(30)); // 60

console.log(curriedAdd(10)(20, 30)); // 60

console.log(curriedAdd(10, 20, 30)); // 60
```

## **8. What exactly should you explain to the interviewer?**

| Concept               | Interview explanation                                                 |
| --------------------- | --------------------------------------------------------------------- |
| Arity                 | Determines how many arguments are required before execution.          |
| Rest parameters       | Collect arguments passed during each function call.                   |
| Argument accumulation | Combines previously supplied arguments with newly supplied arguments. |
| Recursion             | Calls the curried function again with accumulated arguments.          |
| Closure               | Retains previously supplied arguments after the outer call returns.   |
| Higher-order function | Returns another function.                                             |

## **9. Important senior-level follow-up questions**

**Q1. What happens if the function has default parameters?**

```javascript
function calculate(a, b = 10, c) {}

console.log(calculate.length); // 1
```

`Function.length` stops counting at the first default parameter. Use an explicit arity when needed:

```javascript
const curriedCalculate = curry(calculate, 3);
```

**Q2. What happens if we pass&#x20;**`undefined`**?**

```javascript
function display(a, b) {
  return [a, b];
}

const curriedDisplay = curry(display);

console.log(curriedDisplay(10)(undefined));
// [10, undefined]
```

It counts as an argument because we check `args.length`, not whether the argument is defined.

**Q3. Can currying work with multiple arguments at once?**

Yes. That's why we use rest parameters and spread syntax.

```javascript
curriedAdd(10, 20)(30);
```

**Q4. Does this implementation preserve&#x20;**`this`**?**

No. The basic implementation uses `fn(...args)` and does not deliberately preserve the original invocation context. A context-preserving implementation can use `Reflect.apply()` and capture the intended `this` value.

**Q5. What is the time complexity?**

For `n` individual calls supplying one argument each, there are O(n) function-call stages. The array concatenations copy accumulated arguments, resulting in O(n²) total argument-copying work in the one-at-a-time case.

## **10. Test yourself – Explain without looking at the code**

**Currying knowledge check**

5/5

**1. What is the purpose of \`fn.length\`?**

Count returned functions

Determine expected arity

Count closures

Count recursive calls

Incorrect — Determine expected arity

**2. Why do we return another function?**

To throw an error

To delay execution until enough arguments arrive

To create a Promise

To reset arguments

Correct — To delay execution until enough arguments arrive

**3. What does \`[...args, ...nextArgs]\` do?**

Removes old arguments

Combines previous and new arguments

Executes the original function

Creates a closure

Correct — Combines previous and new arguments

**4. Why can the inner function access \`args\`?**

Hoisting

Prototype inheritance

Closure

Event bubbling

Incorrect — Closure

**5. When does the original function execute?**

On the first call always

When accumulated argument count reaches arity

Only after a timeout

When the inner function is created

Correct — When accumulated argument count reaches arity

# **3/5 correct**

Retry quiz

**My recommendation:** In your interview, first write the three steps on a whiteboard: *check arity → return a function → accumulate arguments*. Then write the code. If you can explain those three steps, you understand currying rather than simply memorizing it.
