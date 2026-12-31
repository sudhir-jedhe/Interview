Here is the full code for the currying implementation with your `sum` function:

```javascript
// The callback function we want to curry
function sum(a, b, c, d) {
  return a + b + c + d;
}

// Curry function that takes a function and returns a curried version of it
let curry = (fn) => {
  // helper function that collects arguments and checks if the expected number of arguments is met
  let helper = (...args) => {
    // if we've received enough arguments, call the original function
    if (args.length >= fn.length) {
      return fn(...args);  // call the original function with the accumulated arguments
    } else {
      // otherwise, return a function to collect more arguments
      return (...args2) => {
        // recursively call the helper function with the new arguments
        return helper(...args, ...args2);
      };
    }
  };

  // return the helper function to start the curried process
  return helper;
};

// Create a curried version of the sum function
let curriedSum = curry(sum);

// Test the curried function with different argument patterns
console.log(curriedSum(1, 2, 3, 4, 5));  // Output: 10 (all arguments provided at once)
console.log(curriedSum(1)(2, 3)(4));    // Output: 10 (arguments passed in multiple function calls)
console.log(curriedSum(1)(2)(3)(4));   // Output: 10 (arguments passed one by one)
```

<details><summary>Show Output</summary>


```javascript
10
10
10
```


</details>

### Explanation

1. **Function `sum(a, b, c, d)`**: This function just adds up the four parameters `a`, `b`, `c`, and `d`.
2. **The `curry` function**:
   - It returns a new function (`helper`) that can accumulate arguments and check if the number of arguments received is sufficient to invoke the original `sum` function.
   - If enough arguments are provided, it invokes the original function (`fn`).
   - If not enough arguments are passed, it returns a new function to collect more arguments.
3. **The `curriedSum` function**:
   - This is the curried version of `sum`, created by calling `curry(sum)`.
   - It can be called with arguments in a variety of ways, and it keeps accepting arguments until it has enough to compute the result.

By using closures and recursion, this implementation allows you to pass the arguments step by step, accumulating them until all the necessary arguments are provided.

*****************************

# `1.md`** – JavaScript Currying Implementation Using Closures and Recursion**

This implementation converts a normal JavaScript function into a **curried function** that accepts arguments across multiple function calls.

It supports three calling patterns:

```javascript
curriedSum(1, 2, 3, 4);
curriedSum(1)(2, 3)(4);
curriedSum(1)(2)(3)(4);
```

All three eventually invoke the original function once the required number of arguments has been collected.

The important concepts are **currying, closures, rest parameters, recursion, function arity, and argument accumulation**.

## **1. Original implementation**

```javascript
function sum(a, b, c, d) {
  return a + b + c + d;
}

const curry = (fn) => {
  const helper = (...args) => {
    if (args.length >= fn.length) {
      return fn(...args);
    } else {
      return (...args2) => {
        return helper(...args, ...args2);
      };
    }
  };

  return helper;
};

const curriedSum = curry(sum);

console.log(curriedSum(1, 2, 3, 4)); // 10
console.log(curriedSum(1)(2, 3)(4)); // 10
console.log(curriedSum(1)(2)(3)(4)); // 10
```

## **2. What is currying?**

Currying is a functional programming technique that transforms a function accepting multiple arguments into a sequence of functions, each accepting arguments incrementally.

**Normal function:**

```javascript
function sum(a, b, c) {
  return a + b + c;
}

sum(1, 2, 3); // 6
```

**Curried function:**

```javascript
function sum(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

sum(1)(2)(3); // 6
```

The main difference:

| Normal function                     | Curried function                        |
| ----------------------------------- | --------------------------------------- |
| Accepts multiple arguments together | Accepts arguments across function calls |
| `sum(1, 2, 3)`                      | `sum(1)(2)(3)`                          |
| Usually one invocation              | Multiple nested invocations             |
| No argument accumulation needed     | Previous arguments must be retained     |

## **3. Understanding **`fn.length`

This line is the foundation of your implementation:

```javascript
if (args.length >= fn.length)
```

`fn.length` returns the number of formal parameters declared by a function, excluding rest parameters and parameters after the first default parameter.

Example:

```javascript
function sum(a, b, c, d) {
  return a + b + c + d;
}

console.log(sum.length);
```

Output:

```plaintext
4
```

Therefore:

```javascript
args.length >= fn.length
```

means:

- If four or more arguments have been collected, execute the original function.
- Otherwise, return another function to collect more arguments.

**Important:** `fn.length` is only a convenient approximation of the required argument count. It is not a universal indicator of how many arguments a function needs.

## **4. Understanding the helper function**

```javascript
const helper = (...args) => {
  if (args.length >= fn.length) {
    return fn(...args);
  }

  return (...args2) => {
    return helper(...args, ...args2);
  };
};
```

There are two possible execution paths.

**Helper execution flow**

**helper(...args)**

**Compare **`args.length`** with **`fn.length`

**Enough arguments**

args.length >= fn.length

**Execute **`fn(...args)`

**Not enough**

args.length < fn.length

**Return another function**

### **Case 1: Enough arguments**

```javascript
curriedSum(1, 2, 3, 4);
```

The helper receives:

```javascript
args = [1, 2, 3, 4];
```

Since:

```javascript
args.length === 4;
fn.length === 4;
```

The condition is true.

Therefore:

```javascript
return fn(...args);
```

Executes:

```javascript
sum(1, 2, 3, 4);
```

Result:

```plaintext
10
```

### **Case 2: Not enough arguments**

```javascript
curriedSum(1);
```

The helper receives:

```javascript
args = [1];
```

Since:

```javascript
1 < 4
```

It returns:

```javascript
return (...args2) => {
  return helper(...args, ...args2);
};
```

This returned function waits for more arguments.

## **5. Detailed execution: **`curriedSum(1)(2, 3)(4)`

This is the most important example to understand.

```javascript
curriedSum(1)(2, 3)(4);
```

**Recursive argument accumulation**

1. **First call: **`curriedSum(1)`

   ```javascript
   helper(1);
   ```

   Collected arguments

   ```javascript
   args = [1];
   ```

   Returns another function
2. **Second call: **`(2, 3)`

   ```javascript
   helper(1, 2, 3);
   ```

   The returned function executes:

   ```javascript
   helper(...[1, 2, 3]);
   ```

   Collected arguments

   ```javascript
   args = [1, 2, 3];
   ```

   Returns another function
3. **Third call: **`(4)`

   ```javascript
   helper(1, 2, 3, 4);
   ```

   Collected arguments

   ```javascript
   args = [1, 2, 3, 4];
   ```

   Executes original sum function

**Final result**

# **10**

The key statement is:

```javascript
helper(...args, ...args2);
```

It combines previously collected arguments with newly supplied arguments.

## **6. How closures make this work**

Consider:

```javascript
return (...args2) => {
  return helper(...args, ...args2);
};
```

The returned arrow function remembers the previous `args` variable through a closure.

For example:

```javascript
const first = curriedSum(1);
const second = first(2);
const third = second(3);

console.log(third(4));
```

Each returned function retains access to the arguments from its earlier invocation.

The important distinction is that every call creates a new execution context, while the returned function retains access to its captured lexical environment.

## **7. Important limitations in the original implementation**

Your implementation works for the provided examples, but there are some interview-relevant edge cases.

### **A. Extra arguments**

```javascript
curriedSum(1, 2, 3, 4, 5);
```

The original function only declares four parameters. JavaScript ignores the fifth parameter because the function doesn't use it.

Output:

```plaintext
10
```

### **B. Calling without arguments**

```javascript
curriedSum();
```

This returns another function because the argument count is still below four.

Calling repeatedly without arguments will never reach the required count.

### **C. Default parameters**

```javascript
function example(a, b = 10, c) {}

console.log(example.length);
```

Output:

```plaintext
1
```

Because parameters after the first default parameter are excluded from `function.length`.

Therefore, relying on `fn.length` can produce unexpected results.

### **D. Rest parameters**

```javascript
function example(a, ...rest) {}

console.log(example.length);
```

Output:

```plaintext
1
```

Rest parameters are excluded from `function.length`.

### **E. **`this`** context**

Your implementation uses an arrow function:

```javascript
const helper = (...args) => {
  return fn(...args);
};
```

This invokes `fn` without preserving the original calling context.

For methods that depend on `this`, a more general-purpose curry utility needs to preserve the intended receiver.

## **8. Improved implementation**

Here is a slightly improved version that handles empty calls by continuing to return a function, supports an optional explicit arity, and preserves the receiver of the first invocation.

```javascript
function curry(fn, arity = fn.length) {
  function helper(args, context) {
    return function (...nextArgs) {
      const allArgs = [...args, ...nextArgs];
      const thisArg = context === undefined ? this : context;

      if (allArgs.length >= arity) {
        return fn.apply(thisArg, allArgs);
      }

      return helper(allArgs, thisArg);
    };
  }

  return helper([], undefined);
}

function sum(a, b, c, d) {
  return a + b + c + d;
}

const curriedSum = curry(sum);

console.log(curriedSum(1, 2, 3, 4)); // 10
console.log(curriedSum(1)(2, 3)(4)); // 10
console.log(curriedSum(1)(2)(3)(4)); // 10

function multiply(a, b, c) {
  return a * b * c;
}

const curriedMultiply = curry(multiply, 3);

console.log(curriedMultiply(2)(3)(4)); // 24
```

Here, `arity` allows the caller to specify how many arguments are required, which is useful when `fn.length` is not suitable.

## **9. Currying vs partial application**

These concepts are related but different.

| Currying                                                            | Partial application                                                |
| ------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Transforms a multi-argument function into successive function calls | Fixes some arguments and returns a function for the remaining ones |
| `sum(1)(2)(3)`                                                      | `partialSum(1)(2, 3)`                                              |
| Changes the function's calling structure                            | Pre-fills arguments                                                |
| Often implemented recursively                                       | Often implemented using closures                                   |

Example of partial application:

```javascript
function multiply(a, b, c) {
  return a * b * c;
}

function partialMultiply(a) {
  return (b, c) => multiply(a, b, c);
}

const multiplyByTwo = partialMultiply(2);

console.log(multiplyByTwo(3, 4)); // 24
```

## **10. Real-world React use case**

Currying can be useful when creating reusable event handlers with predefined configuration.

```javascript
function handleUpdate(type) {
  return function (id) {
    return function (event) {
      console.log({
        type,
        id,
        value: event.target.value
      });
    };
  };
}

function UserForm() {
  return (
    <input
      onChange={handleUpdate("USER_NAME")(101)}
      placeholder="Enter username"
    />
  );
}
```

Here:

- `"USER_NAME"` identifies the update type.
- `101` identifies the user.
- The final function handles the input event.

This is useful when a component needs to generate event handlers with predefined context.

## **11. Senior JavaScript interview questions**

| Question                                         | Key answer                                                                                     |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| What is currying?                                | Transforming a multi-argument function into successive function calls.                         |
| What is `fn.length`?                             | The number of formal parameters before the first default parameter, excluding rest parameters. |
| Why use rest parameters?                         | To collect arbitrary arguments into an array.                                                  |
| Why use closures?                                | To retain previously supplied arguments between calls.                                         |
| Why use recursion?                               | To continue collecting arguments until the required arity is reached.                          |
| What does spread syntax do here?                 | Combines accumulated and newly received arguments.                                             |
| Can currying accept multiple arguments per call? | Yes, this implementation supports it.                                                          |
| What happens if too many arguments are supplied? | The original function receives them, but may ignore extras.                                    |
| Can this work with default parameters?           | Yes, but `fn.length` may not represent the intended arity.                                     |
| Is currying the same as partial application?     | No. Currying transforms the calling structure; partial application fixes some arguments.       |

## **12. Quick revision**

**Remember these five concepts**

1. `...args` collects arguments.
2. `fn.length` determines the default required arity.
3. `args.length` checks how many arguments have been collected.
4. Closures retain previously collected arguments.
5. Recursion combines old and new arguments until the original function executes.

**One-line interview explanation**

"I implemented a generic curry utility using closures and recursion. It accumulates arguments across multiple invocations using rest and spread syntax, checks the accumulated argument count against the original function's arity, and invokes the original function once the required number of arguments is available."
