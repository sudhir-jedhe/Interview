***computeAmount.md***

Certainly! Here's the complete code implementing the `computeAmount` function:

```javascript
function computeAmount() {
  let totalAmount = 0; // To store the accumulated total

  // Function to add lacs
  function lacs(value) {
    totalAmount += value * 100000;
    return this; // Return the object to allow method chaining
  }

  // Function to add crores
  function crore(value) {
    totalAmount += value * 10000000;
    return this;
  }

  // Function to add thousands
  function thousand(value) {
    totalAmount += value * 1000;
    return this;
  }

  // Function to return the computed value
  function value() {
    return totalAmount;
  }

  // Returning an object with the methods
  return {
    lacs,
    crore,
    thousand,
    value,
  };
}

// Example usage:
const result = computeAmount()
  .lacs(15) // 15 lacs
  .crore(5) // 5 crores
  .crore(2) // 2 crores
  .lacs(20) // 20 lacs
  .thousand(45) // 45 thousand
  .crore(7) // 7 crores
  .value(); // Return the final computed value

console.log(result); // Expected output: 143545000
```

### Explanation of the code

1. **`computeAmount()`**: The main function that initializes a `totalAmount` variable.
2. **`lacs(value)`**: Adds `value * 100000` to the total amount.
3. **`crore(value)`**: Adds `value * 10000000` to the total amount.
4. **`thousand(value)`**: Adds `value * 1000` to the total amount.
5. **`value()`**: Returns the accumulated total amount.

### Example Output

The expected output after executing the following code:

```javascript
const result = computeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();

console.log(result); // Expected output: 143545000
```

This will print:

```
143545000
```

### How it works

The `.lacs()`, `.crore()`, `.thousand()` methods allow you to add the corresponding amounts in lacs, crores, and thousands, respectively. After chaining all the calls, `.value()` returns the final computed total.

Here's my take: This is a classic JavaScript fluent API interview question testing **method chaining**, **closures/classes**, and **Indian Numbering System conversions** (Lacs and Crores).

To build `computeAmount()`, each method (`crore`, `lacs`, `thousand`, etc.) must update an internal running total and **return `this**` so the next call in the chain can be executed.

---

### Method 1: Class-Based Implementation (Cleanest)

```javascript
class AmountCalculator {
  constructor() {
    this.total = 0;
  }

  crore(val) {
    this.total += val * 1_00_00_000; // 1 Crore = 10,000,000
    return this; // Enables method chaining!
  }

  lacs(val) {
    this.total += val * 1_00_000; // 1 Lac = 100,000
    return this;
  }

  thousand(val) {
    this.total += val * 1_000; // 1 Thousand = 1,000
    return this;
  }

  hundred(val) {
    this.total += val * 100;
    return this;
  }

  value() {
    return this.total;
  }
}

// Factory function so we can invoke computeAmount() without the 'new' keyword
function computeAmount() {
  return new AmountCalculator();
}

// Execution
const result = computeAmount()
  .lacs(15) // 15,00,000
  .crore(5) // + 5,00,000,000
  .crore(2) // + 2,00,000,000
  .lacs(20) // + 20,00,000
  .thousand(45) // + 45,000
  .crore(7) // + 7,00,000,000
  .value(); // Returns total

console.log(result);
// Output: 1435045000 (14 Crores, 35 Lacs, 45 Thousand)
```

---

### Method 2: Closure / Object Literal Version (No `class` or `this`)

If an interviewer asks: *"Can you implement this using pure functions and closures without using `this` or ES6 classes?"*

```javascript
function computeAmount() {
  let total = 0; // Private state held inside closure

  const api = {
    crore(val) {
      total += val * 10000000;
      return api; // Returns the closure object instance
    },
    lacs(val) {
      total += val * 100000;
      return api;
    },
    thousand(val) {
      total += val * 1000;
      return api;
    },
    hundred(val) {
      total += val * 100;
      return api;
    },
    value() {
      return total;
    },
  };

  return api;
}
```

---

### Value Breakdown

Here is how the running total accumulates step-by-step for your test case:

| Method Call     | Units Added           | Value Added | Running Total                        |
| --------------- | --------------------- | ----------- | ------------------------------------ |
| `.lacs(15)`     | 15 $\times$ 1,00,000  | 1,500,000   | **1,500,000**                        |
| `.crore(5)`     | 5 $\times$ 10,00,0000 | 50,000,000  | **51,500,000**                       |
| `.crore(2)`     | 2 $\times$ 10,00,0000 | 20,000,000  | **71,500,000**                       |
| `.lacs(20)`     | 20 $\times$ 1,00,000  | 2,000,000   | **73,500,000**                       |
| `.thousand(45)` | 45 $\times$ 1,000     | 45,000      | **73,545,000**                       |
| `.crore(7)`     | 7 $\times$ 10,00,0000 | 70,000,000  | **143,545,000**                      |
| **`.value()`**  | **Final Sum**         | —           | **`143,545,000`** *(143.545 Crores)* |

Here's my take: To format numbers into the Indian numbering system (with lakhs and crores, e.g., `₹14,35,45,000`), you use `Intl.NumberFormat` with the **`en-IN`** (English - India) or **`hi-IN`** locale.

The Indian numbering system groups the last three digits together, and every preceding group in pairs of two (e.g., `12,34,56,789`), unlike the Western standard which groups every three digits (`123,456,789`).

---

### 1. Basic Currency Formatting (`en-IN`)

Pass `'en-IN'` as the locale and set `style: 'currency'` with `currency: 'INR'`:

```javascript
const amount = 143545000;

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0, // Removes decimal points if not needed
});

console.log(inrFormatter.format(amount));
// Output: "₹14,35,45,000"
```

---

### 2. Compact Notation (Displaying "14.35 Cr" or "14.35 Lakh")

If you want short, readable strings (like **"14.35 Cr"** for dashboard cards or tables), use `notation: 'compact'` combined with the `en-IN` locale:

```javascript
const amount = 143545000;

const compactFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 2,
});

console.log(compactFormatter.format(amount));
// Output: "₹14.35 Cr"

console.log(compactFormatter.format(1500000));
// Output: "₹15 L"
```

---

### 3. Integrating with the `computeAmount()` Chain

You can integrate this directly into your `computeAmount()` calculator by adding a `.format()` method alongside `.value()`:

```javascript
class AmountCalculator {
  constructor() {
    this.total = 0;
  }

  crore(val) {
    this.total += val * 1_00_00_000;
    return this;
  }

  lacs(val) {
    this.total += val * 1_00_000;
    return this;
  }

  thousand(val) {
    this.total += val * 1_000;
    return this;
  }

  value() {
    return this.total;
  }

  // Returns formatted currency string (e.g., "₹14,35,45,000")
  format(compact = false) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      notation: compact ? "compact" : "standard",
      maximumFractionDigits: 2,
    }).format(this.total);
  }
}

const computeAmount = () => new AmountCalculator();

// Usage Examples
const calc = computeAmount().crore(14).lacs(35).thousand(45);

console.log(calc.value()); // 143545000
console.log(calc.format()); // "₹14,35,45,000"
console.log(calc.format(true)); // "₹14.35 Cr"
```

---

### Options Reference Summary

| Property                    | Value        | Description                                               |
| --------------------------- | ------------ | --------------------------------------------------------- |
| **Locale**                  | `'en-IN'`    | Specifies the Indian grouping system ($\text{10,00,000}$) |
| **`style`**                 | `'currency'` | Appends the `₹` symbol                                    |
| **`currency`**              | `'INR'`      | Sets the target currency                                  |
| **`notation`**              | `'compact'`  | Formats into **L** (Lakhs) and **Cr** (Crores)            |
| **`maximumFractionDigits`** | `0` or `2`   | Controls decimal precision                                |

Here's my take: Implementing an infinitely curried sum function is a classic JavaScript interview question that tests your understanding of **closures**, **recursion**, and **implicit type coercion**.

Depending on how the function terminates, there are **two distinct interview variants** for this problem:

1. **Terminal Empty Call Variant:** `sum(1)(2)(3)() === 6` (Terminated when called with no arguments)
2. **Implicit Value Variant:** `sum(1)(2)(3) + 0 === 6` (Terminated using `valueOf` / `toString` coercion)

---

### Variant 1: Empty Parentheses Termination (`sum(1)(2)(3)()`)

In this version, the function checks if an argument was passed. If a number is provided, it returns a new closure to accumulate the sum. When called with no arguments (`()`), it returns the accumulated result.

```javascript
function sum(a) {
  // If the function is called initially without arguments, return 0
  if (a === undefined) return 0;

  return function next(b) {
    // Terminal condition: called with no arguments ()
    if (b === undefined) {
      return a;
    }
    // Recursive step: sum the accumulated value and return closure
    return sum(a + b);
  };
}

// Execution
console.log(sum(1)(2)(3)()); // 6
console.log(sum(5)(10)(15)(20)()); // 50
console.log(sum()); // 0
```

---

### Variant 2: Implicit Type Coercion (`sum(1)(2)(3)`)

Interviewer constraint: *"Can you write it so it doesn't need the empty trailing `()` at the end, but still works in math operations like `sum(1)(2)(3) + 10`?"*

To solve this, the function **always returns another function**, but overrides JavaScript's built-in `toString` and `valueOf` methods on that function object so it automatically converts to its numeric total when used in primitive contexts (like addition, comparison, or template literals).

```javascript
function sum(a) {
  let currentSum = a;

  function fn(b) {
    currentSum += b;
    return fn; // Returns the function instance for infinite chaining
  }

  // Override Primitive Type Coercion hooks
  fn.valueOf = () => currentSum;
  fn.toString = () => String(currentSum);

  return fn;
}

// Execution
console.log(sum(1)(2)(3) + 0); // 6
console.log(sum(1)(2)(3)(4) * 2); // 20
console.log(Number(sum(5)(5))); // 10
```

---

### Comparison Matrix

| Variant              | Termination Trigger           | Pros                                                        | Edge Case / Drawback                                                                      |
| -------------------- | ----------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **`sum(1)(2)(3)()`** | Explicit empty `()` call      | Clean, pure function returning a primitive number directly. | Throws TypeError if you forget the trailing `()`.                                         |
| **`sum(1)(2)(3)`**   | Implicit coercion (`valueOf`) | Infinitely chainable without trailing parentheses.          | Returns a function object that relies on coercion (e.g. `typeof sum(1)` is `'function'`). |

**************************

# `computeAmount.md`**&#x20;– Complete JavaScript Interview Explanation**

This topic combines several important JavaScript concepts:

1. Method chaining and fluent APIs.
2. Closures and private state.
3. `this` and object references.
4. Indian numbering system conversions.
5. `Intl.NumberFormat` for currency formatting.
6. Currying and infinite function chaining.
7. JavaScript type coercion using `valueOf()` and `toString()`.

There are a few calculation inconsistencies in the supplied notes. Let's correct those first.

## **1. Correct the expected calculation**

Your chained expression is:

```javascript
const result = computeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();
```

The correct calculation is:

| Operation   | Amount added | Running total |
| ----------- | ------------ | ------------- |
| 15 lakhs    | 1,500,000    | 1,500,000     |
| 5 crores    | 50,000,000   | 51,500,000    |
| 2 crores    | 20,000,000   | 71,500,000    |
| 20 lakhs    | 2,000,000    | 73,500,000    |
| 45 thousand | 45,000       | 73,545,000    |
| 7 crores    | 70,000,000   | 143,545,000   |

Correct result

# **143,545,000**

In Indian numbering format: **14,35,45,000**.

The class-based version in your notes incorrectly states `1,435,045,000`. The correct result is `143,545,000`.

Also, the original closure-based implementation and the class-based implementation are both valid, but they use different ways of maintaining state.

## **2. Method chaining using closures**

**What is a closure?**

A closure allows an inner function to access variables from its outer function, even after the outer function has returned.

```javascript
function computeAmount() {
  let totalAmount = 0;

  function lacs(value) {
    totalAmount += value * 100000;
    return api;
  }

  function crore(value) {
    totalAmount += value * 10000000;
    return api;
  }

  function thousand(value) {
    totalAmount += value * 1000;
    return api;
  }

  function value() {
    return totalAmount;
  }

  const api = {
    lacs,
    crore,
    thousand,
    value
  };

  return api;
}

const result = computeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();

console.log(result); // 143545000
```

### **How does this work?**

```plaintext

computeAmount()
    |
    |-- totalAmount = 0
    |
    |-- Returns API object
            |
            |-- lacs()
            |-- crore()
            |-- thousand()
            |-- value()

```

When you call:

```javascript
computeAmount().lacs(15)
```

- `lacs(15)` updates the outer variable `totalAmount`.
- It returns the `api` object.
- The next method can be called on that same object.
- The closure keeps `totalAmount` alive.

**Important interview point:** The `totalAmount` variable is private. You cannot directly access it outside `computeAmount()`.

## **3. Why does&#x20;**`return this`**&#x20;enable method chaining?**

Consider:

```javascript
const calculator = {
  total: 0,

  add(value) {
    this.total += value;
    return this;
  },

  multiply(value) {
    this.total *= value;
    return this;
  },

  getValue() {
    return this.total;
  }
};

console.log(
  calculator.add(10).multiply(5).getValue()
); // 50
```

The important part is:

```javascript
return this;
```

`this` refers to the object on which the method was called.

Each intermediate method returns the same object, allowing the next method to execute.

In the closure-based implementation, `return api` achieves the same result without depending on `this`.

| `return this`                            | `return api`                          |
| ---------------------------------------- | ------------------------------------- |
| Uses dynamic `this`                      | Uses closure variable                 |
| Depends on invocation context            | Does not depend on invocation context |
| Common in class-based APIs               | Common in closure-based APIs          |
| Can be affected by detached method calls | Avoids detached-method `this` issues  |

**Senior interview question:** What happens if you remove `return this` from the `add()` method?

Answer: The method returns `undefined` by default, so the next chained method call fails.

## **4. Class-based implementation**

The same functionality can be implemented using a JavaScript class.

```javascript
class AmountCalculator {
  constructor() {
    this.total = 0;
  }

  crore(value) {
    this.total += value * 10000000;
    return this;
  }

  lacs(value) {
    this.total += value * 100000;
    return this;
  }

  thousand(value) {
    this.total += value * 1000;
    return this;
  }

  hundred(value) {
    this.total += value * 100;
    return this;
  }

  value() {
    return this.total;
  }
}

function computeAmount() {
  return new AmountCalculator();
}

const result = computeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();

console.log(result); // 143545000
```

### **How does the class implementation work?**

- `constructor()` initializes the total.
- Each method updates `this.total`.
- Each intermediate method returns `this`.
- `value()` returns the final accumulated amount.

### **Closure vs class implementation**

| Feature         | Closure                 | Class                       |
| --------------- | ----------------------- | --------------------------- |
| State           | Private through closure | Public through `this.total` |
| Method chaining | `return api`            | `return this`               |
| Object creation | Factory function        | Class instance              |
| Encapsulation   | Naturally private       | Can use `#total`            |
| Reusability     | Good                    | Good                        |
| Testing         | Easy                    | Easy                        |

For stronger encapsulation, modern JavaScript classes support private fields:

```javascript
class AmountCalculator {
  #total = 0;

  crore(value) {
    this.#total += value * 10000000;
    return this;
  }

  lacs(value) {
    this.#total += value * 100000;
    return this;
  }

  value() {
    return this.#total;
  }
}

console.log(
  new AmountCalculator()
    .crore(2)
    .lacs(15)
    .value()
); // 20150000
```

Outside the class, `#total` cannot be accessed directly.

## **5. Indian numbering system**

The Indian numbering system uses these units:

| Unit       | Multiplier |
| ---------- | ---------- |
| 1 Crore    | 10,000,000 |
| 1 Lakh     | 100,000    |
| 1 Thousand | 1,000      |
| 1 Hundred  | 100        |
| 1 Ten      | 10         |
| 1 Unit     | 1          |

For example:

```javascript
const amount = 143545000;

console.log(amount.toLocaleString("en-IN"));
// 14,35,45,000
```

### **Format as Indian currency**

Use `Intl.NumberFormat`:

```javascript
const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

console.log(formatter.format(143545000));
// ₹14,35,45,000.00
```

To remove decimal digits:

```javascript
const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

console.log(formatter.format(143545000));
// ₹14,35,45,000
```

### **Compact notation**

```javascript
const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 2
});

console.log(formatter.format(143545000));
```

The output is locale- and runtime-dependent, but commonly displays a shortened value in crore notation.

**Important:** Do not hardcode assumptions about whether compact notation uses `L`, `Cr`, `lakh`, or another localized label. Test the actual runtime output if your UI depends on a particular label.

## **6. Integrating currency formatting into method chaining**

We can add a `format()` method to the calculator.

```javascript
class AmountCalculator {
  #total = 0;

  crore(value) {
    this.#total += value * 10000000;
    return this;
  }

  lacs(value) {
    this.#total += value * 100000;
    return this;
  }

  thousand(value) {
    this.#total += value * 1000;
    return this;
  }

  value() {
    return this.#total;
  }

  format() {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(this.#total);
  }
}

const calculator = new AmountCalculator()
  .crore(14)
  .lacs(35)
  .thousand(45);

console.log(calculator.value());
// 143545000

console.log(calculator.format());
// ₹14,35,45,000
```

Notice the difference:

- `value()` returns a number.
- `format()` returns a string.
- Both are terminal methods in this API because they do not return the calculator object.

For example, this will not work:

```javascript
calculator.format().value();
```

Because `format()` returns a string, not the calculator.

This is an intentional API design decision: terminal methods finish the chain.

## **7. Important production consideration: Floating-point precision**

JavaScript uses IEEE 754 floating-point numbers.

For example:

```javascript
console.log(0.1 + 0.2);
// 0.30000000000000004
```

For ordinary integer amounts, the calculator is fine as long as the total remains within the safe integer range.

```javascript
console.log(Number.MAX_SAFE_INTEGER);
// 9007199254740991
```

For financial calculations involving fractional currency values, consider:

- Integer minor units, such as paise for INR.
- A decimal arithmetic library such as `decimal.js`.
- Keeping API monetary values as decimal strings when precision must be preserved.

Also validate inputs rather than allowing strings, `NaN`, or `Infinity` into the calculation.

A simple validation helper:

```javascript
function validateAmount(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("Amount must be a finite number");
  }
}
```

Use it inside each calculation method.

# **Part 8: Infinite currying – Sum function**

This is a separate but related JavaScript interview problem. It tests closures, recursion, function objects, and type coercion.

There are two common variants.

## **8. Variant 1: Terminate using empty parentheses**

Expected usage:

```javascript
sum(1)(2)(3)(); // 6
sum(5)(10)(15)(20)(); // 50
sum(); // 0
```

### **Implementation**

```javascript
function sum(a) {
  if (arguments.length === 0) {
    return 0;
  }

  return function next(b) {
    if (arguments.length === 0) {
      return a;
    }

    return sum(a + b);
  };
}

console.log(sum(1)(2)(3)()); // 6
console.log(sum(5)(10)(15)(20)()); // 50
console.log(sum()); // 0
```

### **How does it work?**

Consider:

```javascript
sum(1)(2)(3)();
```

Execution:

1. `sum(1)` creates a closure holding `a = 1`.
2. `(2)` calls the returned function and invokes `sum(1 + 2)`.
3. `(3)` invokes `sum(3 + 3)`.
4. `()` calls the returned function without arguments.
5. The function returns the accumulated value `6`.

**Why does this work?**

Each recursive call creates a new closure containing the updated sum.

### **Important improvement**

Using `arguments.length` instead of checking `b === undefined` distinguishes between no argument and an explicitly supplied `undefined`.

For example:

```javascript
sum(1)(undefined)();
```

The implementation above treats this as an invalid numeric operation, producing `NaN`, rather than treating `undefined` as the termination signal.

For a production implementation, validate that every supplied argument is a valid number.

## **9. Variant 2: Infinite currying using implicit type coercion**

Expected usage:

```javascript
sum(1)(2)(3) + 0; // 6
sum(1)(2)(3)(4) * 2; // 20
Number(sum(5)(5)); // 10
```

Here, the function never explicitly terminates.

Instead, JavaScript converts the returned function object into a primitive value when a numeric operation requires it.

### **Implementation**

```javascript
function sum(initialValue) {
  let total = initialValue;

  function next(value) {
    total += value;
    return next;
  }

  next.valueOf = function () {
    return total;
  };

  next.toString = function () {
    return String(total);
  };

  return next;
}

console.log(sum(1)(2)(3) + 0); // 6
console.log(sum(1)(2)(3)(4) * 2); // 20
console.log(Number(sum(5)(5))); // 10
```

### **How does JavaScript convert the function into a number?**

Consider:

```javascript
const result = sum(1)(2)(3);

console.log(result + 0);
```

The execution is:

1. `sum(1)` creates a function with `total = 1`.
2. `(2)` updates total to `3`.
3. `(3)` updates total to `6`.
4. The function is returned again.
5. The `+` operator requires primitive conversion.
6. JavaScript calls the function's `valueOf()` method.
7. `valueOf()` returns `6`.
8. `6 + 0` produces `6`.

### **Modern alternative:&#x20;**`Symbol.toPrimitive`

JavaScript provides `Symbol.toPrimitive` to customize primitive conversion explicitly.

```javascript
function sum(initialValue) {
  let total = initialValue;

  function next(value) {
    total += value;
    return next;
  }

  next[Symbol.toPrimitive] = function (hint) {
    if (hint === "string") {
      return String(total);
    }

    return total;
  };

  return next;
}

console.log(sum(1)(2)(3) + 0); // 6
console.log(`${sum(1)(2)(3)}`); // "6"
console.log(Number(sum(5)(5))); // 10
```

`Symbol.toPrimitive` receives a hint:

| Hint        | Typical operation     |
| ----------- | --------------------- |
| `"number"`  | `Number(value)`       |
| `"string"`  | Template literal      |
| `"default"` | Operators such as `+` |

It provides a more explicit way to control conversion than relying only on `valueOf()` and `toString()`.

**Important interview distinction:**

```javascript
const result = sum(1)(2)(3);

console.log(typeof result);
// function
```

The result is still a function object, not a primitive number.

Also, `console.log(result)` may display the function rather than its numeric value. Use `Number(result)` or a numeric operation to trigger conversion.

# **Part 9: Senior-level interview questions**

Here are practical questions based on the complete topic.

### **Method chaining and closures**

1. Why does a chained method return `this`?
2. What is the difference between `return this` and `return api`?
3. How does a closure preserve `totalAmount` after `computeAmount()` returns?
4. How would you implement the calculator without using classes?
5. How would you make the calculator immutable?
6. What happens if an intermediate method does not return anything?
7. How would you support negative amounts?
8. How would you validate invalid inputs such as `NaN` and `Infinity`?
9. How would you prevent the calculator from exceeding `Number.MAX_SAFE_INTEGER`?
10. How would you implement `crore`, `lacs`, `thousand`, `hundred`, `ten`, and `unit` using a configuration object?

### **Currency and financial calculations**

 1. Why should you avoid using floating-point numbers for precise financial calculations?
 2. How would you format INR values using `Intl.NumberFormat`?
 3. What is the difference between `en-IN` and `en-US` number formatting?
 4. How would you support multiple currencies?
 5. Why should formatted currency strings not be used for calculations?

### **Currying and type coercion**

 1. What is the difference between currying and method chaining?
 2. How does a closure help implement infinite currying?
 3. Why does `sum(1)(2)(3)()` return a number?
 4. How does JavaScript call `valueOf()` during numeric conversion?
 5. What is the difference between `valueOf()`, `toString()`, and `Symbol.toPrimitive`?
 6. Why does `typeof sum(1)(2)` return `"function"`?
 7. How would you implement infinite multiplication instead of addition?
 8. How would you support multiple arguments at each call?
 9. How would you implement a curried function that supports both `sum(1)(2)` and `sum(1, 2)`?
10. What are the limitations of using implicit type coercion in production APIs?

## **Final interview takeaway**

| Topic                | Key concept                 |
| -------------------- | --------------------------- |
| `computeAmount()`    | Factory function            |
| `totalAmount`        | Closure and private state   |
| `return this`        | Method chaining             |
| `return api`         | Closure-based chaining      |
| `#total`             | Private class field         |
| `Intl.NumberFormat`  | Locale-aware formatting     |
| `sum(1)(2)(3)()`     | Recursive currying          |
| `valueOf()`          | Primitive conversion        |
| `Symbol.toPrimitive` | Custom primitive conversion |

**My recommendation for a senior React/JavaScript interview:** Be prepared to implement the calculator in both closure-based and class-based forms, explain why method chaining works, and discuss how you would handle monetary precision and validation in a real banking application.

# **Senior JavaScript Interview Answers: Method Chaining, Closures, Currency and Currying**

Below are answers to all 25 questions with explanations, practical JavaScript implementations, and senior-level interview considerations.

# **Part 1: Method chaining and closures**

## **1. Why does a chained method return&#x20;**`this`**?**

A chained method returns `this` so that the next method can be called on the same object.

Example:

```javascript
const calculator = {
  total: 0,

  add(value) {
    this.total += value;
    return this;
  },

  subtract(value) {
    this.total -= value;
    return this;
  },

  multiply(value) {
    this.total *= value;
    return this;
  },

  value() {
    return this.total;
  }
};

const result = calculator
  .add(10)
  .subtract(2)
  .multiply(3)
  .value();

console.log(result); // 24
```

**Execution:**

1. `add(10)` updates total to 10 and returns the calculator object.
2. `subtract(2)` updates total to 8 and returns the same object.
3. `multiply(3)` updates total to 24 and returns the same object.
4. `value()` returns 24.

Without `return this`, the next method would not be available.

**Interview answer:** Returning `this` implements a fluent API by allowing multiple operations on the same object in a single expression.

## **2. What is the difference between&#x20;**`return this`**&#x20;and&#x20;**`return api`**?**

Both can support method chaining, but their references come from different places.

**Using&#x20;**`this`**:**

```javascript
const calculator = {
  total: 0,

  add(value) {
    this.total += value;
    return this;
  }
};

console.log(calculator.add(10).add(20).total);
// 30
```

**Using&#x20;**`api`**:**

```javascript
function computeAmount() {
  let total = 0;

  const api = {
    add(value) {
      total += value;
      return api;
    },

    value() {
      return total;
    }
  };

  return api;
}

console.log(
  computeAmount().add(10).add(20).value()
);
// 30
```

| `return this`                            | `return api`                                 |
| ---------------------------------------- | -------------------------------------------- |
| Uses current invocation context          | Uses closure variable                        |
| Depends on how the method is called      | Does not depend on method invocation context |
| Common in classes                        | Common in closure-based factories            |
| Can be affected by detached method calls | Safer when methods are detached              |

Example of a detached method:

```javascript
const add = calculator.add;

// In strict mode, this is undefined inside add.
add(10);
```

The detached call loses the original object context.

With `return api`, the returned reference is independent of dynamic `this`.

## **3. How does a closure preserve&#x20;**`totalAmount`**&#x20;after&#x20;**`computeAmount()`**&#x20;returns?**

A closure allows an inner function to access variables from its outer lexical scope.

```javascript
function computeAmount() {
  let totalAmount = 0;

  return {
    add(value) {
      totalAmount += value;
      return this;
    },

    value() {
      return totalAmount;
    }
  };
}

const calculator = computeAmount();

calculator.add(100);
calculator.add(200);

console.log(calculator.value()); // 300
```

Normally, local variables are no longer accessible through the outer function after it returns.

However, the returned methods still reference `totalAmount`.

Therefore, JavaScript keeps the required lexical environment reachable.

**Real-world use cases:**

- Private state management.
- Factory functions.
- Memoization.
- Debouncing and throttling.
- Event handlers.
- Encapsulation without classes.

## **4. How would you implement the calculator without using classes?**

Use a factory function and closure.

```javascript
function computeAmount() {
  let total = 0;

  const units = {
    crore: 10000000,
    lacs: 100000,
    thousand: 1000,
    hundred: 100,
    ten: 10,
    unit: 1
  };

  const api = {};

  for (const [name, multiplier] of Object.entries(units)) {
    api[name] = function (value) {
      total += value * multiplier;
      return api;
    };
  }

  api.value = () => total;

  return api;
}

console.log(
  computeAmount()
    .crore(2)
    .lacs(15)
    .thousand(20)
    .value()
);
// 201520000
```

**Advantages:**

- No class required.
- Internal state is private.
- Easy to create independent calculator instances.
- Methods can be generated dynamically.

Each call to `computeAmount()` creates its own closure and independent total.

## **5. How would you make the calculator immutable?**

An immutable calculator never modifies its existing instance.

Instead, every operation creates and returns a new calculator.

```javascript
function computeAmount(total = 0) {
  const multipliers = {
    crore: 10000000,
    lacs: 100000,
    thousand: 1000,
    hundred: 100
  };

  const api = {};

  for (const [name, multiplier] of Object.entries(multipliers)) {
    api[name] = function (value) {
      return computeAmount(total + value * multiplier);
    };
  }

  api.value = () => total;

  return Object.freeze(api);
}

const first = computeAmount();

const second = first.crore(2);

const third = second.lacs(15);

console.log(first.value());  // 0
console.log(second.value()); // 20000000
console.log(third.value());  // 21500000
```

**Mutable vs immutable:**

| Mutable                        | Immutable                                |
| ------------------------------ | ---------------------------------------- |
| Modifies existing state        | Creates new state                        |
| Returns same instance          | Returns a new instance                   |
| Less object allocation         | More object allocation                   |
| Useful for simple accumulators | Useful for predictable state transitions |

**React connection:** Immutable updates are important in React because React commonly uses reference identity to detect state changes.

For example:

```javascript
setAmount(previous => ({
  ...previous,
  total: previous.total + 100
}));
```

This creates a new object instead of mutating the existing state.

## **6. What happens if an intermediate method does not return anything?**

JavaScript functions return `undefined` by default.

Example:

```javascript
const calculator = {
  total: 0,

  add(value) {
    this.total += value;
  },

  multiply(value) {
    this.total *= value;
    return this;
  }
};

calculator.add(10).multiply(2);
```

This throws:

```plaintext
TypeError: Cannot read properties of undefined
```

Because `add()` returns `undefined`.

Correct implementation:

```javascript
add(value) {
  this.total += value;
  return this;
}
```

**Interview point:** Every intermediate fluent method should return the chainable object. Terminal methods can return the final result instead.

## **7. How would you support negative amounts?**

Allow negative numeric values.

```javascript
function computeAmount() {
  let total = 0;

  const api = {
    crore(value) {
      total += value * 10000000;
      return api;
    },

    lacs(value) {
      total += value * 100000;
      return api;
    },

    value() {
      return total;
    }
  };

  return api;
}

console.log(
  computeAmount()
    .crore(2)
    .lacs(-5)
    .value()
);
// 19500000
```

Negative values can represent deductions, refunds, reversals, or adjustments.

In a banking application, I would also distinguish between:

- Credit transactions.
- Debit transactions.
- Refunds.
- Reversals.

I would not rely solely on negative numbers to communicate transaction meaning.

## **8. How would you validate invalid inputs such as&#x20;**`NaN`**&#x20;and&#x20;**`Infinity`**?**

Use `Number.isFinite()`.

```javascript
function validateAmount(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("Amount must be a finite number");
  }
}
```

Integrate validation:

```javascript
function computeAmount() {
  let total = 0;

  const api = {
    crore(value) {
      validateAmount(value);
      total += value * 10000000;
      return api;
    },

    lacs(value) {
      validateAmount(value);
      total += value * 100000;
      return api;
    },

    value() {
      return total;
    }
  };

  return api;
}

function validateAmount(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("Invalid amount");
  }
}

console.log(computeAmount().crore(NaN).value());
// Throws TypeError
```

Why not use global `isFinite()`?

```javascript
console.log(isFinite("100"));        // true
console.log(Number.isFinite("100")); // false
```

`Number.isFinite()` does not implicitly convert strings to numbers.

## **9. How would you prevent the calculator from exceeding&#x20;**`Number.MAX_SAFE_INTEGER`**?**

JavaScript numbers can exactly represent integers only up to:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

We should validate both the individual addition and the resulting total.

```javascript
function computeAmount() {
  let total = 0;

  const api = {
    add(value) {
      if (!Number.isSafeInteger(value)) {
        throw new RangeError("Value must be a safe integer");
      }

      const nextTotal = total + value;

      if (!Number.isSafeInteger(nextTotal)) {
        throw new RangeError("Total exceeds safe integer range");
      }

      total = nextTotal;

      return api;
    },

    value() {
      return total;
    }
  };

  return api;
}

console.log(
  computeAmount()
    .add(1000)
    .add(2000)
    .value()
);
// 3000
```

For larger integer calculations, use `BigInt`.

```javascript
let total = 0n;

total += 10000000n;
total += 20000000n;

console.log(total);
// 30000000n
```

Remember:

- BigInt cannot be mixed directly with Number.
- BigInt cannot represent decimal fractions.
- JSON does not serialize BigInt by default.

For financial decimal arithmetic, consider a decimal library.

## **10. How would you implement all units using a configuration object?**

This avoids writing six separate methods manually.

```javascript
function computeAmount() {
  let total = 0;

  const units = {
    crore: 10000000,
    lacs: 100000,
    thousand: 1000,
    hundred: 100,
    ten: 10,
    unit: 1
  };

  const api = {};

  Object.entries(units).forEach(([name, multiplier]) => {
    api[name] = function (value) {
      if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new TypeError("Invalid amount");
      }

      total += value * multiplier;

      return api;
    };
  });

  api.value = () => total;

  return api;
}

console.log(
  computeAmount()
    .crore(1)
    .lacs(20)
    .thousand(30)
    .hundred(4)
    .ten(5)
    .unit(6)
    .value()
);
// 12030456
```

**Senior interview advantage:** Configuration-driven implementations reduce duplication and make the system easier to extend.

# **Part 2: Currency and financial calculations**

## **11. Why should you avoid floating-point numbers for precise financial calculations?**

JavaScript uses IEEE 754 double-precision floating-point representation.

Some decimal fractions cannot be represented exactly in binary.

```javascript
console.log(0.1 + 0.2);
// 0.30000000000000004
```

This can cause problems in financial calculations.

Example:

```javascript
const amount = 0.1 + 0.2;

console.log(amount === 0.3);
// false
```

**Recommended approaches:**

1. Use integer minor units, such as paise for INR, when the precision requirements allow it.
2. Use a decimal arithmetic library for precise decimal operations.
3. Preserve API monetary values as strings when exact decimal representation matters.

Example using paise:

```javascript
const amount1 = 1000; // 10 rupees in paise
const amount2 = 2000; // 20 rupees in paise

const total = amount1 + amount2;

console.log(total / 100);
// 30
```

This avoids floating-point arithmetic for these integer minor-unit additions.

## **12. How would you format INR values using&#x20;**`Intl.NumberFormat`**?**

Use the `en-IN` locale with the INR currency code.

```javascript
const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

console.log(formatter.format(143545000));
// ₹14,35,45,000.00
```

Without currency formatting:

```javascript
const formatter = new Intl.NumberFormat("en-IN");

console.log(formatter.format(143545000));
// 14,35,45,000
```

For repeated formatting, reuse the formatter instead of creating it on every call.

```javascript
const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR"
});

function formatINR(amount) {
  return inrFormatter.format(amount);
}
```

## **13. What is the difference between&#x20;**`en-IN`**&#x20;and&#x20;**`en-US`**&#x20;number formatting?**

The difference is primarily the digit grouping convention.

```javascript
const amount = 123456789;

console.log(
  amount.toLocaleString("en-IN")
);
// 12,34,56,789

console.log(
  amount.toLocaleString("en-US")
);
// 123,456,789
```

| Locale  | Grouping style                  | Example      |
| ------- | ------------------------------- | ------------ |
| `en-IN` | Last 3 digits, then groups of 2 | 12,34,56,789 |
| `en-US` | Groups of 3                     | 123,456,789  |

Locale also influences decimal separators, currency presentation, and other formatting conventions.

**Interview point:** Locale and currency are different concepts.

- Locale determines how a value is displayed.
- Currency determines which monetary unit is displayed.

For example, `en-IN` with `currency: "USD"` formats a USD amount using Indian locale conventions.

## **14. How would you support multiple currencies?**

Pass the currency code dynamically instead of hardcoding INR.

```javascript
function formatCurrency(amount, currency, locale = "en-IN") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(amount);
}

console.log(formatCurrency(1000, "INR"));
// ₹1,000.00

console.log(formatCurrency(1000, "USD", "en-US"));
// $1,000.00

console.log(formatCurrency(1000, "EUR", "de-DE"));
// 1.000,00 €
```

For a real financial application, separate the responsibilities:

```plaintext
API Response
    |
    v
Raw Amount + Currency Code
    |
    v
Business Calculation
    |
    v
Currency Formatting Service
    |
    v
React UI
```

For example, the backend might return:

```javascript
const transaction = {
  amount: "123456.78",
  currency: "INR"
};
```

Do not assume that every currency has two decimal places. Currency-specific fraction digits can vary. Use currency metadata or a decimal-aware money library for calculations.

## **15. Why should formatted currency strings not be used for calculations?**

Because formatted currency strings are presentation values, not numeric values.

Example:

```javascript
const amount = "₹1,23,456.00";

console.log(amount + 100);
// ₹1,23,456.00100
```

JavaScript concatenates strings rather than performing numeric addition.

Also:

```javascript
console.log(parseFloat("₹1,23,456.00"));
// NaN
```

Even if we remove the currency symbol and commas, converting arbitrary-precision financial strings into Number can introduce precision loss.

**Correct approach:**

Keep the original monetary value and currency separately, calculate using an appropriate numeric representation, and format only when displaying it.

# **Part 3: Currying and type coercion**

## **16. What is the difference between currying and method chaining?**

These concepts look similar but solve different problems.

**Method chaining:**

Each method returns an object that exposes the next method.

```javascript
const calculator = {
  total: 0,

  add(value) {
    this.total += value;
    return this;
  },

  value() {
    return this.total;
  }
};

console.log(
  calculator.add(10).add(20).value()
);
// 30
```

**Currying:**

A function with multiple parameters is transformed into a sequence of functions, each accepting arguments.

```javascript
function add(a) {
  return function (b) {
    return a + b;
  };
}

console.log(add(10)(20));
// 30
```

| Method chaining                       | Currying                                 |
| ------------------------------------- | ---------------------------------------- |
| Usually returns an object             | Returns functions                        |
| Calls methods on an API               | Supplies arguments across function calls |
| Often used for fluent APIs            | Often used for functional composition    |
| Example: `calculator.add(10).add(20)` | Example: `add(10)(20)`                   |

## **17. How does a closure help implement infinite currying?**

A closure preserves the accumulated value between function calls.

```javascript
function sum(a) {
  return function (b) {
    return sum(a + b);
  };
}
```

Each call creates a new function that remembers the updated accumulated value.

For example:

```javascript
sum(1)(2)(3);
```

Conceptually:

```plaintext
sum(1)
  |
  v
Closure remembers 1
  |
  v
Call with 2
  |
  v
Closure remembers 3
  |
  v
Call with 3
  |
  v
Closure remembers 6
```

To obtain a primitive result, this version needs an explicit termination mechanism or custom coercion.

## **18. Why does&#x20;**`sum(1)(2)(3)()`**&#x20;return a number?**

Because the empty function call is used as the termination condition.

```javascript
function sum(a) {
  if (arguments.length === 0) {
    return 0;
  }

  return function next(b) {
    if (arguments.length === 0) {
      return a;
    }

    return sum(a + b);
  };
}

console.log(sum(1)(2)(3)());
// 6
```

When the returned function receives no arguments, it returns the accumulated value rather than another function.

The result is a primitive Number.

```javascript
console.log(typeof sum(1)(2)(3)());
// number
```

## **19. How does JavaScript call&#x20;**`valueOf()`**&#x20;during numeric conversion?**

When JavaScript needs a primitive value from an object, it performs primitive conversion.

Consider:

```javascript
const obj = {
  valueOf() {
    return 100;
  }
};

console.log(obj + 50);
// 150
```

The `+` operator performs primitive conversion on the object.

Because `valueOf()` returns a primitive number, JavaScript uses that value in the addition.

Another example:

```javascript
const obj = {
  valueOf() {
    return 100;
  }
};

console.log(Number(obj));
// 100
```

If the conversion method returns another object rather than a primitive, JavaScript tries another conversion method where applicable. If no method produces a primitive, a `TypeError` is thrown.

## **20. What is the difference between&#x20;**`valueOf()`**,&#x20;**`toString()`**, and&#x20;**`Symbol.toPrimitive`**?**

| Method               | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| `valueOf()`          | Returns a primitive representation of an object |
| `toString()`         | Returns a string representation                 |
| `Symbol.toPrimitive` | Explicitly customizes primitive conversion      |

Example:

```javascript
const amount = {
  value: 100,

  valueOf() {
    return this.value;
  },

  toString() {
    return `Amount: ${this.value}`;
  },

  [Symbol.toPrimitive](hint) {
    if (hint === "string") {
      return `Amount: ${this.value}`;
    }

    return this.value;
  }
};

console.log(amount + 50);
// 150

console.log(String(amount));
// Amount: 100

console.log(Number(amount));
// 100
```

**Important:** `Symbol.toPrimitive` takes precedence when defined. It receives a conversion hint (`"number"`, `"string"`, or `"default"`).

## **21. Why does&#x20;**`typeof sum(1)(2)`**&#x20;return&#x20;**`"function"`**?**

Because the function returns another function after every call.

```javascript
function sum(a) {
  return function next(b) {
    return sum(a + b);
  };
}

const result = sum(1)(2);

console.log(typeof result);
// function
```

The accumulated value is held in the closure, but the returned value is still a function object.

This is different from the explicit termination variant:

```javascript
console.log(typeof sum(1)(2)());
// number
```

## **22. How would you implement infinite multiplication instead of addition?**

The same pattern works, but use multiplication instead of addition.

```javascript
function multiply(a) {
  let total = a;

  function next(b) {
    total *= b;
    return next;
  }

  next.valueOf = () => total;

  next.toString = () => String(total);

  return next;
}

console.log(multiply(2)(3)(4) + 0);
// 24

console.log(Number(multiply(5)(2)(3)));
// 30
```

Here, the closure maintains the accumulated product.

## **23. How would you support multiple arguments at each call?**

Use the rest parameter (`...args`) to accept multiple arguments.

```javascript
function sum(...initialArgs) {
  let total = initialArgs.reduce((acc, value) => acc + value, 0);

  function next(...args) {
    if (args.length === 0) {
      return total;
    }

    total += args.reduce((acc, value) => acc + value, 0);

    return next;
  }

  return next;
}

console.log(sum(1, 2)(3, 4)(5)());
// 15

console.log(sum(10, 20)(30, 40)());
// 100
```

For production code, validate each argument before adding it.

## **24. How would you implement a curried function that supports both&#x20;**`sum(1)(2)`**&#x20;and&#x20;**`sum(1, 2)`**?**

We need to distinguish between the two calling styles.

One approach is to return a function after the first call, while allowing multiple arguments in that call.

```javascript
function sum(...initialArgs) {
  let total = initialArgs.reduce((acc, value) => acc + value, 0);

  function next(...args) {
    if (args.length === 0) {
      return total;
    }

    total += args.reduce((acc, value) => acc + value, 0);

    return next;
  }

  return next;
}

console.log(sum(1, 2)());
// 3

console.log(sum(1)(2)());
// 3

console.log(sum(1, 2)(3, 4)());
// 10
```

This supports both syntaxes while retaining explicit termination.

**Important distinction:** `sum(1, 2)` by itself returns a function, not a number. The empty call is still needed to retrieve the final result.

## **25. What are the limitations of using implicit type coercion in production APIs?**

Implicit type coercion can make an API surprising and difficult to maintain.

Consider:

```javascript
const result = sum(1)(2)(3);

console.log(result + 10);
// 16

console.log(result === 6);
// false
```

The first expression triggers primitive conversion. The second compares a function object with a number.

Other limitations:

1. **Unexpected types:** The function is still an object, not a number.
2. **Debugging complexity:** Logging may show the function rather than the accumulated value.
3. **Operator-dependent behavior:** Different operators trigger different conversion rules.
4. **Maintenance:** Developers may not understand the custom coercion behavior.
5. **TypeScript complexity:** The returned value is typed as a function, not a number.
6. **Potential ambiguity:** The `+` operator can mean numeric addition or string concatenation.

**My recommendation:** Use explicit termination for production APIs:

```javascript
sum(1)(2)(3)();
```

Or use a clear method:

```javascript
sum(1)(2)(3).value();
```

Implicit coercion is useful for demonstrating JavaScript internals in interviews, but explicit APIs are usually easier to understand and maintain.

# **Final revision sheet**

| Question area         | Concepts to remember               |
| --------------------- | ---------------------------------- |
| Method chaining       | `return this`, `return api`        |
| Closures              | Lexical environment, private state |
| Immutable calculator  | Return new instances               |
| Input validation      | `Number.isFinite()`                |
| Safe integer          | `Number.isSafeInteger()`           |
| Large integers        | `BigInt`                           |
| Financial precision   | Minor units, decimal libraries     |
| Currency formatting   | `Intl.NumberFormat`                |
| Currying              | Functions returning functions      |
| Primitive conversion  | `valueOf()`, `toString()`          |
| Custom conversion     | `Symbol.toPrimitive`               |
| Infinite currying     | Closure + recursive function       |
| Production API design | Explicit termination               |

**Senior-level interview tip:** Don't stop after writing working code. Explain why the implementation works, what assumptions it makes, how it handles invalid input, and what you would change before using it in a financial application.

# **JavaScript Interview: Implement&#x20;**`computeAmount()`**&#x20;Using Closures and Classes**

This is a common senior JavaScript interview problem. It tests:

1. Closures and encapsulation.
2. Object-oriented programming.
3. Method chaining and fluent APIs.
4. Indian numbering system conversions.
5. Input validation and financial precision.
6. Production-level API design.

Let's implement both approaches and then discuss how to make them suitable for a banking application.

## **1. Closure-based implementation**

A closure-based implementation stores the accumulated amount in a private variable.

```javascript
function computeAmount() {
  let totalAmount = 0;

  const units = {
    crore: 10000000,
    lacs: 100000,
    thousand: 1000,
    hundred: 100,
    ten: 10,
    unit: 1
  };

  const api = {};

  for (const [name, multiplier] of Object.entries(units)) {
    api[name] = function (value) {
      if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new TypeError("Amount must be a finite number");
      }

      totalAmount += value * multiplier;

      return api;
    };
  }

  api.value = function () {
    return totalAmount;
  };

  return api;
}

// Usage
const result = computeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();

console.log(result);
// 143545000
```

### **How does it work?**

When `computeAmount()` executes:

- It initializes `totalAmount` to zero.
- It creates methods for each monetary unit.
- Each method accesses the outer `totalAmount` variable.
- Each method updates the amount and returns the `api` object.

The outer function returns, but its variable remains accessible because the returned methods close over it.

```plaintext

computeAmount()
    |
    |-- totalAmount = 0
    |
    |-- Creates API object
    |      |
    |      |-- crore()
    |      |-- lacs()
    |      |-- thousand()
    |      |-- hundred()
    |      |-- ten()
    |      |-- unit()
    |      |-- value()
    |
    |-- Returns API object
              |
              v
       Closure retains totalAmount

```

### **Why is this implementation useful?**

- `totalAmount` is private.
- External code cannot directly modify it.
- Every calculator instance has independent state.
- No class or constructor is required.

For example:

```javascript
const calculator1 = computeAmount();
const calculator2 = computeAmount();

calculator1.crore(2);
calculator2.lacs(5);

console.log(calculator1.value()); // 20000000
console.log(calculator2.value()); // 500000
```

The two instances do not share their accumulated amounts.

## **2. Class-based implementation**

The same functionality can be implemented using a JavaScript class.

```javascript
class AmountCalculator {
  #totalAmount = 0;

  static units = {
    crore: 10000000,
    lacs: 100000,
    thousand: 1000,
    hundred: 100,
    ten: 10,
    unit: 1
  };

  addAmount(value, multiplier) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new TypeError("Amount must be a finite number");
    }

    const nextTotal = this.#totalAmount + value * multiplier;

    if (!Number.isFinite(nextTotal)) {
      throw new RangeError("Amount exceeds supported numeric range");
    }

    this.#totalAmount = nextTotal;

    return this;
  }

  crore(value) {
    return this.addAmount(value, AmountCalculator.units.crore);
  }

  lacs(value) {
    return this.addAmount(value, AmountCalculator.units.lacs);
  }

  thousand(value) {
    return this.addAmount(value, AmountCalculator.units.thousand);
  }

  hundred(value) {
    return this.addAmount(value, AmountCalculator.units.hundred);
  }

  ten(value) {
    return this.addAmount(value, AmountCalculator.units.ten);
  }

  unit(value) {
    return this.addAmount(value, AmountCalculator.units.unit);
  }

  value() {
    return this.#totalAmount;
  }
}

function computeAmount() {
  return new AmountCalculator();
}

const result = computeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();

console.log(result);
// 143545000
```

### **How does it work?**

- The constructor-less class uses a private field, `#totalAmount`.
- Each method delegates to `addAmount()`.
- `addAmount()` validates and updates the private field.
- It returns `this`, allowing another method to execute.
- `value()` returns the final accumulated amount.

### **Why use&#x20;**`#totalAmount`**?**

Unlike an ordinary property:

```javascript
this.totalAmount
```

A private field:

```javascript
this.#totalAmount
```

cannot be accessed directly outside the class.

For example:

```javascript
const calculator = computeAmount();

calculator.crore(2);

console.log(calculator.value());      // 20000000
console.log(calculator.totalAmount);  // undefined
```

Attempting to access `calculator.#totalAmount` directly outside the class causes a syntax error.

## **3. Why does method chaining work?**

Method chaining works because each intermediate method returns the same object.

Consider:

```javascript
const calculator = {
  total: 0,

  add(value) {
    this.total += value;
    return this;
  },

  multiply(value) {
    this.total *= value;
    return this;
  },

  value() {
    return this.total;
  }
};

const result = calculator
  .add(10)
  .multiply(5)
  .value();

console.log(result); // 50
```

Let's understand the execution step by step.

**Step 1:**

```javascript
calculator.add(10);
```

Returns the calculator object.

**Step 2:**

```javascript
calculator.add(10).multiply(5);
```

Because `add()` returned the calculator, `multiply()` can be called on it.

**Step 3:**

```javascript
calculator.add(10).multiply(5).value();
```

The `value()` method returns the final result.

The equivalent non-chained implementation is:

```javascript
calculator.add(10);

calculator.multiply(5);

const result = calculator.value();
```

### `return this`**&#x20;vs&#x20;**`return api`

| `return this`                            | `return api`                        |
| ---------------------------------------- | ----------------------------------- |
| Uses the current object context          | Uses the closure's object reference |
| Common in class-based APIs               | Common in closure-based APIs        |
| Can be affected by detached method calls | Does not depend on dynamic `this`   |
| Returns the current receiver             | Returns the specific API object     |

**Important:** `value()` is a terminal method. It returns the actual number rather than the calculator object, so chaining ends there.

# **4. Monetary precision in a real banking application**

This is where a senior-level interview answer should go beyond the basic implementation.

The previous examples use JavaScript `Number`. That is fine for demonstrating method chaining, but it is not sufficient for every financial calculation.

### **Problem: Floating-point precision**

JavaScript uses IEEE 754 double-precision floating-point numbers.

```javascript
console.log(0.1 + 0.2);
// 0.30000000000000004
```

This can introduce inaccuracies in monetary calculations.

For example:

```javascript
const amount1 = 100.10;
const amount2 = 200.20;

console.log(amount1 + amount2);
// 300.29999999999995
```

A banking application should not blindly rely on floating-point arithmetic for monetary values.

### **Approach 1: Use integer minor units**

For INR:

- 1 rupee = 100 paise.
- ₹100.50 = 10,050 paise.
- ₹250.75 = 25,075 paise.

Example:

```javascript
function addMoney(amount1InPaise, amount2InPaise) {
  return amount1InPaise + amount2InPaise;
}

const amount1 = 10050;
const amount2 = 25075;

const total = addMoney(amount1, amount2);

console.log(total);        // 35125
console.log(total / 100);  // 351.25
```

This works well for fixed-scale monetary calculations, provided the values remain safe integers.

### **Approach 2: Use BigInt for large integer amounts**

```javascript
const amount1 = 10000000000000000n;
const amount2 = 20000000000000000n;

const total = amount1 + amount2;

console.log(total);
// 30000000000000000n
```

BigInt provides exact integer arithmetic within its supported range.

However, it cannot represent decimal fractions directly.

### **Approach 3: Use a decimal arithmetic library**

For complex banking calculations involving interest, taxes, exchange rates, and fractional amounts, use a decimal library such as `decimal.js`.

Example:

```javascript
import Decimal from "decimal.js";

const amount1 = new Decimal("0.10");
const amount2 = new Decimal("0.20");

const total = amount1.plus(amount2);

console.log(total.toString());
// 0.3
```

Notice that we pass decimal strings rather than first converting the values into JavaScript floating-point numbers.

Recommended for complex financial arithmetic

Use a decimal arithmetic library with explicitly defined precision and rounding policies.

# **5. Production-style calculator using integer paise**

Here is a more appropriate implementation for a simple INR calculator using safe integer arithmetic.

It accepts monetary units in rupees, converts them to paise, and maintains the internal total in paise.

```javascript
function computeAmount() {
  let totalPaise = 0n;

  const units = {
    crore: 10000000n,
    lacs: 100000n,
    thousand: 1000n,
    hundred: 100n,
    ten: 10n,
    unit: 1n
  };

  const api = {};

  for (const [name, multiplier] of Object.entries(units)) {
    api[name] = function (value) {
      if (!Number.isSafeInteger(value)) {
        throw new TypeError("Value must be a safe integer");
      }

      const addition = BigInt(value) * multiplier * 100n;

      totalPaise += addition;

      return api;
    };
  }

  api.valueInPaise = () => totalPaise;

  api.valueInRupees = () => {
    const rupees = totalPaise / 100n;
    const paise = totalPaise % 100n;

    return `${rupees}.${paise.toString().padStart(2, "0")}`;
  };

  return api;
}

const calculator = computeAmount()
  .crore(2)
  .lacs(15)
  .thousand(45);

console.log(calculator.valueInPaise());
// 20150450000n

console.log(calculator.valueInRupees());
// 201504500.00
```

This version assumes the supplied unit values are whole numbers. For fractional input, use a decimal parser or decimal arithmetic library rather than converting a floating-point number directly to BigInt.

# **6. Validation requirements in a banking application**

Input validation is extremely important because financial calculations must be predictable.

I would validate at several levels.

| Validation          | Example                        | Expected behavior                           |
| ------------------- | ------------------------------ | ------------------------------------------- |
| Type validation     | `"100"`                        | Reject or explicitly parse                  |
| NaN validation      | `NaN`                          | Reject                                      |
| Infinity validation | `Infinity`                     | Reject                                      |
| Negative amount     | `-100`                         | Allow or reject according to business rules |
| Safe integer        | Very large integer             | Reject or use BigInt                        |
| Decimal precision   | `100.123` INR                  | Reject or apply defined rounding policy     |
| Currency validation | `XYZ`                          | Reject unsupported currency                 |
| Overflow validation | Total beyond limits            | Reject                                      |
| Business validation | Amount above transaction limit | Reject according to business rules          |

### **Example: Stronger validation**

```javascript
function validateAmount(value) {
  if (typeof value !== "number") {
    throw new TypeError("Amount must be a number");
  }

  if (!Number.isFinite(value)) {
    throw new RangeError("Amount must be finite");
  }

  if (value < 0) {
    throw new RangeError("Negative amount is not allowed");
  }

  if (!Number.isSafeInteger(value)) {
    throw new RangeError("Amount must be a safe integer");
  }

  return true;
}

validateAmount(100);      // Valid
validateAmount(-100);     // Throws
validateAmount(NaN);      // Throws
validateAmount(Infinity); // Throws
```

Whether negative amounts are allowed depends on the transaction type. For example, a refund or reversal may legitimately be represented as a negative adjustment.

# **7. Currency formatting in the UI**

Keep calculation and presentation separate.

For example:

```javascript
const amountInRupees = 143545000;

const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

console.log(formatter.format(amountInRupees));
// ₹14,35,45,000.00
```

For a React application, I would create a reusable currency formatting utility.

```javascript
const formatCurrency = (amount, currency, locale = "en-IN") => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(amount);
};

console.log(formatCurrency(143545000, "INR"));
// ₹14,35,45,000.00

console.log(formatCurrency(143545000, "USD", "en-US"));
// $143,545,000.00
```

For arbitrary-precision decimal values, use a decimal-aware formatting layer rather than converting the original amount into `Number`.

## **8. How I would design this in a banking application**

## **Banking amount calculation architecture**

**React UI**

User enters amount, currency and transaction details

**Input validation**

Type, range, precision and business rules

**Money calculation service**

Decimal arithmetic or integer minor units

**Backend transaction validation**

Authorization, limits, currency and account validation

**Ledger and persistence**

Authoritative transaction recording and audit trail

The backend and ledger remain authoritative. Frontend calculations are for display and user experience, not final transaction authorization.

### **Additional banking considerations**

1. **Currency-specific precision:** INR typically uses two fractional digits, but not every currency does.
2. **Rounding rules:** Define whether calculations use half-up, half-even, or another business-approved rule.
3. **Transaction limits:** Validate per-transaction and daily limits.
4. **Auditability:** Record the original amount, currency, calculation inputs, and resulting transaction.
5. **Backend validation:** Never trust the amount calculated by the frontend.
6. **Concurrency:** Prevent duplicate or inconsistent transactions using appropriate backend transaction controls and idempotency keys.
7. **Exchange rates:** Store the applied exchange rate and its effective timestamp.

# **9. Senior interview: How I would explain my implementation**

If an interviewer asks, "How would you implement a monetary calculator for a banking application?", I would answer:

> I would first clarify the requirements, including supported currencies, decimal precision, rounding rules, and whether negative adjustments are allowed.
>
> For the JavaScript implementation, I can use either a closure-based factory or a class-based calculator.
>
> In the closure implementation, I maintain the accumulated amount in a private variable and return an API object. Each intermediate method updates the amount and returns the same API object to support method chaining.
>
> In the class implementation, I use private fields and return `this` from intermediate methods.
>
> For actual financial calculations, I would avoid relying on JavaScript floating-point arithmetic. I would use integer minor units where appropriate or a decimal arithmetic library for complex calculations.
>
> I would also implement strict input validation, currency-specific precision, business limits, and backend verification. Finally, I would keep monetary calculations separate from UI formatting using `Intl.NumberFormat`.

## **10. Important test cases**

Use these to demonstrate that the implementation handles edge cases.

| Test                        | Expected result                      |
| --------------------------- | ------------------------------------ |
| `crore(2)`                  | 20,000,000                           |
| `lacs(15)`                  | 1,500,000                            |
| `thousand(45)`              | 45,000                               |
| `crore(0)`                  | 0 added                              |
| `crore(-2)`                 | Depends on business rules            |
| `crore(NaN)`                | Reject                               |
| `crore(Infinity)`           | Reject                               |
| Very large integer          | Use BigInt or decimal representation |
| Two independent calculators | Separate totals                      |
| Repeated `.value()` calls   | Same total, no mutation              |

**My recommendation:** For your senior React/full-stack interviews, master both implementations, but emphasize the banking-specific improvements. The strongest answer is not just a working chain of methods; it is a design that protects monetary accuracy, validates inputs, and keeps frontend presentation separate from authoritative backend transactions.
