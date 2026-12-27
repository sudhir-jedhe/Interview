***Loops.md***

In JavaScript, loop flow control allows you to alter the normal execution sequence of a loop—either stopping it early, skipping an iteration, or jumping out of nested loops entirely.

---

## Key Flow Control Statements

| Statement       | What it Does                                                       | Common Use Case                              |
| --------------- | ------------------------------------------------------------------ | -------------------------------------------- |
| `break`         | Terminates the loop immediately and jumps out.                     | Exit early once a target item is found.      |
| `continue`      | Skips the rest of the current iteration and moves to the next one. | Skip invalid, empty, or unwanted values.     |
| `return`        | Exits the surrounding function immediately (stopping the loop).    | Early exit inside a function call.           |
| `Labeled break` | Breaks out of a specifically named parent/outer loop.              | Exiting nested loops without flag variables. |

---

## 1. `break` (Stop and Exit)

The `break` statement immediately stops execution of the loop body and moves control to the first line of code after the loop.

```javascript
const numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === 30) {
    console.log("Found 30! Exiting loop.");
    break; // Loop stops immediately when 30 is encountered
  }
  console.log(numbers[i]);
}

// Output:
// 10
// 20
// Found 30! Exiting loop.

```

---

## 2. `continue` (Skip Current Iteration)

The `continue` statement skips the remaining code inside the loop body for the **current iteration** and immediately moves to the next turn of the loop.

```javascript
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue; // Skips printing 3
  }
  console.log(`Number: ${i}`);
}

// Output:
// Number: 1
// Number: 2
// Number: 4
// Number: 5

```

---

## 3. Labeled Statements (Breaking Outer Loops)

By default, `break` or `continue` only applies to the **innermost** loop. To break out of an outer loop from inside a nested loop, assign a label to the outer loop.

```javascript
outerLoop: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (i === 2 && j === 2) {
      console.log(`Breaking outer loop at i=${i}, j=${j}`);
      break outerLoop; // Exits BOTH loops completely
    }
    console.log(`i = ${i}, j = ${j}`);
  }
}

// Output:
// i = 1, j = 1
// i = 1, j = 2
// i = 1, j = 3
// i = 2, j = 1
// Breaking outer loop at i=2, j=2

```

---

## Flow Control with Array Iteration Methods

Standard statements like `break` and `continue` behave differently depending on the loop construction:

### Modern Loops (`for...of`, `for...in`)

`break` and `continue` work normally inside modern `for...of` and `for...in` loops.

```javascript
const users = ["Alice", "Bob", "Charlie"];

for (const user of users) {
  if (user === "Bob") continue; // Works as expected
  console.log(user);
}

```

### Array Higher-Order Methods (`forEach`, `map`, `filter`)

> **Note:** You **cannot** use `break` or `continue` inside `forEach()`, `map()`, or `filter()`. Doing so throws a `SyntaxError`.

To emulate flow breaks in functional iteration:

* **To skip an iteration (`continue` equivalent):** Use `return`.
* **To stop early (`break` equivalent):** Use `.some()` or `.every()`, or use a standard `for...of` loop instead.

```javascript
const items = [1, 2, 3, 4, 5];

// 1. Skip item using `return` inside forEach
items.forEach((num) => {
  if (num === 3) return; // Works like 'continue'
  console.log(num); // Prints 1, 2, 4, 5
});

// 2. Early exit using .some()
items.some((num) => {
  if (num === 3) {
    return true; // Returning true stops .some() execution like 'break'
  }
  console.log(num); // Prints 1, 2
  return false;
});

```

How do break and continue work differently inside while and do-while loops, especially with iterator mutation?

In `while` and `do...while` loops, the syntax for `break` and `continue` is identical to standard `for` loops, but **`continue` poses a specific danger when combined with iterator mutations** (e.g., `i++`).

In a `for` loop (`for (let i = 0; i < 5; i++)`), the update expression (`i++`) is executed automatically at the end of every turn, *even when `continue` is triggered*.

In `while` and `do...while` loops, the iterator update is placed inside the loop body. If a `continue` statement is executed **before** the iterator is updated, the loop skips the increment step and jumps straight back to evaluating the condition—leading to an **infinite loop**.

---

## 1. The Infinite Loop Trap with `continue`

### Incorrect Example (Infinite Loop)

Because `i++` is placed *after* the `continue` check, when `i === 2`, `continue` executes immediately. The increment is skipped, `i` remains `2`, and the condition `i < 5` remains true forever.

```javascript
let i = 0;

while (i < 5) {
  if (i === 2) {
    continue; // ❌ DANGER: Skips i++, causing an infinite loop!
  }
  console.log(i);
  i++;
}

```

### Correct Solutions

To safely use `continue` in condition-based loops, ensure the state/iterator mutates **before** the `continue` statement executes, or place the increment inside the condition itself.

#### Option A: Increment inside the conditional branch

```javascript
let i = 0;

while (i < 5) {
  if (i === 2) {
    i++; // Mutate before skipping
    continue; 
  }
  console.log(i); // Prints: 0, 1, 3, 4
  i++;
}

```

#### Option B: Mutate directly in the condition check

```javascript
let i = 0;

// Increment happens during condition evaluation
while (i++ < 5) {
  if (i === 2) {
    continue; // Safe because 'i' has already incremented
  }
  console.log(i); // Prints: 1, 3, 4, 5
}

```

---

## 2. `break` in `while` vs. `do...while`

`break` behaves identically in both loops—it immediately halts execution and exits the loop without re-checking the condition. The only key structural difference lies in how `do...while` guarantees at least one execution pass.

### `while` Loop with `break`

If the condition is false initially, the loop body—and any `break` statement inside it—never runs.

```javascript
let i = 5;

while (i < 5) {
  if (i === 5) break; // Never reached because condition (5 < 5) is false
  console.log(i);
}

```

### `do...while` Loop with `break`

Because `do...while` executes the body **before** testing the condition, a `break` on the first line can stop the loop before the conditional evaluation is ever reached.

```javascript
let count = 0;

do {
  console.log("Executes once");
  if (count === 0) {
    break; // Stops immediately; the trailing condition 'while (count > 0)' is never evaluated
  }
  count++;
} while (count > 0);

// Output:
// "Executes once"

```

---

## Comparison Summary

| Loop Type        | `break` Behavior | `continue` Jump Target                                                | Primary Pitfall                                                 |
| ---------------- | ---------------- | --------------------------------------------------------------------- | --------------------------------------------------------------- |
| **`for`**        | Exits loop.      | Jumps to the **increment expression** (`i++`), then checks condition. | Rare iterator issues (update is part of loop header).           |
| **`while`**      | Exits loop.      | Jumps directly to the **condition check** at the top.                 | **Infinite loops** if iterator mutation comes after `continue`. |
| **`do...while`** | Exits loop.      | Jumps directly to the **condition check** at the bottom.              | **Infinite loops** if iterator mutation comes after `continue`. |

How do break and continue work inside for-await-of loops and async generators?

In asynchronous JavaScript, `break` and `continue` inside `for await...of` loops and `async generator` functions control flow similarly to synchronous loops, but with crucial under-the-hood mechanics regarding **promise resolution** and **generator cleanup (`return()` method execution)**.

---

## 1. `break` and `continue` in `for await...of` Loops

A `for await...of` loop pauses execution at each step until the Promise yielded or returned by the async iterable resolves.

```javascript
async function processStreams(asyncIterable) {
  for await (const item of asyncIterable) {
    if (item.skip) {
      continue; // Skips processing for this resolved item
    }
    
    if (item.isFatalError) {
      break; // Stops consumption, closes the stream/iterator
    }
    
    console.log("Processed:", item);
  }
}

```

### What Happens Behind the Scenes

#### `continue`

1. The current loop body execution finishes early.
2. The loop calls `.next()` on the underlying async iterator.
3. Execution pauses until the next Promise resolves.

#### `break` (and Automatic Cleanup)

1. The loop halts further consumption immediately.
2. JavaScript automatically calls the underlying async iterator’s `return()` method (if defined).
3. This allows resources—such as open HTTP streams, database cursors, or file handles—to release memory and clean up gracefully.

```javascript
// Example demonstrating automatic cleanup on 'break'
const customAsyncIterable = {
  [Symbol.asyncIterator]() {
    let count = 0;
    return {
      async next() {
        if (count < 5) return { value: ++count, done: false };
        return { done: true };
      },
      async return() {
        console.log("Cleanup executed: Async iterator closed early.");
        return { done: true };
      }
    };
  }
};

(async () => {
  for await (const val of customAsyncIterable) {
    if (val === 2) {
      console.log("Breaking at", val);
      break; // Automatically invokes customAsyncIterable's return() method
    }
  }
})();

// Output:
// Breaking at 2
// Cleanup executed: Async iterator closed early.

```

---

## 2. `break` and `continue` Inside `async function*` (Async Generators)

Inside an async generator function, `yield` pauses the generator until the caller requests the next item. Using `break` or `continue` inside an async generator controls the inner loop logic, affecting when and what values are yielded.

```javascript
async function* fetchPagesGenerator(totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    const data = await fetchPageData(page);

    if (data.isEmpty) {
      continue; // Skip yielding empty pages; moves to next page iteration
    }

    if (data.hasError) {
      console.log("Error encountered, stopping generator early.");
      break; // Stops generator loop; generator moves to 'done: true' state
    }

    yield data;
  }
}

```

---

## 3. What Happens When a Consumer Breaks an Async Generator? (`try...finally`)

When a consumer uses `break` while consuming an `async function*` via `for await...of`, the JavaScript engine injects a `return()` call into the generator at the point of the suspended `yield`.

If the generator has a `try...finally` block around the `yield`, **the `finally` block is guaranteed to run when the consumer breaks**.

```javascript
async function* generateData() {
  try {
    console.log("Resource opened");
    yield 1;
    yield 2;
    yield 3;
  } finally {
    // This executes when a consumer breaks out of the loop early!
    console.log("Resource cleaned up in generator finally block");
  }
}

(async () => {
  for await (const num of generateData()) {
    console.log("Consumer received:", num);
    if (num === 1) {
      break; // Exit loop early
    }
  }
})();

// Output:
// Resource opened
// Consumer received: 1
// Resource cleaned up in generator finally block

```

---

## Behavior Summary Matrix

| Scenario                                 | `continue` Behavior                                                                     | `break` Behavior                                                                                                |
| ---------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **`for await...of` loop**                | Awaits current promise, skips remaining body code, requests `.next()` from iterator.    | Stops loop, awaits any active promise, and calls `iterator.return()` for cleanup.                               |
| **Inside `async function***`             | Skips current iteration logic and moves to the next turn (evaluating the next `yield`). | Exits the generator's internal loop, executing any `finally` blocks before completing the generator.            |
| **Consumer breaks an `async function***` | N/A                                                                                     | Injects `.return()` into the generator at the active `yield`, triggering `finally` blocks inside the generator. |

***********************

# **JavaScript Loops and Flow Control – Complete Senior Interview Explanation**

Your notes cover an important JavaScript topic: controlling loop execution using `break`, `continue`, `return`, labels, and asynchronous iterators.

The concepts are mostly correct. However, there are a few important details to understand, particularly:

1. `return` versus `break`.
2. Why `continue` can create infinite loops in `while` and `do...while`.
3. Why `forEach()` cannot be stopped using `break`.
4. How `for await...of` performs iterator cleanup.
5. How async generators execute `finally` when a consumer exits early.

Let's go through them.

## **1. Difference between&#x20;**`break`**,&#x20;**`continue`**,&#x20;**`return`**, and labeled&#x20;**`break`

These statements change the normal execution flow in different ways.

| Statement        | Behavior                                                    |
| ---------------- | ----------------------------------------------------------- |
| `break`          | Exits the nearest loop or switch.                           |
| `continue`       | Skips the current iteration and moves to the next one.      |
| `return`         | Exits the entire surrounding function.                      |
| `break label`    | Exits the specifically labeled statement.                   |
| `continue label` | Starts the next iteration of the specifically labeled loop. |

### **1.1&#x20;**`break`**&#x20;– Stop the loop**

```javascript
const numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === 30) {
    console.log("Found 30");
    break;
  }

  console.log(numbers[i]);
}

console.log("Loop completed");
```

Output:

```plaintext
10
20
Found 30
Loop completed
```

**Execution explanation:**

* First iteration: prints 10.
* Second iteration: prints 20.
* Third iteration: finds 30.
* `break` immediately terminates the loop.
* Execution continues after the loop.

### **1.2&#x20;**`continue`**&#x20;– Skip the current iteration**

```javascript
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }

  console.log(i);
}
```

Output:

```plaintext
1
2
4
5
```

When `i === 3`, JavaScript skips the remaining statements in that iteration.

### **1.3&#x20;**`return`**&#x20;– Exit the entire function**

This is different from `break`.

```javascript
function findNumber(numbers) {
  for (const number of numbers) {
    if (number === 30) {
      return "Number found";
    }

    console.log(number);
  }

  return "Number not found";
}

console.log(findNumber([10, 20, 30, 40]));
```

Output:

```plaintext
10
20
Number found
```

`return` terminates both the loop and the surrounding function.

Compare:

```javascript
function testBreak() {
  for (let i = 1; i <= 3; i++) {
    if (i === 2) break;
  }

  console.log("Function continues");
}

function testReturn() {
  for (let i = 1; i <= 3; i++) {
    if (i === 2) return;
  }

  console.log("This will not execute");
}

testBreak();
testReturn();
```

Output:

```plaintext
Function continues
```

**Interview point:** `break` exits a loop, whereas `return` exits the function containing the loop.

## **2. Labeled statements – Breaking nested loops**

Normally, `break` only exits the nearest enclosing loop.

Consider:

```javascript
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (i === 2 && j === 2) {
      break;
    }

    console.log(i, j);
  }
}
```

Here, `break` exits only the inner loop. The outer loop continues.

### **Using labeled break**

```javascript
outerLoop: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (i === 2 && j === 2) {
      break outerLoop;
    }

    console.log(i, j);
  }
}
```

Output:

```plaintext
1 1
1 2
1 3
2 1
```

The labeled break exits the entire outer loop.

### **Using labeled continue**

This is another useful feature that is often overlooked.

```javascript
outerLoop: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (j === 2) {
      continue outerLoop;
    }

    console.log(`i=${i}, j=${j}`);
  }
}
```

Output:

```plaintext
i=1, j=1
i=2, j=1
i=3, j=1
```

When `j === 2`, JavaScript skips the remaining inner loop and moves to the next iteration of the outer loop.

**Practical use case:** Searching nested product categories, hierarchical menus, or multidimensional data.

## **3.&#x20;**`break`**&#x20;and&#x20;**`continue`**&#x20;in array methods**

This is a common JavaScript interview question.

Array methods such as `forEach()`, `map()`, and `filter()` use callback functions.

You cannot directly use `break` or `continue` inside these callbacks to control the outer iteration.

### **3.1 Why does&#x20;**`return`**&#x20;work in&#x20;**`forEach()`**?**

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.forEach((number) => {
  if (number === 3) {
    return;
  }

  console.log(number);
});
```

Output:

```plaintext
1
2
4
5
```

The `return` exits only the current callback invocation. `forEach()` continues with the next element.

It behaves similarly to `continue`, but it does not terminate the entire `forEach()`.

### **3.2 How to stop early using&#x20;**`some()`

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.some((number) => {
  if (number === 3) {
    return true;
  }

  console.log(number);
  return false;
});
```

Output:

```plaintext
1
2
```

`some()` stops as soon as the callback returns `true`.

### **3.3 How to stop early using&#x20;**`every()`

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.every((number) => {
  if (number === 3) {
    return false;
  }

  console.log(number);
  return true;
});
```

Output:

```plaintext
1
2
```

`every()` stops as soon as the callback returns `false`.

### **3.4 Comparison**

| Method      | Skip current element        | Stop iteration early |
| ----------- | --------------------------- | -------------------- |
| `forEach()` | `return`                    | Not directly         |
| `map()`     | Conditional callback return | Not directly         |
| `filter()`  | Return `false` to exclude   | Not directly         |
| `some()`    | Return `false`              | Return `true`        |
| `every()`   | Return `true`               | Return `false`       |
| `for...of`  | `continue`                  | `break`              |

**Senior developer tip:** If you need precise control over iteration, use `for...of` rather than forcing an array method to behave like a traditional loop.

## **4.&#x20;**`break`**&#x20;and&#x20;**`continue`**&#x20;in&#x20;**`for`**,&#x20;**`while`**, and&#x20;**`do...while`

The syntax is the same, but the destination after `continue` is different.

This difference is especially important when manually updating an iterator such as `i++`.

### **4.1&#x20;**`continue`**&#x20;in a&#x20;**`for`**&#x20;loop**

```javascript
for (let i = 0; i < 5; i++) {
  if (i === 2) {
    continue;
  }

  console.log(i);
}
```

Output:

```plaintext
0
1
3
4
```

**What happens when&#x20;**`continue`**&#x20;executes?**

1. Remaining statements in the current iteration are skipped.
2. The update expression `i++` executes.
3. The condition is checked again.

This is why the loop does not get stuck at `i === 2`.

### **4.2&#x20;**`continue`**&#x20;in a&#x20;**`while`**&#x20;loop**

In a `while` loop, JavaScript jumps directly to the condition check.

Consider this incorrect example:

```javascript
let i = 0;

while (i < 5) {
  if (i === 2) {
    continue;
  }

  console.log(i);
  i++;
}
```

Infinite loop

Why?

When `i` becomes 2:

* The condition `i === 2` becomes true.
* `continue` executes.
* `i++` is skipped.
* Control returns to `while (i < 5)`.
* `i` is still 2.
* The same iteration repeats forever.

### **Correct approach 1: Update before continuing**

```javascript
let i = 0;

while (i < 5) {
  if (i === 2) {
    i++;
    continue;
  }

  console.log(i);
  i++;
}
```

Output:

```plaintext
0
1
3
4
```

### **Correct approach 2: Move the update before the condition**

```javascript
let i = 0;

while (i < 5) {
  const current = i++;

  if (current === 2) {
    continue;
  }

  console.log(current);
}
```

This is often easier to reason about because the iterator advances before any `continue` branch.

### **4.3&#x20;**`continue`**&#x20;in a&#x20;**`do...while`**&#x20;loop**

In a `do...while` loop, `continue` jumps to the condition at the bottom.

Incorrect example:

```javascript
let i = 0;

do {
  if (i === 2) {
    continue;
  }

  console.log(i);
  i++;
} while (i < 5);
```

This also creates an infinite loop when `i` reaches 2.

Correct example:

```javascript
let i = 0;

do {
  if (i === 2) {
    i++;
    continue;
  }

  console.log(i);
  i++;
} while (i < 5);
```

Output:

```plaintext
0
1
3
4
```

### **Execution comparison**

**Where does&#x20;**`continue`**&#x20;go?**

`for`**&#x20;loop**

Loop body

Update expression (`i++`)

Condition check

`while`**&#x20;loop**

Loop body

Condition check

`do...while`**&#x20;loop**

Loop body

Condition check at bottom

**Important correction to your notes:** `continue` does not automatically increment a variable in `while` or `do...while`. It only transfers control to the next condition check.

### **4.4 What happens with&#x20;**`break`**?**

`break` exits the loop immediately in all three loop types.

```javascript
let i = 0;

while (i < 5) {
  if (i === 2) {
    break;
  }

  console.log(i);
  i++;
}
```

Output:

```plaintext
0
1
```

The loop condition is not checked again after `break`.

## **5.&#x20;**`break`**&#x20;and&#x20;**`continue`**&#x20;in&#x20;**`for await...of`

Now let's move to asynchronous iteration.

`for await...of` consumes asynchronous iterables. It waits for each iteration's next value before executing the loop body.

### **5.1&#x20;**`continue`**&#x20;in&#x20;**`for await...of`

```javascript
async function processItems(asyncIterable) {
  for await (const item of asyncIterable) {
    if (item.skip) {
      continue;
    }

    console.log("Processing:", item);
  }
}
```

When `continue` executes:

1. The remaining body statements are skipped.
2. The loop requests the next item using the iterator's `next()` method.
3. It waits for the next result before continuing.

The iterator is not closed merely because `continue` was used.

### **5.2&#x20;**`break`**&#x20;in&#x20;**`for await...of`

```javascript
const customAsyncIterable = {
  [Symbol.asyncIterator]() {
    let count = 0;

    return {
      async next() {
        if (count < 5) {
          return {
            value: ++count,
            done: false
          };
        }

        return { done: true };
      },

      async return() {
        console.log("Cleanup executed");

        return { done: true };
      }
    };
  }
};

async function run() {
  for await (const value of customAsyncIterable) {
    console.log(value);

    if (value === 2) {
      break;
    }
  }
}

run();
```

Output:

```plaintext
1
2
Cleanup executed
```

### **What happens internally?**

When the loop exits early using `break`:

1. JavaScript stops requesting further values.
2. It invokes the iterator's `return()` method if one exists.
3. For an async iterator, it awaits the returned result.
4. The iterator can perform resource cleanup.

This mechanism is called **Iterator Closing**.

It is useful for resources such as:

* Database cursors.
* File streams.
* Network streams.
* Custom asynchronous data sources.

One important detail: `return()` is optional. If the iterator does not define it, there is no custom cleanup method to invoke.

Also, `break` does not automatically cancel an underlying network request or every asynchronous operation. Resource cancellation must be implemented by the iterator or its owner.

## **6.&#x20;**`break`**&#x20;and&#x20;**`continue`**&#x20;inside async generators**

An async generator is declared using `async function*`.

It can combine:

* Asynchronous operations using `await`.
* Value production using `yield`.
* Iteration control using `break` and `continue`.

### **6.1&#x20;**`continue`**&#x20;inside an async generator**

```javascript
async function* fetchPagesGenerator(totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    const data = await fetchPageData(page);

    if (data.isEmpty) {
      continue;
    }

    yield data;
  }
}
```

When a page is empty, the generator skips the `yield` and proceeds to the next page.

### **6.2&#x20;**`break`**&#x20;inside an async generator**

```javascript
async function* fetchPagesGenerator(totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    const data = await fetchPageData(page);

    if (data.hasError) {
      break;
    }

    yield data;
  }
}
```

When the internal loop encounters an error condition, `break` exits that loop.

After the generator finishes its remaining code, the generator completes with `done: true`.

**Important distinction:** `break` inside the generator exits its internal loop. It does not necessarily terminate the entire generator if more statements exist after that loop.

## **7. What happens when a consumer breaks an async generator?**

This is a particularly good senior-level interview question.

Consider:

```javascript
async function* generateData() {
  try {
    console.log("Resource opened");

    yield 1;
    yield 2;
    yield 3;
  } finally {
    console.log("Resource cleaned up");
  }
}

async function run() {
  for await (const value of generateData()) {
    console.log("Received:", value);

    if (value === 1) {
      break;
    }
  }
}

run();
```

Output:

```plaintext
Resource opened
Received: 1
Resource cleaned up
```

### **Why does&#x20;**`finally`**&#x20;execute?**

The execution sequence is:

1. The generator starts.
2. It prints `Resource opened`.
3. It yields the first value.
4. The consumer receives `1`.
5. The consumer executes `break`.
6. JavaScript calls the generator's `return()` method.
7. The generator is instructed to complete early.
8. Its `finally` block executes.
9. The generator finishes.

This allows generators to clean up resources when consumers stop reading early.

### **Important distinction**

There are two different situations:

| Situation                                      | Behavior                                                  |
| ---------------------------------------------- | --------------------------------------------------------- |
| `break` inside the generator's own loop        | Exits that internal loop                                  |
| `break` inside the consumer's `for await...of` | Calls the generator's `return()` method, allowing cleanup |

Also, `return()` on a suspended async generator can itself return a Promise. The `for await...of` loop waits for iterator cleanup to complete before finishing its own early exit.

## **8. Advanced concept:&#x20;**`return()`**&#x20;and&#x20;**`throw()`**&#x20;in generators**

JavaScript generators expose three important methods:

| Method          | Purpose                                                       |
| --------------- | ------------------------------------------------------------- |
| `next()`        | Resume generator execution and request the next value.        |
| `return(value)` | Request that the generator complete.                          |
| `throw(error)`  | Inject an error into the generator at its suspended position. |

These methods also exist on async generators, with Promise-based results.

Example:

```javascript
async function* generateNumbers() {
  try {
    yield 1;
    yield 2;
    yield 3;
  } finally {
    console.log("Cleanup executed");
  }
}

async function run() {
  const generator = generateNumbers();

  console.log(await generator.next());
  console.log(await generator.next());

  console.log(await generator.return("Finished"));
}

run();
```

Output:

```javascript
{ value: 1, done: false }
{ value: 2, done: false }
Cleanup executed
{ value: "Finished", done: true }
```

Notice that calling `return()` causes the generator's `finally` block to execute.

This is the same underlying cleanup mechanism used when a consumer breaks out of a `for await...of` loop.

## **9. Complete comparison table**

| Feature                | `for`                              | `while`            | `do...while`            | `for await...of`               |
| ---------------------- | ---------------------------------- | ------------------ | ----------------------- | ------------------------------ |
| `break`                | Exits loop                         | Exits loop         | Exits loop              | Exits loop and closes iterator |
| `continue`             | Runs update, then checks condition | Checks condition   | Checks bottom condition | Requests next iterator value   |
| Minimum executions     | Zero                               | Zero               | One                     | Zero                           |
| Asynchronous iteration | No, not inherently                 | No, not inherently | No, not inherently      | Yes                            |
| Common pitfall         | Incorrect update logic             | Missing increment  | Missing increment       | Forgetting iterator cleanup    |

### **Important rules to remember**

1. `break` terminates a loop.
2. `continue` skips the current iteration.
3. `return` terminates the surrounding function.
4. Labeled `break` can exit nested loops.
5. `forEach()` cannot be stopped using `break`.
6. `for` automatically executes its update expression after `continue`.
7. `while` and `do...while` require careful manual iterator updates.
8. `for await...of` performs iterator closing when exiting early.
9. Async generators can use `try...finally` for cleanup.

## **10. Senior JavaScript interview questions**

These questions test whether you understand actual execution behavior rather than just syntax.

**Advanced loops quiz**

8/8 answered

**1. What happens when break executes inside a nested loop without a label?**

Both loops terminate

Only the innermost loop terminates

The outer loop terminates

The function terminates

Correct

\
**Only the innermost loop terminates**

An unlabeled break exits only the nearest enclosing loop or switch.

**2. What happens when continue executes in a for loop?**

The loop terminates

The update expression executes before the next condition check

The function returns

The loop restarts from initialization

Correct

\
**The update expression executes before the next condition check**

The for-loop update expression executes after continue, then the condition is evaluated.

**3. Why can continue cause an infinite loop in a while loop?**

It always skips the condition

It skips an increment placed after continue

It restarts the function

It disables break

Incorrect

\
**It skips an increment placed after continue**

If the iterator is not updated before continue, the condition may remain true forever.

**4. What does return inside a forEach callback do?**

Stops the entire forEach

Stops the outer function

Exits only the current callback invocation

Skips all remaining array elements

Correct

\
**Exits only the current callback invocation**

The callback returns, but forEach continues with the next element.

**5. Which array method is suitable for stopping when a matching element is found?**

map()

forEach()

some()

filter()

Incorrect

\
**some()**

some() stops when its callback returns true.

**6. What happens when a consumer uses break inside for await...of?**

The iterator's return() is called if available

The iterator's next() is called forever

The generator restarts

All outstanding network requests are automatically cancelled

Incorrect

\
**The iterator's return() is called if available**

Early loop exit performs iterator closing by calling return() when available. It does not automatically cancel unrelated operations.

**7. What happens to finally when a consumer breaks from an async generator?**

It never executes

It executes through generator completion

It executes only if an error occurs

It executes after the next generator call

Correct

\
**It executes through generator completion**

The consumer's early exit invokes the generator's return(), which allows finally to run.

**8. What does break inside an async generator's internal for loop do?**

Always terminates the entire application

Terminates only the nearest enclosing loop

Calls the consumer's return() method

Restarts the generator

Correct

\
**Terminates only the nearest enclosing loop**

An ordinary break exits its nearest enclosing loop. The generator may continue with statements after that loop.

# **5 / 8 correct**

Try again

## **11. Practical coding exercises**

Try implementing these without looking at the solutions.

| No. | Exercise                                                                   | Expected concept |
| --- | -------------------------------------------------------------------------- | ---------------- |
| 1   | Find the first matching user in an array and stop searching.               | `break`          |
| 2   | Print only even numbers from 1 to 20.                                      | `continue`       |
| 3   | Find an element inside a nested array and exit both loops.                 | Labeled `break`  |
| 4   | Find the first product with stock greater than zero using an array method. | `find()`         |
| 5   | Process an array until a specific value is encountered.                    | `some()`         |
| 6   | Consume an async generator and stop after receiving three values.          | `for await...of` |
| 7   | Ensure cleanup executes when an async generator consumer exits early.      | `try...finally`  |

**My recommendation:** Pay special attention to the difference between loop control statements and array callback methods. For senior React/JavaScript interviews, also understand async iterator cleanup because it demonstrates knowledge of generators, Promises, and resource management together.
