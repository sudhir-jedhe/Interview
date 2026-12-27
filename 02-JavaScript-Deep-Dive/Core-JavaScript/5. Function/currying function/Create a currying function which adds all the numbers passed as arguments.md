// Create a currying function which adds all the numbers passed as arguments
addSub(1,2)(3)(4,5,6)(7,9)(); // 1+2+3+4+5+6 = 21

To solve this, we can maintain an accumulated sum using a closure, sum all arguments received in the current call, and return the function itself until it is invoked with no arguments (`()`), at which point it returns the final sum.

```javascript
function addSub(...args) {
  // If the initial call has no arguments, return 0
  if (args.length === 0) return 0;

  // Calculate the running sum of the current call's arguments
  let sum = args.reduce((acc, curr) => acc + curr, 0);

  function curried(...nextArgs) {
    // Termination condition: invoked with empty arguments ()
    if (nextArgs.length === 0) {
      return sum;
    }

    // Add incoming arguments to the accumulated sum
    sum += nextArgs.reduce((acc, curr) => acc + curr, 0);

    // Return the function itself to enable further chaining
    return curried;
  }

  return curried;
}

// Test case
const result = addSub(1, 2)(3)(4, 5, 6)(7, 9)();
console.log(result); // 37 (1 + 2 + 3 + 4 + 5 + 6 + 7 + 9)

```

---

### Alternative: Pure / Functional Implementation (No Mutation)

If you need a pure version where intermediate function references can be reused without sharing mutated state:

```javascript
function addSub(...args) {
  const sumArgs = (list) => list.reduce((a, b) => a + b, 0);

  function curried(accumulatedSum) {
    return function (...nextArgs) {
      if (nextArgs.length === 0) {
        return accumulatedSum;
      }
      return curried(accumulatedSum + sumArgs(nextArgs));
    };
  }

  if (args.length === 0) return 0;
  return curried(sumArgs(args));
}

// Intermediate branch reuse example:
const base = addSub(1, 2)(3); // accumulated: 6
console.log(base(4)());       // 10
console.log(base(10)());      // 16

```

---

### Alternative: Value via `valueOf` / `toString` (Without Final Empty Parens)

In some interview variations, the function is expected to return the sum directly when evaluated in a numeric context without calling `()` at the end:

```javascript
function addSubImplicit(...args) {
  let sum = args.reduce((acc, curr) => acc + curr, 0);

  function curried(...nextArgs) {
    sum += nextArgs.reduce((acc, curr) => acc + curr, 0);
    return curried;
  }

  curried.valueOf = () => sum;
  curried.toString = () => sum;

  return curried;
}

console.log(+addSubImplicit(1, 2)(3)(4, 5, 6)(7, 9)); // 37
console.log(addSubImplicit(1, 2)(3) == 6);            // true

```

***************

# **Infinite Currying –&#x20;**`addSub()`**&#x20;Using Multiple Arguments, Closures and Recursion**

This is a common senior JavaScript interview problem. The requirement is to create a function that accepts multiple arguments in each invocation, accumulates their sum, and returns the final result when called with empty parentheses `()`.

There are three useful approaches:

1. Mutable closure implementation.
2. Immutable functional implementation.
3. Implicit conversion using `valueOf()`.

First, let's correct an important issue in the expected output.

## **1. Understand the problem**

```javascript
addSub(1, 2)(3)(4, 5, 6)(7, 9)();
```

All arguments must be added:

\\[ 1+2+3+4+5+6+7+9=37 \\]

Correct output: 37

The comment in the original question says `21`, but that excludes the last two arguments and is incorrect.

## **2. Approach 1 – Mutable closure implementation**

### **Code**

```javascript
function addSub(...args) {
  // Handle empty initial invocation
  if (args.length === 0) return 0;

  // Calculate initial sum
  let sum = args.reduce((acc, curr) => acc + curr, 0);

  function curried(...nextArgs) {
    // Termination condition
    if (nextArgs.length === 0) {
      return sum;
    }

    // Add newly received arguments
    sum += nextArgs.reduce((acc, curr) => acc + curr, 0);

    // Return the same function
    return curried;
  }

  return curried;
}

// Test cases
console.log(addSub(1, 2)(3)(4, 5, 6)(7, 9)()); // 37
console.log(addSub(1)(2)(3)());                // 6
console.log(addSub(10, 20)(30)());             // 60
console.log(addSub());                         // 0
```

### **How does it work?**

There are three important concepts:

- Rest parameters collect multiple arguments.
- Closure maintains the accumulated sum.
- Returning `curried` enables repeated function calls.

### **Step-by-step execution**

Consider:

```javascript
addSub(1, 2)(3)(4, 5, 6)(7, 9)();
```

**Execution walkthrough**

1. **Initial invocation**

   `addSub(1, 2)`

   # **sum = 3**

   Returns `curried`.
2. **Second invocation**

   `curried(3)`

   # **sum = 6**

   Returns `curried`.
3. **Third invocation**

   `curried(4, 5, 6)`

   # **sum = 21**

   Returns `curried`.
4. **Fourth invocation**

   `curried(7, 9)`

   # **sum = 37**

   Returns `curried`.
5. **Final invocation**

   `curried()`

   # **37**

   Returns the accumulated sum.

### **Understanding closure**

This statement is important:

```javascript
let sum = args.reduce((acc, curr) => acc + curr, 0);
```

The `sum` variable belongs to the outer `addSub()` function.

The inner function:

```javascript
function curried(...nextArgs) {
  sum += nextArgs.reduce((acc, curr) => acc + curr, 0);
  return curried;
}
```

can access and modify `sum` even after `addSub()` has returned.

That is closure.

### **Why return the same function?**

```javascript
return curried;
```

This allows:

```javascript
addSub(1, 2)(3)(4, 5);
```

Each invocation returns the function again, so the next invocation can provide additional arguments.

**Important:** This implementation uses mutable shared state. Reusing an intermediate function reference will continue from the previously accumulated sum.

## **3. Approach 2 – Immutable functional implementation**

The second approach avoids modifying the existing accumulated value.

Instead, every invocation creates a new function with a new accumulated sum.

### **Code**

```javascript
function addSub(...args) {
  const sumArgs = (numbers) =>
    numbers.reduce((total, num) => total + num, 0);

  function curried(accumulatedSum) {
    return function (...nextArgs) {
      // Termination condition
      if (nextArgs.length === 0) {
        return accumulatedSum;
      }

      // Create a new accumulated value
      const newSum = accumulatedSum + sumArgs(nextArgs);

      return curried(newSum);
    };
  }

  if (args.length === 0) return 0;

  return curried(sumArgs(args));
}
```

### **How does it work?**

Instead of:

```javascript
sum += newValue;
```

we calculate:

```javascript
const newSum = accumulatedSum + newValue;
```

Then:

```javascript
return curried(newSum);
```

A new function is created with the new accumulated value.

### **Important difference: Reusing intermediate functions**

```javascript
const base = addSub(1, 2)(3);

console.log(base(4)());  // 10
console.log(base(10)()); // 16
```

Why?

The `base` function retains the original accumulated value `6`.

- First branch: `6 + 4 = 10`.
- Second branch: `6 + 10 = 16`.

**Immutable branching**

**base**

# **6**

`base(4)()`

# **10**

`base(10)()`

# **16**

Both branches independently start from the original value of 6.

This is useful when you want predictable function behavior without shared mutable state.

## **4. Approach 3 – Using&#x20;**`valueOf()`**&#x20;and implicit type conversion**

Some interview variations require the final result without empty parentheses.

For example:

```javascript
addSub(1, 2)(3)(4, 5, 6);
```

The result should be extractable through JavaScript's primitive conversion.

### **Code**

```javascript
function addSub(...args) {
  let sum = args.reduce((acc, curr) => acc + curr, 0);

  function curried(...nextArgs) {
    sum += nextArgs.reduce((acc, curr) => acc + curr, 0);

    return curried;
  }

  curried.valueOf = function () {
    return sum;
  };

  curried.toString = function () {
    return String(sum);
  };

  return curried;
}

// Test cases
console.log(+addSub(1, 2)(3)(4, 5, 6)(7, 9)); // 37
console.log(addSub(1, 2)(3) == 6);             // true
console.log(String(addSub(1, 2)(3)));         // "6"
```

### **How does&#x20;**`valueOf()`**&#x20;work?**

When JavaScript encounters:

```javascript
+addSub(1, 2)(3);
```

It needs to convert the returned function object into a primitive number.

It invokes the custom `valueOf()` method:

```javascript
curried.valueOf = function () {
  return sum;
};
```

The method returns `6`.

Therefore:

```javascript
+addSub(1, 2)(3); // 6
```

### **Why use unary&#x20;**`+`**?**

The unary plus operator explicitly converts its operand into a number.

```javascript
const result = addSub(1, 2)(3);

console.log(+result); // 6
```

Without unary plus, the expression returns the function object:

```javascript
console.log(result); // [Function: curried]
```

**Important:** This version does not terminate on `()`. An empty call simply returns the function again. Use `.valueOf()` or numeric coercion to extract the result.

## **5. Comparison of all three approaches**

| Feature                   | Mutable closure | Immutable closure | `valueOf()`  |
| ------------------------- | --------------- | ----------------- | ------------ |
| Accumulates arguments     | Yes             | Yes               | Yes          |
| Uses closure              | Yes             | Yes               | Yes          |
| Uses recursion            | No              | Yes               | No           |
| Mutates existing sum      | Yes             | No                | Yes          |
| Termination with `()`     | Yes             | Yes               | No           |
| Supports numeric coercion | No              | No                | Yes          |
| Intermediate branch reuse | Shares state    | Independent       | Shares state |

## **6. Important JavaScript interview edge cases**

**A. What happens when no arguments are passed initially?**

```javascript
addSub(); // 0
```

The first two implementations explicitly handle this case.

The third implementation also produces zero when converted:

```javascript
+addSub(); // 0
```

**B. What happens if we call an empty function in the middle?**

```javascript
addSub(1, 2)()(3)();
```

In the first two implementations, the first empty call terminates the chain and returns a number. Therefore, the subsequent `(3)` causes a `TypeError`.

**C. What happens if we pass strings?**

```javascript
addSub(1, "2")();
```

The result is `"012"` because JavaScript's `+` operator performs string concatenation when one operand is a string.

For a numeric-only implementation, validate arguments:

```javascript
function validateNumbers(numbers) {
  if (!numbers.every(Number.isFinite)) {
    throw new TypeError("Only finite numbers are allowed");
  }
}
```

Call this validation for each argument group before accumulating it.

## **7. Senior-level interview questions**

**Q1. Is this infinite currying or normal currying?**

It is infinite-style currying because it supports any number of argument groups. The empty invocation acts as an explicit termination signal.

**Q2. Why do we use rest parameters?**

Rest parameters allow each invocation to receive multiple arguments and collect them into an array.

**Q3. Is recursion required to implement this problem?**

No. The mutable implementation uses a closure and returns the same function. The immutable implementation uses recursion to create a new continuation.

**Q4. What is the difference between mutable and immutable implementations?**

The mutable implementation updates the same `sum` variable. The immutable implementation creates a new accumulated value and a new function for each continuation.

**Q5. Why does&#x20;**`valueOf()`**&#x20;help here?**

It provides a primitive value when JavaScript performs object-to-primitive conversion during operations such as numeric addition.

**Q6. Does returning the same function mean the same closure is reused?**

Yes, in the mutable implementation. The same function reference retains access to the same lexical environment and accumulated state.

## **8. Quick revision**

- `...args`: Collects multiple arguments.
- `reduce()`: Calculates the sum of each argument group.
- Closure: Preserves accumulated state.
- `return curried`: Enables repeated function calls.
- `nextArgs.length === 0`: Terminates argument collection.
- Immutable approach: Creates independent calculation branches.
- `valueOf()`: Supports primitive conversion.
- Unary `+`: Converts the returned function object into a number through primitive conversion.

**Interview recommendation:** Be prepared to implement the mutable closure version first. Then explain the immutable version and `valueOf()` approach as alternative designs. This demonstrates understanding of closures, recursion, state management, and JavaScript type coercion.
