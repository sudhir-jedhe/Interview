***curryWithPlaceHolder.md***

Both implementations you provided showcase how to implement currying with placeholder support, allowing flexibility in the order of arguments.

---

### **First Approach: Custom Placeholder Logic with Shift Mechanism**

#### Code

```javascript
function curry(fn) {
    return function curried(...args) {
        // Check if there are placeholders ('_')
        const isPlaceholder = (value) => value === '_';
        
        // Replace placeholders with actual arguments
        const replacePlaceholders = (args, suppliedArgs) => {
            return args.map(arg => isPlaceholder(arg) && suppliedArgs.length ? suppliedArgs.shift() : arg);
        };
        
        // Recursively curry until all arguments are provided
        return (...newArgs) => {
            const allArgs = replacePlaceholders(args, newArgs);
            if (allArgs.every(arg => !isPlaceholder(arg))) {
                return fn(...allArgs);
            } else {
                return curried(...allArgs);
            }
        };
    };
}

function sum(a, b, c) {
    return a + b + c;
}

const curriedSum = curry(sum);

console.log(curriedSum('_', 2, 3)(1)); // Output: 6 (1 + 2 + 3)
console.log(curriedSum(1, '_', 3)(2)); // Output: 6 (1 + 2 + 3)
console.log(curriedSum(1)(2, 3)); // Output: 6 (1 + 2 + 3)
console.log(curriedSum(1, 2, 3)); // Output: 6 (1 + 2 + 3)
```

#### Explanation

- **Placeholder Support**: The first approach introduces a placeholder mechanism using the underscore (`'_'`) symbol. In the curried function, when placeholders are encountered, they are replaced by the arguments passed during the subsequent call.
- **Recursion**: The `curried` function keeps calling itself recursively until all arguments are received (or placeholders are replaced).
- **Handling Placeholders**: The `replacePlaceholders` function checks for placeholders and replaces them with the arguments from the current call, using `shift()` to pop them from the arguments array.

#### Example Outputs

- `curriedSum('_', 2, 3)(1)` results in `6` because the first placeholder (`_`) is replaced by `1` to get `1 + 2 + 3`.
- `curriedSum(1, '_', 3)(2)` also results in `6`, where `2` replaces the placeholder.
- When no placeholders are used, it simply sums the numbers.

---

### **Second Approach: Placeholder with Symbol (`Symbol()` as `curry.placeholder`)**

#### Code

```javascript
// Implementing currying with placeholder support
const curry = (fn) => {
    return function curried(...args) {
        // If enough arguments are provided, 
        // call the original function
        if (args.length >= fn.length &&
            !args.includes(curry.placeholder)) {
            return fn.apply(this, args);
        } else {
            // Otherwise, return a curried function 
            // with placeholder support
            return function (...nextArgs) {
                const combinedArgs = args.map(
                    arg => arg === curry.placeholder && 
                    nextArgs.length ? nextArgs.shift() : arg).
                    concat(nextArgs);
                return curried(...combinedArgs);
            };
        }
    };
};

// Placeholder symbol for 
// missing arguments
curry.placeholder = Symbol();

// Example: Curried function to 
// concatenate three strings
const concat3 = curry((a, b, c) => 
    `${a} ${b} ${c}`);

// Partial application using placeholders
const concatHello = concat3('Hello,', 
    curry.placeholder, 'World!');
console.log(concatHello('Welcome'));
console.log(concatHello('Greetings'));
```

#### Explanation

- **Symbol Placeholder**: In this approach, instead of using a string placeholder like `'_'`, a `Symbol()` is used for the placeholder, which ensures a unique identifier for missing arguments.
- **Combining Arguments**: The `curried` function maps the arguments, replacing placeholders with values from subsequent calls. It uses the `shift()` function to remove arguments from the `nextArgs` list.
- **Function Execution**: When enough arguments are provided (without placeholders), the original function is called with those arguments.

#### Example Outputs

- `concatHello('Welcome')` results in `"Hello, Welcome World!"`, where `'Welcome'` fills in the placeholder for the second argument.
- `concatHello('Greetings')` results in `"Hello, Greetings World!"`, where `'Greetings'` replaces the placeholder.

---

### **Key Differences:**

1. **Placeholder Representation**:
   - The first approach uses a simple string (`'_'`) as the placeholder, which might be more intuitive but less robust.
   - The second approach uses `Symbol()` as the placeholder, ensuring uniqueness and preventing conflicts with other values.

2. **Flexibility**:
   - The second approach is more flexible as it uses the `Symbol()` which guarantees a unique placeholder that won't clash with other values, like `'_'`.
   - The first approach may run into issues if `'_'` is used as a legitimate argument.

3. **Efficiency**:
   - The first approach works well for simple cases but could be less robust when dealing with edge cases like `'_'` being a valid argument.
   - The second approach with `Symbol()` offers better safety and guarantees that the placeholder won't interfere with real values.

---

### **Final Thoughts:**

Both methods demonstrate how to implement currying with placeholder support. The second approach using `Symbol()` is a more robust solution, as it prevents conflicts with other argument values, and the placeholder is always unique. The first approach is more intuitive and can be useful in simple cases, but it may not be as safe as the `Symbol` approach for more complex applications.

***********************

# **curryWithPlaceHolder.md – JavaScript Currying with Placeholder Support**

This is an important senior JavaScript interview problem because it combines multiple concepts:

1. Currying and partial application.
2. Closures and higher-order functions.
3. Rest parameters and spread syntax.
4. Placeholder replacement.
5. Recursion and argument accumulation.
6. Function arity using `fn.length`.
7. `Symbol()` for unique placeholder identification.

The main requirement is to allow arguments to be supplied in any order, while placeholders represent arguments that will be provided later.

## **1. Understanding the problem**

Normally, currying expects arguments in sequence:

```javascript
const sum = (a, b, c) => a + b + c;

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
```

With placeholders, we should also support:

```javascript
curriedSum("_", 2, 3)(1); // 6
curriedSum(1, "_", 3)(2); // 6
curriedSum(1)(2, 3);       // 6
curriedSum(1, 2, 3);       // 6
```

The placeholder indicates that an argument position is still waiting for a value.

**Placeholder replacement example**

# **\_**

Position 1

# **2**

Position 2

# **3**

Position 3

**Next call:&#x20;**`(1)`

# **1**

# **2**

# **3**

# **1 + 2 + 3 = 6**

## **2. Approach 1 – Custom placeholder using&#x20;**`_`

### **Original implementation**

```javascript
function curry(fn) {
  return function curried(...args) {
    const isPlaceholder = (value) => value === "_";

    const replacePlaceholders = (args, suppliedArgs) => {
      return args.map(arg =>
        isPlaceholder(arg) && suppliedArgs.length
          ? suppliedArgs.shift()
          : arg
      );
    };

    return (...newArgs) => {
      const allArgs = replacePlaceholders(args, newArgs);

      if (allArgs.every(arg => !isPlaceholder(arg))) {
        return fn(...allArgs);
      }

      return curried(...allArgs);
    };
  };
}
```

### **How does it work?**

There are three important parts.

**1. Identify the placeholder**

```javascript
const isPlaceholder = (value) => value === "_";
```

Whenever the function encounters `_`, it identifies that position as missing.

**2. Replace the placeholder**

```javascript
const replacePlaceholders = (args, suppliedArgs) => {
  return args.map(arg =>
    isPlaceholder(arg) && suppliedArgs.length
      ? suppliedArgs.shift()
      : arg
  );
};
```

This function:

- Iterates over existing arguments.
- Finds placeholder positions.
- Takes the next supplied argument.
- Replaces the placeholder.
- Returns the updated argument array.

**3. Check whether all arguments are available**

```javascript
if (allArgs.every(arg => !isPlaceholder(arg))) {
  return fn(...allArgs);
}
```

If there are no placeholders, it invokes the original function.

Otherwise, it continues collecting arguments.

### **Step-by-step execution**

Consider:

```javascript
curriedSum("_", 2, 3)(1);
```

Initial invocation:

```javascript
curriedSum("_", 2, 3);
```

The argument array is:

```javascript
args = ["_", 2, 3];
```

The function returns another function because a placeholder exists.

Next invocation:

```javascript
(1);
```

The new argument array is:

```javascript
newArgs = [1];
```

Placeholder replacement:

```javascript
allArgs = [1, 2, 3];
```

Now all arguments are available, so:

```javascript
fn(1, 2, 3);
```

Result:

```javascript
6
```

### **Important limitation in Approach 1**

The original implementation does not correctly support every normal currying pattern.

For example:

```javascript
curriedSum(1)(2, 3);
```

The first call returns a function that accepts `newArgs`, but the implementation checks only `allArgs` without appending unused `newArgs` when there are no placeholders.

It therefore does not implement general argument accumulation correctly.

It also uses `_` as a string, which could be a legitimate argument.

**Conclusion:** The idea is useful for understanding placeholder replacement, but the implementation needs correction before using it as a general-purpose curry utility.

## **3. Approach 2 – Placeholder using Symbol**

This approach is safer because it uses a unique `Symbol` instead of a normal string.

### **Original implementation**

```javascript
const curry = (fn) => {
  return function curried(...args) {
    if (
      args.length >= fn.length &&
      !args.includes(curry.placeholder)
    ) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      const combinedArgs = args.map(
        arg =>
          arg === curry.placeholder && nextArgs.length
            ? nextArgs.shift()
            : arg
      ).concat(nextArgs);

      return curried(...combinedArgs);
    };
  };
};

curry.placeholder = Symbol();
```

### **Why use&#x20;**`Symbol()`**?**

Consider:

```javascript
const placeholder = "_";
```

What if `_` is an actual string argument?

```javascript
const concat = (a, b) => a + b;

concat("_", "Hello");
```

The underscore is a valid string, not necessarily a missing argument.

Using a Symbol avoids this conflict:

```javascript
const placeholder = Symbol("placeholder");
```

Every call to `Symbol()` creates a unique value.

```javascript
const first = Symbol();
const second = Symbol();

console.log(first === second); // false
```

Therefore, the placeholder can be identified reliably.

### **How the original Symbol implementation works**

The important condition is:

```javascript
args.length >= fn.length &&
!args.includes(curry.placeholder)
```

It checks two things:

1. Have enough argument positions been supplied?
2. Are all placeholders filled?

If both are true, it executes the original function.

Otherwise, it returns another function.

### **Example**

```javascript
const concat3 = curry((a, b, c) =>
  `${a} ${b} ${c}`
);

const concatHello = concat3(
  "Hello,",
  curry.placeholder,
  "World!"
);

console.log(concatHello("Welcome"));
```

The initial arguments are:

```javascript
[
  "Hello,",
  curry.placeholder,
  "World!"
]
```

The next call supplies:

```javascript
["Welcome"]
```

The placeholder is replaced:

```javascript
[
  "Hello,",
  "Welcome",
  "World!"
]
```

The original function executes and returns:

```plaintext
Hello, Welcome World!
```

### **Important limitation in Approach 2**

The original implementation has a subtle bug.

It uses:

```javascript
args.map(...).concat(nextArgs);
```

But when there are more new arguments than placeholders, this is fine only if the placeholder replacement and remaining arguments are handled correctly.

It also uses `args.length >= fn.length`, which can allow extra arguments to be passed to the original function.

More importantly, it does not explicitly protect against an invocation containing no new arguments while placeholders remain.

We can make the implementation clearer and more predictable.

## **4. Recommended implementation – Robust placeholder currying**

This version handles:

- Multiple arguments per invocation.
- Arguments supplied one at a time.
- Multiple placeholders.
- Placeholder replacement from left to right.
- Extra arguments.
- Fixed function arity.
- Reusable intermediate function branches.

```javascript
function curry(fn) {
  const PLACEHOLDER = curry.placeholder;

  function mergeArgs(oldArgs, newArgs) {
    const merged = [...oldArgs];
    const remaining = [...newArgs];

    // Fill existing placeholders from left to right
    for (let i = 0; i < merged.length; i++) {
      if (
        merged[i] === PLACEHOLDER &&
        remaining.length > 0
      ) {
        merged[i] = remaining.shift();
      }
    }

    // Append any remaining new arguments
    return [...merged, ...remaining];
  }

  function curried(...args) {
    const complete =
      args.length >= fn.length &&
      args.slice(0, fn.length).every(
        arg => arg !== PLACEHOLDER
      );

    if (complete) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      return curried.apply(
        this,
        mergeArgs(args, nextArgs)
      );
    };
  }

  return curried;
}

curry.placeholder = Symbol("placeholder");
```

### **Testing the implementation**

```javascript
const _ = curry.placeholder;

const sum = curry((a, b, c) => a + b + c);

console.log(sum(_, 2, 3)(1)); // 6
console.log(sum(1, _, 3)(2)); // 6
console.log(sum(1)(2)(3));    // 6
console.log(sum(1, 2, 3));    // 6
console.log(sum(_, _, 3)(1)(2)); // 6
console.log(sum(_, 2)(1, 3));    // 6
```

This implementation checks completion using the first `fn.length` positions. Extra arguments are passed through to the original function.

For production use, it is also worth documenting that the utility expects a fixed-arity function and that its `this` behavior is determined by the final invocation.

## **5. Understanding&#x20;**`mergeArgs()`**&#x20;in detail**

This is the most important logic in the recommended implementation.

```javascript
function mergeArgs(oldArgs, newArgs) {
  const merged = [...oldArgs];
  const remaining = [...newArgs];

  for (let i = 0; i < merged.length; i++) {
    if (
      merged[i] === PLACEHOLDER &&
      remaining.length > 0
    ) {
      merged[i] = remaining.shift();
    }
  }

  return [...merged, ...remaining];
}
```

Let's execute:

```javascript
sum(_, 2, _)(1, 3);
```

Initially:

```javascript
oldArgs = [_, 2, _];
newArgs = [1, 3];
```

First placeholder is replaced:

```javascript
merged = [1, 2, _];
remaining = [3];
```

Second placeholder is replaced:

```javascript
merged = [1, 2, 3];
remaining = [];
```

Final result:

```javascript
[1, 2, 3]
```

The function can now execute.

**Placeholder replacement**

Initial arguments

**\_**

**2**

**\_**

New arguments: `[1, 3]`

# **1**

# **2**

# **3**

# **1 + 2 + 3 = 6**

## **6. Important JavaScript concepts used**

| Concept               | Purpose in this problem                             |
| --------------------- | --------------------------------------------------- |
| Higher-order function | `curry()` accepts another function                  |
| Closure               | Retains previously supplied arguments               |
| Rest parameter        | Collects arguments in each invocation               |
| Spread operator       | Creates and combines argument arrays                |
| `map()`               | Iterates through existing argument positions        |
| `shift()`             | Retrieves the next argument for a placeholder       |
| `Symbol()`            | Creates a unique placeholder                        |
| `fn.length`           | Determines expected function arity                  |
| `apply()`             | Calls the original function with a specified `this` |

### `shift()`**&#x20;vs&#x20;**`pop()`

```javascript
const args = [10, 20, 30];

console.log(args.shift()); // 10
console.log(args);         // [20, 30]
```

`shift()` removes the first element.

This is important because placeholder values should be filled from left to right.

Using `pop()` would remove arguments from the end and change the replacement order.

## **7. Important edge cases for senior interviews**

**1. Multiple placeholders**

```javascript
sum(_, _, 3)(1)(2); // 6
```

Each placeholder is filled in order.

**2. More arguments than placeholders**

```javascript
sum(_, 2)(1, 3); // 6
```

The first new argument fills the placeholder. The remaining argument is appended.

**3. Actual string argument**

```javascript
const concat = curry((a, b) => a + b);

console.log(concat("_", "Hello")); // _Hello
```

The string `_` is treated as a normal value because the placeholder is a Symbol.

**4. Missing arguments**

```javascript
sum(1, _);
```

This returns a function because a placeholder remains.

**5. Default parameters**

```javascript
const fn = (a, b = 10, c) => a + b + c;

console.log(fn.length); // 1
```

This is why `fn.length` is not always a reliable representation of the intended arity. For functions with defaults or rest parameters, consider allowing the caller to specify arity explicitly.

## **8. Comparison of the two original approaches**

| Feature                      | String placeholder    | Symbol placeholder    |
| ---------------------------- | --------------------- | --------------------- |
| Placeholder                  | `"_"`                 | `Symbol()`            |
| Unique identity              | No                    | Yes                   |
| Can conflict with real data  | Yes                   | No                    |
| Replacement mechanism        | `shift()`             | `shift()`             |
| Supports partial application | Yes, with corrections | Yes, with corrections |
| Recommended                  | Simple demonstrations | Better choice         |

## **9. Senior JavaScript interview questions**

**Q1. What is currying with placeholders?**

It is a currying technique where missing argument positions can be filled in later, allowing arguments to be provided in a flexible order.

**Q2. What is the difference between currying and partial application?**

Currying transforms a multi-argument function into a sequence of function calls. Partial application fixes some arguments in advance and returns a function expecting the remaining arguments. Placeholder-based currying combines aspects of both.

**Q3. Why use&#x20;**`Symbol()`**&#x20;instead of&#x20;**`_`**?**

A Symbol is unique and cannot accidentally conflict with a legitimate string argument.

**Q4. Why do we use&#x20;**`fn.length`**?**

It helps determine how many formal arguments are required before executing the original function. However, it has limitations with default and rest parameters.

**Q5. Why use&#x20;**`shift()`**?**

It retrieves the next supplied argument in order to fill the next available placeholder.

**Q6. Why return another function when placeholders remain?**

Because the function still needs additional arguments. Returning a function allows the caller to supply those arguments in a later invocation.

**Q7. Can placeholders be filled from right to left?**

Yes. That would require changing the replacement algorithm. The conventional approach is left-to-right replacement.

**Q8. Does placeholder currying require recursion?**

No. Recursion is one way to implement it. A closure-based function that returns another function can also manage argument accumulation.

## **10. Quick revision**

- **Currying:** Converts multi-argument calls into successive function calls.
- **Placeholder:** Represents a missing argument position.
- **Closure:** Retains previously supplied arguments.
- **Symbol:** Provides a unique placeholder identifier.
- `shift()`**:** Fills placeholders from left to right.
- `fn.length`**:** Determines expected function arity, with limitations.
- **Partial application:** Allows some arguments to be fixed before supplying the remaining arguments.

**Senior interview takeaway:** The most important part of this problem is not the `curry()` function itself. It is correctly merging old arguments and new arguments while preserving placeholder positions and ensuring that the original function executes only when all required positions are filled.
