In JavaScript, an **infinite currying** function accepts arguments continuously across chained function calls (e.g., `add(1)(2)(3)...(n)`).

Depending on the interview or production requirement, there are **two ways** to terminate the chain:

---

### Pattern 1: Terminating with an Empty Call `()` (Most Common in Interviews)

The function continues returning a new curried function until it is called with **no arguments** (`()`), which returns the accumulated result.

```javascript
function add(a) {
  return function (b) {
    if (b !== undefined) {
      return add(a + b);
    }
    return a;
  };
}

// Usage:
console.log(add(1)(2)());             // 3
console.log(add(1)(2)(3)(4)(5)());     // 15
console.log(add(10)(-2)(5)());         // 13

```

#### Supporting Multiple Arguments Per Call

To allow calls like `add(1, 2)(3)(4, 5)()`:

```javascript
function add(...args) {
  const sum = args.reduce((acc, curr) => acc + curr, 0);

  return function (...nextArgs) {
    if (nextArgs.length > 0) {
      const nextSum = nextArgs.reduce((acc, curr) => acc + curr, 0);
      return add(sum + nextSum);
    }
    return sum;
  };
}

console.log(add(1, 2)(3, 4)());        // 10
console.log(add(5)(10, 20)(1)());      // 36

```

---

### Pattern 2: Overriding `valueOf` / `toString` (No Terminating Call)

If the syntax requires evaluating `add(1)(2)(3)` directly in an expression (without an ending `()`), you return a function whose primitive coercion (`valueOf` / `Symbol.toPrimitive`) returns the current sum.

```javascript
function add(a) {
  let currentSum = a;

  function fn(b) {
    currentSum += b;
    return fn;
  }

  // Called when JS coerces the function to a primitive (number / string)
  fn.valueOf = function () {
    return currentSum;
  };

  fn.toString = function () {
    return String(currentSum);
  };

  return fn;
}

// Usage (coerced in numeric or string contexts):
console.log(+add(1)(2)(3));           // 6 (unary + forces valueOf)
console.log(add(1)(2)(3) == 6);       // true (equality comparison forces valueOf)
console.log(add(1)(2)(3) + 4);        // 10
console.log(`Sum: ${add(1)(2)(3)}`);  // "Sum: 6" (template literal forces toString)

```

---

### Pattern 3: Generalized Infinite Currying for Any Operation

To apply any binary operation (multiplication, string concatenation, custom reducer) instead of just addition:

```javascript
function infiniteCurry(fn, initialValue) {
  return function step(current) {
    return function (next) {
      if (next !== undefined) {
        return step(fn(current, next));
      }
      return current;
    };
  }(initialValue);
}

// Multiply:
const multiply = (x) => infiniteCurry((a, b) => a * b, x);
console.log(multiply(2)(3)(4)()); // 24

// String Join:
const joinWords = (x) => infiniteCurry((a, b) => `${a} -> ${b}`, x);
console.log(joinWords('Start')('Step 1')('Step 2')('Finish')());
// "Start -> Step 1 -> Step 2 -> Finish"

```

---

### Summary: Which Pattern to Use?

| Requirement               | Approach                                | Example Syntax       |
| ------------------------- | --------------------------------------- | -------------------- |
| Explicit end condition    | **Pattern 1** (Check `b !== undefined`) | `add(1)(2)(3)()`     |
| Implicit value extraction | **Pattern 2** (Override `valueOf`)      | `+add(1)(2)(3)`      |
| Flexible operations       | **Pattern 3** (Higher-order currier)    | `calc(op)(val)...()` |

************************

# **Infinite Currying in JavaScript — Senior Interview Notes**

Your explanation covers three important approaches to infinite currying. The concepts are correct, but there are a few edge cases and implementation improvements worth understanding.

The central concept is:

**Infinite currying allows a function to accept arguments through an unlimited sequence of chained function calls, while retaining accumulated state using closures.**

It tests:

- Closures and lexical scope.
- Recursion.
- Higher-order functions.
- Function chaining.
- Rest parameters.
- Type coercion.
- `valueOf()`, `toString()`, and `Symbol.toPrimitive`.

## **1. Pattern 1 — Terminating with an empty call&#x20;**`()`

### **Implementation**

Your implementation:

```javascript
function add(a) {
  return function (b) {
    if (b !== undefined) {
      return add(a + b);
    }

    return a;
  };
}
```

### **Usage**

```javascript
console.log(add(1)(2)());          // 3
console.log(add(1)(2)(3)(4)(5)()); // 15
console.log(add(10)(-2)(5)());     // 13
```

### **Execution flow**

Consider:

```javascript
add(1)(2)(3)();
```

1. **Initial call**

   `add(1)`

   `a = 1`

   Returns the inner function.
2. **Second call**

   `(2)`

   `a + b = 1 + 2 = 3`

   Returns `add(3)`.
3. **Third call**

   `(3)`

   `a + b = 3 + 3 = 6`

   Returns `add(6)`.
4. **Termination**

   `()`

   No argument is supplied, so the accumulated result `6` is returned.

Final result: 6

### **Important improvement: use&#x20;**`arguments.length`

Your implementation uses:

```javascript
if (b !== undefined)
```

This has a limitation: it cannot distinguish between an empty invocation and an explicit `undefined`.

A better implementation:

```javascript
function add(initialValue) {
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

console.log(add(1)(2)(3)()); // 6
```

Now termination is based on the number of supplied arguments.

## **2. Supporting multiple arguments per call**

### **Requirement**

```javascript
add(1, 2)(3)(4, 5)();
```

Expected result:

```plaintext
15
```

Your implementation:

```javascript
function add(...args) {
  const sum = args.reduce(
    (acc, curr) => acc + curr,
    0
  );

  return function (...nextArgs) {
    if (nextArgs.length > 0) {
      const nextSum = nextArgs.reduce(
        (acc, curr) => acc + curr,
        0
      );

      return add(sum + nextSum);
    }

    return sum;
  };
}
```

This works because each invocation calculates the sum of its new arguments and passes the updated total into the next invocation.

### **Improved implementation using a closure**

You can simplify the implementation by maintaining a single accumulated total:

```javascript
function add(...initialArgs) {
  let total = initialArgs.reduce(
    (acc, curr) => acc + curr,
    0
  );

  function inner(...nextArgs) {
    if (nextArgs.length === 0) {
      return total;
    }

    total += nextArgs.reduce(
      (acc, curr) => acc + curr,
      0
    );

    return inner;
  }

  return inner;
}

console.log(add(1, 2)(3)(4, 5)()); // 15
console.log(add(5)(10, 20)(1)());  // 36
```

**Why is this better?**

- Maintains one accumulator.
- Avoids repeatedly creating new accumulator functions through `add()`.
- Supports multiple arguments per invocation.
- Uses `nextArgs.length` to detect termination.
- Uses closure state to preserve the running total.

One consideration: this implementation is mutable. Reusing the same returned function shares its accumulated total.

## **3. Pattern 2 — Primitive conversion using&#x20;**`valueOf()`

### **Requirement**

```javascript
add(1)(2)(3) + 0; // 6
```

### **Implementation**

```javascript
function add(initialValue) {
  let currentSum = initialValue;

  function inner(value) {
    currentSum += value;
    return inner;
  }

  inner.valueOf = function () {
    return currentSum;
  };

  inner.toString = function () {
    return String(currentSum);
  };

  return inner;
}
```

### **Usage**

```javascript
console.log(+add(1)(2)(3));          // 6
console.log(add(1)(2)(3) == 6);      // true
console.log(add(1)(2)(3) + 4);      // 10
console.log(`Sum: ${add(1)(2)(3)}`); // Sum: 6
```

### **How does JavaScript convert the function?**

The returned value is a function object.

```javascript
const result = add(1)(2)(3);

console.log(typeof result); // "function"
```

When JavaScript needs a primitive value, it performs primitive conversion.

For ordinary objects, the conversion process depends on the operation and hint.

For example:

```javascript
console.log(result + 0);
```

The `+` operator requests primitive conversion. With the default hint, ordinary conversion tries `valueOf()` first.

Your custom method returns:

```javascript
6
```

Therefore:

```javascript
6 + 0; // 6
```

### **Important distinction**

These two expressions are not equivalent:

```javascript
console.log(add(1)(2)(3));
```

```javascript
console.log(+add(1)(2)(3));
```

The first passes a function object to `console.log()`.

The second explicitly requests numeric conversion using unary `+`.

Do not assume that every logging or inspection operation will automatically call `valueOf()`.

## **4. Modern approach —&#x20;**`Symbol.toPrimitive`

Instead of separately implementing `valueOf()` and `toString()`, JavaScript provides `Symbol.toPrimitive`.

```javascript
function add(initialValue) {
  let total = initialValue;

  function inner(value) {
    total += value;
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
console.log(+add(1)(2)(3));          // 6
console.log(Number(add(1)(2)(3)));   // 6
console.log(add(1)(2)(3) + 4);      // 10
console.log(`${add(1)(2)(3)}`);      // "6"
console.log(add(1)(2)(3) == 6);      // true
```

### **Understanding conversion hints**

| Hint        | Example       | Purpose                      |
| ----------- | ------------- | ---------------------------- |
| `"number"`  | `Number(obj)` | Numeric conversion           |
| `"string"`  | `String(obj)` | String conversion            |
| `"default"` | `obj + 5`     | Default primitive conversion |

`Symbol.toPrimitive` takes priority over the ordinary `valueOf()` and `toString()` conversion process.

**Interview recommendation:** Understand both approaches, but prefer `Symbol.toPrimitive` when you need explicit control over primitive conversion.

## **5. Pattern 3 — Generic infinite currying**

This is the most interesting approach because it allows different operations rather than only addition.

### **Original implementation**

```javascript
function infiniteCurry(fn, initialValue) {
  return function step(current) {
    return function (next) {
      if (next !== undefined) {
        return step(fn(current, next));
      }

      return current;
    };
  }(initialValue);
}
```

### **Multiplication example**

```javascript
const multiply = (x) =>
  infiniteCurry((a, b) => a * b, x);

console.log(multiply(2)(3)(4)()); // 24
```

### **String concatenation example**

```javascript
const joinWords = (initialValue) =>
  infiniteCurry(
    (a, b) => `${a} -> ${b}`,
    initialValue
  );

console.log(
  joinWords("Start")("Step 1")("Step 2")("Finish")()
);

// Start -> Step 1 -> Step 2 -> Finish
```

### **How does it work?**

The generic function accepts:

- `fn`: The operation to perform.
- `initialValue`: The starting value.

The inner function accepts the next value and applies the operation:

```javascript
fn(current, next);
```

The resulting value is passed recursively to the next invocation.

This makes the implementation reusable for addition, multiplication, string concatenation, and other binary operations.

### **Important limitation**

Like the first implementation, this condition:

```javascript
if (next !== undefined)
```

cannot distinguish between an empty invocation and an explicit `undefined`.

Also, the current implementation only supports one argument per chained invocation.

## **6. Improved generic infinite currying**

Here is a version that supports multiple arguments per call and an explicit empty-call terminator.

```javascript
function infiniteCurry(operation, initialValue) {
  function step(currentValue) {
    return function (...nextArgs) {
      if (nextArgs.length === 0) {
        return currentValue;
      }

      const nextValue = nextArgs.reduce(
        (acc, value) => operation(acc, value),
        currentValue
      );

      return step(nextValue);
    };
  }

  return step(initialValue);
}
```

### **Addition**

```javascript
const add = initialValue =>
  infiniteCurry((a, b) => a + b, initialValue);

console.log(add(1)(2)(3)());       // 6
console.log(add(1)(2, 3, 4)());    // 10
```

### **Multiplication**

```javascript
const multiply = initialValue =>
  infiniteCurry((a, b) => a * b, initialValue);

console.log(multiply(2)(3)(4)()); // 24
```

### **Maximum value**

```javascript
const maximum = initialValue =>
  infiniteCurry((a, b) => Math.max(a, b), initialValue);

console.log(maximum(10)(25, 15, 30)()); // 30
```

This generalized version uses `reduce()` to apply the binary operation to every argument in a call.

## **7. Important comparison**

| Feature            | Pattern 1        | Pattern 2            | Pattern 3            |
| ------------------ | ---------------- | -------------------- | -------------------- |
| Termination        | Empty `()`       | Primitive conversion | Empty `()`           |
| Operation          | Addition         | Addition             | Any binary operation |
| Multiple arguments | With enhancement | With enhancement     | With enhancement     |
| Closure            | Yes              | Yes                  | Yes                  |
| Recursion          | Possible         | No                   | Yes                  |
| Type coercion      | No               | Yes                  | No                   |
| Explicit result    | Yes              | Requires conversion  | Yes                  |

## **8. Senior-level interview questions**

**Q1. What is infinite currying?**

It is a technique where a function keeps returning another function, allowing arguments to be supplied across an arbitrary number of chained calls.

**Q2. What is the difference between normal currying and infinite currying?**

Normal currying typically has a predetermined number of arguments. Infinite currying does not require a predetermined number of chained calls and needs a separate termination mechanism or conversion mechanism.

**Q3. Why does the inner function return itself?**

To allow another invocation and maintain the chain.

**Q4. How does a closure help?**

It preserves the accumulated value between calls, even after the outer function has returned.

**Q5. What is the difference between&#x20;**`valueOf()`**&#x20;and&#x20;**`Symbol.toPrimitive`**?**

`valueOf()` is an ordinary method used by default primitive conversion. `Symbol.toPrimitive` is a special method that explicitly controls conversion and takes precedence.

**Q6. Does&#x20;**`===`**&#x20;work with the coercion-based implementation?**

No.

```javascript
add(1)(2)(3) === 6; // false
```

Strict equality does not perform object-to-primitive conversion.

**Q7. What happens if we reuse the same chained function?**

In a mutable closure implementation, both references share the same accumulated state.

```javascript
const calculate = add(1);

const first = calculate(2);
const second = calculate(3);

console.log(+first);  // 6
console.log(+second); // 6
```

**Q8. Can infinite currying be implemented without recursion?**

Yes. A closure-based implementation can repeatedly return the same inner function and update an accumulator. Recursion is one possible implementation, not a requirement.

## **9. Final revision**

**1. Empty-call termination**

```javascript
add(1)(2)(3)(); // 6
```

Best for common coding interviews.

**2. Primitive conversion**

```javascript
+add(1)(2)(3); // 6
```

Tests JavaScript type coercion.

**3. Generic operation**

```javascript
multiply(2)(3)(4)(); // 24
```

Tests reusable higher-order function design.

**My recommendation:** Practice Pattern 1 first, Pattern 2 for type-coercion questions, and Pattern 3 for senior-level functional programming questions. Be ready to explain why closures preserve state and why the termination condition matters.
