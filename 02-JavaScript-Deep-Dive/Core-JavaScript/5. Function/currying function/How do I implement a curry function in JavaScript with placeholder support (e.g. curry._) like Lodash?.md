To implement a curry function with placeholder support like Lodash (`curry._`), you need to track both real values and placeholder slots. When new arguments arrive, they must fill existing placeholder slots first before being appended, and the function executes only when all required slots (`fn.length`) are filled with concrete (non-placeholder) values.

---

### Implementation

```javascript
// Unique symbol to prevent collisions with user arguments like null or undefined
const _ = Symbol('curry.placeholder');

function curry(fn, arity = fn.length) {
  return function curried(...args) {
    // Check if we have at least 'arity' args and none of the first 'arity' are placeholders
    const hasEnoughArgs = args.length >= arity;
    const hasNoPlaceholders = !args.slice(0, arity).includes(_);

    if (hasEnoughArgs && hasNoPlaceholders) {
      return fn.apply(this, args.slice(0, arity));
    }

    // Return a wrapper to collect more arguments and fill gaps
    return function (...nextArgs) {
      const mergedArgs = [];
      let nextIndex = 0;

      // 1. Fill existing placeholder slots with new arguments
      for (let i = 0; i < args.length; i++) {
        if (args[i] === _ && nextIndex < nextArgs.length) {
          mergedArgs.push(nextArgs[nextIndex++]);
        } else {
          mergedArgs.push(args[i]);
        }
      }

      // 2. Append any remaining new arguments to the end
      while (nextIndex < nextArgs.length) {
        mergedArgs.push(nextArgs[nextIndex++]);
      }

      return curried.apply(this, mergedArgs);
    };
  };
}

// Attach placeholder directly to the curry function
curry._ = _;

```

---

### How It Works

1. **Placeholder Sentinel:** A dedicated `Symbol('curry.placeholder')` acts as `curry._`. This avoids accidental collisions if someone passes `undefined`, `null`, or `NaN` as a valid argument.
2. **Merging Logic:**

* When new arguments arrive, iterate over previously collected arguments.
* If a slot holds `_`, consume the next available argument from `nextArgs`.
* Any leftover arguments in `nextArgs` are pushed onto the end of the argument array.

1. **Execution Condition:** The function only fires when both conditions are satisfied:

* Total arguments collected $\ge$ `arity`.
* No placeholders remain within the first `arity` slots.

---

### Test Cases & Usage

```javascript
const _ = curry._;

function greet(greeting, title, firstName, lastName) {
  return `${greeting}, ${title} ${firstName} ${lastName}!`;
}

const curriedGreet = curry(greet);

// 1. Standard currying (no placeholders)
console.log(curriedGreet('Hello')('Mr.')('John')('Doe'));
// Output: "Hello, Mr. John Doe!"

// 2. Skipping the second argument (title) using a placeholder
const greetJohn = curriedGreet('Hello', _, 'John');
console.log(greetJohn('Dr.', 'Watson'));
// Output: "Hello, Dr. John Watson!"

// 3. Skipping multiple arguments out of order
const greetDoeFamily = curriedGreet(_, _, _, 'Doe');
console.log(greetDoeFamily('Good morning', 'Mrs.', 'Jane'));
// Output: "Good morning, Mrs. Jane Doe!"

// 4. Passing consecutive placeholders in separate invocations
const step1 = curriedGreet(_, 'Sir', _);
const step2 = step1('Welcome');      // fills first placeholder
const step3 = step2(_, 'Lancelot');  // replaces second placeholder with another placeholder + 4th arg
console.log(step3('Arthur'));        // fills the open placeholder
// Output: "Welcome, Sir Arthur Lancelot!"

```

---

### Edge Cases Handled

* **Chained Placeholders:** If a new argument passed to replace a placeholder is *itself* a placeholder (`step2(_, 'Lancelot')`), the slot stays open for subsequent calls.
* **Preserving `this` Context:** Using `fn.apply(this, ...)` ensures methods bound to objects retain their contextual binding when curried.
* **Extra Arguments:** If more arguments than `fn.length` are passed, `.slice(0, arity)` guarantees that trailing extraneous placeholders or values don't falsely block execution.

*******************

# **Curry Function with Placeholder Support — Senior JavaScript Interview**

This is a more advanced currying problem than basic currying because we need to support **argument accumulation, placeholder replacement, variable invocation patterns, and execution based on arity**.

Your implementation is fundamentally correct for the demonstrated cases. Let's understand the implementation, trace its execution, and examine some important edge cases.

## **1. Problem statement**

We want to support different ways of invoking the same curried function.

```javascript
function greet(greeting, title, firstName, lastName) {
  return `${greeting}, ${title} ${firstName} ${lastName}!`;
}

const curriedGreet = curry(greet);
const _ = curry._;
```

Expected usage:

```javascript
curriedGreet("Hello")("Mr.")("John")("Doe");

curriedGreet("Hello", _, "John")("Dr.", "Watson");

curriedGreet(_, _, _, "Doe")(
  "Good morning",
  "Mrs.",
  "Jane"
);
```

All three should produce a completed greeting.

The key requirement is:

**New arguments must fill existing placeholder positions from left to right before being appended to the argument list.**

## **2. Complete implementation**

```javascript
const _ = Symbol("curry.placeholder");

function curry(fn, arity = fn.length) {
  function curried(...args) {
    const hasEnoughArgs = args.length >= arity;

    const hasNoPlaceholders = !args
      .slice(0, arity)
      .includes(_);

    if (hasEnoughArgs && hasNoPlaceholders) {
      return fn.apply(this, args.slice(0, arity));
    }

    return function (...nextArgs) {
      const mergedArgs = [];
      let nextIndex = 0;

      // Fill existing placeholders first
      for (let i = 0; i < args.length; i++) {
        if (
          args[i] === _ &&
          nextIndex < nextArgs.length
        ) {
          mergedArgs.push(nextArgs[nextIndex++]);
        } else {
          mergedArgs.push(args[i]);
        }
      }

      // Append remaining arguments
      while (nextIndex < nextArgs.length) {
        mergedArgs.push(nextArgs[nextIndex++]);
      }

      return curried.apply(this, mergedArgs);
    };
  }

  return curried;
}

curry._ = _;
```

### **Understanding the execution condition**

```javascript
const hasEnoughArgs = args.length >= arity;

const hasNoPlaceholders = !args
  .slice(0, arity)
  .includes(_);
```

Both conditions must be satisfied.

| Condition                             | Meaning                                           |
| ------------------------------------- | ------------------------------------------------- |
| `args.length >= arity`                | Required number of argument positions exists      |
| No placeholders in required positions | Every required position contains a concrete value |

For example:

```javascript
curriedGreet("Hello", _, "John", "Doe");
```

There are four arguments, but one is a placeholder.

Therefore, the function must not execute yet.

## **3. Understanding placeholder replacement**

Consider:

```javascript
const _ = curry._;

const step1 = curriedGreet("Hello", _, "John");

const step2 = step1("Dr.", "Watson");
```

Initially:

```javascript
args = ["Hello", _, "John"];
```

New arguments:

```javascript
nextArgs = ["Dr.", "Watson"];
```

The merging process works as follows:

| Existing position | Existing value | New value  | Result     |
| ----------------- | -------------- | ---------- | ---------- |
| 0                 | `"Hello"`      | `"Dr."`    | `"Hello"`  |
| 1                 | `_`            | `"Dr."`    | `"Dr."`    |
| 2                 | `"John"`       | `"Watson"` | `"John"`   |
| Remaining         | —              | `"Watson"` | `"Watson"` |

The resulting arguments are:

```javascript
["Hello", "Dr.", "John", "Watson"];
```

Now all four required positions contain actual values.

The original function executes.

Result:

```plaintext
Hello, Dr. John Watson!
```

**Important:** New arguments do not replace existing concrete values. They only fill placeholder positions or get appended.

## **4. Detailed example: consecutive placeholders**

Consider:

```javascript
const step1 = curriedGreet(_, "Sir", _);
const step2 = step1("Welcome");
const step3 = step2(_, "Lancelot");
const result = step3("Arthur");
```

Let's trace it.

**Step 1**

```javascript
curriedGreet(_, "Sir", _)
```

Placeholder

Sir

Placeholder

**Step 2**

```javascript
step1("Welcome")
```

First placeholder is filled.

```javascript
["Welcome", "Sir", _]
```

**Step 3**

```javascript
step2(_, "Lancelot")
```

The first new argument is itself a placeholder, so the slot remains open. `"Lancelot"` fills the next placeholder.

```javascript
["Welcome", "Sir", _, "Lancelot"]
```

**Step 4**

```javascript
step3("Arthur")
```

The remaining placeholder is filled.

```javascript
["Welcome", "Sir", "Arthur", "Lancelot"]
```

Final result

```plaintext
Welcome, Sir Arthur Lancelot!
```

This example demonstrates that a placeholder supplied as a replacement must remain a placeholder.

## **5. Why use&#x20;**`Symbol()`**&#x20;instead of a string?**

Consider a string placeholder:

```javascript
const _ = "_";
```

What happens if the actual user argument is also `"_"`?

```javascript
curriedGreet("Hello", "_", "John", "Doe");
```

The implementation would incorrectly interpret the title as a placeholder.

Using a Symbol avoids this collision:

```javascript
const _ = Symbol("curry.placeholder");
```

Now these values are different:

```javascript
_ !== "_";         // true
_ !== undefined;   // true
_ !== null;        // true
_ !== NaN;         // true
```

This allows `undefined`, `null`, and other values to be passed as legitimate arguments.

## **6. Important corrections and edge cases**

Your implementation has some subtle limitations worth discussing in an interview.

### **A.&#x20;**`this`**&#x20;context preservation is not automatic**

You use:

```javascript
return fn.apply(this, args.slice(0, arity));
```

This preserves the `this` value of the final invocation of `curried`.

However, it does not automatically preserve the `this` value from the original invocation.

For example, if the function is a method:

```javascript
const calculator = {
  multiplier: 10,

  multiply(a, b) {
    return (a + b) * this.multiplier;
  }
};
```

A curried method needs a deliberate `this` policy. One simple approach is to bind the original method:

```javascript
const curriedMultiply = curry(
  calculator.multiply.bind(calculator)
);
```

Then the bound function retains the calculator context.

### **B. Explicit arity is important**

```javascript
function greet(a, b = "Mr.", c) {}

console.log(greet.length); // 1
```

Default parameters affect `fn.length`.

Therefore, supporting explicit arity is useful:

```javascript
const curriedGreet = curry(greet, 3);
```

### **C. Extra arguments**

Your implementation executes:

```javascript
fn.apply(this, args.slice(0, arity));
```

This intentionally discards arguments beyond the required arity.

That is a valid design choice, but it should be documented.

### **D. Empty calls**

Consider:

```javascript
curriedGreet("Hello")();
```

The implementation returns another function without changing the accumulated arguments.

It does not terminate the currying process.

This is expected because this implementation uses arity completion, not an empty-call termination convention.

## **7. Additional test cases**

```javascript
const _ = curry._;

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

// Normal currying
console.log(curriedAdd(1)(2)(3)); // 6

// Multiple arguments
console.log(curriedAdd(1, 2)(3)); // 6

// Placeholder at first position
console.log(curriedAdd(_, 2, 3)(1)); // 6

// Placeholder at middle position
console.log(curriedAdd(1, _, 3)(2)); // 6

// Multiple placeholders
console.log(curriedAdd(_, _, 3)(1)(2)); // 6

// Placeholder replacement with another placeholder
console.log(curriedAdd(_, 2)(_, 3)(1)); // 6

// Undefined as an actual argument
function check(a, b) {
  return [a, b];
}

console.log(curry(check)(undefined, 10));
// [undefined, 10]
```

## **8. Time and space complexity**

Let:

* `n` = number of accumulated argument positions.
* `m` = number of newly supplied arguments.

| Operation                | Complexity      |
| ------------------------ | --------------- |
| Checking argument count  | O(1)            |
| Checking placeholders    | O(n)            |
| Merging arguments        | O(n + m)        |
| Final function execution | Depends on `fn` |

Each incomplete invocation creates a new merged argument array.

Space complexity for one merge is O(n + m), excluding retained arrays and function closures.

## **9. Senior React / JavaScript interview questions**

**Q1. What is the difference between normal currying and placeholder currying?**

Normal currying accumulates arguments sequentially. Placeholder currying allows arguments to be supplied out of order by leaving positions open.

**Q2. Why do we need a placeholder Symbol?**

To distinguish an intentionally empty argument position from legitimate values such as `undefined`, `null`, or `"_"`.

**Q3. Why should placeholders be filled before appending arguments?**

Because the placeholder represents an existing argument position. New arguments should complete that position rather than shift the intended parameter order.

**Q4. Why do we use&#x20;**`fn.length`**?**

It provides the default expected argument count for fixed-arity functions. Explicit arity is preferable when default or rest parameters are involved.

**Q5. Is placeholder currying immutable?**

The implementation creates a new merged array at each invocation rather than mutating the previous argument array. This makes independent chains easier to reason about.

**Q6. Can this implementation support infinite currying?**

Not in its current form. It completes when the required arity is satisfied. Infinite currying requires a different completion mechanism, such as an empty-call terminator or primitive conversion.

**Q7. What is the difference between&#x20;**`apply()`**&#x20;and spread syntax here?**

Both can pass an array of arguments to a function:

```javascript
fn.apply(this, args);
```

```javascript
fn(...args);
```

`apply()` additionally allows an explicit `this` value.

## **10. Final revision: core algorithm**

Memorize these four steps:

1. **Collect arguments:** Store all arguments received so far.
2. **Find placeholders:** Identify incomplete argument positions.
3. **Merge arguments:** Fill existing placeholders from left to right, then append unused arguments.
4. **Check completion:** Execute the original function only when the required positions are filled.

**Senior interview takeaway:** Placeholder currying is fundamentally an argument-merging problem combined with closures and higher-order functions. The most important part is preserving argument positions correctly across multiple invocations, especially when a placeholder is replaced by another placeholder.
