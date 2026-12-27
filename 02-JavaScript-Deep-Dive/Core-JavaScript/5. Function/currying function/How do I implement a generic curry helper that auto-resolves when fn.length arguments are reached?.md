To implement a generic `curry` function that auto-resolves when `fn.length` arguments are collected, compare the total accumulated arguments against the target function's arity (`fn.length`). If enough arguments have been gathered, execute `fn`; otherwise, return a new function that continues accumulating arguments.

---

### Implementation

```javascript
function curry(fn) {
  return function curried(...args) {
    // If accumulated arguments are greater than or equal to the function's arity
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    // Otherwise, return a function that collects the remaining arguments
    return function (...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

```

---

### Usage & Verification

```javascript
function multiply(a, b, c, d) {
  return a * b * c * d;
}

const curriedMultiply = curry(multiply);

// All these invocations resolve to the same result (24):
console.log(curriedMultiply(1)(2)(3)(4));    // 24
console.log(curriedMultiply(1, 2)(3)(4));    // 24
console.log(curriedMultiply(1)(2, 3, 4));    // 24
console.log(curriedMultiply(1, 2, 3, 4));    // 24
console.log(curriedMultiply(1, 2)(3, 4));    // 24

// Reusing partially applied functions:
const doubleAndTriple = curriedMultiply(2)(3); // Fixed first 2 args
console.log(doubleAndTriple(4)(5)); // 2 * 3 * 4 * 5 = 120
console.log(doubleAndTriple(1)(2)); // 2 * 3 * 1 * 2 = 12

```

---

### Preserving `this` Context

Using `.apply(this, ...)` inside both layers ensures that if the curried function is executed as an object method, `this` is preserved properly:

```javascript
const calculator = {
  multiplier: 10,
  compute(a, b) {
    return (a + b) * this.multiplier;
  },
};

calculator.curriedCompute = curry(calculator.compute);

console.log(calculator.curriedCompute(2)(3)); // 50

```

---

### Critical Edge Cases with `fn.length`

`fn.length` counts the number of formal parameters **before the first parameter with a default value**, and **excludes rest parameters**:

1. **Default parameters:**

```javascript
function foo(a, b = 2, c) {}
console.log(foo.length); // 1 (stops at the first default parameter)

```

1. **Rest parameters:**

```javascript
function bar(a, ...rest) {}
console.log(bar.length); // 1 (rest parameter is omitted from length)

```

#### Allowing Explicit Arity Override

To handle functions with default parameters or rest parameters, allow an optional `arity` argument:

```javascript
function curryWithArity(fn, arity = fn.length) {
  return function curried(...args) {
    if (args.length >= arity) {
      return fn.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

// Example with default parameter:
function addThree(a, b = 10, c = 20) {
  return a + b + c;
}

const curriedAddThree = curryWithArity(addThree, 3);
console.log(curriedAddThree(1)(2)(3)); // 6

```

************************

# **Generic Curry Function in JavaScript — Auto Execution Using&#x20;**`fn.length`

This is the standard **fixed-arity generic currying** interview problem.

Unlike infinite currying or placeholder currying, this implementation automatically executes the original function as soon as the required number of arguments has been collected.

It tests:

1. Closures.
2. Currying.
3. Higher-order functions.
4. Rest parameters.
5. Argument accumulation.
6. `fn.length`.
7. Function execution context (`this`).

## **1. Basic implementation**

Your implementation:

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

### **How it works**

There are two important stages:

- **Execution stage:** Check whether enough arguments have been collected.
- **Accumulation stage:** If arguments are insufficient, return another function to collect more.

The important condition is:

```javascript
args.length >= fn.length
```

When this condition becomes true, execute the original function.

Otherwise, return another function.

## **2. Execution walkthrough**

Consider:

```javascript
function multiply(a, b, c, d) {
  return a * b * c * d;
}

const curriedMultiply = curry(multiply);

console.log(curriedMultiply(1)(2)(3)(4));
```

**Step-by-step execution**

1. **First invocation**

   ```javascript
   curriedMultiply(1)
   ```

   Arguments collected: 1 / 4

   Returns another function.
2. **Second invocation**

   ```javascript
   (2)
   ```

   Arguments collected: 2 / 4

   Returns another function.
3. **Third invocation**

   ```javascript
   (3)
   ```

   Arguments collected: 3 / 4

   Returns another function.
4. **Fourth invocation**

   ```javascript
   (4)
   ```

   Arguments collected: 4 / 4

   Executes `multiply(1, 2, 3, 4)`.

**Final result**

# **24**

## **3. Different argument combinations**

One important feature of this implementation is that arguments can be supplied in different groups.

```javascript
function multiply(a, b, c, d) {
  return a * b * c * d;
}

const curriedMultiply = curry(multiply);

console.log(curriedMultiply(1)(2)(3)(4)); // 24

console.log(curriedMultiply(1, 2)(3)(4)); // 24

console.log(curriedMultiply(1)(2, 3, 4)); // 24

console.log(curriedMultiply(1, 2, 3, 4)); // 24

console.log(curriedMultiply(1, 2)(3, 4)); // 24
```

This is more accurately described as **grouped-argument currying**.

Strict mathematical currying normally transforms a multi-argument function into a sequence of single-argument functions. This implementation also permits multiple arguments in each invocation.

## **4. Understanding&#x20;**`apply()`**&#x20;and argument accumulation**

This line is particularly important:

```javascript
return curried.apply(this, [...args, ...nextArgs]);
```

Suppose:

```javascript
curriedMultiply(1, 2)(3, 4);
```

Initially:

```javascript
args = [1, 2];
```

The next invocation provides:

```javascript
nextArgs = [3, 4];
```

The spread syntax combines both arrays:

```javascript
[...args, ...nextArgs];

// [1, 2, 3, 4]
```

Then:

```javascript
curried.apply(this, [1, 2, 3, 4]);
```

The function checks the argument count and executes the original function.

### **Why use&#x20;**`apply()`**?**

`apply()` accepts an array of arguments and invokes the function with a specified `this` value.

```javascript
fn.apply(this, args);
```

Equivalent argument spreading:

```javascript
fn.call(this, ...args);
```

Both can be used here.

## **5. Reusing partially applied functions**

Your example demonstrates an important concept: each partially applied function can be reused independently.

```javascript
function multiply(a, b, c, d) {
  return a * b * c * d;
}

const curriedMultiply = curry(multiply);

const doubleAndTriple = curriedMultiply(2)(3);

console.log(doubleAndTriple(4)(5)); // 120

console.log(doubleAndTriple(1)(2)); // 12
```

Why does this work?

Because the implementation creates a new argument array:

```javascript
[...args, ...nextArgs]
```

It does not mutate the previously collected arguments.

The original partially applied function retains its own accumulated arguments.

**Independent execution branches**

`curriedMultiply(2)(3)`

Stored arguments: [2, 3]

**Branch A**

`doubleAndTriple(4)(5)`

# **120**

[2, 3, 4, 5]

**Branch B**

`doubleAndTriple(1)(2)`

# **12**

[2, 3, 1, 2]

## **6. Important correction: preserving&#x20;**`this`

Your implementation uses:

```javascript
fn.apply(this, args);
```

And:

```javascript
curried.apply(this, [...args, ...nextArgs]);
```

This preserves the `this` value of the final invocation, not necessarily the original invocation.

Consider:

```javascript
const calculator = {
  multiplier: 10,

  compute(a, b) {
    return (a + b) * this.multiplier;
  }
};

calculator.curriedCompute = curry(calculator.compute);

console.log(calculator.curriedCompute(2)(3)); // 50
```

This works because the first call is made as an object method, and the returned wrapper is subsequently invoked with the same `this` value in this particular example.

However, consider detaching the method:

```javascript
const calculate = calculator.curriedCompute;

console.log(calculate(2)(3));
```

Here, the original object context is lost. In strict mode, `this` will be `undefined` when the detached function is called.

### **Alternative: bind the original method**

```javascript
calculator.curriedCompute = curry(
  calculator.compute.bind(calculator)
);
```

Now the original method retains its object context, even when detached.

**Interview point:** `apply()` does not permanently bind a function's context. Use `bind()` when you need to preserve a particular object context across invocations.

## **7. Important edge cases with&#x20;**`fn.length`

Your implementation depends on:

```javascript
fn.length
```

This property returns the number of formal parameters before the first default parameter. Rest parameters are excluded.

### **Default parameters**

```javascript
function add(a, b = 10, c = 20) {
  return a + b + c;
}

console.log(add.length); // 1
```

If you use ordinary currying:

```javascript
const curriedAdd = curry(add);

console.log(curriedAdd(1)); // 31
```

It executes immediately because `fn.length` is `1`.

### **Rest parameters**

```javascript
function add(...numbers) {
  return numbers.reduce((total, value) => total + value, 0);
}

console.log(add.length); // 0
```

The curry function executes immediately with zero arguments.

### **Solution: explicit arity**

```javascript
function curry(fn, arity = fn.length) {
  function curried(...args) {
    if (args.length >= arity) {
      return fn.apply(this, args.slice(0, arity));
    }

    return function (...nextArgs) {
      return curried.apply(
        this,
        [...args, ...nextArgs]
      );
    };
  }

  return curried;
}
```

Usage:

```javascript
function addThree(a, b = 10, c = 20) {
  return a + b + c;
}

const curriedAddThree = curry(addThree, 3);

console.log(curriedAddThree(1)(2)(3)); // 6
```

This version supports explicit arity and limits the arguments passed to the original function.

One design choice to understand: `arity = 0` executes immediately. An explicit arity should represent the number of arguments you want to collect, not necessarily the number of parameters in the function declaration.

## **8. Time and space complexity**

Let `n` represent the number of accumulated arguments.

| Operation                       | Complexity      |
| ------------------------------- | --------------- |
| Checking `args.length`          | O(1)            |
| Combining accumulated arguments | O(n)            |
| Executing original function     | Depends on `fn` |
| Space for combined arguments    | O(n)            |

For a fixed-arity function, the argument collection is bounded by the configured arity if extra arguments are discarded.

## **9. Senior-level interview questions**

**Q1. What is the difference between currying and partial application?**

- Currying converts a function into chained function calls.
- Partial application fixes some arguments and returns a function expecting the remaining arguments.

This implementation supports both patterns.

**Q2. Why use rest parameters?**

```javascript
function curried(...args)
```

Rest parameters collect any number of supplied arguments into an array.

**Q3. Why use spread syntax?**

```javascript
[...args, ...nextArgs]
```

It combines previously accumulated arguments with newly supplied arguments without modifying the original array.

**Q4. Why is&#x20;**`fn.length`**&#x20;not always reliable?**

Default parameters and rest parameters affect its value. Explicit arity solves this limitation.

**Q5. Can we reuse a partially applied function?**

Yes. Each invocation creates a new accumulated array, so separate chains do not interfere with each other.

**Q6. What happens if we pass more arguments than&#x20;**`fn.length`**?**

In your original implementation, all arguments are passed to the original function. JavaScript generally ignores extra arguments if the function does not use them.

In the explicit-arity version above, only the first `arity` arguments are passed.

**Q7. Does this implementation support placeholders?**

No. It simply appends arguments. Placeholder support requires a separate merging algorithm that fills existing placeholder positions before appending new arguments.

**Q8. Does it support infinite currying?**

No. It automatically executes when the required arity is reached. Infinite currying requires another completion mechanism, such as an empty-call terminator or primitive conversion.

## **10. Final comparison of currying patterns**

| Pattern              | Example                  | Completion              |
| -------------------- | ------------------------ | ----------------------- |
| Fixed-arity curry    | `curry(add)(1)(2)`       | `fn.length`             |
| Explicit-arity curry | `curry(add, 3)(1)(2)(3)` | Configured arity        |
| Placeholder curry    | `add(_, 2)(1)`           | Arity + no placeholders |
| Infinite curry       | `sum(1)(2)(3)()`         | Empty call              |
| Coercion-based curry | `sum(1)(2) + 0`          | Primitive conversion    |

**Senior interview takeaway:** The key to generic currying is maintaining accumulated arguments across function calls and deciding when the original function has received enough arguments to execute. Understand `fn.length`, closures, rest parameters, spread syntax, and `this` binding—not just the implementation itself.
