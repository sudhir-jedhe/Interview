The code defines a **generator function** `rangeGenerator` that produces a sequence of numbers starting from `start` up to (but not including) `end`, incremented by `step`. This generator is used in a `for...of` loop to log the generated values.

### Code Breakdown

1. **Generator Function Definition:**

   ```javascript
   const rangeGenerator = function* (start, end, step = 1) {
       let i = start;
       while (i < end) {
           yield i; // Yield the current value of i
           i += step; // Increment i by the step value
       }
   };
   ```

   - `function*` defines a generator function.
   - `yield` pauses the execution and produces a value.
   - The `while` loop ensures numbers are generated until `i` reaches or exceeds `end`.

2. **Usage in a `for...of` Loop:**

   ```javascript
   for (let i of rangeGenerator(6, 10)) console.log(i);
   ```

   - `rangeGenerator(6, 10)` creates a generator object.
   - The `for...of` loop iterates over the values yielded by the generator and logs them.

3. **Output:**
   - The generator starts at `6`, increments by the default `step = 1`, and stops before reaching `10`.
   - Logs:

     ```
     6
     7
     8
     9
     ```

---

### How It Works

- **First Iteration:**
  - `i = 6`
  - `yield` outputs `6`
  - `i` is incremented to `7`

- **Subsequent Iterations:**
  - This process repeats (`yield`, then increment) until `i` becomes `10`, which exits the `while` loop.

- **End of Iteration:**
  - When the generator completes, it signals the `for...of` loop to stop.

---

### Customizing `start`, `end`, and `step`

You can adjust the parameters to generate different sequences:

```javascript
console.log([...rangeGenerator(0, 5)]); // [0, 1, 2, 3, 4]
console.log([...rangeGenerator(0, 10, 2)]); // [0, 2, 4, 6, 8]
console.log([...rangeGenerator(5, 1, -1)]); // [5, 4, 3, 2]
```

This makes `rangeGenerator` a versatile tool for generating numeric sequences.

******************

# `rangeGenerator()`** – Complete JavaScript Interview Explanation**

Your implementation demonstrates a basic generator function that produces a numeric sequence lazily using `yield`.

The logic is correct for positive steps when `start < end`. However, there are a few important edge cases to handle before using it as a reusable utility.

## **1. Understanding the original implementation**

```javascript
const rangeGenerator = function* (start, end, step = 1) {
  let i = start;

  while (i < end) {
    yield i;
    i += step;
  }
};
```

Example:

```javascript
for (const value of rangeGenerator(6, 10)) {
  console.log(value);
}
```

Output:

```plaintext
6
7
8
9
```

### **Execution walkthrough**

| Iteration | `i` | Condition `i < 10` | Action  |
| --------- | --- | ------------------ | ------- |
| 1         | 6   | true               | Yield 6 |
| 2         | 7   | true               | Yield 7 |
| 3         | 8   | true               | Yield 8 |
| 4         | 9   | true               | Yield 9 |
| 5         | 10  | false              | Stop    |

**Important:** `yield` pauses execution. When the next value is requested, execution resumes from the statement following `yield`.

## **2. Understanding the generator protocol**

When you call:

```javascript
const iterator = rangeGenerator(1, 4);
```

The generator function does not immediately execute its body.

It returns a generator object.

You can manually consume it:

```javascript
const iterator = rangeGenerator(1, 4);

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

Output:

```javascript
{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
{ value: undefined, done: true }
```

| Property      | Meaning                        |
| ------------- | ------------------------------ |
| `value`       | Value yielded by the generator |
| `done: false` | Generator has more values      |
| `done: true`  | Generator has completed        |

`for...of` internally handles this iterator protocol for you.

## **3. Important issue in the original implementation**

Your implementation has three important edge cases.

**Issue 1: Negative step**

```javascript
console.log([...rangeGenerator(5, 1, -1)]);
```

The expected output is:

```javascript
[5, 4, 3, 2]
```

But your original implementation returns:

```javascript
[]
```

Why?

Because the condition is:

```javascript
while (i < end)
```

Since `5 < 1` is false, the loop never executes.

**Issue 2: Zero step**

```javascript
rangeGenerator(1, 5, 0);
```

This creates an infinite generator because `i` never changes.

**Issue 3: Wrong step direction**

```javascript
rangeGenerator(1, 5, -1);
```

The value decreases, but the condition `i < 5` remains true, potentially forever.

## **4. Improved implementation – Positive and negative steps**

This version supports ascending and descending ranges.

```javascript
function* rangeGenerator(start, end, step = 1) {
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    !Number.isFinite(step)
  ) {
    throw new TypeError("Start, end and step must be finite numbers");
  }

  if (step === 0) {
    throw new RangeError("Step cannot be zero");
  }

  if (step > 0) {
    for (let i = start; i < end; i += step) {
      yield i;
    }
  } else {
    for (let i = start; i > end; i += step) {
      yield i;
    }
  }
}
```

### **Test cases**

```javascript
console.log([...rangeGenerator(0, 5)]);
// [0, 1, 2, 3, 4]

console.log([...rangeGenerator(0, 10, 2)]);
// [0, 2, 4, 6, 8]

console.log([...rangeGenerator(5, 1, -1)]);
// [5, 4, 3, 2]

console.log([...rangeGenerator(10, 0, -2)]);
// [10, 8, 6, 4, 2]

console.log([...rangeGenerator(5, 5)]);
// []
```

The end value is always exclusive.

## **5. Real-world use cases**

### **A. Pagination**

Generate page numbers without creating an array manually.

```javascript
function* generatePages(totalPages) {
  yield* rangeGenerator(1, totalPages + 1);
}

for (const page of generatePages(5)) {
  console.log(`Fetching page ${page}`);
}
```

Output:

```plaintext
Fetching page 1
Fetching page 2
Fetching page 3
Fetching page 4
Fetching page 5
```

### **B. Financial calculations**

Generate monthly periods for a financial report.

```javascript
function* generateMonths(startMonth, endMonth) {
  yield* rangeGenerator(startMonth, endMonth + 1);
}

console.log([...generateMonths(1, 12)]);
```

Output:

```javascript
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
```

### **C. Retry attempts**

Generate retry attempt numbers.

```javascript
function* retryAttempts(maxAttempts) {
  yield* rangeGenerator(1, maxAttempts + 1);
}

for (const attempt of retryAttempts(3)) {
  console.log(`Retry attempt: ${attempt}`);
}
```

Output:

```plaintext
Retry attempt: 1
Retry attempt: 2
Retry attempt: 3
```

## **6. Generator vs normal function**

| Feature           | Normal function returning array | Generator function          |
| ----------------- | ------------------------------- | --------------------------- |
| Execution         | Usually computes entire result  | Executes on demand          |
| Return            | Array or another value          | Generator object            |
| Memory            | Stores complete result          | Maintains generator state   |
| Iteration         | Array methods or loops          | `for...of`, `.next()`       |
| Infinite sequence | Not practical as an array       | Supported                   |
| Early termination | Result already computed         | Stops consuming when needed |

Example:

```javascript
// Normal function
function normalRange(start, end) {
  const result = [];

  for (let i = start; i < end; i++) {
    result.push(i);
  }

  return result;
}

// Generator function
function* lazyRange(start, end) {
  for (let i = start; i < end; i++) {
    yield i;
  }
}
```

For a large range, the generator avoids allocating an entire result array.

## **7. Complexity analysis**

Let `n` be the number of generated values.

| Operation                   | Complexity |
| --------------------------- | ---------- |
| Create generator object     | O(1)       |
| Generate one value          | O(1)       |
| Generate all values         | O(n)       |
| Additional generator memory | O(1)       |
| Spread into an array        | O(n) space |

For example:

```javascript
const values = [...rangeGenerator(0, 1000000)];
```

Although the generator is lazy, spreading it consumes every value and stores them in an array.

## **8. Senior React / JavaScript interview questions**

**Q1. Does a generator execute immediately when called?**

No. It returns a generator object. Its body starts executing when `.next()` is called.

**Q2. What is the difference between **`yield`** and **`return`**?**

- `yield` produces a value and pauses execution.
- `return` completes the generator.

**Q3. Can we iterate over a generator multiple times?**

A generator object is one-shot. Create a new generator by calling the generator function again.

**Q4. Can generators be infinite?**

Yes. A generator can use `while (true)` and produce values indefinitely. Consume it with a limit.

**Q5. What happens when we use **`break`** in a **`for...of`** loop?**

The iterator's `return()` method is called if available. Generators support this and close their execution.

**Q6. Can generators be used in React applications?**

Yes. They can be useful for lazy pagination, sequential data processing, and processing large datasets. However, they do not automatically trigger React renders or replace React state management.

## **9. Practice exercises**

**Interview practice**

5/5 hints opened

**1. Generate only odd numbers between 1 and 20.**

Hide hint

Use a step of 2, starting from 1.

**2. Generate numbers in descending order from 100 to 0, decreasing by 10.**

Hide hint

Use a negative step.

**3. Create an infinite range generator.**

Hide hint

Use while(true) and yield the current value.

**4. Implement take(iterable, count) to consume only the first N values.**

Hide hint

Use the iterator protocol and stop after count values.

**5. Create a range generator that supports a custom predicate.**

Hide hint

Continue yielding while predicate(current) returns true.

**Final interview takeaway:** A generator is useful when you need to produce values sequentially without storing the complete collection in memory. The key concepts are `function*`, `yield`, `.next()`, lazy evaluation, and the iterable protocol.

# **JavaScript Generator Interview Practice – 5 Solutions**

Here are all five solutions with explanations, outputs, and important interview points.

## **1. Generate only odd numbers between 1 and 20**

**Approach:** Start at 1 and increment by 2.

```javascript
function* generateOddNumbers() {
  for (let i = 1; i <= 20; i += 2) {
    yield i;
  }
}

console.log([...generateOddNumbers()]);
```

<details><summary>Show Output</summary>


```javascript
[1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
```

**Explanation:**

- Start with `i = 1`.
- Yield the current value.
- Increment by 2.
- Stop when `i > 20`.

**Complexity:** O(n) time, O(1) generator space.


</details>

## **2. Generate numbers in descending order from 100 to 0, decreasing by 10**

**Approach:** Use a negative step.

```javascript
function* generateDescendingNumbers() {
  for (let i = 100; i >= 0; i -= 10) {
    yield i;
  }
}

console.log([...generateDescendingNumbers()]);
```

<details><summary>Show Output</summary>


```javascript
[100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0]
```

**Reusable solution using **`rangeGenerator`**:**

```javascript
function* rangeGenerator(start, end, step = 1) {
  if (step === 0) {
    throw new RangeError("Step cannot be zero");
  }

  if (step > 0) {
    for (let i = start; i < end; i += step) {
      yield i;
    }
  } else {
    for (let i = start; i > end; i += step) {
      yield i;
    }
  }
}

console.log([...rangeGenerator(100, -1, -10)]);
```

Output:

```javascript
[100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0]
```

Notice that the end value is exclusive, so we use `-1` to include zero.


</details>

## **3. Create an infinite range generator**

**Approach:** Use `while (true)` and yield the current value.

```javascript
function* infiniteRange(start = 0, step = 1) {
  if (!Number.isFinite(start) || !Number.isFinite(step)) {
    throw new TypeError("Start and step must be finite numbers");
  }

  if (step === 0) {
    throw new RangeError("Step cannot be zero");
  }

  let current = start;

  while (true) {
    yield current;
    current += step;
  }
}

const numbers = infiniteRange(5, 5);

console.log(numbers.next());
console.log(numbers.next());
console.log(numbers.next());
console.log(numbers.next());
```

<details><summary>Show Output</summary>


```javascript
{ value: 5, done: false }
{ value: 10, done: false }
{ value: 15, done: false }
{ value: 20, done: false }
```

You can also consume a limited number of values:

```javascript
const result = [];

for (const value of infiniteRange(1, 2)) {
  result.push(value);

  if (result.length === 5) {
    break;
  }
}

console.log(result);
```

Output:

```javascript
[1, 3, 5, 7, 9]
```

**Interview point:** Never use `[...infiniteRange()]` because it attempts to consume an infinite sequence.


</details>

## **4. Implement **`take(iterable, count)`

**Requirement:** Consume only the first N values from any iterable.

```javascript
function take(iterable, count) {
  if (
    iterable == null ||
    typeof iterable[Symbol.iterator] !== "function"
  ) {
    throw new TypeError("Expected an iterable");
  }

  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("Count must be a non-negative integer");
  }

  const iterator = iterable[Symbol.iterator]();
  const result = [];

  let completed = false;

  try {
    while (result.length < count) {
      const item = iterator.next();

      if (item.done) {
        completed = true;
        break;
      }

      result.push(item.value);
    }

    return result;
  } finally {
    // Close the iterator if we stopped before natural completion.
    if (!completed && typeof iterator.return === "function") {
      iterator.return();
    }
  }
}
```

**Example 1: Array**

```javascript
console.log(take([10, 20, 30, 40, 50], 3));
```

Output:

```javascript
[10, 20, 30]
```

**Example 2: Generator**

```javascript
function* generateNumbers() {
  let i = 1;

  while (true) {
    yield i++;
  }
}

console.log(take(generateNumbers(), 5));
```

Output:

```javascript
[1, 2, 3, 4, 5]
```

**Example 3: Infinite range**

```javascript
console.log(take(infiniteRange(10, 10), 5));
```

Output:

```javascript
[10, 20, 30, 40, 50]
```

**Why use **`iterator.return()`**?**

Suppose a generator has cleanup logic:

```javascript
function* dataGenerator() {
  try {
    yield 10;
    yield 20;
    yield 30;
  } finally {
    console.log("Generator cleanup executed");
  }
}

console.log(take(dataGenerator(), 1));
```

Output:

```plaintext
Generator cleanup executed
[10]
```

Calling `return()` allows the generator's `finally` block to execute when iteration stops early.

**Complexity:** O(count) time and O(count) space for the result.

## **5. Create a range generator that supports a custom predicate**

**Requirement:** Continue generating values while `predicate(current)` returns true.

```javascript
function* generateWhile(seed, predicate, next) {
  if (typeof predicate !== "function" || typeof next !== "function") {
    throw new TypeError("Predicate and next must be functions");
  }

  let current = seed;

  while (predicate(current)) {
    yield current;
    current = next(current);
  }
}
```

### **Example A: Generate numbers from 1 to 5**

```javascript
console.log([
  ...generateWhile(
    1,
    value => value <= 5,
    value => value + 1
  )
]);
```

Output:

```javascript
[1, 2, 3, 4, 5]
```

### **Example B: Generate even numbers**

```javascript
console.log([
  ...generateWhile(
    2,
    value => value <= 20,
    value => value + 2
  )
]);
```

Output:

```javascript
[2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
```

### **Example C: Generate powers of 2**

```javascript
console.log([
  ...generateWhile(
    1,
    value => value <= 100,
    value => value * 2
  )
]);
```

Output:

```javascript
[1, 2, 4, 8, 16, 32, 64]
```

### **Example D: Generate a countdown**

```javascript
console.log([
  ...generateWhile(
    10,
    value => value >= 1,
    value => value - 1
  )
]);
```

Output:

```javascript
[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
```

**Interview point:** This is a higher-order generator because it accepts functions (`predicate` and `next`) as arguments.

## **6. Quick revision table**

| Exercise         | Main concept           | Important JavaScript feature |
| ---------------- | ---------------------- | ---------------------------- |
| Odd numbers      | Step-based iteration   | `yield`                      |
| Descending range | Negative increment     | `i -= step`                  |
| Infinite range   | Lazy generation        | `while(true)`                |
| Take first N     | Iterator consumption   | `.next()` and `.return()`    |
| Custom predicate | Higher-order generator | Functions as arguments       |

## **7. Senior-level interview follow-up questions**

1. Why does the first `.next()` start generator execution?
2. What happens if the predicate never becomes false?
3. What is the difference between a generator object and a generator function?
4. Why is an infinite generator memory-efficient?
5. How does `for...of` handle early termination?
6. Can `take()` work with a `Set`, `Map`, or string?
7. Can we implement `take()` for an async generator?
8. What happens if the `next()` callback throws an error?
9. How would you prevent a custom generator from running forever?
10. What is the difference between `yield` and `yield*`?

**My recommendation for senior interviews:** Pay special attention to exercises 4 and 5. They demonstrate that you understand the iterator protocol, resource cleanup, lazy evaluation, and higher-order functions—not just generator syntax.

# **JavaScript Generators – 10 Senior-Level Interview Questions and Answers**

These questions test your understanding of generator execution, iterator protocols, lazy evaluation, asynchronous iteration, error handling, and resource cleanup.

## **1. Why does the first **`.next()`** start generator execution?**

A generator function does not execute its body immediately when called. It returns a generator object in a suspended-start state.

Execution begins when `.next()` is called for the first time.

**Example:**

```javascript
function* generateNumbers() {
  console.log("Generator started");

  yield 10;
  yield 20;

  console.log("Generator completed");
}

const generator = generateNumbers();

console.log("Before next");

console.log(generator.next());

console.log("After first next");
```

<details><summary>Show Output</summary>


```plaintext
Before next
Generator started
{ value: 10, done: false }
After first next
```

**Execution flow:**

1. `generateNumbers()` creates a generator object.
2. Generator body has not executed yet.
3. First `.next()` starts execution.
4. `console.log()` executes.
5. `yield 10` pauses execution.
6. `.next()` returns `{ value: 10, done: false }`.

When we call `.next()` again, execution resumes after the previous `yield`.

```javascript
console.log(generator.next());
```

Output:

```plaintext
{ value: 20, done: false }
```

**Senior interview point:** The first `.next(value)` argument is ignored because there is no suspended `yield` expression to receive it.


</details>

## **2. What happens if the predicate never becomes false?**

Consider this generator:

```javascript
function* generateWhile(seed, predicate, next) {
  let current = seed;

  while (predicate(current)) {
    yield current;
    current = next(current);
  }
}
```

Suppose the predicate always returns true:

```javascript
function* generateNumbers() {
  let i = 1;

  while (true) {
    yield i++;
  }
}

const generator = generateNumbers();
```

The generator never completes naturally.

However, it does not necessarily consume large amounts of memory because it produces one value at a time.

**Problem:**

```javascript
const numbers = [...generateNumbers()];
```

This attempts to consume an infinite sequence and never finishes.

**Solution:** Limit consumption.

```javascript
function take(iterable, count) {
  const iterator = iterable[Symbol.iterator]();
  const result = [];

  while (result.length < count) {
    const item = iterator.next();

    if (item.done) break;

    result.push(item.value);
  }

  return result;
}

console.log(take(generateNumbers(), 5));
```

Output:

```javascript
[1, 2, 3, 4, 5]
```

**Interview point:** A generator can be infinite, but its consumer should control how many values it requests.

## **3. What is the difference between a generator object and a generator function?**

This is an important interview question.

**Generator function:**

A function declared using `function*` that defines how values are generated.

```javascript
function* generateNumbers() {
  yield 10;
  yield 20;
  yield 30;
}
```

**Generator object:**

The object returned when we call the generator function.

```javascript
const generator = generateNumbers();
```

Comparison:

| Generator function            | Generator object                          |
| ----------------------------- | ----------------------------------------- |
| Defines generator logic       | Executes generator logic                  |
| Created using `function*`     | Created by calling generator function     |
| Can be called multiple times  | Each instance has its own execution state |
| Not itself an iterator        | Is both iterable and iterator             |
| Does not execute body on call | Executes when `.next()` is called         |

Example:

```javascript
const first = generateNumbers();
const second = generateNumbers();

console.log(first.next());
console.log(first.next());

console.log(second.next());
```

Output:

```javascript
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 10, done: false }
```

Both generator objects maintain independent states.

**Remember:**

- Generator function = blueprint.
- Generator object = running instance.

## **4. Why is an infinite generator memory-efficient?**

An infinite generator produces values on demand instead of storing all values in an array.

**Array approach:**

```javascript
function generateArray() {
  const result = [];

  for (let i = 1; i <= 1000000; i++) {
    result.push(i);
  }

  return result;
}

const numbers = generateArray();
```

The complete array is stored in memory.

**Generator approach:**

```javascript
function* generateNumbers() {
  let i = 1;

  while (true) {
    yield i++;
  }
}

const numbers = generateNumbers();

console.log(numbers.next());
console.log(numbers.next());
console.log(numbers.next());
```

Output:

```javascript
{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
```

The generator maintains its current execution state rather than storing every generated value.

| Feature             | Array         | Generator             |
| ------------------- | ------------- | --------------------- |
| Stores all values   | Yes           | No                    |
| Lazy evaluation     | No            | Yes                   |
| Memory for sequence | O(n)          | O(1) additional state |
| Infinite sequence   | Not practical | Supported             |
| Random access       | Yes           | No                    |

**Real-world use cases:**

- Processing large files line by line.
- Paginated API data.
- Streaming records.
- Processing large datasets.
- Generating sequential IDs.

**Senior interview point:** Generators are memory-efficient when consumed incrementally. Converting them to arrays using spread removes that memory advantage.

## **5. How does **`for...of`** handle early termination?**

When a `for...of` loop exits early using `break`, `return`, or an exception, JavaScript attempts to close the iterator by calling its `return()` method, if available.

Generators implement this behavior automatically.

**Example:**

```javascript
function* generateNumbers() {
  try {
    yield 10;
    yield 20;
    yield 30;
  } finally {
    console.log("Cleanup executed");
  }
}

for (const value of generateNumbers()) {
  console.log(value);

  if (value === 20) {
    break;
  }
}
```

Output:

```plaintext
10
20
Cleanup executed
```

**How does it work?**

1. First iteration yields 10.
2. Second iteration yields 20.
3. `break` terminates the loop.
4. JavaScript calls the iterator's `return()` method.
5. The generator's `finally` block executes.

You can also call it manually:

```javascript
const generator = generateNumbers();

console.log(generator.next());

console.log(generator.return("Stopped"));
```

Output:

```javascript
{ value: 10, done: false }
{ value: "Stopped", done: true }
```

**Real-world use case:** Cleanup database cursors, file streams, temporary resources, and other operations that support iterator cleanup.

Note: `return()` requests cleanup, but actual external resource cleanup depends on how the generator implements its `finally` block.

## **6. Can **`take()`** work with a Set, Map, or string?**

Yes.

The reason is that all three implement the iterable protocol.

Our `take()` function accepts any synchronous iterable.

```javascript
function take(iterable, count) {
  if (
    iterable == null ||
    typeof iterable[Symbol.iterator] !== "function"
  ) {
    throw new TypeError("Expected an iterable");
  }

  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("Count must be non-negative");
  }

  const iterator = iterable[Symbol.iterator]();
  const result = [];

  while (result.length < count) {
    const item = iterator.next();

    if (item.done) break;

    result.push(item.value);
  }

  return result;
}
```

### **Example A: Set**

```javascript
const numbers = new Set([10, 20, 30, 40]);

console.log(take(numbers, 2));
```

Output:

```javascript
[10, 20]
```

### **Example B: Map**

```javascript
const userMap = new Map([
  ["name", "John"],
  ["age", 30],
  ["city", "Pune"]
]);

console.log(take(userMap, 2));
```

Output:

```javascript
[
  ["name", "John"],
  ["age", 30]
]
```

A Map iterator produces key-value pairs.

### **Example C: String**

```javascript
const name = "Sudhir";

console.log(take(name, 3));
```

Output:

```javascript
["S", "u", "d"]
```

**Interview point:** `take()` works with any synchronous iterable, not just arrays or generators.

One production consideration: the simplified implementation above doesn't explicitly call `iterator.return()` if it stops early. A production implementation should close the iterator when appropriate.

## **7. Can we implement **`take()`** for an async generator?**

Yes.

A normal generator uses:

```javascript
iterator.next();
```

An async generator returns a Promise from `.next()`, so we use:

```javascript
await iterator.next();
```

**Async generator example:**

```javascript
async function* generateNumbers() {
  for (let i = 1; i <= 5; i++) {
    await new Promise(resolve => setTimeout(resolve, 500));

    yield i;
  }
}
```

**Async take implementation:**

```javascript
async function takeAsync(iterable, count) {
  if (
    iterable == null ||
    typeof iterable[Symbol.asyncIterator] !== "function"
  ) {
    throw new TypeError("Expected an async iterable");
  }

  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("Count must be non-negative");
  }

  const iterator = iterable[Symbol.asyncIterator]();
  const result = [];

  let completed = false;

  try {
    while (result.length < count) {
      const item = await iterator.next();

      if (item.done) {
        completed = true;
        break;
      }

      result.push(item.value);
    }

    return result;
  } finally {
    if (!completed && typeof iterator.return === "function") {
      await iterator.return();
    }
  }
}
```

**Usage:**

```javascript
async function main() {
  const result = await takeAsync(generateNumbers(), 3);

  console.log(result);
}

main();
```

Output:

```javascript
[1, 2, 3]
```

### **Sync vs async generators**

| Feature         | Generator         | Async generator        |
| --------------- | ----------------- | ---------------------- |
| Declaration     | `function*`       | `async function*`      |
| Iterator method | `Symbol.iterator` | `Symbol.asyncIterator` |
| `.next()`       | Returns object    | Returns Promise        |
| Consumption     | `for...of`        | `for await...of`       |
| Yield           | `yield`           | `yield`                |

**Real-world use cases:**

- Reading paginated API responses.
- Processing streamed network data.
- Reading asynchronous file streams.
- Consuming database cursor results.

## **8. What happens if the **`next()`** callback throws an error?**

Consider:

```javascript
function* generateWhile(seed, predicate, next) {
  let current = seed;

  while (predicate(current)) {
    yield current;
    current = next(current);
  }
}

const generator = generateWhile(
  1,
  value => value <= 5,
  value => {
    if (value === 3) {
      throw new Error("Something went wrong");
    }

    return value + 1;
  }
);

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```

The output is:

```plaintext
{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
Error: Something went wrong
```

Why?

After yielding 3, the next `.next()` resumes execution and evaluates:

```javascript
current = next(current);
```

The callback throws an error.

The generator terminates abruptly and becomes closed.

Subsequent calls:

```javascript
console.log(generator.next());
```

Return:

```javascript
{ value: undefined, done: true }
```

### **Handling the error with try/catch**

```javascript
try {
  console.log(generator.next());
  console.log(generator.next());
  console.log(generator.next());
  console.log(generator.next());
} catch (error) {
  console.error("Generator failed:", error.message);
}
```

**Senior interview point:** An uncaught exception inside a generator propagates to the caller and closes the generator. A `try/catch` inside the generator can handle the error if recovery is appropriate.

## **9. How would you prevent a custom generator from running forever?**

There are several approaches.

### **Approach A: Maximum iteration limit**

```javascript
function* generateNumbers(maxIterations) {
  let current = 1;

  for (let i = 0; i < maxIterations; i++) {
    yield current++;
  }
}

console.log([...generateNumbers(5)]);
```

Output:

```javascript
[1, 2, 3, 4, 5]
```

### **Approach B: Predicate condition**

```javascript
function* generateWhile(seed, predicate, next) {
  let current = seed;

  while (predicate(current)) {
    yield current;
    current = next(current);
  }
}

console.log([
  ...generateWhile(
    1,
    value => value <= 5,
    value => value + 1
  )
]);
```

### **Approach C: Consumer-controlled limit**

```javascript
function* infiniteRange(start = 1) {
  let current = start;

  while (true) {
    yield current++;
  }
}

const iterator = infiniteRange();

for (let i = 0; i < 5; i++) {
  console.log(iterator.next().value);
}
```

### **Approach D: AbortSignal**

Useful for long-running asynchronous generators.

```javascript
async function* generateWithAbort(signal) {
  let current = 1;

  while (!signal.aborted) {
    yield current++;

    await new Promise(resolve => setTimeout(resolve, 100));
  }
}
```

Usage:

```javascript
const controller = new AbortController();

async function main() {
  for await (const value of generateWithAbort(controller.signal)) {
    console.log(value);

    if (value === 5) {
      controller.abort();
    }
  }
}

main();
```

**Important:** The signal is checked between iterations. If the generator is blocked on a long-running asynchronous operation, that operation must also support cancellation for immediate stopping.

## **10. What is the difference between **`yield`** and **`yield*`**?**

This is a frequently asked generator interview question.

### **A. **`yield`

Returns a single value and pauses the generator.

```javascript
function* generateNumbers() {
  yield 10;
  yield 20;
  yield 30;
}

console.log([...generateNumbers()]);
```

Output:

```javascript
[10, 20, 30]
```

### **B. **`yield*`

Delegates iteration to another iterable or generator.

```javascript
function* generateNumbers() {
  yield* [10, 20, 30];
}

console.log([...generateNumbers()]);
```

Output:

```javascript
[10, 20, 30]
```

### **C. Combining multiple generators**

```javascript
function* firstGenerator() {
  yield 1;
  yield 2;
}

function* secondGenerator() {
  yield 3;
  yield 4;
}

function* combinedGenerator() {
  yield* firstGenerator();
  yield* secondGenerator();
}

console.log([...combinedGenerator()]);
```

Output:

```javascript
[1, 2, 3, 4]
```

### **D. Important difference: return values**

```javascript
function* childGenerator() {
  yield 10;
  return 100;
}

function* parentWithYield() {
  const result = yield childGenerator();

  console.log("Received:", result);
}

function* parentWithYieldStar() {
  const result = yield* childGenerator();

  console.log("Received:", result);
}

const first = parentWithYield();

console.log(first.next());
```

Output:

```javascript
{
  value: Object [Generator] {},
  done: false
}
```

Here, `yield` yields the generator object itself.

With `yield*`:

```javascript
const second = parentWithYieldStar();

console.log(second.next());
console.log(second.next());
console.log(second.next());
```

Output:

```javascript
{ value: 10, done: false }
{ value: 100, done: true }
Received: 100
{ value: undefined, done: true }
```

`yield*` delegates to the child iterator and receives its final return value.

### **Comparison**

| `yield`                                          | `yield*`                                                       |
| ------------------------------------------------ | -------------------------------------------------------------- |
| Produces one value                               | Delegates to an iterable                                       |
| Pauses current generator                         | Pauses while delegated iterator produces values                |
| Does not automatically iterate nested generators | Iterates through nested generator values                       |
| Can yield an array as one value                  | Spreads the iterable's values through iteration                |
| Can receive a value through `.next()`            | Also forwards iterator communication to the delegated iterator |

# **Final revision: 10 questions at a glance**

| No. | Interview concept        | Key takeaway                           |
| --- | ------------------------ | -------------------------------------- |
| 1   | First `.next()`          | Starts generator execution             |
| 2   | Predicate never false    | Generator may be infinite              |
| 3   | Function vs object       | Blueprint vs iterator instance         |
| 4   | Memory efficiency        | Lazy value generation                  |
| 5   | Early termination        | Iterator `return()`                    |
| 6   | Set, Map, string         | All are synchronous iterables          |
| 7   | Async `take()`           | Use `await iterator.next()`            |
| 8   | Callback error           | Exception propagates; generator closes |
| 9   | Infinite loop prevention | Limits, predicates, cancellation       |
| 10  | `yield` vs `yield*`      | Single value vs delegation             |

## **Test your senior-level understanding**

**Knowledge check**

5/5 answered

**1. What does the first next() argument do?**

It becomes the first yielded value

It is ignored

It becomes the generator return value

**Correct answer: It is ignored**

There is no suspended yield expression to receive the first next() argument.

**2. Which method is called when a for...of loop exits early?**

next()

throw()

return()

**Correct answer: return()**

The iterator's return() method is called when available, allowing cleanup.

**3. What does yield\* do?**

Delegates iteration to another iterable

Creates an infinite loop

Returns an array

**Correct answer: Delegates iteration to another iterable**

yield\* delegates to another iterable or iterator.

**4. What does an async generator's next() return?**

A number

A Promise

An array

**Correct answer: A Promise**

An async generator's next() returns a Promise resolving to an iterator result.

**5. Does spreading an infinite generator finish?**

Yes, it stores values lazily

No, it attempts to consume forever

Yes, after 100 values

**Correct**

Spread exhausts the iterable, so an infinite generator does not complete.

# **1/5 correct**

Try again

**My senior interview recommendation:** Be especially confident with iterator cleanup (`return()`), async generators, error propagation, and `yield*`. These topics distinguish someone who understands the generator protocol from someone who only knows how to write `function*`.
