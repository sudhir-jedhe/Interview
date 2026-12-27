***generate-values-repeatedly.md***

// Repeating a single value
// To create a generator that repeats a single value indefinitely, you can use a non-terminating while loop, that will yield a value every time Generator.prototype.next() is called. You can also use the return value of the yield statement to update the returned value if the passed value is not undefined.

### Explanation of the Provided Code

The code showcases different generator implementations for repeating values or arrays, and cycling through them indefinitely, with the added capability to dynamically modify the behavior using inputs.

---

### **1. Repeating a Single Value**

The generator `repeatGenerator` repeats a single value indefinitely but allows the value to be updated dynamically when a new value is passed to `next()`.

#### Key Features

- **Infinite Loop:** The `while (true)` ensures the generator never terminates.
- **Dynamic Updates:** The value can be updated by passing a new value to `next()`.

#### Code

```javascript
const repeatGenerator = function* (val) {
  let v = val;
  while (true) {
    let newV = yield v; // Yield the current value and capture the input from next()
    if (newV !== undefined) v = newV; // Update the value if a new one is passed
  }
};

const repeater = repeatGenerator(5);

console.log(repeater.next().value); // 5
console.log(repeater.next().value); // 5
console.log(repeater.next(4).value); // 4
console.log(repeater.next().value); // 4
```

---

### **2. Repeating an Array of Values**

The `cycleGenerator` cycles through an array of values indefinitely using the modulo operator `%` to wrap around the array indices.

#### Key Features

- **Array Cycling:** Loops over the array indefinitely.
- **Index Modulo:** Ensures the index wraps around the array length.

#### Code

```javascript
const cycleGenerator = function* (arr) {
  let i = 0;
  while (true) {
    yield arr[i % arr.length]; // Yield the value at the current index
    i++; // Increment the index
  }
};

const binaryCycle = cycleGenerator([0, 1]);

console.log(binaryCycle.next().value); // 0
console.log(binaryCycle.next().value); // 1
console.log(binaryCycle.next().value); // 0
console.log(binaryCycle.next().value); // 1
```

---

### **3. Dynamic Cycling with Input-Controlled Jumps**

The enhanced `cycleGenerator` implementation allows jumping through an array based on input values, starting from a specified index.

#### Key Features

- **Dynamic Jumps:** The jump value is controlled via input to `next()`.
- **Safe Index Handling:** Wraps around the array using modulo and ensures positive indices using an additional adjustment.

#### Code

```javascript
function* cycleGenerator(arr, startIndex) {
  const n = arr.length;
  while (true) {
    const jump = yield arr[startIndex]; // Yield the current value
    startIndex = (((startIndex + jump) % n) + n) % n; // Safely calculate the next index
  }
}

// Example usage:
const gen = cycleGenerator([1, 2, 3, 4, 5], 0);

console.log(gen.next().value);  // 1
console.log(gen.next(1).value); // 2
console.log(gen.next(2).value); // 4
console.log(gen.next(6).value); // 5
```

#### How It Works

1. The `jump` value determines how far to move in the array.
2. The modulo operation ensures the index wraps correctly.
3. Adding the array length (`+n`) ensures positive results for negative jumps.

---

### **Comparison of Generators**

| Feature                  | `repeatGenerator` | `cycleGenerator` | Advanced `cycleGenerator` |
| ------------------------ | ----------------- | ---------------- | ------------------------- |
| **Repeats Single Value** | ✅                 | ❌                | ❌                         |
| **Cycles Array**         | ❌                 | ✅                | ✅                         |
| **Dynamic Updates**      | ✅ (via `next()`)  | ❌                | ✅ (via `next()`)          |
| **Jump Control**         | ❌                 | ❌                | ✅                         |

---

### **Use Cases**

1. **`repeatGenerator`:** Ideal for scenarios requiring repeated fixed or adjustable values (e.g., generating constant padding values).
2. **Basic `cycleGenerator`:** Useful for round-robin scheduling or endless data streaming.
3. **Advanced `cycleGenerator`:** Suitable for more dynamic applications like traversing arrays with variable step sizes or interactive loops.

******************

# **JavaScript Generator: Generate Values Repeatedly**

This example demonstrates three important generator concepts:

1. Repeating a single value indefinitely.
2. Cycling through an array indefinitely.
3. Dynamically controlling the next value using `generator.next(input)`.

The most important concept is understanding how `yield`**&#x20;returns a value and receives a value back from the next&#x20;**`next()`**&#x20;call.**

## **1. Repeat a single value indefinitely**

### **Implementation**

```javascript
function* repeatGenerator(val) {
  let currentValue = val;

  while (true) {
    const newValue = yield currentValue;

    if (newValue !== undefined) {
      currentValue = newValue;
    }
  }
}
```

### **Usage**

```javascript
const repeater = repeatGenerator(5);

console.log(repeater.next());    // { value: 5, done: false }
console.log(repeater.next());    // { value: 5, done: false }
console.log(repeater.next(4));   // { value: 4, done: false }
console.log(repeater.next());    // { value: 4, done: false }
console.log(repeater.next(10));  // { value: 10, done: false }
```

### **How does it work?**

The important statement is:

```javascript
const newValue = yield currentValue;
```

It performs two operations:

- Sends `currentValue` to the caller.
- Receives the argument passed into the next `next()` call.

Let's understand the execution:

| Operation   | Input to `next()` | Yielded value | Updated value |
| ----------- | ----------------- | ------------- | ------------- |
| First call  | No input          | 5             | 5             |
| Second call | No input          | 5             | 5             |
| Third call  | 4                 | 5             | 4             |
| Fourth call | No input          | 4             | 4             |
| Fifth call  | 10                | 4             | 10            |
| Sixth call  | No input          | 10            | 10            |

**Important interview concept:** The first `next()` call starts the generator and executes until the first `yield`. Any argument passed to the first `next()` is ignored because there is no suspended `yield` expression to receive it.

For example:

```javascript
const gen = repeatGenerator(5);

console.log(gen.next(100).value); // 5
console.log(gen.next(200).value); // 200
```

The first input `100` is ignored. The second input updates the value to `200`.

### **Important edge case:&#x20;**`undefined`

Your implementation uses:

```javascript
if (newValue !== undefined)
```

Therefore, you cannot explicitly update the repeated value to `undefined`.

If `undefined` should also be a valid update, use a separate sentinel or an input object:

```javascript
function* repeatGenerator(val) {
  let currentValue = val;

  while (true) {
    const input = yield currentValue;

    if (input && input.update === true) {
      currentValue = input.value;
    }
  }
}

const gen = repeatGenerator(5);

console.log(gen.next().value); // 5
console.log(gen.next({ update: true, value: undefined }).value);
// undefined
```

## **2. Cycle through an array indefinitely**

### **Implementation**

```javascript
function* cycleGenerator(arr) {
  let index = 0;

  while (true) {
    yield arr[index % arr.length];
    index++;
  }
}
```

### **Usage**

```javascript
const binaryCycle = cycleGenerator([0, 1]);

console.log(binaryCycle.next().value); // 0
console.log(binaryCycle.next().value); // 1
console.log(binaryCycle.next().value); // 0
console.log(binaryCycle.next().value); // 1
console.log(binaryCycle.next().value); // 0
```

### **How does the modulo operator work?**

The expression:

```javascript
index % arr.length
```

keeps the index within the array boundaries.

For `[0, 1, 2]`:

| Index | Calculation | Array index | Value |
| ----- | ----------- | ----------- | ----- |
| 0     | 0 % 3       | 0           | 0     |
| 1     | 1 % 3       | 1           | 1     |
| 2     | 2 % 3       | 2           | 2     |
| 3     | 3 % 3       | 0           | 0     |
| 4     | 4 % 3       | 1           | 1     |
| 5     | 5 % 3       | 2           | 2     |

This produces:

```plaintext
0 → 1 → 2 → 0 → 1 → 2 → ...
```

### **Important edge case: Empty array**

The original implementation doesn't handle an empty array.

When `arr.length === 0`, the expression `index % arr.length` evaluates to `NaN`, and the yielded value becomes `undefined`.

A safer implementation:

```javascript
function* cycleGenerator(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }

  if (arr.length === 0) {
    throw new RangeError("Array cannot be empty");
  }

  let index = 0;

  while (true) {
    yield arr[index % arr.length];
    index++;
  }
}
```

## **3. Dynamic cycling with input-controlled jumps**

This is the most interesting implementation because it combines:

- Generators.
- Modulo arithmetic.
- Dynamic input through `next()`.
- State management.
- Circular array traversal.

### **Implementation**

```javascript
function* cycleGenerator(arr, startIndex = 0) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new TypeError("Expected a non-empty array");
  }

  const length = arr.length;

  let index = ((startIndex % length) + length) % length;

  while (true) {
    const jump = yield arr[index];

    index = ((index + jump) % length + length) % length;
  }
}
```

### **Usage**

```javascript
const gen = cycleGenerator([1, 2, 3, 4, 5], 0);

console.log(gen.next().value);  // 1
console.log(gen.next(1).value); // 2
console.log(gen.next(2).value); // 4
console.log(gen.next(6).value); // 5
```

### **Step-by-step execution**

Array:

```javascript
[1, 2, 3, 4, 5]
```

Initial index: `0`

| Call      | Jump input | Current index | Yielded value | Next index |
| --------- | ---------- | ------------- | ------------- | ---------- |
| `next()`  | —          | 0             | 1             | 0          |
| `next(1)` | 1          | 0             | 1             | 1          |
| `next(2)` | 2          | 1             | 2             | 3          |
| `next(6)` | 6          | 3             | 4             | 4          |
| `next(1)` | 1          | 4             | 5             | 0          |

Notice something important: the example output in your original notes has a subtle timing mistake.

The actual output of the supplied implementation is:

```javascript
const gen = cycleGenerator([1, 2, 3, 4, 5], 0);

console.log(gen.next().value);  // 1
console.log(gen.next(1).value); // 2
console.log(gen.next(2).value); // 4
console.log(gen.next(6).value); // 5
```

The table's `jump` input is received after the previously yielded value. It determines the index for the next yielded value.

### **Why use this formula?**

```javascript
index = ((index + jump) % length + length) % length;
```

JavaScript's `%` operator is remainder, not mathematical modulo. Negative numbers can produce negative results.

Example:

```javascript
console.log(-1 % 5); // -1
```

But valid array indexes must be non-negative.

Therefore:

```javascript
((index + jump) % length + length) % length
```

normalizes the index into the range `0` through `length - 1`.

For example:

```javascript
const index = 0;
const jump = -1;
const length = 5;

const nextIndex = ((index + jump) % length + length) % length;

console.log(nextIndex); // 4
```

This moves backwards from the first element to the last.

## **4. Real-world applications**

### **A. Round-robin task scheduling**

Assign tasks to workers in sequence.

```javascript
function* roundRobin(workers) {
  let index = 0;

  while (true) {
    yield workers[index % workers.length];
    index++;
  }
}

const scheduler = roundRobin(["Worker A", "Worker B", "Worker C"]);

console.log(scheduler.next().value); // Worker A
console.log(scheduler.next().value); // Worker B
console.log(scheduler.next().value); // Worker C
console.log(scheduler.next().value); // Worker A
```

Useful for:

- Load distribution.
- Worker selection.
- Rotating responsibilities.
- Basic round-robin scheduling.

In production, real load balancing would also consider worker health and capacity.

### **B. Rotating UI themes**

```javascript
function* themeGenerator(themes) {
  let index = 0;

  while (true) {
    yield themes[index % themes.length];
    index++;
  }
}

const themes = themeGenerator(["light", "dark", "system"]);

console.log(themes.next().value); // light
console.log(themes.next().value); // dark
console.log(themes.next().value); // system
console.log(themes.next().value); // light
```

Useful for theme rotation, carousel slides, and rotating banners.

### **C. Retry intervals**

A generator can provide retry delays in a repeating or progressively changing sequence.

```javascript
function* retryDelays() {
  const delays = [1000, 2000, 5000, 10000];
  let index = 0;

  while (true) {
    yield delays[Math.min(index, delays.length - 1)];
    index++;
  }
}

const retry = retryDelays();

console.log(retry.next().value); // 1000
console.log(retry.next().value); // 2000
console.log(retry.next().value); // 5000
console.log(retry.next().value); // 10000
console.log(retry.next().value); // 10000
```

This is a useful building block for retry policies. Production retry systems should additionally use maximum attempts, jitter, cancellation, and error classification.

## **5. Comparison of the three generators**

| Feature                 | Repeat generator | Basic cycle | Dynamic cycle |
| ----------------------- | ---------------- | ----------- | ------------- |
| Repeats one value       | Yes              | No          | No            |
| Iterates an array       | No               | Yes         | Yes           |
| Infinite iteration      | Yes              | Yes         | Yes           |
| Accepts `next()` input  | Yes              | No          | Yes           |
| Updates current value   | Yes              | No          | Changes index |
| Supports backward jumps | No               | No          | Yes           |

## **6. Important senior-level interview questions**

**Q1. What is the difference between&#x20;**`yield value`**&#x20;and&#x20;**`return value`**?**

- `yield` pauses the generator and returns `{ value, done: false }`.
- `return` terminates the generator and returns `{ value, done: true }`.

**Q2. Does&#x20;**`yield`**&#x20;receive input from&#x20;**`next()`**?**

Yes. The expression `yield value` evaluates to the argument passed into the next `next()` call.

**Q3. Can a generator run forever?**

Yes. A `while (true)` loop can generate an infinite sequence. It executes lazily, one step at a time, whenever `next()` is called.

**Q4. Does a generator store all generated values?**

No. It maintains its execution state and produces values on demand.

**Q5. What happens if&#x20;**`next()`**&#x20;receives a negative number in the dynamic cycle?**

The generator moves backwards through the array, provided the index is normalized using the modulo formula.

**Q6. Can multiple calls to&#x20;**`next()`**&#x20;execute the generator simultaneously?**

No. A generator is resumed synchronously by each `next()` call. Its execution pauses at each `yield`.

## **7. Complexity analysis**

Let `n` be the array length.

| Operation               | Time complexity | Additional space |
| ----------------------- | --------------- | ---------------- |
| Repeat generator        | O(1) per value  | O(1)             |
| Basic cycle generator   | O(1) per value  | O(1)             |
| Dynamic cycle generator | O(1) per value  | O(1)             |

These generators do not create a new array for every iteration. They maintain only their current state.

## **Final interview takeaway**

The key concept is that generators are lazy state machines.

- `yield` produces a value and pauses execution.
- `next()` resumes execution.
- The argument to `next()` becomes the result of the previous `yield` expression.
- `while (true)` allows infinite sequences.
- Modulo arithmetic enables circular traversal.
- Generator state is preserved between calls.

**Senior interview tip:** Be ready to explain why the first `next()` argument is ignored, why negative modulo needs normalization, and how to handle empty arrays and `undefined` as a legitimate update value.

These are four important JavaScript interview concepts related to generators, `next()`, modulo arithmetic, and input validation. Let's understand each with execution examples.

## **1. Why is the first&#x20;**`next()`**&#x20;argument ignored?**

A generator function does not execute immediately when called. It starts executing only when its first `next()` method is called.

Consider:

```javascript
function* repeatGenerator(value) {
  while (true) {
    const newValue = yield value;

    if (newValue !== undefined) {
      value = newValue;
    }
  }
}

const gen = repeatGenerator(5);

console.log(gen.next(100));
console.log(gen.next(200));
console.log(gen.next(300));
```

**Output:**

```javascript
{ value: 5, done: false }
{ value: 200, done: false }
{ value: 300, done: false }
```

Why is `100` ignored?

Understand the execution sequence:

**Step 1: Create the generator**

```javascript
const gen = repeatGenerator(5);
```

At this point, the generator function has not executed.

Its execution is suspended at the beginning.

**Step 2: First&#x20;**`next(100)`

```javascript
gen.next(100);
```

JavaScript starts executing the generator.

It reaches:

```javascript
const newValue = yield value;
```

The generator yields `5` and pauses.

There was no previously suspended `yield` expression to receive `100`.

Therefore, `100` is ignored.

**Step 3: Second&#x20;**`next(200)`

```javascript
gen.next(200);
```

Execution resumes immediately after the previous `yield`.

Now `200` becomes the result of the `yield` expression:

```javascript
const newValue = 200;
```

The generator updates its value to `200`.

**Execution flow:**

**First call:&#x20;**`next(100)`

Generator starts → yields `5` → input `100` ignored.

**Second call:&#x20;**`next(200)`

Resumes after `yield` → receives `200` → updates value.

**Third call:&#x20;**`next(300)`

Resumes after next `yield` → receives `300` → updates value.

**Interview answer:** The first `next()` starts generator execution. Since no `yield` expression has been reached and suspended yet, its argument has nowhere to be assigned. Subsequent `next()` arguments become the results of the previous suspended `yield` expressions.

## **2. Why does negative modulo need normalization?**

In JavaScript, `%` is the remainder operator, not mathematical modulo.

Consider:

```javascript
console.log(5 % 3);   // 2
console.log(-5 % 3);  // -2
console.log(5 % -3);  // 2
```

Notice that a negative dividend can produce a negative result.

### **Real-world problem: Circular array navigation**

Consider:

```javascript
const arr = [10, 20, 30, 40, 50];

let index = 0;
let jump = -1;

const nextIndex = (index + jump) % arr.length;

console.log(nextIndex); // -1
console.log(arr[nextIndex]); // undefined
```

Why?

Because valid array indexes are:

```plaintext
0, 1, 2, 3, 4
```

But our calculated index is `-1`.

We actually want backward navigation from the first element to the last element.

### **Correct solution**

```javascript
const nextIndex =
  ((index + jump) % arr.length + arr.length) % arr.length;

console.log(nextIndex); // 4
console.log(arr[nextIndex]); // 50
```

### **Understand the formula**

```javascript
((index + jump) % length + length) % length
```

Let's calculate:

| Step | Calculation    | Result |
| ---- | -------------- | ------ |
| 1    | `index + jump` | -1     |
| 2    | `-1 % 5`       | -1     |
| 3    | `-1 + 5`       | 4      |
| 4    | `4 % 5`        | 4      |

The final index is `4`.

### **Create a reusable function**

```javascript
function normalizeIndex(index, length) {
  if (!Number.isInteger(length) || length <= 0) {
    throw new RangeError("Length must be a positive integer");
  }

  if (!Number.isFinite(index) || !Number.isInteger(index)) {
    throw new TypeError("Index must be a finite integer");
  }

  return ((index % length) + length) % length;
}

console.log(normalizeIndex(-1, 5));  // 4
console.log(normalizeIndex(-6, 5));  // 4
console.log(normalizeIndex(6, 5));   // 1
console.log(normalizeIndex(10, 5));  // 0
```

**Interview answer:** JavaScript `%` preserves the sign of the dividend. For circular array traversal, we normalize the result into the valid range `[0, length - 1]` using `((index % length) + length) % length`.

## **3. How should we handle empty arrays?**

Consider this generator:

```javascript
function* cycleGenerator(arr) {
  let index = 0;

  while (true) {
    yield arr[index % arr.length];
    index++;
  }
}
```

What happens when we pass an empty array?

```javascript
const gen = cycleGenerator([]);

console.log(gen.next());
```

The calculation becomes:

```javascript
0 % 0; // NaN
```

Then:

```javascript
arr[NaN]; // undefined
```

The generator continues indefinitely, yielding `undefined`.

This is usually not the intended behavior.

### **Correct implementation**

```javascript
function* cycleGenerator(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }

  if (arr.length === 0) {
    throw new RangeError("Cannot cycle through an empty array");
  }

  let index = 0;

  while (true) {
    yield arr[index % arr.length];
    index++;
  }
}

const gen = cycleGenerator([10, 20, 30]);

console.log(gen.next().value); // 10
console.log(gen.next().value); // 20
console.log(gen.next().value); // 30
console.log(gen.next().value); // 10
```

### **Why use two different errors?**

| Error        | When to use                                                         |
| ------------ | ------------------------------------------------------------------- |
| `TypeError`  | Input has an incorrect type                                         |
| `RangeError` | Input type is correct, but its value is outside the supported range |

An empty array is an array, but it is not a valid input for this particular cycling operation.

**Senior-level consideration:** Validation inside a generator function executes when the generator is first resumed with `next()`, not when the generator object is created.

For example:

```javascript
const gen = cycleGenerator(null); // No error yet

gen.next(); // TypeError thrown here
```

If you need validation immediately when calling the function, use a normal function that validates and returns an inner generator:

```javascript
function cycleGenerator(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new TypeError("Expected a non-empty array");
  }

  return (function* () {
    let index = 0;

    while (true) {
      yield arr[index % arr.length];
      index++;
    }
  })();
}

const gen = cycleGenerator([]);
```

Here the error occurs immediately at `cycleGenerator([])`.

## **4. How to handle&#x20;**`undefined`**&#x20;as a legitimate update value?**

Consider the original implementation:

```javascript
function* repeatGenerator(value) {
  while (true) {
    const newValue = yield value;

    if (newValue !== undefined) {
      value = newValue;
    }
  }
}
```

Problem:

We use `undefined` to mean "don't update the value."

But what if the caller actually wants to update the value to `undefined`?

```javascript
const gen = repeatGenerator(5);

console.log(gen.next().value);        // 5
console.log(gen.next(undefined).value); // 5
```

The value remains `5`.

This is an ambiguity between:

- No update requested.
- Update requested with `undefined`.

### **Solution 1: Use an object to indicate an update**

This is a clean approach for interview implementations.

```javascript
function* repeatGenerator(value) {
  while (true) {
    const input = yield value;

    if (input?.update === true) {
      value = input.value;
    }
  }
}

const gen = repeatGenerator(5);

console.log(gen.next().value); 
// 5

console.log(gen.next({ update: true, value: 10 }).value);
// 10

console.log(gen.next({ update: true, value: undefined }).value);
// undefined

console.log(gen.next().value);
// undefined
```

Now we can distinguish between an update and no update.

| Input                                  | Behavior            |
| -------------------------------------- | ------------------- |
| `next()`                               | Keep existing value |
| `next({update:true, value:10})`        | Update to 10        |
| `next({update:true, value:undefined})` | Update to undefined |
| `next({update:false})`                 | Keep existing value |

### **Solution 2: Use a unique Symbol as a sentinel**

Another approach is to define a special value representing "no update."

```javascript
const NO_UPDATE = Symbol("NO_UPDATE");

function* repeatGenerator(value) {
  while (true) {
    const newValue = yield value;

    if (newValue !== NO_UPDATE) {
      value = newValue;
    }
  }
}

const gen = repeatGenerator(5);

console.log(gen.next().value);             // 5
console.log(gen.next(undefined).value);    // undefined
console.log(gen.next(NO_UPDATE).value);    // undefined
console.log(gen.next(100).value);          // 100
```

Here, `undefined` is a valid update, and `NO_UPDATE` means retain the current value.

One detail: calling `next()` without an argument produces `undefined`, so this implementation treats that as an update to `undefined`. The caller must explicitly pass `NO_UPDATE` to retain the value.

### **Which approach should you choose?**

| Approach                 | Advantage             | Limitation                             |
| ------------------------ | --------------------- | -------------------------------------- |
| Object `{update, value}` | Explicit and readable | Requires an object input               |
| Unique Symbol            | Simple sentinel       | Caller must know and pass the sentinel |

I recommend the object approach when designing a public API because the intent is explicit.

## **5. Combined interview exercise**

Let's combine these concepts into one robust dynamic cycling generator.

Requirements:

- Accept a non-empty array.
- Support a starting index.
- Support positive and negative jumps.
- Allow `undefined` as a valid array value.
- Accept jumps through `next()`.
- Keep the current index if no jump is requested.

### **Final implementation**

```javascript
function cycleGenerator(arr, startIndex = 0) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new TypeError("Expected a non-empty array");
  }

  if (!Number.isInteger(startIndex)) {
    throw new TypeError("Start index must be an integer");
  }

  const length = arr.length;

  const normalize = (index) =>
    ((index % length) + length) % length;

  return (function* () {
    let index = normalize(startIndex);

    while (true) {
      const input = yield arr[index];

      if (input?.jump !== undefined) {
        if (!Number.isInteger(input.jump)) {
          throw new TypeError("Jump must be an integer");
        }

        index = normalize(index + input.jump);
      }
    }
  })();
}
```

### **Usage**

```javascript
const gen = cycleGenerator([10, 20, undefined, 40, 50], 0);

console.log(gen.next().value); 
// 10

console.log(gen.next({ jump: 1 }).value); 
// 20

console.log(gen.next({ jump: 1 }).value); 
// undefined

console.log(gen.next({ jump: -1 }).value); 
// 20

console.log(gen.next({ jump: -2 }).value); 
// 50
```

Notice that `undefined` is a legitimate array value. It does not mean that the generator has finished. The generator is still running because `done` remains `false`.

## **6. Quick interview revision**

| Concept              | Key takeaway                                              |
| -------------------- | --------------------------------------------------------- |
| First `next()`       | Starts generator; its argument is ignored                 |
| Subsequent `next()`  | Argument becomes the previous `yield` expression's result |
| Negative modulo      | Can produce negative indexes                              |
| Normalization        | `((index % length) + length) % length`                    |
| Empty array          | Validate before using modulo                              |
| Undefined update     | Use an explicit update indicator or sentinel              |
| Generator validation | Runs on first `next()`                                    |
| Immediate validation | Use a normal wrapper function                             |

**One senior-level point to remember:** `undefined` as a yielded value does not mean the generator is finished. Always check the `done` property to determine whether iteration has completed.

```javascript
const result = gen.next();

if (!result.done) {
  console.log("Generated value:", result.value);
} else {
  console.log("Generator completed");
}
```

This distinction is particularly important when building custom iterators, lazy data pipelines, pagination systems, and streaming utilities.
