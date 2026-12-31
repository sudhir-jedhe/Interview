**Dynamic Currying Sum** is a classic JavaScript interview question that tests:

* Closures
* Currying
* Function chaining
* Type coercion (`valueOf` / `toString`)
* Recursion

***

# Problem 1

Support:

```js
sum(1)(2)(3)(); // 6
sum(5)(10)(15)(20)(); // 50
```

<details><summary>Show Solution</summary>


```js
function sum(a) {
  let total = a;

  function inner(b) {
    if (b === undefined) {
      return total;
    }

    total += b;
    return inner;
  }

  return inner;
}
```


</details>

### Usage

```js
console.log(sum(1)(2)(3)()); // 6
console.log(sum(10)(20)(30)(40)()); // 100
```

***

# Problem 2 (Most Common Interview Version)

Support:

```js
sum(1)(2)(3)
sum(1)(2)(3)(4)
sum(10)(20)
```

without requiring the final `()`.

### Solution Using `valueOf`

```js
function sum(a) {
  let total = a;

  function inner(b) {
    total += b;
    return inner;
  }

  inner.valueOf = () => total;
  inner.toString = () => String(total);

  return inner;
}
```

### Usage

```js
console.log(sum(1)(2)(3) + 0);
```

Output:

```js
6
```

***

### Examples

```js
console.log(sum(1)(2)(3) + 0);

console.log(sum(10)(20)(30) + 0);

console.log(Number(sum(5)(5)(5)));

console.log(`${sum(1)(2)(3)(4)}`);
```

Output

```js
6
60
15
10
```

***

# Enhanced Version (Variable Arguments)

Support:

```js
sum(1, 2)(3, 4)(5)
```

Output:

```js
15
```

<details><summary>Show Solution</summary>


```js
function sum(...args) {
  let total = args.reduce(
    (acc, curr) => acc + curr,
    0
  );

  function inner(...nextArgs) {
    total += nextArgs.reduce(
      (acc, curr) => acc + curr,
      0
    );

    return inner;
  }

  inner.valueOf = () => total;
  inner.toString = () => String(total);

  return inner;
}
```


</details>

### Usage

```js
console.log(sum(1, 2)(3, 4)(5) + 0);

console.log(sum(10)(20, 30)(40) + 0);
```

Output

```js
15
100
```

***

# Infinite Currying

Support:

```js
sum(1)(2)(3)(4)(5)...
```

until conversion happens.

```js
console.log(sum(1)(2)(3)(4));
```

<details><summary>Show Solution</summary>


```js
function sum(a) {
  let total = a;

  function inner(b) {
    total += b;
    return inner;
  }

  inner.valueOf = () => total;

  return inner;
}
```


</details>

### Usage

```js
console.log(sum(1)(2)(3)(4) + 0);
```

Output:

```js
10
```

***

# Generic Curry Utility (Senior-Level)

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return (...nextArgs) =>
      curried(...args, ...nextArgs);
  };
}
```

### Example

```js
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(
  curriedAdd(1)(2)(3)
);

console.log(
  curriedAdd(1, 2)(3)
);

console.log(
  curriedAdd(1)(2, 3)
);
```

Output:

```js
6
6
6
```

***

# Interview Explanation

For:

```js
sum(1)(2)(3)
```

Execution flow:

```text
sum(1)
  total = 1

(2)
  total = 3

(3)
  total = 6

console.log()
  valueOf() -> 6
```

Key concepts:

* Closure keeps `total` alive across calls
* Each call returns the same function
* `valueOf()` enables automatic primitive conversion
* Time Complexity: **O(n)** where `n` is the number of values added
* Space Complexity: **O(1)** (excluding call chain metadata)

### Senior React/JavaScript Interview Follow-up

Interviewers often ask:

```js
sum(1)(2)(3) == 6
```

or

```js
console.log(sum(1)(2)(3));
```

To support that elegantly, implement both:

```js
inner.valueOf = () => total;
inner.toString = () => String(total);
inner[Symbol.toPrimitive] = () => total;
```

This is the most robust production-quality implementation.

***********************

# **Dynamic Currying Sum in JavaScript — Interview Notes**

Your implementations demonstrate three related patterns:

1. **Terminator-based currying:** call `()` to retrieve the final result.
2. **Coercion-based currying:** use `valueOf()`, `toString()`, or `Symbol.toPrimitive` to convert the returned function into a number or string.
3. **Generic currying:** transform a function with multiple parameters into a chain of function calls.

The concepts are correct, but a few important JavaScript details need correction before treating these as interview-ready solutions.

## **1. Dynamic currying with an empty-call terminator**

**Requirement:**

```javascript
sum(1)(2)(3)();       // 6
sum(5)(10)(15)(20)(); // 50
```

Your implementation:

```javascript
function sum(a) {
  let total = a;

  function inner(b) {
    if (b === undefined) {
      return total;
    }

    total += b;
    return inner;
  }

  return inner;
}
```

### **How it works**

* `sum(1)` initializes `total` to `1`.
* Each subsequent call adds its argument to `total`.
* Each call returns `inner`, allowing another call.
* Calling `inner()` passes `undefined`, which triggers the termination condition and returns the number.

**Important limitation:** This implementation cannot distinguish between an empty call and an explicit `undefined` argument.

A more precise implementation uses `arguments.length`:

```javascript
function sum(initialValue) {
  let total = initialValue;

  function inner(value) {
    if (arguments.length === 0) {
      return total;
    }

    total += value;
    return inner;
  }

  return inner;
}

console.log(sum(1)(2)(3)()); // 6
```

This checks whether the function was called without arguments rather than whether its argument is `undefined`.

## **2. Dynamic currying using **`valueOf()`

**Requirement:**

```javascript
sum(1)(2)(3) + 0; // 6
```

Your implementation:

```javascript
function sum(a) {
  let total = a;

  function inner(b) {
    total += b;
    return inner;
  }

  inner.valueOf = () => total;
  inner.toString = () => String(total);

  return inner;
}
```

### **How does it work?**

The function `inner` is itself an object in JavaScript. Therefore, we can attach custom properties and methods to it.

For example:

```javascript
const result = sum(1)(2)(3);

console.log(typeof result); // function
console.log(result.valueOf()); // 6
console.log(result + 0); // 6
```

When JavaScript evaluates:

```javascript
sum(1)(2)(3) + 0;
```

It needs to convert the function object into a primitive value.

For ordinary objects, the `+` operator performs primitive conversion. In this case, the custom `valueOf()` returns `6`, so JavaScript evaluates:

```javascript
6 + 0; // 6
```

**Important distinction:** `console.log(sum(1)(2)(3))` does not guarantee numeric conversion. It receives a function object. The output may display the function and its attached methods rather than its numeric value.

## **3. Enhanced currying with variable arguments**

**Requirement:**

```javascript
sum(1, 2)(3, 4)(5) + 0; // 15
sum(10)(20, 30)(40) + 0; // 100
```

Your implementation correctly supports multiple arguments in each call:

```javascript
function sum(...args) {
  let total = args.reduce(
    (acc, curr) => acc + curr,
    0
  );

  function inner(...nextArgs) {
    total += nextArgs.reduce(
      (acc, curr) => acc + curr,
      0
    );

    return inner;
  }

  inner.valueOf = () => total;
  inner.toString = () => String(total);

  return inner;
}

console.log(sum(1, 2)(3, 4)(5) + 0); // 15
console.log(sum(10)(20, 30)(40) + 0); // 100
```

### **Execution walkthrough**

For:

```javascript
sum(1, 2)(3, 4)(5) + 0;
```

| Function call | Arguments            | Running total |
| ------------- | -------------------- | ------------- |
| `sum(1, 2)`   | 1, 2                 | 3             |
| `(3, 4)`      | 3, 4                 | 10            |
| `(5)`         | 5                    | 15            |
| `+ 0`         | Primitive conversion | 15            |

The `reduce()` method calculates the sum of the arguments supplied during each invocation.

**Important:** This implementation uses mutable closure state. Every chained call updates the same `total` variable.

For example:

```javascript
const calculate = sum(1, 2);

const first = calculate(3);
const second = calculate(4);

console.log(+first);  // 10
console.log(+second); // 10
```

Both variables reference the same function and therefore the same accumulated total.

## **4. Infinite currying using **`Symbol.toPrimitive`

A more modern approach is to implement `Symbol.toPrimitive`.

```javascript
function sum(...args) {
  let total = args.reduce(
    (acc, curr) => acc + curr,
    0
  );

  function inner(...nextArgs) {
    total += nextArgs.reduce(
      (acc, curr) => acc + curr,
      0
    );

    return inner;
  }

  inner[Symbol.toPrimitive] = function (hint) {
    if (hint === "string") {
      return String(total);
    }

    return total;
  };

  return inner;
}
```

### **Usage**

```javascript
console.log(+sum(1)(2)(3)(4)); // 10

console.log(Number(sum(5)(5)(5))); // 15

console.log(`${sum(1)(2)(3)(4)}`); // "10"

console.log(sum(1)(2)(3) == 6); // true
```

### **What is **`Symbol.toPrimitive`**?**

`Symbol.toPrimitive` is a special JavaScript method that controls how an object converts into a primitive value.

It receives a conversion hint:

| Hint        | When it is used                                                     |
| ----------- | ------------------------------------------------------------------- |
| `"number"`  | Numeric conversion, such as `Number(obj)`                           |
| `"string"`  | String conversion, such as `String(obj)`                            |
| `"default"` | Operators such as `+` and loose equality in relevant coercion cases |

Example:

```javascript
const user = {
  [Symbol.toPrimitive](hint) {
    if (hint === "string") {
      return "John";
    }

    return 100;
  }
};

console.log(Number(user)); // 100
console.log(String(user)); // John
console.log(user + 10);    // 110
```

### **Which conversion method takes priority?**

When `Symbol.toPrimitive` exists, JavaScript uses it for primitive conversion instead of falling back to the ordinary `valueOf()` and `toString()` sequence.

Therefore, adding all three methods is generally unnecessary.

**Senior interview point:** `Symbol.toPrimitive` gives more explicit control over conversion than implementing `valueOf()` and `toString()` separately.

## **5. Important difference: **`==`** versus **`===`

Interviewers commonly ask why this works:

```javascript
sum(1)(2)(3) == 6; // true
```

But this does not:

```javascript
sum(1)(2)(3) === 6; // false
```

The reason is type coercion.

* `==` can perform primitive conversion when comparing an object with a primitive.
* `===` compares types and values without coercion.

The returned value from `sum(1)(2)(3)` is still a function object, not a number.

This is why:

```javascript
console.log(sum(1)(2)(3) + 0); // 6
```

works, but strict equality does not.

## **6. Generic currying utility**

Your generic curry implementation:

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return (...nextArgs) =>
      curried(...args, ...nextArgs);
  };
}
```

This is a valid basic implementation for fixed-arity functions.

### **Example**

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

### **How does **`fn.length`** work?**

`fn.length` returns the number of formal parameters before the first parameter with a default value.

```javascript
function example(a, b, c) {}

console.log(example.length); // 3
```

However, there are limitations:

```javascript
function example(a, b = 10, c) {}

console.log(example.length); // 1
```

Rest parameters are also excluded:

```javascript
function example(...args) {}

console.log(example.length); // 0
```

Therefore, `fn.length` is not always a reliable indicator of the number of arguments a function should receive.

### **Improved implementation with explicit arity**

```javascript
function curry(fn, arity = fn.length) {
  function curried(...args) {
    if (args.length >= arity) {
      return fn(...args);
    }

    return (...nextArgs) =>
      curried(...args, ...nextArgs);
  }

  return curried;
}
```

Usage:

```javascript
const add = (...numbers) =>
  numbers.reduce((total, num) => total + num, 0);

const curriedAdd = curry(add, 3);

console.log(curriedAdd(1)(2)(3)); // 6
```

This lets you explicitly define the required number of arguments for functions that use rest parameters.

**Limitation:** This implementation does not support placeholders, and it does not preserve a method's original `this` context. Those features require additional handling.

## **7. Time and space complexity**

For the variable-argument implementation:

```javascript
sum(1, 2)(3, 4)(5);
```

Let `n` be the total number of supplied values.

| Complexity       | Analysis                                                        |
| ---------------- | --------------------------------------------------------------- |
| Time             | O(n)                                                            |
| Auxiliary space  | O(1) for the running total, excluding temporary argument arrays |
| Closure storage  | O(1)                                                            |
| Argument storage | O(k) temporarily for a call containing `k` arguments            |

The implementation does not store all previously supplied numbers. It only maintains the accumulated total.

**Correction to the original explanation:** O(1) space is a reasonable description of the running accumulator, but not of every temporary allocation. Rest parameters and array operations create temporary arrays.

Also, this is not literally an infinite computation. It supports an arbitrarily long chain of calls until JavaScript evaluates the resulting function as a primitive.

## **8. Production-oriented numeric implementation**

If the requirement is specifically to sum numbers, I would make the numeric contract explicit and use `Symbol.toPrimitive`:

```javascript
function sum(...initialArgs) {
  const validateNumbers = (values) => {
    if (!values.every(value => typeof value === "number")) {
      throw new TypeError("All arguments must be numbers");
    }
  };

  validateNumbers(initialArgs);

  let total = initialArgs.reduce(
    (acc, value) => acc + value,
    0
  );

  function inner(...nextArgs) {
    validateNumbers(nextArgs);

    total += nextArgs.reduce(
      (acc, value) => acc + value,
      0
    );

    return inner;
  }

  inner[Symbol.toPrimitive] = (hint) => {
    return hint === "string"
      ? String(total)
      : total;
  };

  return inner;
}

console.log(+sum(1)(2)(3));       // 6
console.log(+sum(10, 20)(30, 40)); // 100
console.log(Number(sum(5)(5)));    // 10
console.log(`${sum(1)(2)(3)}`);    // "6"
```

This version:

* Accepts multiple numeric arguments per call.
* Maintains a running total using a closure.
* Returns the same function for chaining.
* Supports automatic primitive conversion.
* Rejects non-numeric arguments.

One design consideration: JavaScript numbers include `NaN`, `Infinity`, and floating-point precision limitations. If the application needs financial calculations, use an appropriate decimal or integer-minor-unit representation rather than relying on ordinary floating-point addition.

## **9. Important senior-level interview questions**

**Q1. What is the difference between currying and infinite currying?**

| Currying                                 | Infinite currying                                          |
| ---------------------------------------- | ---------------------------------------------------------- |
| Usually has a known number of arguments. | Accepts an arbitrary number of chained calls.              |
| Often uses `fn.length`.                  | Often uses an explicit terminator or primitive conversion. |
| Example: `add(1)(2)(3)`                  | Example: `sum(1)(2)(3)(4)...`                              |

**Q2. Why does the inner function return itself?**

Because returning the same function allows another invocation:

```javascript
return inner;
```

Without this return, the next chained call would not be possible.

**Q3. What is the role of closures?**

The inner function retains access to the outer function's `total` variable even after the outer function has completed execution.

**Q4. Can we use **`Symbol.toPrimitive`** instead of **`valueOf()`**?**

Yes. It provides explicit control over object-to-primitive conversion and takes precedence over the ordinary conversion methods.

**Q5. Why does **`console.log(sum(1)(2)(3))`** not necessarily print **`6`**?**

Because the returned value is a function object. `console.log()` does not guarantee that it will convert the function into its numeric primitive value.

**Q6. What happens if we call **`sum(1)(2)()`** in the **`valueOf()`** implementation?**

The empty call does not terminate the chain. It returns the same function, and the accumulated total remains unchanged.

**Q7. What happens if we reuse the same chained function?**

Because the implementation uses shared mutable closure state, all references to that function observe the same accumulated total.

```javascript
const calculate = sum(1);

const first = calculate(2);
const second = calculate(3);

console.log(+first);  // 6
console.log(+second); // 6
```

## **10. Final interview revision: understand these three patterns**

**Pattern 1 — Explicit termination**

```javascript
sum(1)(2)(3)(); // 6
```

Uses closure + empty-call check

**Pattern 2 — Implicit primitive conversion**

```javascript
sum(1)(2)(3) + 0; // 6
```

Uses closure + type coercion

**Pattern 3 — Generic currying**

```javascript
curry(add)(1)(2)(3); // 6
```

Uses fn.length + argument accumulation

**My recommendation for a senior JavaScript interview:** Be prepared to implement all three patterns, explain why they work, and discuss their limitations. The most important concepts are closures, function objects, argument accumulation, primitive conversion, and the difference between fixed-arity currying and infinite currying.
