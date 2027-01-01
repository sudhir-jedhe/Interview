Your solution is correct for a basic right-to-left iteration. However, from a JavaScript interview perspective, there are some important differences between using `slice().reverse().forEach()` and implementing a custom `forEachRight()`.

## **1. Your implementation**

```javascript
const forEachRight = (arr, callback) => arr.slice().reverse().forEach(callback);

forEachRight([1, 2, 3, 4], (val) => console.log(val));

// 4
// 3
// 2
// 1
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(n), because of the copied array.
- Original array: Not modified.

## **2. Better approach: Reverse loop**

You don't actually need to create a copy.

```javascript
function forEachRight(arr, callback, thisArg) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (i in arr) {
      callback.call(thisArg, arr[i], i, arr);
    }
  }
}

const numbers = [10, 20, 30, 40];

forEachRight(numbers, (value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
3 40
2 30
1 20
0 10
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1).
- Original array: Not modified.

Notice the `i in arr` check. It preserves an important behavior of native `forEach()`: sparse array holes are skipped, but inherited indexed properties are visited.

## **3. Important differences**

| Feature                    | slice + reverse   | Reverse loop              |
| -------------------------- | ----------------- | ------------------------- |
| Right-to-left              | Yes               | Yes                       |
| Mutates original           | No                | No                        |
| Extra array                | Yes               | No                        |
| Time                       | O(n)              | O(n)                      |
| Extra space                | O(n)              | O(1)                      |
| Original indexes available | Not automatically | Yes                       |
| Sparse array behavior      | Preserved         | Preserved with `i in arr` |

## **4. Advanced JavaScript interview edge cases**

### **Case 1: Sparse arrays**

```javascript
const arr = [10, , 30];

arr
  .slice()
  .reverse()
  .forEach((value) => {
    console.log(value);
  });
```

Output:

```plaintext
30
10
```

The missing index is skipped.

### **Case 2: Callback arguments**

Native `forEach()` passes three arguments:

```javascript
(value, index, array);
```

Your original implementation preserves these arguments, but the indexes refer to the reversed copy.

For example:

```javascript
const arr = [10, 20, 30];

arr
  .slice()
  .reverse()
  .forEach((value, index, array) => {
    console.log(value, index);
  });
```

Output:

```plaintext
30 0
20 1
10 2
```

The custom reverse loop instead provides original indexes:

```plaintext
30 2
20 1
10 0
```

### **Case 3: Array mutation during iteration**

Native `forEach()` captures the initial length and checks whether each index exists when it reaches that index.

A reverse-loop implementation can reproduce this behavior by capturing the length:

```javascript
function forEachRight(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Array is required");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      callback.call(thisArg, object[i], i, object);
    }
  }
}
```

This is a simplified implementation for ordinary array-like objects; `>>> 0` is not fully spec-compliant for very large lengths.

## **5. Senior-level interview follow-up questions**

1. Implement `forEachRight()` without using `reverse()`, `slice()`, or another array.
2. Implement `mapRight()` that returns results in original index order.
3. Implement `filterRight()` while preserving original element order.
4. How does `forEachRight()` handle sparse arrays?
5. What happens if the callback deletes an element that has not yet been visited?
6. What happens if the callback adds an element at an index that has not yet been visited?
7. Should `forEachRight()` support array-like objects such as `arguments`?
8. How would you support `thisArg`?
9. Why does native `forEach()` return `undefined`?
10. Can you implement right-to-left iteration for any iterable, including generators?

**My recommendation:** For interviews, prefer the reverse-loop implementation. It provides O(1) auxiliary space, preserves original indexes, and gives you more control over JavaScript iteration semantics.

# **JavaScript:&#x20;**`forEachRight()`**,&#x20;**`mapRight()`**&#x20;and&#x20;**`filterRight()`**&#x20;– 10 Interview Questions**

These questions test array iteration, sparse arrays, mutation during iteration, callback semantics, array-like objects, and iterators.

First, understand one important distinction:

- **Right-to-left execution:** callbacks execute from the last index to the first.
- **Original-order results:** methods such as `mapRight()` and `filterRight()` can execute callbacks right-to-left but return results in the original left-to-right order.

## **1. Implement&#x20;**`forEachRight()`**&#x20;without&#x20;**`reverse()`**,&#x20;**`slice()`**, or another array**

**Problem statement:** Implement a function that executes a callback from the last element to the first without creating another array.

**Input:**

```javascript
[10, 20, 30, 40];
```

**Output:**

```plaintext
40
30
20
10
```

### **Implementation**

```javascript
function forEachRight(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      callback.call(thisArg, object[i], i, object);
    }
  }
}

const numbers = [10, 20, 30, 40];

forEachRight(numbers, (value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
3 40
2 30
1 20
0 10
```

### **Complexity**

- Time: O(n).
- Auxiliary space: O(1).
- Input mutation: No.

**Important:** `length >>> 0` is a simplified length conversion. A fully generic implementation should use the specification's `LengthOfArrayLike` semantics, which support lengths up to `Number.MAX_SAFE_INTEGER`.

## **2. Implement&#x20;**`mapRight()`**&#x20;that returns results in original index order**

**Problem statement:** Execute the mapping callback from right to left, but return the mapped values in their original positions.

**Input:**

```javascript
[1, 2, 3, 4];
```

Mapping:

```javascript
(value) => value * 2;
```

**Callback execution order:**

```plaintext
4 → 3 → 2 → 1
```

**Output:**

```javascript
[2, 4, 6, 8];
```

### **Implementation**

```javascript
function mapRight(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  const result = new Array(length);

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      result[i] = callback.call(thisArg, object[i], i, object);
    }
  }

  return result;
}

const result = mapRight([1, 2, 3, 4], (value) => value * 2);

console.log(result);
// [2, 4, 6, 8]
```

### **Why does the output preserve the original order?**

Because we assign each result to its original index:

```javascript
result[i] = callback(...);
```

We do not use `push()`.

### **Visual explanation**

**Input array**

# **1**

Index 0

# **2**

Index 1

# **3**

Index 2

# **4**

Index 3

Callback execution order: 4 → 3 → 2 → 1

**Result array**

# **2**

Index 0

# **4**

Index 1

# **6**

Index 2

# **8**

Index 3

Results remain in original index order.

### **Complexity**

- Time: O(n).
- Auxiliary space: O(n) for the returned array.

### **Important distinction**

If you used:

```javascript
result.push(callback(arr[i]));
```

You would get:

```javascript
[8, 6, 4, 2];
```

That is reverse result order, not original index order.

## **3. Implement&#x20;**`filterRight()`**&#x20;while preserving original element order**

**Problem statement:** Execute the filtering callback from right to left, but return matching values in original array order.

**Input:**

```javascript
[1, 2, 3, 4, 5, 6];
```

Condition:

```javascript
value % 2 === 0;
```

**Callback execution order:**

```plaintext
6 → 5 → 4 → 3 → 2 → 1
```

**Output:**

```javascript
[2, 4, 6];
```

### **Implementation**

```javascript
function filterRight(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  const result = [];

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      const value = object[i];

      if (callback.call(thisArg, value, i, object)) {
        result.push({ value, index: i });
      }
    }
  }

  // Restore original order.
  result.reverse();

  return result.map((item) => item.value);
}

console.log(filterRight([1, 2, 3, 4, 5, 6], (value) => value % 2 === 0));
// [2, 4, 6]
```

This implementation uses arrays for the result, but it does not clone or reverse the input.

### **Alternative: Avoid&#x20;**`reverse()`

If you also want to avoid calling `reverse()`:

```javascript
function filterRight(arr, callback, thisArg) {
  const object = Object(arr);
  const length = object.length >>> 0;

  const result = [];

  for (let i = length - 1; i >= 0; i--) {
    if (i in object && callback.call(thisArg, object[i], i, object)) {
      result.unshift(object[i]);
    }
  }

  return result;
}
```

However, `unshift()` can take O(k) per insertion, where `k` is the current result length.

Therefore, the first implementation is generally more efficient: O(n + k), whereas repeated `unshift()` can take O(n²).

**Complexity:**

- Time: O(n + k) for the first implementation.
- Auxiliary space: O(k), excluding the returned array.

## **4. How does&#x20;**`forEachRight()`**&#x20;handle sparse arrays?**

A sparse array contains holes: indexes that do not have an own or inherited property.

Example:

```javascript
const arr = [10, , 30, , 50];
```

The array has a length of 5, but only three elements.

### **Native&#x20;**`forEach()`**&#x20;behavior**

```javascript
arr.forEach((value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
0 10
2 30
4 50
```

Holes are skipped.

### **Our&#x20;**`forEachRight()`**&#x20;behavior**

```javascript
forEachRight(arr, (value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
4 50
2 30
0 10
```

### **Why do we use&#x20;**`i in object`**?**

```javascript
if (i in object) {
  callback(object[i]);
}
```

The `in` operator checks both:

- Own properties.
- Inherited properties.

This matches native `forEach()`'s `HasProperty` behavior.

Compare:

```javascript
const arr = [10, , 30];

console.log(1 in arr);
// false

console.log(Object.hasOwn(arr, 1));
// false
```

Now add an inherited indexed property:

```javascript
Array.prototype[1] = 20;

const arr = [10, , 30];

forEachRight(arr, (value, index) => {
  console.log(index, value);
});

delete Array.prototype[1];
```

Output:

```plaintext
2 30
1 20
0 10
```

The inherited value is visited because `1 in arr` returns true.

**Interview takeaway:** Use `i in object` to match native `forEach()` behavior. Use `Object.hasOwn(object, i)` if your custom method should skip inherited indexed properties.

## **5. What happens if the callback deletes an element that has not yet been visited?**

Native `forEach()` checks whether an element exists when it reaches that index, not just when iteration starts.

The same principle applies to a reverse loop.

```javascript
const arr = [10, 20, 30, 40];

forEachRight(arr, (value, index) => {
  console.log(value);

  if (index === 3) {
    delete arr[1];
  }
});
```

Execution:

1. Visit index 3 → `40`.
2. Delete index 1.
3. Visit index 2 → `30`.
4. Check index 1 → it no longer exists, so skip.
5. Visit index 0 → `10`.

Output:

```plaintext
40
30
10
```

### **Important distinction**

The loop captures the initial length, but checks the property existence dynamically.

```javascript
const length = object.length;

for (let i = length - 1; i >= 0; i--) {
  if (i in object) {
    callback(object[i], i, object);
  }
}
```

- Length: captured once.
- Property existence: checked each iteration.
- Property value: read when visited.

## **6. What happens if the callback adds an element at an index that has not yet been visited?**

New elements can be visited if they are added at an index that the loop has not reached and that index is within the captured initial length.

Example:

```javascript
const arr = [10, 20, 30, 40];

forEachRight(arr, (value, index) => {
  console.log(value);

  if (index === 3) {
    arr[1] = 99;
  }
});
```

Output:

```plaintext
40
30
99
10
```

Why?

- Initial length is 4.
- Index 3 is visited first.
- Callback changes index 1.
- Index 1 has not yet been visited.
- When iteration reaches index 1, the new value is read.

### **What if we append an element?**

```javascript
const arr = [10, 20, 30];

forEachRight(arr, (value, index) => {
  console.log(value);

  if (index === 2) {
    arr.push(40);
  }
});
```

Output:

```plaintext
30
20
10
```

The new element at index 3 is not visited because the original length was 3.

This is the same initial-length behavior as native `forEach()`.

## **7. Should&#x20;**`forEachRight()`**&#x20;support array-like objects such as&#x20;**`arguments`**?**

Yes, if you want to build a generic array method.

An array-like object has:

- A `length` property.
- Numeric property keys.

It does not need to be an actual array.

### **Example:&#x20;**`arguments`

```javascript
function example() {
  forEachRight(arguments, (value, index) => {
    console.log(index, value);
  });
}

example("React", "JavaScript", "TypeScript");
```

Output:

```plaintext
2 TypeScript
1 JavaScript
0 React
```

### **Example: Plain array-like object**

```javascript
const obj = {
  0: "A",
  1: "B",
  2: "C",
  length: 3,
};

forEachRight(obj, (value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
2 C
1 B
0 A
```

This works because we use:

```javascript
const object = Object(arr);
const length = object.length;
```

We do not call array-specific methods on the input.

### **Important distinction**

| Value                 | Array-like | Iterable                 | Actual array |
| --------------------- | ---------- | ------------------------ | ------------ |
| `[1, 2, 3]`           | Yes        | Yes                      | Yes          |
| `arguments`           | Yes        | Yes in modern JavaScript | No           |
| `{0: "A", length: 1}` | Yes        | Usually no               | No           |
| `new Set([1, 2])`     | No         | Yes                      | No           |
| `"ABC"`               | Yes        | Yes                      | No           |

## **8. How would you support&#x20;**`thisArg`**?**

Native `forEach()` accepts an optional `thisArg`.

It determines the value of `this` inside a non-arrow callback.

### **Implementation**

```javascript
function forEachRight(arr, callback, thisArg) {
  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      callback.call(thisArg, object[i], i, object);
    }
  }
}
```

### **Example**

```javascript
const context = {
  multiplier: 10,
};

forEachRight(
  [1, 2, 3],
  function (value) {
    console.log(value * this.multiplier);
  },
  context,
);
```

Output:

```plaintext
30
20
10
```

### **Why use&#x20;**`call()`**?**

```javascript
callback.call(thisArg, value, index, object);
```

It invokes the callback with an explicitly supplied `this`.

**Important:** Arrow functions do not have their own `this`, so `thisArg` cannot change their `this` value.

```javascript
forEachRight(
  [1, 2, 3],
  (value) => {
    console.log(this);
  },
  context,
);
```

The arrow function retains its lexical `this`.

## **9. Why does native&#x20;**`forEach()`**&#x20;return&#x20;**`undefined`**?**

Because `forEach()` is designed for side effects, not for producing a new array.

Example:

```javascript
const result = [1, 2, 3].forEach((value) => {
  console.log(value);
});

console.log(result);
// undefined
```

Compare:

| Method      | Purpose                     | Return                 |
| ----------- | --------------------------- | ---------------------- |
| `forEach()` | Execute side effects        | `undefined`            |
| `map()`     | Transform elements          | New array              |
| `filter()`  | Select elements             | New array              |
| `reduce()`  | Accumulate a result         | Accumulator            |
| `find()`    | Find first matching element | Element or `undefined` |
| `some()`    | Check whether any match     | Boolean                |
| `every()`   | Check whether all match     | Boolean                |

### **Why not return the original array?**

Because that would suggest chaining semantics that are not part of the method's design.

For example:

```javascript
const result = [1, 2, 3].forEach(console.log);
```

The method performs its task and returns `undefined`.

**Interview takeaway:** Choose `forEach()` for side effects. Choose `map()`, `filter()`, or `reduce()` when you need a returned result.

## **10. Can you implement right-to-left iteration for any iterable, including generators?**

Yes, but there is an important limitation.

An iterable does not necessarily support reverse access.

For example:

- Arrays support reverse indexing.
- Strings support indexing, with UTF-16 code-unit considerations.
- Sets preserve insertion order but do not support reverse indexing.
- Generators are sequential and may be one-shot.

To iterate over a general iterable from right to left, you generally need to consume it into memory first.

### **Approach: Convert iterable to an array**

```javascript
function forEachIterableRight(iterable, callback, thisArg) {
  if (iterable == null || typeof iterable[Symbol.iterator] !== "function") {
    throw new TypeError("Value must be iterable");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const values = Array.from(iterable);

  for (let i = values.length - 1; i >= 0; i--) {
    callback.call(thisArg, values[i], i, values);
  }
}
```

### **Example: Set**

```javascript
const set = new Set([10, 20, 30]);

forEachIterableRight(set, (value) => {
  console.log(value);
});
```

Output:

```plaintext
30
20
10
```

### **Example: Generator**

```javascript
function* generateNumbers() {
  yield 1;
  yield 2;
  yield 3;
  yield 4;
}

const generator = generateNumbers();

forEachIterableRight(generator, (value) => {
  console.log(value);
});
```

Output:

```plaintext
4
3
2
1
```

**Important:** The generator has been exhausted after this operation. Calling the function again with the same generator produces no values.

### **Complexity**

- Time: O(n).
- Auxiliary space: O(n).
- Generator: Consumed completely.

### **What about infinite generators?**

```javascript
function* infiniteNumbers() {
  let i = 1;

  while (true) {
    yield i++;
  }
}
```

A general right-to-left iteration cannot finish for an infinite generator because it never reaches the end.

This is a fundamental limitation, not an implementation bug.

# **Final implementation: A more spec-aware&#x20;**`forEachRight()`

Here is a reusable version that supports:

- Arrays.
- Sparse arrays.
- Array-like objects.
- `arguments`.
- `thisArg`.
- Callback validation.
- Dynamic property checks.
- Original indexes.

```javascript
function toLength(value) {
  const number = Number(value);

  if (Number.isNaN(number) || number <= 0) {
    return 0;
  }

  if (number === Infinity) {
    return Number.MAX_SAFE_INTEGER;
  }

  return Math.min(Math.floor(number), Number.MAX_SAFE_INTEGER);
}

function forEachRight(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be callable");
  }

  const object = Object(arr);
  const length = toLength(object.length);

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      callback.call(thisArg, object[i], i, object);
    }
  }
}
```

This is an educational approximation of the native semantics. In particular, exact ECMAScript `ToNumber` conversion has some subtleties (for example, BigInt), and native methods use internal abstract operations.

## **Complexity summary**

| Method                   | Time     | Auxiliary space | Result order            |
| ------------------------ | -------- | --------------- | ----------------------- |
| `forEachRight()`         | O(n)     | O(1)            | Execution right-to-left |
| `mapRight()`             | O(n)     | O(n)            | Original index order    |
| `filterRight()`          | O(n + k) | O(k)            | Original element order  |
| `forEachIterableRight()` | O(n)     | O(n)            | Reverse iteration order |

# **Additional senior-level interview questions**

1. Implement `reduceRight()` without using the native method.
2. Implement `findLast()` and `findLastIndex()` using a reverse loop.
3. Implement `someRight()` and `everyRight()`.
4. What is the difference between `forEachRight()` and `reduceRight()`?
5. How do Proxy `has` and `get` traps affect reverse iteration?
6. What happens if the callback changes the array's prototype?
7. How does `forEachRight()` behave with frozen and sealed arrays?
8. Can you implement `mapRight()` while preserving sparse array holes?
9. Can you implement right-to-left iteration over a doubly linked list in O(1) extra space?
10. How would you design a lazy reverse iterator for a collection that supports reverse indexing?

**One particularly important follow-up:** `mapRight()` should preserve sparse holes just like native `map()`. The implementation in question 2 does this because it only assigns `result[i]` when `i in object` is true. This is a useful detail to explain in senior JavaScript interviews.

# **Advanced JavaScript: Reverse Array Methods – 10 Interview Questions**

These questions go beyond basic array iteration. They test how well you understand ECMAScript array-method semantics, callback execution, sparse arrays, prototypes, Proxies, and iterators.

First, one important rule applies to all the reverse methods:

**Capture the initial length once, then check property existence when each index is visited.**

This reproduces an important part of native array iteration behavior.

## **1. Implement&#x20;**`reduceRight()`**&#x20;without using the native method**

**Problem statement:** Implement a function that processes array elements from right to left and returns a single accumulated result.

**Input:**

```javascript
const arr = [1, 2, 3, 4];
```

**Output:**

```javascript
"4321";
```

### **Implementation**

```javascript
function reduceRight(arr, callback, initialValue) {
  if (arr == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be callable");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  let index = length - 1;
  let accumulator;

  // Check whether initialValue was supplied.
  const hasInitialValue = arguments.length >= 3;

  if (hasInitialValue) {
    accumulator = initialValue;
  } else {
    // Find the first existing element from the right.
    while (index >= 0 && !(index in object)) {
      index--;
    }

    if (index < 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }

    accumulator = object[index];
    index--;
  }

  for (; index >= 0; index--) {
    if (index in object) {
      accumulator = callback(accumulator, object[index], index, object);
    }
  }

  return accumulator;
}
```

### **Example 1: With initial value**

```javascript
console.log(reduceRight([1, 2, 3, 4], (acc, value) => acc + value, 0));

// 10
```

Execution:

```plaintext
0 + 4 = 4
4 + 3 = 7
7 + 2 = 9
9 + 1 = 10
```

### **Example 2: Without initial value**

```javascript
console.log(reduceRight([1, 2, 3, 4], (acc, value) => `${acc}${value}`));

// "4321"
```

### **Important edge case: Empty arrays**

```javascript
reduceRight([], (a, b) => a + b);
// TypeError
```

With an initial value:

```javascript
reduceRight([], (a, b) => a + b, 0);
// 0
```

### **Complexity**

- Time: O(n).
- Auxiliary space: O(1).
- Input mutation: No.

**Interview detail:** An initial value of `undefined` still counts as a supplied initial value. That's why we check the number of arguments rather than testing `initialValue !== undefined`.

## **2. Implement&#x20;**`findLast()`**&#x20;and&#x20;**`findLastIndex()`**&#x20;using a reverse loop**

**Problem statement:** Search from the last element toward the first and return either the matching value or its index.

### `findLast()`

```javascript
function findLast(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be callable");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      const value = object[i];

      if (callback.call(thisArg, value, i, object)) {
        return value;
      }
    }
  }

  return undefined;
}
```

Example:

```javascript
const nums = [10, 25, 30, 45, 50];

console.log(findLast(nums, (num) => num > 30));
// 50
```

### `findLastIndex()`

```javascript
function findLastIndex(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be callable");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      if (callback.call(thisArg, object[i], i, object)) {
        return i;
      }
    }
  }

  return -1;
}
```

Example:

```javascript
const nums = [10, 25, 30, 45, 50];

console.log(findLastIndex(nums, (num) => num > 30));
// 4
```

### **Important native behavior**

There is a subtle difference between `findLast()` and `forEach()`:

- `forEach()` skips holes.
- `findLast()` visits holes and passes `undefined` to the callback.

To match native `findLast()` semantics, remove the `i in object` condition.

```javascript
function findLast(arr, callback, thisArg) {
  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    const value = object[i];

    if (callback.call(thisArg, value, i, object)) {
      return value;
    }
  }

  return undefined;
}
```

For native-like `findLastIndex()`, use the same approach, returning the index instead of the value.

### **Complexity**

- Time: O(n) worst case.
- Auxiliary space: O(1).

## **3. Implement&#x20;**`someRight()`**&#x20;and&#x20;**`everyRight()`

These methods evaluate conditions from right to left and short-circuit when the result is known.

### `someRight()`

Returns `true` as soon as one element satisfies the condition.

```javascript
function someRight(arr, callback, thisArg) {
  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      if (callback.call(thisArg, object[i], i, object)) {
        return true;
      }
    }
  }

  return false;
}
```

Example:

```javascript
console.log(someRight([1, 3, 5, 8, 9], (num) => num % 2 === 0));

// true
```

Execution:

```plaintext
9 → 8
```

It stops at 8.

### `everyRight()`

Returns `false` as soon as one element fails the condition.

```javascript
function everyRight(arr, callback, thisArg) {
  const object = Object(arr);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      if (!callback.call(thisArg, object[i], i, object)) {
        return false;
      }
    }
  }

  return true;
}
```

Example:

```javascript
console.log(everyRight([2, 4, 6, 7], (num) => num % 2 === 0));

// false
```

Execution:

```plaintext
7
```

It stops immediately.

### **Complexity**

| Method         | Best case | Worst case |
| -------------- | --------- | ---------- |
| `someRight()`  | O(1)      | O(n)       |
| `everyRight()` | O(1)      | O(n)       |

Auxiliary space: O(1).

**Important:** Like native `some()` and `every()`, these implementations skip holes. An empty array returns `false` for `someRight()` and `true` for `everyRight()`.

## **4. Difference between&#x20;**`forEachRight()`**&#x20;and&#x20;**`reduceRight()`

Both iterate from right to left, but their purposes are different.

| Feature            | `forEachRight()`                  | `reduceRight()`                  |
| ------------------ | --------------------------------- | -------------------------------- |
| Purpose            | Execute callback for each element | Accumulate a result              |
| Return value       | `undefined`                       | Accumulator                      |
| Initial value      | Not applicable                    | Optional                         |
| Short-circuit      | No                                | Not normally                     |
| Callback arguments | Value, index, array               | Accumulator, value, index, array |
| Typical use        | Logging, side effects             | Calculations, transformations    |

### `forEachRight()`**&#x20;example**

```javascript
forEachRight([1, 2, 3], (value) => {
  console.log(value);
});
```

Output:

```plaintext
3
2
1
```

### `reduceRight()`**&#x20;example**

```javascript
const result = reduceRight([1, 2, 3], (acc, value) => acc + value, 0);

console.log(result);
// 6
```

### **Practical use: Function composition**

`reduceRight()` is particularly useful for function composition.

```javascript
const add2 = (x) => x + 2;
const multiply3 = (x) => x * 3;
const subtract1 = (x) => x - 1;

function compose(...functions) {
  return (value) => functions.reduceRight((result, fn) => fn(result), value);
}

const calculate = compose(add2, multiply3, subtract1);

console.log(calculate(5));
// 20
```

Execution:

```plaintext
5
→ subtract1(5) = 4
→ multiply3(4) = 12
→ add2(12) = 14
```

Correction: the actual result is **14**, not 20.

This is a useful interview example because it demonstrates why right-to-left reduction is important.

## **5. How do Proxy&#x20;**`has`**&#x20;and&#x20;**`get`**&#x20;traps affect reverse iteration?**

A Proxy can intercept property-existence checks and property reads.

Consider:

```javascript
const target = [10, 20, 30];

const proxy = new Proxy(target, {
  has(target, property) {
    console.log("has:", property);
    return Reflect.has(target, property);
  },

  get(target, property, receiver) {
    console.log("get:", property);
    return Reflect.get(target, property, receiver);
  },
});
```

Now execute:

```javascript
forEachRight(proxy, (value, index) => {
  console.log("callback:", index, value);
});
```

The relevant operations occur in this order:

```plaintext
get: length

has: 2
get: 2
callback: 2 30

has: 1
get: 1
callback: 1 20

has: 0
get: 0
callback: 0 10
```

### **What does each trap do?**

`has`**&#x20;trap**

Intercepts:

```javascript
index in proxy;
```

It determines whether the property exists.

`get`**&#x20;trap**

Intercepts:

```javascript
proxy[index];
```

It determines the value returned.

### **Interesting example: Hide an element**

```javascript
const proxy = new Proxy([10, 20, 30], {
  has(target, property) {
    if (property === "1") {
      return false;
    }

    return Reflect.has(target, property);
  },
});

forEachRight(proxy, console.log);
```

Output:

```plaintext
30 2
10 0
```

Index 1 is skipped because the Proxy reports that it doesn't exist.

### **Important Proxy restriction**

A Proxy cannot arbitrarily violate certain object invariants.

For example, a `has` trap cannot report a non-configurable own property as nonexistent.

**Interview takeaway:** `forEachRight()` using `in` triggers Proxy `has` traps; reading the element triggers Proxy `get` traps. The order of these operations is observable.

## **6. What happens if the callback changes the array's prototype?**

JavaScript property lookup follows the prototype chain.

Consider a sparse array:

```javascript
const arr = [10, , 30];
```

Initially:

```javascript
1 in arr;
// false
```

Now modify its prototype during iteration:

```javascript
forEachRight(arr, (value, index) => {
  console.log(index, value);

  if (index === 2) {
    Object.setPrototypeOf(arr, {
      1: 99,
    });
  }
});
```

Output:

```plaintext
2 30
1 99
0 10
```

Why?

1. Index 2 is visited.
2. The callback changes the array's prototype.
3. Index 1 is checked.
4. The inherited property is now visible.
5. Index 1 is visited with value 99.

### **Important distinction**

The array's length is captured before iteration, but its prototype is not frozen or copied.

Therefore:

- Changing the prototype can affect later `in` checks.
- Adding inherited indexed properties can make holes visitable.
- Deleting inherited indexed properties can make later indexes disappear.

This is another reason to use:

```javascript
if (i in object)
```

rather than precomputing all existing indexes.

## **7. How does&#x20;**`forEachRight()`**&#x20;behave with frozen and sealed arrays?**

Both `Object.freeze()` and `Object.seal()` affect modifications, not reading.

### **Frozen array**

```javascript
const arr = Object.freeze([10, 20, 30]);

forEachRight(arr, (value) => {
  console.log(value);
});
```

Output:

```plaintext
30
20
10
```

The method works because it only reads values.

However, modifying the array inside the callback is restricted:

```javascript
const arr = Object.freeze([10, 20, 30]);

forEachRight(arr, (value, index) => {
  arr[index] = 100;
});
```

In strict mode, attempting the assignment throws a TypeError. In non-strict mode, the assignment is silently rejected.

### **Sealed array**

```javascript
const arr = Object.seal([10, 20, 30]);

forEachRight(arr, (value) => {
  console.log(value);
});
```

Output:

```plaintext
30
20
10
```

A sealed array:

- Cannot add or remove properties.
- Cannot change its property configurability.
- Can still modify existing writable properties.

Example:

```javascript
const arr = Object.seal([10, 20, 30]);

arr[1] = 99;

console.log(arr);
// [10, 99, 30]
```

### **Comparison**

| Operation              | Normal | Sealed      | Frozen |
| ---------------------- | ------ | ----------- | ------ |
| Read elements          | Yes    | Yes         | Yes    |
| Modify existing values | Yes    | Usually yes | No     |
| Add properties         | Yes    | No          | No     |
| Delete elements        | Yes    | No          | No     |
| Iterate right-to-left  | Yes    | Yes         | Yes    |

**Interview takeaway:** Freezing and sealing don't prevent iteration. They restrict changes to the object.

## **8. Implement&#x20;**`mapRight()`**&#x20;while preserving sparse array holes**

**Problem statement:** Execute mapping callbacks from right to left while preserving the original array's indexes and holes.

Example:

```javascript
const arr = [10, , 30, , 50];
```

Expected result after multiplying by 2:

```javascript
[20, , 60, , 100];
```

### **Implementation**

```javascript
function mapRight(arr, callback, thisArg) {
  if (arr == null) {
    throw new TypeError("Invalid array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be callable");
  }

  const object = Object(arr);
  const length = object.length >>> 0;

  const result = new Array(length);

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      result[i] = callback.call(thisArg, object[i], i, object);
    }
  }

  return result;
}
```

### **Test**

```javascript
const arr = [10, , 30, , 50];

const result = mapRight(arr, (value) => value * 2);

console.log(result);
// [20, empty, 60, empty, 100]

console.log(1 in result);
// false

console.log(3 in result);
// false
```

### **Why does this preserve holes?**

This line is important:

```javascript
const result = new Array(length);
```

It creates an array with the correct length but without populated elements.

Then:

```javascript
if (i in object) {
  result[i] = callback(...);
}
```

Only existing properties are mapped.

**Important subtlety:** `in` also detects inherited indexed properties. This matches native `map()` behavior, which uses `HasProperty`, rather than checking only own properties.

### **Complexity**

- Time: O(n).
- Auxiliary space: O(n), for the result.
- Input mutation: No.

## **9. Implement right-to-left iteration over a doubly linked list in O(1) extra space**

**Problem statement:** Given a doubly linked list, iterate from the tail to the head without creating an array or modifying the list.

A doubly linked list has:

- `next`: reference to the next node.
- `prev`: reference to the previous node.
- `head`: first node.
- `tail`: last node.

[Complete DSA Series Part 6: Linked Lists - Wasil Zafar](https://images.openai.com/static-rsc-4/Ho3FcL9fRM5w7798Jn3eacD1B23vNC9GartEt6oDLSsPvqsYNefoyqpGFthq8d4HEyr7lH_4ba9OYE-85K9ei43LuSmH-ISnyj_XciIRNvwVx23RzXzk2w4kToo6kczv4qc_FhWaFb3kEp3-IjCYZ6ZA0hqVapCLK1kH9mk9KbE?purpose=inline)

[wasilzafar.com](https://www.wasilzafar.com/pages/series/data-structures/dsa-linked-lists-guide.html?utm_source=chatgpt.com)

### **Implementation**

```javascript
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(value) {
    const node = new Node(value);

    if (!this.head) {
      this.head = node;
      this.tail = node;
      return;
    }

    node.prev = this.tail;
    this.tail.next = node;
    this.tail = node;
  }

  forEachRight(callback, thisArg) {
    let current = this.tail;
    let index = 0;

    while (current) {
      callback.call(thisArg, current.value, index, current);

      current = current.prev;
      index++;
    }
  }
}
```

### **Test**

```javascript
const list = new DoublyLinkedList();

list.append(10);
list.append(20);
list.append(30);
list.append(40);

list.forEachRight((value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
0 40
1 30
2 20
3 10
```

### **Complexity**

| Operation       | Complexity |
| --------------- | ---------- |
| Start from tail | O(1)       |
| Visit one node  | O(1)       |
| Visit all nodes | O(n)       |
| Auxiliary space | O(1)       |

### **Why is this better than using an array?**

With an array, you might need to copy all the linked-list values first.

With a doubly linked list, every node already contains a reference to its previous node.

Therefore:

```javascript
current = current.prev;
```

is sufficient.

### **Interview follow-up: What if the list is singly linked?**

A singly linked list only has `next`.

You cannot directly move backward.

Options include:

1. Store node references in an auxiliary stack: O(n) space.
2. Reverse the list, traverse it, and restore it: O(1) auxiliary space, but modifies the structure temporarily.
3. Use recursion: O(n) call-stack space.

This is a good example of how data structure design affects algorithm complexity.

## **10. Design a lazy reverse iterator for a collection that supports reverse indexing**

**Problem statement:** Create an iterator that returns collection elements from right to left without creating another array.

Unlike `Array.from()`, this implementation should be lazy.

### **Approach: Generator function**

```javascript
function* reverseIterator(collection) {
  if (collection == null) {
    throw new TypeError("Collection is required");
  }

  const object = Object(collection);
  const length = object.length >>> 0;

  for (let i = length - 1; i >= 0; i--) {
    if (i in object) {
      yield object[i];
    }
  }
}
```

### **Example**

```javascript
const numbers = [10, 20, 30, 40];

for (const value of reverseIterator(numbers)) {
  console.log(value);
}
```

Output:

```plaintext
40
30
20
10
```

### **Lazy execution**

A generator does not execute its entire body when called.

```javascript
const iterator = reverseIterator([10, 20, 30]);

console.log(iterator.next());
// { value: 30, done: false }

console.log(iterator.next());
// { value: 20, done: false }

console.log(iterator.next());
// { value: 10, done: false }

console.log(iterator.next());
// { value: undefined, done: true }
```

Only one element is produced per `next()` call.

### **Important distinction: Lazy vs eager**

**Eager approach:&#x20;**`Array.from()`

```javascript
const values = Array.from(collection);
values.reverse();
```

Consumes and stores all values before iteration.

**Lazy approach: Generator**

```javascript
yield collection[i];
```

Produces one value at a time without creating a copied array.

### **Example: Stop early**

```javascript
const iterator = reverseIterator([10, 20, 30, 40]);

console.log(iterator.next().value);
// 40

console.log(iterator.next().value);
// 30

iterator.return();
```

Only two values were requested.

### **Complexity**

- Time: O(1) per yielded element.
- Auxiliary space: O(1).
- Total traversal: O(n).

### **What are the limitations?**

This implementation requires:

- A `length` property.
- Reverse index access.
- A finite collection.

It does not work directly for a `Set` or a generator because those don't provide reverse indexing.

For a collection with an explicit `get(index)` method, you can adapt it:

```javascript
function* reverseIndexedIterator(collection) {
  const length = collection.length;

  for (let i = length - 1; i >= 0; i--) {
    yield collection.get(i);
  }
}
```

This is a useful design for custom collections, indexed data structures, and virtualized data sources.

# **Final comparison: All reverse methods**

| Method              | Callback order | Return value   | Skips holes?              | Short-circuits?     |
| ------------------- | -------------- | -------------- | ------------------------- | ------------------- |
| `forEachRight()`    | Right to left  | `undefined`    | Yes                       | No                  |
| `mapRight()`        | Right to left  | New array      | Yes                       | No                  |
| `filterRight()`     | Right to left  | New array      | Yes                       | No                  |
| `reduceRight()`     | Right to left  | Accumulator    | Yes                       | No                  |
| `findLast()`        | Right to left  | Matching value | No                        | Yes                 |
| `findLastIndex()`   | Right to left  | Matching index | No                        | Yes                 |
| `someRight()`       | Right to left  | Boolean        | Yes                       | Yes                 |
| `everyRight()`      | Right to left  | Boolean        | Yes                       | Yes                 |
| `reverseIterator()` | Right to left  | Iterator       | Depends on implementation | On consumer request |

# **Important ECMAScript interview distinctions**

These are worth memorizing because interviewers often ask about native method behavior.

| Native method     | Hole behavior                          |
| ----------------- | -------------------------------------- |
| `forEach()`       | Skips holes                            |
| `map()`           | Skips holes; preserves holes in result |
| `filter()`        | Skips holes; result is dense           |
| `reduce()`        | Skips holes                            |
| `reduceRight()`   | Skips holes                            |
| `some()`          | Skips holes                            |
| `every()`         | Skips holes                            |
| `find()`          | Visits holes as `undefined`            |
| `findLast()`      | Visits holes as `undefined`            |
| `findIndex()`     | Visits holes as `undefined`            |
| `findLastIndex()` | Visits holes as `undefined`            |

One important distinction: these methods can still visit inherited indexed properties. "Skip holes" means they use property-existence checks, not necessarily own-property checks.

## **Senior-level follow-up challenge**

Try implementing these without looking at the solutions:

**Implementation checklist**

0/6 completed

**reduceRight()**

Support sparse arrays, initialValue, and array-like objects.

**findLast()**

Match native behavior for holes and thisArg.

**mapRight()**

Preserve holes and original indexes.

**filterRight()**

Preserve original result order without reverse() or unshift().

**Proxy iteration**

Explain the exact has/get trap sequence.

**Lazy iterator**

Support early termination and repeated iteration over a reusable collection.

**My recommendation:** Pay particular attention to questions 1, 2, 5, 6, and 8. They demonstrate the deeper understanding of JavaScript iteration semantics that distinguishes an experienced JavaScript developer from someone who only knows array methods.
