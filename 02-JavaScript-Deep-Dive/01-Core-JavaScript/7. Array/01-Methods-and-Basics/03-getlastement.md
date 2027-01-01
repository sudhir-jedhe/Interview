# **JavaScript&#x20;**`Array.prototype.at()`**&#x20;– Get Last Element**

Your example has one small mistake: `a.at(-1)` always returns the last element. It does not remove the element.

```javascript
let a = [4, 5, 6, 8, 9];

console.log(a.at(-1)); // 9
console.log(a.at(-1)); // 9
console.log(a.at(0)); // 4
```

## **1. How does&#x20;**`at()`**&#x20;work?**

`at()` accesses an array element using a positive or negative index.

| Expression | Result      | Explanation         |
| ---------- | ----------- | ------------------- |
| `a.at(0)`  | 4           | First element       |
| `a.at(1)`  | 5           | Second element      |
| `a.at(-1)` | 9           | Last element        |
| `a.at(-2)` | 8           | Second-last element |
| `a.at(-3)` | 6           | Third-last element  |
| `a.at(10)` | `undefined` | Out of range        |

## **2. How to get the last element?**

**Recommended:**

```javascript
const last = a.at(-1);
```

Traditional approach:

```javascript
const last = a[a.length - 1];
```

Both return the last element without modifying the array.

## **3. Difference between&#x20;**`at()`**&#x20;and&#x20;**`pop()`

This is an important interview question.

```javascript
let arr = [4, 5, 6, 8, 9];

console.log(arr.at(-1)); // 9
console.log(arr); // [4, 5, 6, 8, 9]

console.log(arr.pop()); // 9
console.log(arr); // [4, 5, 6, 8]
```

| Feature              | `at(-1)`    | `pop()`     |
| -------------------- | ----------- | ----------- |
| Returns last element | Yes         | Yes         |
| Removes last element | No          | Yes         |
| Mutates array        | No          | Yes         |
| Empty array          | `undefined` | `undefined` |

## **4. How does negative indexing work?**

Conceptually:

```javascript
array.at(index);
```

For a negative index:

\\[ \text{Actual Index} = \text{Array Length} + \text{Index} \\]

Example:

```javascript
let arr = [10, 20, 30, 40, 50];

console.log(arr.at(-1)); // 50
console.log(arr.at(-2)); // 40
console.log(arr.at(-5)); // 10
```

## **5. Important interview edge cases**

```javascript
console.log([].at(-1)); // undefined

console.log([10, 20].at(-3)); // undefined

console.log([10, 20].at(2)); // undefined

console.log([10, 20].at(-0)); // 10

console.log([10, 20].at(1.8)); // 20
```

Note: `at()` converts the index to an integer by truncating the fractional part toward zero.

## **6. Alternative:&#x20;**`slice(-1)`

```javascript
const arr = [4, 5, 6, 8, 9];

console.log(arr.at(-1)); // 9
console.log(arr.slice(-1)); // [9]
```

Notice the difference:

- `at(-1)` returns an element.
- `slice(-1)` returns a new array.

## **Senior JavaScript interview questions**

1. What is the difference between `at(-1)` and `array[array.length - 1]`?
2. Does `at()` mutate the original array?
3. Can `at()` be used with strings?
4. Can `at()` be used with typed arrays?
5. What happens when the index is a floating-point number?
6. What happens when the index is `NaN`, `Infinity`, or `-Infinity`?
7. What is the difference between `at(-1)` and `pop()`?
8. Can `at()` access elements in a sparse array?
9. Does `at()` work with array-like objects?
10. What is the time complexity of `at()`?

**Key takeaway:** `at(-1)` is the cleanest modern JavaScript approach for reading the last element without modifying the original array.

# **JavaScript&#x20;**`Array.prototype.at()`**&#x20;– 10 Senior Interview Questions**

Let's understand each question with examples, edge cases, alternative approaches, and time/space complexity.

## **1. What is the difference between&#x20;**`at(-1)`**&#x20;and&#x20;**`array[array.length - 1]`**?**

**Answer:** Both retrieve the last element without modifying the original array.

```javascript
const arr = [4, 5, 6, 8, 9];

console.log(arr.at(-1)); // 9
console.log(arr[arr.length - 1]); // 9
```

Differences:

| Feature           | `at(-1)`            | `arr[arr.length - 1]`           |
| ----------------- | ------------------- | ------------------------------- |
| Negative indexing | Supported           | Not supported directly          |
| Readability       | Cleaner             | More verbose                    |
| Mutates array     | No                  | No                              |
| Browser support   | Modern environments | Widely supported                |
| Out of range      | `undefined`         | `undefined` for ordinary arrays |

**Alternative:**

```javascript
arr[arr.length - 2]; // 8
arr.at(-2); // 8
```

**Interview takeaway:** `at()` supports negative indexing, making it convenient for accessing elements from the end.

## **2. Does&#x20;**`at()`**&#x20;mutate the original array?**

**Answer:** No. `at()` only reads an element.

```javascript
const arr = [10, 20, 30];

const result = arr.at(-1);

console.log(result); // 30
console.log(arr); // [10, 20, 30]
```

Compare with `pop()`:

```javascript
const arr = [10, 20, 30];

const result = arr.pop();

console.log(result); // 30
console.log(arr); // [10, 20]
```

Important distinction:

- `at()` → Read operation.
- `pop()` → Mutating operation.

## **3. Can&#x20;**`at()`**&#x20;be used with strings?**

**Answer:** Yes.

Strings support `at()` through `String.prototype.at()`.

```javascript
const str = "JavaScript";

console.log(str.at(0)); // J
console.log(str.at(-1)); // t
console.log(str.at(-2)); // p
console.log(str.at(4)); // S
```

### **Important: Unicode edge case**

JavaScript strings use UTF-16 encoding.

Some Unicode characters occupy two UTF-16 code units.

```javascript
const str = "A😊B";

console.log(str.at(1)); // First surrogate code unit
console.log(str.at(2)); // Second surrogate code unit
```

These are not complete emoji characters individually.

If you want complete Unicode code points:

```javascript
const chars = Array.from("A😊B");

console.log(chars.at(-2)); // 😊
```

**Interview takeaway:** `String.prototype.at()` indexes UTF-16 code units, not Unicode grapheme clusters.

## **4. Can&#x20;**`at()`**&#x20;be used with typed arrays?**

**Answer:** Yes.

Typed arrays support `at()`.

Examples include:

- `Int8Array`
- `Int16Array`
- `Int32Array`
- `Float32Array`
- `Float64Array`
- `Uint8Array`
- `Uint16Array`
- `Uint32Array`
- `BigInt64Array`
- `BigUint64Array`

```javascript
const numbers = new Int8Array([10, 20, 30, 40]);

console.log(numbers.at(0)); // 10
console.log(numbers.at(-1)); // 40
console.log(numbers.at(-2)); // 30
```

Like ordinary arrays, typed arrays are not modified by `at()`.

```javascript
console.log(numbers);
// Int8Array(4) [10, 20, 30, 40]
```

## **5. What happens when the index is a floating-point number?**

**Answer:** `at()` converts the index to an integer by truncating the fractional portion toward zero.

```javascript
const arr = [10, 20, 30, 40, 50];

console.log(arr.at(1.8)); // 20
console.log(arr.at(2.9)); // 30
console.log(arr.at(-1.8)); // 50
console.log(arr.at(-2.9)); // 40
```

The conversion behaves like `Math.trunc()`.

| Input index | Converted index | Result |
| ----------- | --------------- | ------ |
| `1.8`       | 1               | 20     |
| `2.9`       | 2               | 30     |
| `-1.8`      | -1              | 50     |
| `-2.9`      | -2              | 40     |
| `0.9`       | 0               | 10     |

**Important:** It does not use `Math.floor()`.

For example:

```javascript
console.log(Math.floor(-1.8)); // -2
console.log(Math.trunc(-1.8)); // -1
```

## **6. What happens when the index is&#x20;**`NaN`**,&#x20;**`Infinity`**, or&#x20;**`-Infinity`**?**

**Answer:** The results are determined by JavaScript's integer conversion rules.

```javascript
const arr = [10, 20, 30];

console.log(arr.at(NaN)); // 10
console.log(arr.at(Infinity)); // undefined
console.log(arr.at(-Infinity)); // undefined
```

Explanation:

| Input       | Integer conversion | Result         |
| ----------- | ------------------ | -------------- |
| `NaN`       | 0                  | First element  |
| `Infinity`  | +Infinity          | `undefined`    |
| `-Infinity` | -Infinity          | `undefined`    |
| `undefined` | 0                  | First element  |
| `null`      | 0                  | First element  |
| `true`      | 1                  | Second element |
| `false`     | 0                  | First element  |

Example:

```javascript
console.log(arr.at()); // 10
console.log(arr.at(undefined)); // 10
console.log(arr.at(null)); // 10
console.log(arr.at(true)); // 20
```

**Senior interview point:** `at()` applies `ToIntegerOrInfinity` to its index argument.

## **7. What is the difference between&#x20;**`at(-1)`**&#x20;and&#x20;**`pop()`**?**

**Answer:** `at(-1)` reads the last element, whereas `pop()` removes and returns the last element.

```javascript
const arr = [10, 20, 30];

console.log(arr.at(-1));
// 30

console.log(arr);
// [10, 20, 30]

console.log(arr.pop());
// 30

console.log(arr);
// [10, 20]
```

| Feature              | `at(-1)`    | `pop()`     |
| -------------------- | ----------- | ----------- |
| Returns last element | Yes         | Yes         |
| Removes element      | No          | Yes         |
| Mutates array        | No          | Yes         |
| Empty array          | `undefined` | `undefined` |
| Complexity           | O(1)        | O(1)        |

### **When to use?**

```javascript
// Read last item
const lastItem = arr.at(-1);

// Remove last item
const removedItem = arr.pop();
```

## **8. Can&#x20;**`at()`**&#x20;access elements in a sparse array?**

**Answer:** Yes.

A sparse array contains empty slots (holes).

```javascript
const arr = [10, , 30, , 50];

console.log(arr.at(0)); // 10
console.log(arr.at(1)); // undefined
console.log(arr.at(-2)); // undefined
console.log(arr.at(-1)); // 50
```

### **Important: Hole vs explicit undefined**

```javascript
const arr = [10, , undefined, 40];

console.log(arr.at(1)); // undefined
console.log(arr.at(2)); // undefined
```

Both return `undefined`, but they represent different situations.

Check using `Object.hasOwn()`:

```javascript
console.log(Object.hasOwn(arr, 1)); // false
console.log(Object.hasOwn(arr, 2)); // true
```

### **Inherited indexed properties**

Another interesting interview edge case:

```javascript
const arr = [10, , 30];

Array.prototype[1] = 20;

try {
  console.log(arr.at(1)); // 20
} finally {
  delete Array.prototype[1];
}
```

Why?

`at()` performs property access on the array. If an index is missing as an own property, an inherited indexed property can still be found.

**Interview takeaway:** `at()` does not require an index to be an own property.

## **9. Does&#x20;**`at()`**&#x20;work with array-like objects?**

**Answer:** Yes, when `Array.prototype.at` is called generically.

```javascript
const obj = {
  0: "React",
  1: "Angular",
  2: "Vue",
  length: 3,
};

console.log(Array.prototype.at.call(obj, 0));
// React

console.log(Array.prototype.at.call(obj, -1));
// Vue
```

### **Custom array-like object**

```javascript
function getLastElement(value) {
  return Array.prototype.at.call(value, -1);
}

console.log(
  getLastElement({
    0: "A",
    1: "B",
    2: "C",
    length: 3,
  }),
);

// C
```

### **Important points**

For an array-like object, `at()`:

1. Reads its `length` property.
2. Converts length to a non-negative integer.
3. Converts the requested index.
4. Calculates the actual index.
5. Reads the corresponding property.

**Interview takeaway:** `at()` is a generic method; it does not require an actual Array instance.

## **10. What is the time complexity of&#x20;**`at()`**?**

**Answer:** O(1) time complexity for ordinary arrays and constant-time indexed access.

```javascript
const arr = [10, 20, 30, 40];

console.log(arr.at(-1));
```

Conceptually, the operation involves:

1. Reading the array-like object's length.
2. Converting the index.
3. Calculating the effective index.
4. Accessing the indexed property.

| Operation       | Time complexity             | Extra space |
| --------------- | --------------------------- | ----------- |
| `arr.at(0)`     | O(1)                        | O(1)        |
| `arr.at(-1)`    | O(1)                        | O(1)        |
| `arr.at(-2)`    | O(1)                        | O(1)        |
| `arr.pop()`     | O(1)                        | O(1)        |
| `arr.slice(-1)` | O(1) for one-element result | O(1)        |

Note: These are conventional array complexity expectations. JavaScript's specification does not guarantee implementation-level constant-time performance for arbitrary proxies or exotic array-like objects.

# **Important JavaScript implementation challenge**

Implement your own `getLastElement()` without using `at()`.

**Problem statement:** Given an array, return its last element without modifying the original array.

**Input:**

```javascript
[4, 5, 6, 8, 9];
```

**Output:**

```javascript
9;
```

### **Approach 1: Using length**

```javascript
function getLastElement(arr) {
  if (arr.length === 0) {
    return undefined;
  }

  return arr[arr.length - 1];
}

console.log(getLastElement([4, 5, 6, 8, 9]));
// 9
```

Complexity: O(1) time, O(1) auxiliary space.

### **Approach 2: Using a generic method**

```javascript
function getLastElement(value) {
  return Array.prototype.at.call(value, -1);
}
```

This supports array-like objects as well.

# **Final interview revision**

| Concept            | Remember                                |
| ------------------ | --------------------------------------- |
| `at(-1)`           | Last element                            |
| `at(-2)`           | Second-last element                     |
| `at()`             | Non-mutating                            |
| `pop()`            | Mutating                                |
| String `at()`      | UTF-16 code units                       |
| Typed arrays       | Supported                               |
| Floating index     | Truncated toward zero                   |
| `NaN`              | Treated as zero                         |
| Sparse arrays      | Supports holes and inherited properties |
| Array-like objects | Supported through generic call          |
| Complexity         | O(1) for ordinary indexed access        |

## **Additional senior-level questions**

1. How would you polyfill `Array.prototype.at()`?
2. What happens if the `length` property is a getter that throws an error?
3. What happens when `at()` is called on a Proxy?
4. What is the difference between `at()` and `findLast()`?
5. How does `at()` behave on a frozen array?
6. Can you implement `getLastElement()` that works with arrays, strings, typed arrays, and generic iterables?
7. What happens if the array is modified while an index argument is being evaluated?
8. How would you handle Unicode grapheme clusters rather than UTF-16 code units?

**Most important interview distinction:** `at()` is a generic, non-mutating indexed-access method with negative-index support. It is not a removal method and does not perform iteration.

# **JavaScript&#x20;**`at()`**&#x20;– 8 Advanced Interview Questions**

These questions test JavaScript specifications, property access, Proxies, Unicode, iterables, and mutation behavior.

## **1. How would you polyfill&#x20;**`Array.prototype.at()`**?**

A polyfill should support:

- Positive and negative indexes.
- Floating-point indexes.
- `NaN`, `Infinity`, and `-Infinity`.
- Array-like objects.
- Sparse arrays.
- Generic method invocation.

### **Implementation**

```javascript
if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, "at", {
    value: function (index) {
      "use strict";

      // Reject null and undefined receivers.
      if (this == null) {
        throw new TypeError("Array.prototype.at called on null or undefined");
      }

      // Convert receiver to an object.
      const obj = Object(this);

      // Convert length to a non-negative integer.
      const len = Number(obj.length) >>> 0;

      // Convert index to an integer.
      const relativeIndex = Math.trunc(Number(index) || 0);

      // Calculate actual index.
      const k = relativeIndex < 0 ? len + relativeIndex : relativeIndex;

      // Out-of-range check.
      if (k < 0 || k >= len) {
        return undefined;
      }

      return obj[k];
    },
    writable: true,
    configurable: true,
    enumerable: false,
  });
}
```

### **Test cases**

```javascript
const arr = [10, 20, 30, 40];

console.log(arr.at(-1)); // 40
console.log(arr.at(-2)); // 30
console.log(arr.at(0)); // 10
console.log(arr.at(1.8)); // 20
console.log(arr.at(NaN)); // 10
console.log(arr.at(Infinity)); // undefined
```

### **Important specification correction**

The implementation above is a simplified educational polyfill, not a fully specification-compliant implementation.

For example, `Number(obj.length) >>> 0` converts lengths using 32-bit unsigned integer semantics, whereas the specification uses `LengthOfArrayLike`. This can produce incorrect results for very large lengths.

A more accurate implementation uses `ToLength`-like behavior:

```javascript
function toIntegerOrInfinity(value) {
  const number = Number(value);

  if (Number.isNaN(number) || number === 0) {
    return 0;
  }

  if (!Number.isFinite(number)) {
    return number;
  }

  return Math.trunc(number);
}

function toLength(value) {
  const len = toIntegerOrInfinity(value);

  return Math.min(Math.max(len, 0), Number.MAX_SAFE_INTEGER);
}

function arrayAt(index) {
  if (this == null) {
    throw new TypeError("Invalid receiver");
  }

  const obj = Object(this);
  const len = toLength(obj.length);
  const relativeIndex = toIntegerOrInfinity(index);

  const k = relativeIndex < 0 ? len + relativeIndex : relativeIndex;

  if (k < 0 || k >= len) {
    return undefined;
  }

  return obj[k];
}
```

This more closely follows the standard algorithm. A production polyfill should also consider specification details such as method property descriptors and abrupt completion from coercion operations.

## **2. What happens if the&#x20;**`length`**&#x20;property is a getter that throws an error?**

**Answer:** The error propagates. `at()` does not catch exceptions thrown while reading `length`.

```javascript
const obj = {
  0: "A",

  get length() {
    throw new Error("Length access failed");
  },
};

try {
  console.log(Array.prototype.at.call(obj, 0));
} catch (error) {
  console.log(error.message);
}

// Length access failed
```

Why?

Conceptually, `at()` performs these operations:

1. Converts the receiver to an object.
2. Reads its `length` property.
3. Converts the length.
4. Converts the index.
5. Calculates the target index.
6. Reads the target property.

The operation stops at step 2 because the getter throws.

### **Follow-up: What if the indexed property getter throws?**

```javascript
const obj = {
  length: 1,

  get 0() {
    throw new Error("Index access failed");
  },
};

try {
  console.log(Array.prototype.at.call(obj, 0));
} catch (error) {
  console.log(error.message);
}

// Index access failed
```

**Interview takeaway:** Exceptions from property access and coercion propagate unless explicitly caught by the caller.

## **3. What happens when&#x20;**`at()`**&#x20;is called on a Proxy?**

**Answer:** `at()` works with Proxies because it uses ordinary property operations that can trigger Proxy traps.

```javascript
const arr = [10, 20, 30];

const proxy = new Proxy(arr, {
  get(target, property, receiver) {
    console.log("GET:", property);

    return Reflect.get(target, property, receiver);
  },
});

console.log(proxy.at(-1));
```

Conceptually, you will see property accesses for:

```plaintext
GET: at
GET: length
GET: 2
```

The exact behavior depends on the Proxy handler and any custom properties.

### **Example: Modify the returned value**

```javascript
const arr = [10, 20, 30];

const proxy = new Proxy(arr, {
  get(target, property, receiver) {
    if (property === "2") {
      return 999;
    }

    return Reflect.get(target, property, receiver);
  },
});

console.log(proxy.at(-1)); // 999
console.log(arr); // [10, 20, 30]
```

### **Example: Throw from a Proxy trap**

```javascript
const proxy = new Proxy([10, 20, 30], {
  get(target, property, receiver) {
    if (property === "length") {
      throw new Error("Access denied");
    }

    return Reflect.get(target, property, receiver);
  },
});

try {
  console.log(proxy.at(-1));
} catch (error) {
  console.log(error.message);
}

// Access denied
```

**Senior interview takeaway:** A Proxy can intercept the `length` and indexed-property reads. `at()` itself does not bypass Proxy traps.

## **4. What is the difference between&#x20;**`at()`**&#x20;and&#x20;**`findLast()`**?**

**Answer:** `at()` retrieves an element by its position. `findLast()` searches from right to left and returns the last element satisfying a condition.

### **Using&#x20;**`at()`

```javascript
const numbers = [10, 20, 30, 40, 50];

console.log(numbers.at(-1)); // 50
console.log(numbers.at(-2)); // 40
```

### **Using&#x20;**`findLast()`

```javascript
const numbers = [10, 20, 30, 40, 50];

console.log(numbers.findLast((n) => n < 40)); // 30
console.log(numbers.findLast((n) => n % 2 === 0)); // 50
```

### **Comparison**

| Feature         | `at()`                   | `findLast()`          |
| --------------- | ------------------------ | --------------------- |
| Purpose         | Access by index          | Search by condition   |
| Direction       | Index-based              | Right to left         |
| Callback        | Not required             | Required              |
| Returns         | Element at index         | Last matching element |
| No match        | `undefined`              | `undefined`           |
| Mutates array   | No                       | No                    |
| Time complexity | O(1) for ordinary arrays | O(n) worst case       |

### **Important sparse-array difference**

```javascript
const arr = [10, , 30];

console.log(arr.at(1)); // undefined

console.log(arr.findLast((value) => value === undefined)); // undefined
```

Both return `undefined`, but their behavior differs:

- `at()` reads the requested property directly.
- `findLast()` invokes its callback for every index, including holes, treating a hole as `undefined` when read.

**Interview takeaway:** Use `at()` for positional access and `findLast()` for conditional searching from the end.

## **5. How does&#x20;**`at()`**&#x20;behave on a frozen array?**

**Answer:** It works normally because `at()` only reads data. Freezing an array prevents modification; it does not prevent reading.

```javascript
const arr = Object.freeze([10, 20, 30]);

console.log(arr.at(-1)); // 30
console.log(arr.at(0)); // 10
```

Attempting to modify the array is different:

```javascript
arr[0] = 100; // Fails silently in non-strict mode
// Throws TypeError in strict mode

console.log(arr.at(0)); // 10
```

`at()` does not:

- Change elements.
- Add or remove elements.
- Change the array's length.

**Interview takeaway:** Frozen arrays are readable. `Object.freeze()` restricts mutation, not property access.

## **6. Can you implement&#x20;**`getLastElement()`**&#x20;that works with arrays, strings, typed arrays, and generic iterables?**

**Answer:** Yes. We can handle each type appropriately.

For strings, this implementation returns the last Unicode code point rather than the last UTF-16 code unit.

### **Implementation**

```javascript
function getLastElement(value) {
  if (value == null) {
    throw new TypeError("Value cannot be null or undefined");
  }

  // 1. Strings: return the last Unicode code point.
  if (typeof value === "string") {
    return Array.from(value).at(-1);
  }

  // 2. Ordinary arrays.
  if (Array.isArray(value)) {
    return value.at(-1);
  }

  // 3. Typed arrays.
  if (ArrayBuffer.isView(value) && !(value instanceof DataView)) {
    return value.at(-1);
  }

  // 4. Generic iterables.
  if (typeof value[Symbol.iterator] === "function") {
    let last;

    for (const item of value) {
      last = item;
    }

    return last;
  }

  throw new TypeError("Value is not iterable");
}
```

### **Test cases**

```javascript
// Array
console.log(getLastElement([10, 20, 30]));
// 30

// String
console.log(getLastElement("React"));
// t

// Unicode string
console.log(getLastElement("A😊"));
// 😊

// Typed array
console.log(getLastElement(new Uint8Array([10, 20, 30])));
// 30

// Set
console.log(getLastElement(new Set([10, 20, 30])));
// 30

// Generator
function* generateNumbers() {
  yield 10;
  yield 20;
  yield 30;
}

console.log(getLastElement(generateNumbers()));
// 30

// Empty iterable
console.log(getLastElement([]));
// undefined
```

### **Complexity analysis**

| Input                       | Time | Extra space |
| --------------------------- | ---- | ----------- |
| Array                       | O(1) | O(1)        |
| Typed array                 | O(1) | O(1)        |
| String using `Array.from()` | O(n) | O(n)        |
| Generic iterable            | O(n) | O(1)        |

### **Senior-level edge cases**

**1. Generators are consumed.**

```javascript
function* numbers() {
  yield 10;
  yield 20;
  yield 30;
}

const iterator = numbers();

console.log(getLastElement(iterator)); // 30
console.log(getLastElement(iterator)); // undefined
```

The generator is exhausted after the first call.

**2. Infinite iterables**

```javascript
function* infiniteNumbers() {
  let i = 0;

  while (true) {
    yield i++;
  }
}
```

Calling `getLastElement(infiniteNumbers())` never finishes because there is no last element.

**3. Unicode grapheme clusters**

`Array.from()` handles Unicode code points, but not necessarily complete user-perceived characters. We will address that in question 8.

**Interview takeaway:** Arrays and typed arrays allow direct indexed access. Generic iterables require traversal to discover the last element.

## **7. What happens if the array is modified while an index argument is being evaluated?**

**Answer:** This is an important JavaScript evaluation-order question.

The key detail is that `at()` reads the array's length before converting its index argument.

### **Example 1: Mutation before the method executes**

```javascript
const arr = [10, 20, 30];

const result = arr.at((arr.push(40), -1));

console.log(result); // 40
console.log(arr); // [10, 20, 30, 40]
```

Why?

JavaScript evaluates the method call in this order:

1. Evaluates the receiver (`arr`).
2. Evaluates the argument expression.
3. The argument expression pushes `40`.
4. Calls `at(-1)`.
5. `at()` reads the updated length, which is 4.
6. Returns the element at index 3.

### **Example 2: Mutation during index conversion**

```javascript
const arr = [10, 20, 30];

const index = {
  valueOf() {
    arr.push(40);
    return -1;
  },
};

console.log(arr.at(index)); // 30
console.log(arr); // [10, 20, 30, 40]
```

Why does this return `30`, not `40`?

The internal order is different:

1. `at()` reads and stores the length: `3`.
2. `at()` converts the index object.
3. `valueOf()` pushes `40`.
4. The index becomes `-1`.
5. `at()` calculates `3 + (-1) = 2`.
6. It reads `arr[2]`, which is `30`.

**Important distinction**

Mutation before `at()` executes

The updated length is used.

Mutation during index conversion

The previously read length is used, but the indexed property is accessed afterward.

### **Example 3: Remove an element during index conversion**

```javascript
const arr = [10, 20, 30];

const index = {
  valueOf() {
    arr.pop();
    return -1;
  },
};

console.log(arr.at(index)); // undefined
console.log(arr); // [10, 20]
```

The length was captured as 3, so the calculated index is 2. But the subsequent property access finds no element at index 2.

**Interview takeaway:** `at()` captures length before converting the index, but performs the indexed property access afterward. Side effects during index conversion can therefore affect the returned value.

## **8. How would you handle Unicode grapheme clusters rather than UTF-16 code units?**

**Answer:** Use `Intl.Segmenter` with `granularity: 'grapheme'`.

JavaScript strings use UTF-16. A single visible character can consist of:

- One code point.
- Multiple code points.
- A base character combined with accent marks.
- Multiple emoji joined together.

### **Example 1: Emoji**

```javascript
const str = "A😊B";

console.log(str.at(-2));
// 😊 (first UTF-16 code unit from the end? No: B is last,
// so -2 returns the first surrogate code unit of 😊)
```

More explicitly:

```javascript
console.log(str.at(1)); // First surrogate code unit
console.log(str.at(2)); // Second surrogate code unit
```

### **Example 2: Combining characters**

```javascript
const str = "e\u0301";

// Visually represents é.

console.log(Array.from(str).length);
// 2

console.log(str.length);
// 2
```

Although it looks like one character, it contains two Unicode code points.

### **Solution using&#x20;**`Intl.Segmenter`

```javascript
function getLastGrapheme(str, locale = "en") {
  const segmenter = new Intl.Segmenter(locale, {
    granularity: "grapheme",
  });

  let last;

  for (const item of segmenter.segment(str)) {
    last = item.segment;
  }

  return last;
}
```

### **Test cases**

```javascript
console.log(getLastGrapheme("Hello"));
// o

console.log(getLastGrapheme("A😊"));
// 😊

console.log(getLastGrapheme("cafe\u0301"));
// é (one grapheme cluster)

console.log(getLastGrapheme("👨‍👩‍👧‍👦"));
// 👨‍👩‍👧‍👦 (one grapheme cluster)

console.log(getLastGrapheme(""));
// undefined
```

### **Comparison**

| Method                   | What it handles                 |
| ------------------------ | ------------------------------- |
| `str.at(-1)`             | UTF-16 code unit                |
| `Array.from(str).at(-1)` | Unicode code point              |
| `Intl.Segmenter`         | User-perceived grapheme cluster |

### **Interview takeaway**

Use:

```javascript
str.at(-1);
```

For the last UTF-16 code unit.

```javascript
Array.from(str).at(-1);
```

For the last Unicode code point.

```javascript
getLastGrapheme(str);
```

For the last user-perceived character.

If `Intl.Segmenter` is unavailable in an older environment, use a Unicode grapheme segmentation library rather than assuming `Array.from()` handles every grapheme correctly.

# **Important correction to the polyfill from question 1**

There is one subtle specification detail worth remembering.

Using:

```javascript
Number(value);
```

is not equivalent to the specification's `ToNumber` operation for every input. For example:

```javascript
console.log(Number(10n)); // 10

console.log(+10n); // TypeError
```

The actual `at()` algorithm uses `ToIntegerOrInfinity`, which performs `ToNumber` conversion. Therefore, a more accurate helper uses unary `+`:

```javascript
function toIntegerOrInfinity(value) {
  const number = +value;

  if (Number.isNaN(number) || number === 0) {
    return 0;
  }

  if (!Number.isFinite(number)) {
    return number;
  }

  return Math.trunc(number);
}
```

This correctly throws for `BigInt` and `Symbol` inputs, matching the specification's conversion behavior.

# **Final senior interview revision**

| Question                   | Most important concept                        |
| -------------------------- | --------------------------------------------- |
| Polyfill                   | `ToIntegerOrInfinity` and `LengthOfArrayLike` |
| Throwing length getter     | Exception propagates                          |
| Proxy                      | `get` traps intercept property access         |
| `at()` vs `findLast()`     | Index access vs conditional search            |
| Frozen array               | Reading is allowed                            |
| Generic iterables          | Must iterate to find the last element         |
| Mutation during evaluation | Length is captured before index conversion    |
| Unicode                    | Use `Intl.Segmenter` for grapheme clusters    |

**Three particularly important concepts to master:**

1. JavaScript evaluation order and side effects.
2. Property access, getters, and Proxy traps.
3. The difference between UTF-16 code units, Unicode code points, and grapheme clusters.
