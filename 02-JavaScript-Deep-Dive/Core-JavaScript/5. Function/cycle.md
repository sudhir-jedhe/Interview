***cycle.md***

You have provided two similar implementations of a function that cycles through one or more values each time it is called. Let's break down each implementation to understand how they work and point out any notable differences.

### 1. **First Implementation:**

```javascript
export default function cycle(...values) {
  let index = 0;

  return () => {
    const currentValue = values[index];
    index = (index + 1) % values.length;
    return currentValue;
  };
}
```

**Explanation:**

- **`index = 0`**: The `index` starts at 0, meaning the cycle will begin from the first value in the `values` array.
- **Return function**: The function returned will return the value at the current `index`, then increment the `index` to the next value, cycling back to the beginning once the end is reached (`index = (index + 1) % values.length`).
- **Behavior**: When you call the returned function, it returns the next value in the cycle. Once it reaches the end, it will restart from the first value.

**Example Usage:**

```javascript
const helloFn = cycle('hello');
console.log(helloFn()); // "hello"
console.log(helloFn()); // "hello"
```

Here, the function will always return `'hello'` since only one value is provided. However, the logic can handle multiple values as well:

```javascript
const onOffFn = cycle('on', 'off');
console.log(onOffFn()); // "on"
console.log(onOffFn()); // "off"
console.log(onOffFn()); // "on"
```

### 2. **Second Implementation (with TypeScript)**

```typescript
export default function cycle<T>(...values: Array<T>): () => T {
  let index = -1;

  return () => {
    index = (index + 1) % values.length;
    return values[index];
  };
}
```

**Explanation:**

- **`index = -1`**: The `index` starts at `-1`, so the first call to the returned function will increment `index` to `0`, returning the first value.
- **TypeScript**: The function is generic, meaning it can work with any type `T`. It accepts an arbitrary number of values and returns a function that always returns one of the values of the provided list.
- **Return function**: The returned function increments the `index` and uses the modulo operator to ensure the index wraps around when it exceeds the length of the `values` array.

**Example Usage:**

```typescript
const helloFn = cycle('hello');
console.log(helloFn()); // "hello"
console.log(helloFn()); // "hello"

const onOffFn = cycle('on', 'off');
console.log(onOffFn()); // "on"
console.log(onOffFn()); // "off"
console.log(onOffFn()); // "on"
```

### Key Differences

1. **Initialization of `index`:**
   - In the first implementation, the index starts at `0`, so the first value is returned immediately.
   - In the second implementation, the index starts at `-1`, and the first call increments it to `0`, so the first value is returned only after the first call.

2. **TypeScript Support:**
   - The second implementation is written in TypeScript, which allows for type safety by specifying that the function can handle values of any type `T`.

3. **Flexibility and Reusability:**
   - Both implementations work similarly, but the second implementation is more flexible because it supports any type of values, as it uses TypeScript's generic functionality (`<T>`).

### Summary

- Both functions implement a cyclic behavior, returning values one by one from a given list and wrapping around when the end is reached.
- The first version is simple JavaScript, while the second one is a more flexible and type-safe TypeScript version.
- The main difference is the initial value of `index` and the use of TypeScript in the second example.

Both implementations are efficient, but if you're working in TypeScript, the second version is preferable for type safety and flexibility.

********************

# **JavaScript&#x20;**`cycle()`**&#x20;Function – Explanation, Comparison and Interview Preparation**

The `cycle()` function returns a new function that produces values one by one. When it reaches the last value, it starts again from the beginning.

This is a good JavaScript interview problem because it tests:

- Closures
- Rest parameters
- Array indexing
- Modulo operator (`%`)
- State management
- TypeScript generics
- Edge-case handling

## **1. Understand the requirement**

Suppose we want to cycle through three values:

```javascript
const nextColor = cycle("red", "green", "blue");

console.log(nextColor()); // red
console.log(nextColor()); // green
console.log(nextColor()); // blue
console.log(nextColor()); // red
console.log(nextColor()); // green
console.log(nextColor()); // blue
```

The function should remember which value was returned previously.

This is where closures become useful.

## **2. Approach 1 – JavaScript implementation**

```javascript
function cycle(...values) {
  let index = 0;

  return function () {
    const currentValue = values[index];

    index = (index + 1) % values.length;

    return currentValue;
  };
}
```

### **Step-by-step explanation**

**Step 1: Rest parameters**

```javascript
function cycle(...values)
```

The rest parameter collects all supplied arguments into an array.

For example:

```javascript
cycle("red", "green", "blue");
```

Internally:

```javascript
values = ["red", "green", "blue"];
```

**Step 2: Initialize the index**

```javascript
let index = 0;
```

The index starts at zero because JavaScript arrays are zero-indexed.

**Array positions**

**0**

red

**1**\
green

**2**\
blue

**Step 3: Return an inner function**

```javascript
return function () {
  // ...
};
```

This inner function remembers both `values` and `index` through a closure.

Every time we call it, it accesses the current index.

**Step 4: Get the current value**

```javascript
const currentValue = values[index];
```

If `index` is `0`, it returns `"red"`.

**Step 5: Move to the next index**

```javascript
index = (index + 1) % values.length;
```

This is the most important expression.

The modulo operator ensures that the index returns to zero after reaching the last array position.

For example:

```javascript
index = (2 + 1) % 3;

console.log(index); // 0
```

## **3. Dry run – Understand modulo**

Consider:

```javascript
const next = cycle("A", "B", "C");
```

| Call | Current index | Returned value | Next index |
| ---- | ------------- | -------------- | ---------- |
| 1    | 0             | A              | 1          |
| 2    | 1             | B              | 2          |
| 3    | 2             | C              | 0          |
| 4    | 0             | A              | 1          |
| 5    | 1             | B              | 2          |
| 6    | 2             | C              | 0          |

**Visualize the cycle**

1. Return A
2. Return B
3. Return C
4. Return A again

The index wraps from 2 back to 0.

## **4. Approach 2 – TypeScript implementation**

```typescript
function cycle<T>(...values: T[]): () => T {
  let index = -1;

  return () => {
    index = (index + 1) % values.length;

    return values[index];
  };
}
```

### **Why initialize index to -1?**

Because this implementation increments the index before reading the array.

```typescript
index = (index + 1) % values.length;
return values[index];
```

Dry run:

| Call | Previous index | New index | Returned value |
| ---- | -------------- | --------- | -------------- |
| 1    | -1             | 0         | A              |
| 2    | 0              | 1         | B              |
| 3    | 1              | 2         | C              |
| 4    | 2              | 0         | A              |

Both implementations produce the same output.

**Important correction:** The TypeScript version is not inherently more flexible in runtime behavior. Its advantage is static type safety through generics. JavaScript can already cycle through strings, numbers, objects, and other values.

## **5. Important edge case – Empty input**

Consider:

```javascript
const next = cycle();

console.log(next());
```

In the original implementation:

```javascript
index = (index + 1) % values.length;
```

When `values.length` is zero:

```javascript
0 % 0; // NaN
```

The function returns `undefined`.

This behavior is probably undesirable. We should decide what empty input means.

A good interview answer is to validate the input and throw an error.

## **6. Improved production-ready implementation**

```javascript
function cycle(...values) {
  if (values.length === 0) {
    throw new Error("At least one value is required");
  }

  let index = 0;

  return function () {
    const currentValue = values[index];

    index = (index + 1) % values.length;

    return currentValue;
  };
}
```

TypeScript version:

```typescript
function cycle<T>(...values: T[]): () => T {
  if (values.length === 0) {
    throw new Error("At least one value is required");
  }

  let index = 0;

  return () => {
    const currentValue = values[index];

    index = (index + 1) % values.length;

    return currentValue;
  };
}
```

This implementation:

- Supports any value type.
- Handles one or many values.
- Throws an error for empty input.
- Uses closure-based state.
- Has O(1) time complexity per call.
- Uses O(n) space to retain the supplied values.

## **7. Real-world applications**

### **Example 1: Toggle between ON and OFF**

```javascript
const toggle = cycle("ON", "OFF");

console.log(toggle()); // ON
console.log(toggle()); // OFF
console.log(toggle()); // ON
```

### **Example 2: Rotate UI themes**

```javascript
const nextTheme = cycle("light", "dark", "system");

console.log(nextTheme()); // light
console.log(nextTheme()); // dark
console.log(nextTheme()); // system
```

### **Example 3: Rotate carousel slides**

```javascript
const nextSlide = cycle(1, 2, 3, 4, 5);

console.log(nextSlide()); // 1
console.log(nextSlide()); // 2
console.log(nextSlide()); // 3
```

In React, you would generally use component state to manage a carousel's active index so the UI updates when the index changes. The standalone `cycle()` function is useful for non-UI logic.

## **8. Senior-level interview follow-up questions**

**Q1. Why use a closure instead of a global variable?**

A closure keeps the index private. Each call to `cycle()` creates an independent index.

```javascript
const first = cycle("A", "B");
const second = cycle(1, 2);

console.log(first());  // A
console.log(second()); // 1
console.log(first());  // B
console.log(second()); // 2
```

**Q2. What happens if only one value is supplied?**

It always returns that value.

```javascript
const next = cycle("hello");

console.log(next()); // hello
console.log(next()); // hello
```

**Q3. Can we cycle through objects?**

Yes. JavaScript arrays can contain any value.

```javascript
const nextUser = cycle(
  { id: 1, name: "John" },
  { id: 2, name: "Sarah" }
);

console.log(nextUser());
```

It returns the original object reference, not a clone.

**Q4. What happens if the original array is modified?**

The implementation uses rest parameters, which create a new array containing the supplied values. Mutating the caller's original array will not change this internal array, but mutating an object inside it can affect the returned object.

**Q5. How would you implement reverse cycling?**

```javascript
function cycleReverse(...values) {
  if (values.length === 0) {
    throw new Error("At least one value is required");
  }

  let index = values.length - 1;

  return () => {
    const value = values[index];

    index = (index - 1 + values.length) % values.length;

    return value;
  };
}
```

**Q6. How would you reset the cycle?**

Expose a reset method:

```javascript
function cycle(...values) {
  if (values.length === 0) {
    throw new Error("At least one value is required");
  }

  let index = 0;

  const next = () => {
    const value = values[index];
    index = (index + 1) % values.length;
    return value;
  };

  next.reset = () => {
    index = 0;
  };

  return next;
}

const next = cycle("A", "B", "C");

console.log(next()); // A
console.log(next()); // B

next.reset();

console.log(next()); // A
```

## **9. Practice quiz**

**Check your understanding**

5/5 answered

**1. Why does index use modulo?**

To sort the values

To reset the index after the last value

To remove duplicates

To reverse the array

Incorrect — To reset the index after the last value

**2. Why does each cycle() call have an independent index?**

Because of closures

Because of prototypes

Because of hoisting

Because of promises

Incorrect — Because of closures

**3. What does the original implementation return for cycle() with no values?**

null

An error automatically

undefined

0

Incorrect — undefined

**4. What is the time complexity of each call?**

O(n)

O(log n)

O(1)

O(n²)

Correct — O(1)

**5. What is the main benefit of TypeScript's generic T?**

It makes the function faster

It provides compile-time type safety

It prevents index changes

It removes closures

Incorrect — It provides compile-time type safety

# **1/5 correct**

Try again

**Interview takeaway:** Explain `cycle()` in three steps: initialize an index, return the current value, and update the index using modulo. Then explain that a closure preserves the index between calls. That's the complete core logic.
