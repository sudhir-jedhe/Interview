***design-a-function-with-cycle-functionality-for-given-list-of-inputs-where-cycle-function-accepts-list-of-values-to-be-cycled-upon.md***

Your `Calculator` function is almost perfect! However, there are a couple of small improvements that can be made to make it more robust, especially for handling cases where division by zero might occur. Additionally, I'll provide an explanation of how it works and how you can extend or modify it.

### Complete Implementation with Improvements

```javascript
function Calculator(num1, num2) {
  // Private functions for the operations
  function sum() {
    return num1 + num2;
  }

  function difference() {
    return num1 - num2;
  }

  function product() {
    return num1 * num2;
  }

  function dividend() {
    // Check for division by zero
    if (num2 === 0) {
      return "Cannot divide by zero";
    }
    return num1 / num2;
  }

  // Return an object with methods accessible publicly
  return { sum, difference, product, dividend };
}

// Example usage:

const calc12And5 = Calculator(12, 5);

console.log(calc12And5.sum());        // 17
console.log(calc12And5.difference()); // 7
console.log(calc12And5.product());    // 60
console.log(calc12And5.dividend());   // 2

// Division by zero case:
const calc10And0 = Calculator(10, 0);
console.log(calc10And0.dividend());   // "Cannot divide by zero"
```

### Explanation

1. **The `Calculator` function**:
   - It accepts two numbers (`num1` and `num2`).
   - Inside it, we define four functions: `sum`, `difference`, `product`, and `dividend`, which perform the respective arithmetic operations on `num1` and `num2`.

2. **The returned object**:
   - The `Calculator` function returns an object that exposes four methods (`sum`, `difference`, `product`, and `dividend`). These methods can be called on the returned object to perform the respective operations.

3. **Division by Zero**:
   - I've added a safeguard inside the `dividend` function to check if `num2` is `0`. If `num2` is zero, it returns a message `"Cannot divide by zero"` instead of attempting the division and causing an error.

4. **Modular design**:
   - This uses the **Revealing Module Pattern**, where the internal functions are kept private and only the ones that are returned are publicly accessible.

### Example Usage

```javascript
const calc12And5 = Calculator(12, 5);

console.log(calc12And5.sum());        // 17
console.log(calc12And5.difference()); // 7
console.log(calc12And5.product());    // 60
console.log(calc12And5.dividend());   // 2
```

For the case where `num2` is `0`, it will return the following:

```javascript
const calc10And0 = Calculator(10, 0);
console.log(calc10And0.dividend());   // "Cannot divide by zero"
```

### Enhancements and Variations

1. **Handling Floating Point Precision**:
   - If you want more control over the precision in the `dividend` function, you could use `toFixed` or `Math.round` to limit decimal places (e.g., `return (num1 / num2).toFixed(2)` for 2 decimal precision).

2. **Multiple Calculator Instances**:
   - The `Calculator` function creates independent instances, so you can create multiple calculators with different values.

3. **Add More Operations**:
   - You can easily add more functions to handle additional operations, such as exponentiation (`pow`) or modulus (`mod`).

Let me know if you'd like any further modifications or additional features!

*************************

# **Design a Function with Cycle Functionality for a Given List of Inputs**

First, an important observation: **The code you provided implements a Calculator function, not the cycle functionality described in the filename.**

Let's understand the actual cycle-function problem and its implementation.

## **1. Problem Statement**

Design a function called `cycle()` that accepts a list of values and returns a function.

Each time the returned function is called, it should return the next value from the list.

When it reaches the last value, it should start again from the first value.

## **2. Implementation**

```javascript
function cycle(values) {
  let index = 0;

  return function () {
    const value = values[index];

    index = (index + 1) % values.length;

    return value;
  };
}
```

## **3. Example Usage**

```javascript
const direction = cycle(["North", "East", "South", "West"]);

console.log(direction()); // North
console.log(direction()); // East
console.log(direction()); // South
console.log(direction()); // West
console.log(direction()); // North
console.log(direction()); // East
```

**Output:**

```plaintext
North
East
South
West
North
East
```

## **4. Step-by-Step Explanation**

**Step 1: Initialize the index**

```javascript
let index = 0;
```

- `index` tracks the current position in the array.
- Initially, it points to the first element.

**Step 2: Return an inner function**

```javascript
return function () {
```

- The inner function is returned instead of executing immediately.
- Every time we call it, we get the next value.
- This function remembers the `index` variable through a closure.

**Step 3: Get the current value**

```javascript
const value = values[index];
```

Retrieves the element at the current index.

**Step 4: Move to the next index**

```javascript
index = (index + 1) % values.length;
```

This is the most important part.

The modulo (`%`) operator ensures that the index resets to zero when it reaches the array length.

For example, with four elements:

| Current index | Calculation | Next index |
| ------------- | ----------- | ---------- |
| 0             | (0 + 1) % 4 | 1          |
| 1             | (1 + 1) % 4 | 2          |
| 2             | (2 + 1) % 4 | 3          |
| 3             | (3 + 1) % 4 | 0          |

## **5. Important JavaScript Concepts**

| Concept               | Explanation                                             |
| --------------------- | ------------------------------------------------------- |
| Closure               | Remembers the `index` variable between calls.           |
| Higher-order function | Returns another function.                               |
| Modulo operator       | Resets the index when the end is reached.               |
| Lexical scope         | Inner function accesses the outer function's variables. |
| State management      | Maintains the current position between calls.           |

## **6. Real-World Use Cases**

1. **Image carousel:** Display the next image and return to the first image after the last.
2. **Traffic signals:** Cycle through Red, Green and Yellow.
3. **Tab navigation:** Switch between tabs repeatedly.
4. **Pagination:** Navigate through pages in a circular manner.
5. **Game turns:** Rotate between players.

## **7. Senior JavaScript Interview Questions**

Try answering these questions:

1. Why do we use a closure in the `cycle()` function?
2. Why is `index` declared using `let` instead of `const`?
3. What is the purpose of the modulo operator?
4. What happens if the input array is empty?
5. What happens if the input array contains only one element?
6. Can multiple `cycle()` instances maintain independent indexes?
7. How would you implement `previous()` functionality?
8. How would you implement a `reset()` method?
9. Can we implement the same functionality using a generator function?
10. What happens if the original array is modified after calling `cycle()`?

**Interview tip:** The most important concepts being tested here are closures, higher-order functions, lexical scope, and the modulo operator.

Let's go through all 10 questions with **JavaScript interview explanations, examples, and expected outputs**, focusing on closures and real-world implementation.

## **1. Why do we use a closure in the&#x20;**`cycle()`**&#x20;function?**

A closure allows the inner function to remember variables from its outer function even after the outer function has finished executing.

```javascript
function cycle(values) {
  let index = 0;

  return function () {
    const value = values[index];
    index = (index + 1) % values.length;

    return value;
  };
}

const direction = cycle(["North", "East", "South"]);

console.log(direction()); // North
console.log(direction()); // East
console.log(direction()); // South
console.log(direction()); // North
```

**Why closure is important:**

- The `index` variable maintains its value between function calls.
- We don't need a global variable.
- The index cannot be accessed or modified directly from outside.
- Each cycle function maintains its own private state.

Without closure, we would need another mechanism to maintain the current index.

**Interview answer:** Closure helps preserve the current index between function calls and provides private state management.

## **2. Why is&#x20;**`index`**&#x20;declared using&#x20;**`let`**&#x20;instead of&#x20;**`const`**?**

Because we need to update the index every time the function executes.

```javascript
let index = 0;

index = index + 1; // Valid
```

Using `const` would cause an error:

```javascript
const index = 0;

index = index + 1; // TypeError
```

**Difference:**

| let                      | const                   |
| ------------------------ | ----------------------- |
| Can be reassigned        | Cannot be reassigned    |
| Block scoped             | Block scoped            |
| Used for changing values | Used for fixed bindings |

**Interview answer:** We use `let` because the index changes after every function call.

## **3. What is the purpose of the modulo operator?**

The modulo operator `%` returns the remainder after division.

In our cycle function:

```javascript
index = (index + 1) % values.length;
```

Suppose the array contains four elements.

```javascript
const values = ["A", "B", "C", "D"];
```

When the index reaches `3`:

```javascript
index = (3 + 1) % 4;

console.log(index); // 0
```

It resets the index to zero.

**Without modulo:**

```javascript
index++;
```

Eventually, the index becomes `4`, and `values[4]` returns `undefined`.

**Interview answer:** Modulo provides circular indexing, allowing us to return to the first element after reaching the last element.

## **4. What happens if the input array is empty?**

Consider:

```javascript
const emptyCycle = cycle([]);

console.log(emptyCycle()); // undefined
```

Why?

- `values.length` is `0`.
- `values[0]` returns `undefined`.
- `(0 + 1) % 0` evaluates to `NaN`.

The implementation should validate the input.

**Improved implementation:**

```javascript
function cycle(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Array must not be empty");
  }

  let index = 0;

  return function () {
    const value = values[index];
    index = (index + 1) % values.length;

    return value;
  };
}
```

Now an empty array produces a meaningful error.

## **5. What happens if the input array contains only one element?**

Example:

```javascript
const singleCycle = cycle(["React"]);

console.log(singleCycle()); // React
console.log(singleCycle()); // React
console.log(singleCycle()); // React
```

Explanation:

```javascript
index = (0 + 1) % 1;

// index = 0
```

The index always remains zero.

Therefore, the same element is returned every time.

## **6. Can multiple&#x20;**`cycle()`**&#x20;instances maintain independent indexes?**

Yes! This is one of the most important use cases of closures.

```javascript
function cycle(values) {
  let index = 0;

  return function () {
    const value = values[index];
    index = (index + 1) % values.length;

    return value;
  };
}

const firstCycle = cycle(["A", "B", "C"]);
const secondCycle = cycle([1, 2, 3]);

console.log(firstCycle());  // A
console.log(firstCycle());  // B

console.log(secondCycle()); // 1
console.log(secondCycle()); // 2

console.log(firstCycle());  // C
console.log(secondCycle()); // 3
```

Each call to `cycle()` creates a separate execution context with its own `index`.

**Interview answer:** Yes, because every invocation creates an independent closure with its own lexical environment.

## **7. How would you implement&#x20;**`previous()`**&#x20;functionality?**

We can return an object containing both `next()` and `previous()` methods.

```javascript
function cycle(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Array must not be empty");
  }

  let index = 0;

  function next() {
    const value = values[index];
    index = (index + 1) % values.length;

    return value;
  }

  function previous() {
    index = (index - 1 + values.length) % values.length;

    return values[index];
  }

  return { next, previous };
}

const direction = cycle(["North", "East", "South", "West"]);

console.log(direction.next());     // North
console.log(direction.next());     // East
console.log(direction.previous()); // East
console.log(direction.previous()); // North
console.log(direction.previous()); // West
```

**Important logic:**

```javascript
index = (index - 1 + values.length) % values.length;
```

Why add `values.length`?

Because JavaScript's modulo operator can return a negative remainder.

For example:

```javascript
console.log(-1 % 4); // -1
```

Adding the array length ensures that the index wraps correctly.

## **8. How would you implement a&#x20;**`reset()`**&#x20;method?**

We can add a method that resets the index to zero.

```javascript
function cycle(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Array must not be empty");
  }

  let index = 0;

  function next() {
    const value = values[index];
    index = (index + 1) % values.length;

    return value;
  }

  function reset() {
    index = 0;
  }

  return { next, reset };
}

const direction = cycle(["North", "East", "South"]);

console.log(direction.next());  // North
console.log(direction.next());  // East

direction.reset();

console.log(direction.next());  // North
```

The `reset()` method modifies the private `index` variable through closure.

## **9. Can we implement the same functionality using a generator function?**

Yes. JavaScript generators provide another way to implement cycling.

A generator function uses `function*` and `yield`.

```javascript
function* cycle(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Array must not be empty");
  }

  let index = 0;

  while (true) {
    yield values[index];

    index = (index + 1) % values.length;
  }
}

const direction = cycle(["North", "East", "South", "West"]);

console.log(direction.next().value); // North
console.log(direction.next().value); // East
console.log(direction.next().value); // South
console.log(direction.next().value); // West
console.log(direction.next().value); // North
```

**Difference between closure and generator:**

| Closure implementation        | Generator implementation                |
| ----------------------------- | --------------------------------------- |
| Returns a function            | Returns an iterator                     |
| Call function directly        | Call `.next()`                          |
| Maintains state using closure | Maintains execution state automatically |
| Can expose custom methods     | Can use `.next()` and `.return()`       |
| Good for custom APIs          | Good for sequential iteration           |

## **10. What happens if the original array is modified after calling&#x20;**`cycle()`**?**

This is an important JavaScript reference-type concept.

Consider:

```javascript
function cycle(values) {
  let index = 0;

  return function () {
    const value = values[index];
    index = (index + 1) % values.length;

    return value;
  };
}

const colors = ["Red", "Green", "Blue"];

const colorCycle = cycle(colors);

console.log(colorCycle()); // Red

colors.push("Yellow");

console.log(colorCycle()); // Blue
console.log(colorCycle()); // Red
```

Why?

Because JavaScript arrays are reference types.

The `cycle()` function receives a reference to the original array, not an independent copy.

Therefore, modifications to the original array are visible inside the closure.

**Important:** Modifying the array can also affect the current index calculation because `values.length` is evaluated on every call.

If you want to prevent external modifications from affecting the cycle, create a shallow copy:

```javascript
function cycle(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Array must not be empty");
  }

  const items = [...values];

  let index = 0;

  return function () {
    const value = items[index];
    index = (index + 1) % items.length;

    return value;
  };
}
```

Now modifications to the original array won't affect the cycle's array structure.

Note that this is a shallow copy; nested objects are still shared references.

## **11. Final Interview Challenge**

Try implementing this without looking at the previous solutions.

**Requirement:** Build a cycle function with the following features:

- `next()` – Returns the next value.
- `previous()` – Returns the previous value.
- `reset()` – Resets the index to the beginning.
- `current()` – Returns the current value without changing the index.
- `getIndex()` – Returns the current index.
- Validate empty arrays.
- Each instance must maintain independent state.

**Practice checklist**

0/7 completed

Implement next()

Implement previous()

Implement reset()

Implement current()

Implement getIndex()

Handle empty arrays

Test multiple independent instances

**My interview recommendation:** Focus especially on questions 1, 3, 6, 7 and 10. They test closures, state management, circular indexing, and JavaScript reference behavior—important concepts for senior JavaScript and React developer interviews.

## **Complete Solution: Cycle Function with Multiple Methods**

We can implement this using a **closure** that maintains a private `index` variable and returns an object containing five public methods.

### **1. Implementation**

```javascript
function cycle(values) {
  // Validate input
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Input must be a non-empty array");
  }

  // Create a copy to avoid external array modifications
  const items = [...values];

  // Private state
  let index = 0;

  // Return next value
  function next() {
    const value = items[index];

    index = (index + 1) % items.length;

    return value;
  }

  // Return previous value
  function previous() {
    index = (index - 1 + items.length) % items.length;

    return items[index];
  }

  // Reset index
  function reset() {
    index = 0;
  }

  // Return current value without changing index
  function current() {
    return items[index];
  }

  // Return current index
  function getIndex() {
    return index;
  }

  return {
    next,
    previous,
    reset,
    current,
    getIndex
  };
}
```

### **2. Example Usage**

```javascript
const direction = cycle(["North", "East", "South", "West"]);

console.log(direction.current());   // North
console.log(direction.getIndex()); // 0

console.log(direction.next());      // North
console.log(direction.getIndex()); // 1

console.log(direction.next());      // East
console.log(direction.getIndex()); // 2

console.log(direction.previous());  // East
console.log(direction.getIndex()); // 1

console.log(direction.current());   // East

direction.reset();

console.log(direction.current());   // North
console.log(direction.getIndex()); // 0
```

### **3. Understand the Index Movement**

Suppose our array is:

```javascript
const values = ["A", "B", "C", "D"];
```

**Circular index visualization**

### **A**

Index 0

Current

### **B**

Index 1

### **C**

Index 2

### **D**

Index 3

# **Current index: 0**

Last action: Initial

Next →

← Previous

Reset

### **4. Explanation of Important Logic**

**A. Next**

```javascript
index = (index + 1) % items.length;
```

Moves forward and returns to index `0` after the last element.

**B. Previous**

```javascript
index = (index - 1 + items.length) % items.length;
```

Moves backward and returns to the last index when currently at index `0`.

**C. Current**

```javascript
function current() {
  return items[index];
}
```

Returns the current element without modifying the index.

**D. Reset**

```javascript
function reset() {
  index = 0;
}
```

Resets the index to the first element.

**E. Get Index**

```javascript
function getIndex() {
  return index;
}
```

Returns the current index without modifying it.

### **5. Test Independent Instances**

```javascript
const cycle1 = cycle(["A", "B", "C"]);
const cycle2 = cycle([10, 20, 30]);

console.log(cycle1.next()); // A
console.log(cycle1.next()); // B

console.log(cycle2.next()); // 10

console.log(cycle1.getIndex()); // 2
console.log(cycle2.getIndex()); // 1
```

Each instance has its own closure and independent `index` variable.

### **6. Important Edge Cases**

| Scenario                | Expected behavior                     |
| ----------------------- | ------------------------------------- |
| Empty array             | Throws an error                       |
| Non-array input         | Throws an error                       |
| Single element          | Always returns that element           |
| Next at last index      | Wraps to first element                |
| Previous at first index | Wraps to last element                 |
| Reset                   | Index becomes 0                       |
| Multiple instances      | Independent indexes                   |
| Original array modified | Cycle remains unaffected structurally |

## **7. Senior Developer Interview Follow-up Questions**

Try answering these without looking at the implementation:

1. Why does `previous()` use `(index - 1 + items.length) % items.length` instead of `(index - 1) % items.length`?
2. Why should `current()` not update the index?
3. What is the difference between `current()` and `next()`?
4. Why do we use `[...values]`?
5. Can we implement this using a class instead of a closure?
6. How would you add a `hasNext()` method?
7. How would you support dynamically adding and removing values?
8. What happens if the array contains duplicate values?

**Key interview concept:** This problem tests closures, encapsulation, circular indexing, higher-order functions, state management, and reference types.

Let's understand all 8 questions with practical JavaScript examples and senior developer interview explanations.

## **1. Why does&#x20;**`previous()`**&#x20;use&#x20;**`(index - 1 + items.length) % items.length`**&#x20;instead of&#x20;**`(index - 1) % items.length`**?**

Because JavaScript's modulo operator can return a negative number.

Consider:

```javascript
const index = 0;
const length = 4;

console.log((index - 1) % length);
// -1

console.log((index - 1 + length) % length);
// 3
```

Our array:

```javascript
const items = ["A", "B", "C", "D"];
```

If the current index is `0` and we want the previous element, we should get `"D"`.

**Correct implementation:**

```javascript
index = (index - 1 + items.length) % items.length;

return items[index];
```

Execution:

```plaintext
Current index = 0
Previous index = (0 - 1 + 4) % 4
Previous index = 3

Result = D
```

**Interview answer:** We add the array length to prevent a negative index and ensure circular backward navigation.

## **2. Why should&#x20;**`current()`**&#x20;not update the index?**

Because `current()` is intended to retrieve the current element without changing the internal state.

```javascript
function current() {
  return items[index];
}
```

Example:

```javascript
const direction = cycle(["North", "East", "South"]);

console.log(direction.current());  // North
console.log(direction.getIndex()); // 0

console.log(direction.current());  // North
console.log(direction.getIndex()); // 0
```

The index remains `0`.

If we increment the index inside `current()`, it would behave like `next()`.

**Interview answer:** `current()` is a read-only operation. It should not produce side effects or modify the cycle's state.

## **3. What is the difference between&#x20;**`current()`**&#x20;and&#x20;**`next()`**?**

| current()                               | next()                         |
| --------------------------------------- | ------------------------------ |
| Returns current element                 | Returns current element        |
| Does not change index                   | Advances index after returning |
| Read-only operation                     | State-changing operation       |
| Can be called repeatedly without moving | Moves forward on every call    |

Example:

```javascript
const direction = cycle(["A", "B", "C"]);

console.log(direction.current()); // A
console.log(direction.current()); // A

console.log(direction.next());    // A
console.log(direction.current()); // B

console.log(direction.next());    // B
console.log(direction.current()); // C
```

**Important distinction:** `next()` returns the current element first and then advances the index.

## **4. Why do we use&#x20;**`[...values]`**?**

We use the spread operator to create a shallow copy of the original array.

Without copying:

```javascript
function cycle(values) {
  let index = 0;

  return function () {
    return values[index++];
  };
}

const colors = ["Red", "Green", "Blue"];

const colorCycle = cycle(colors);

colors.push("Yellow");
```

The cycle function now sees the modified original array.

With copying:

```javascript
function cycle(values) {
  const items = [...values];

  let index = 0;

  return function () {
    const value = items[index];
    index = (index + 1) % items.length;

    return value;
  };
}

const colors = ["Red", "Green", "Blue"];

const colorCycle = cycle(colors);

colors.push("Yellow");

console.log(colorCycle()); // Red
console.log(colorCycle()); // Green
console.log(colorCycle()); // Blue
console.log(colorCycle()); // Red
```

The original array can change without affecting the cycle's array structure.

**Important:** Spread creates a shallow copy, not a deep copy.

```javascript
const users = [{ name: "John" }];

const copiedUsers = [...users];

copiedUsers[0].name = "David";

console.log(users[0].name); // David
```

The nested object is still shared.

## **5. Can we implement this using a class instead of a closure?**

Yes. We can use a JavaScript class.

**Implementation:**

```javascript
class Cycle {
  constructor(values) {
    if (!Array.isArray(values) || values.length === 0) {
      throw new Error("Input must be a non-empty array");
    }

    this.items = [...values];
    this.index = 0;
  }

  next() {
    const value = this.items[this.index];

    this.index = (this.index + 1) % this.items.length;

    return value;
  }

  previous() {
    this.index =
      (this.index - 1 + this.items.length) % this.items.length;

    return this.items[this.index];
  }

  current() {
    return this.items[this.index];
  }

  reset() {
    this.index = 0;
  }

  getIndex() {
    return this.index;
  }
}
```

**Usage:**

```javascript
const direction = new Cycle(["North", "East", "South", "West"]);

console.log(direction.next());     // North
console.log(direction.next());     // East
console.log(direction.previous()); // East
console.log(direction.current());  // East

direction.reset();

console.log(direction.current());  // North
```

**Closure vs Class**

| Closure                                 | Class                           |
| --------------------------------------- | ------------------------------- |
| Private variables through lexical scope | Can use private fields with `#` |
| Returns an object of methods            | Creates instances using `new`   |
| Encapsulates state                      | Encapsulates state              |
| No class syntax required                | Uses class syntax               |
| Good for small utilities                | Good for extensible objects     |

One important improvement for the class is to use private fields:

```javascript
class Cycle {
  #items;
  #index = 0;

  constructor(values) {
    if (!Array.isArray(values) || values.length === 0) {
      throw new Error("Input must be a non-empty array");
    }

    this.#items = [...values];
  }

  next() {
    const value = this.#items[this.#index];

    this.#index = (this.#index + 1) % this.#items.length;

    return value;
  }

  getIndex() {
    return this.#index;
  }
}
```

Now external code cannot directly modify `#items` or `#index`.

## **6. How would you add a&#x20;**`hasNext()`**&#x20;method?**

First, we need to clarify the expected behavior.

In a circular cycle, there is always a next element because reaching the last element takes us back to the first.

Therefore:

```javascript
function hasNext() {
  return items.length > 0;
}
```

For our validated non-empty array, it always returns `true`.

However, if we want normal non-circular navigation, the implementation is different:

```javascript
function hasNext() {
  return index < items.length - 1;
}
```

Example:

```javascript
const items = ["A", "B", "C"];

let index = 0;

console.log(index < items.length - 1); // true

index = 2;

console.log(index < items.length - 1); // false
```

**Interview tip:** Always clarify whether the requirement describes circular navigation or normal sequential navigation.

## **7. How would you support dynamically adding and removing values?**

We can add `add()` and `remove()` methods.

For simplicity, let's implement removal by index.

```javascript
function cycle(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Input must be a non-empty array");
  }

  const items = [...values];
  let index = 0;

  function next() {
    const value = items[index];
    index = (index + 1) % items.length;

    return value;
  }

  function previous() {
    index = (index - 1 + items.length) % items.length;

    return items[index];
  }

  function add(value) {
    items.push(value);
  }

  function remove(removeIndex) {
    if (!Number.isInteger(removeIndex) ||
        removeIndex < 0 ||
        removeIndex >= items.length) {
      return false;
    }

    items.splice(removeIndex, 1);

    if (items.length === 0) {
      index = 0;
    } else if (removeIndex < index) {
      index--;
    } else if (index >= items.length) {
      index = 0;
    }

    return true;
  }

  function current() {
    return items.length ? items[index] : undefined;
  }

  function reset() {
    index = 0;
  }

  function getIndex() {
    return index;
  }

  return {
    next,
    previous,
    current,
    reset,
    getIndex,
    add,
    remove
  };
}
```

**Usage:**

```javascript
const colors = cycle(["Red", "Green", "Blue"]);

console.log(colors.next()); // Red
console.log(colors.next()); // Green

colors.add("Yellow");

console.log(colors.current()); // Blue

colors.remove(2);

console.log(colors.current()); // Yellow
```

Notice that we now allow the internal array to become empty after initialization. In that situation, `current()` returns `undefined`, while `next()` and `previous()` would need an explicit empty-array guard before accessing elements.

**Important interview concept:** When dynamically modifying an array, you must maintain index consistency. Removing an element before the current index shifts the current position backward.

## **8. What happens if the array contains duplicate values?**

Nothing breaks. The cycle works based on array indexes, not unique values.

Example:

```javascript
const direction = cycle(["A", "B", "A", "C"]);

console.log(direction.next()); // A
console.log(direction.next()); // B
console.log(direction.next()); // A
console.log(direction.next()); // C
console.log(direction.next()); // A
```

The two `"A"` values are separate positions in the array.

```javascript
const items = ["A", "B", "A", "C"];
```

| Index | Value |
| ----- | ----- |
| 0     | A     |
| 1     | B     |
| 2     | A     |
| 3     | C     |

**Interview answer:** Duplicate values are supported because the implementation tracks indexes rather than values. It does not require unique elements.

## **9. Quick Interview Revision**

| Question                            | Main JavaScript concept             |
| ----------------------------------- | ----------------------------------- |
| Why add array length in previous()? | Negative modulo                     |
| Why current() doesn't update?       | Side-effect-free operation          |
| current() vs next()?                | State management                    |
| Why spread operator?                | Shallow copy and references         |
| Closure vs class?                   | Encapsulation                       |
| hasNext()?                          | Circular vs sequential iteration    |
| Dynamic add/remove?                 | Array mutation and index management |
| Duplicate values?                   | Index-based iteration               |

## **10. Test Your Understanding**

**JavaScript knowledge check**

5/5 answered

**1. What will (0 - 1 + 4) % 4 return?**

-1

0

3

4

Correct

Adding the array length prevents a negative index. The result is 3.

**2. Which method should modify the index?**

current()

getIndex()

next()

Both current() and getIndex()

Correct answer: next()

next() returns the current element and advances the index.

**3. Does [...values] perform a deep copy?**

Yes

No, it performs a shallow copy

Correct

Nested objects remain shared references.

**4. Can duplicate values exist in a cycle?**

No

Yes

Correct answer: Yes

The implementation tracks positions using indexes, not unique values.

**5. In a circular cycle containing four elements, is there always a next element?**

Yes

No

Correct

Circular navigation wraps back to the first element.

Check answers

## **Score: 3/5**

Try again

**Senior developer takeaway:** The deeper lesson in this problem is not just implementing `next()` and `previous()`. It is maintaining consistent private state while handling boundary conditions, mutations, and independent instances.
