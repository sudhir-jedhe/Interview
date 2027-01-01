Your explanation is correct. There are a few important JavaScript interview details worth adding, especially around **comparison behavior, objects,&#x20;**`NaN`**, and sparse arrays**.

# **1. Difference between&#x20;**`includes()`**,&#x20;**`indexOf()`**, and&#x20;**`find()`

| Feature                     | `includes()`  | `indexOf()`             | `find()`               |
| --------------------------- | ------------- | ----------------------- | ---------------------- |
| Returns                     | Boolean       | Index or `-1`           | Element or `undefined` |
| Comparison                  | SameValueZero | Strict equality (`===`) | Custom callback        |
| Supports conditions         | No            | No                      | Yes                    |
| Finds `NaN`                 | Yes           | No                      | Yes, with `Object.is`  |
| Checks holes as `undefined` | Yes           | No                      | Yes                    |
| Stops after match           | Yes           | Yes                     | Yes                    |

# **2. Important edge cases**

### **Case 1:&#x20;**`NaN`

```javascript
const arr = [1, 2, NaN, 4];

console.log(arr.includes(NaN));
// true

console.log(arr.indexOf(NaN));
// -1

console.log(arr.find((x) => Object.is(x, NaN)));
// NaN
```

**Why?**

- `includes()` uses SameValueZero.
- `indexOf()` uses strict equality.
- `find()` uses whatever comparison you implement in its callback.

Remember:

```javascript
NaN === NaN; // false
Object.is(NaN, NaN); // true
```

### **Case 2: Objects**

```javascript
const obj = { id: 1 };

const arr = [obj];

console.log(arr.includes({ id: 1 }));
// false

console.log(arr.includes(obj));
// true
```

Objects are compared by reference, not by their contents.

To check by property:

```javascript
console.log(arr.find((item) => item.id === 1));
// { id: 1 }
```

Or simply check existence:

```javascript
console.log(arr.some((item) => item.id === 1));
// true
```

### **Case 3: Sparse arrays (holes)**

```javascript
const arr = new Array(3);

console.log(arr.includes(undefined));
// true

console.log(arr.indexOf(undefined));
// -1

console.log(arr.find((x) => x === undefined));
// undefined
```

Why?

- `includes()` treats an empty slot as `undefined`.
- `indexOf()` skips empty slots.
- `find()` visits empty slots and passes `undefined` to the callback.

Be careful: `find()` returning `undefined` cannot distinguish between a matched `undefined` and no match.

### **Case 4: Negative&#x20;**`fromIndex`

```javascript
const arr = [10, 20, 30, 40];

console.log(arr.includes(20, -3));
// true

console.log(arr.indexOf(20, -3));
// 1
```

A negative starting index is calculated relative to the array's length.

# **3. When should you use each method?**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Alex" },
  { id: 3, name: "Sam" },
];
```

**Use&#x20;**`includes()` for simple membership checks:

```javascript
[1, 2, 3].includes(2); // true
```

**Use&#x20;**`indexOf()` when you need the position:

```javascript
[1, 2, 3].indexOf(2); // 1
```

**Use&#x20;**`find()` when you need the matching object:

```javascript
users.find((user) => user.id === 2);
```

**Use&#x20;**`some()` when you only need to know whether a condition matches:

```javascript
users.some((user) => user.id === 2);
// true
```

**Use&#x20;**`Set` for repeated membership checks:

```javascript
const ids = new Set([1, 2, 3, 4, 5]);

console.log(ids.has(3)); // true
```

A `Set` is generally preferable when you perform many membership checks against the same collection.

# **4. Time complexity**

| Method       | Typical time complexity |
| ------------ | ----------------------- |
| `includes()` | O(N)                    |
| `indexOf()`  | O(N)                    |
| `find()`     | O(N)                    |
| `some()`     | O(N)                    |
| `Set.has()`  | Average O(1)            |

`Set` requires O(N) additional space to construct from an array.

# **5. Senior JavaScript interview questions**

Try these important edge cases:

1. Why does `includes(NaN)` return `true`, but `indexOf(NaN)` return `-1`?
2. What is the difference between SameValueZero, SameValue, and strict equality?
3. Why does `includes(undefined)` return `true` for `new Array(3)`?
4. Why can't `find()` reliably distinguish a matched `undefined` from no match?
5. How would you implement `includes()` without using built-in array methods?
6. How would you check whether an array contains an object with a particular `id`?
7. When would you choose `Set.has()` over `includes()`?
8. How do `includes()`, `indexOf()`, and `find()` behave with inherited indexed properties?

**Interview takeaway:** Use `includes()` for membership, `indexOf()` for position, `find()` for retrieving an element by condition, and `some()` for conditional existence checks.

# **JavaScript Array Methods – 8 Advanced Interview Questions**

These questions test JavaScript equality algorithms, sparse arrays, prototype inheritance, array traversal, and implementation skills.

## **1. Why does&#x20;**`includes(NaN)`**&#x20;return&#x20;**`true`**, but&#x20;**`indexOf(NaN)`**&#x20;return&#x20;**`-1`**?**

The reason is that they use different equality algorithms.

```javascript
const arr = [1, 2, NaN, 4];

console.log(arr.includes(NaN)); // true
console.log(arr.indexOf(NaN)); // -1
```

### `includes()`**&#x20;uses SameValueZero**

SameValueZero considers `NaN` equal to itself.

```javascript
console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true
```

### `indexOf()`**&#x20;uses strict equality**

Strict equality considers `NaN` unequal to every value, including itself.

Conceptually:

```javascript
NaN === NaN; // false
```

**Interview takeaway:** Use `includes()` when you need to check whether an array contains `NaN`.

## **2. Difference between SameValueZero, SameValue, and Strict Equality**

JavaScript has three important comparison algorithms.

| Comparison           | `===` | `Object.is()` | SameValueZero |
| -------------------- | ----- | ------------- | ------------- |
| `NaN`, `NaN`         | false | true          | true          |
| `+0`, `-0`           | true  | false         | true          |
| `1`, `"1"`           | false | false         | false         |
| `"hello"`, `"hello"` | true  | true          | true          |

### **Example 1: NaN**

```javascript
console.log(NaN === NaN);
// false

console.log(Object.is(NaN, NaN));
// true
```

### **Example 2: Positive zero and negative zero**

```javascript
console.log(+0 === -0);
// true

console.log(Object.is(+0, -0));
// false
```

### **Example 3: SameValueZero**

JavaScript doesn't expose a global `SameValueZero()` function, but we can implement it:

```javascript
function sameValueZero(a, b) {
  return a === b || (a !== a && b !== b);
}

console.log(sameValueZero(NaN, NaN)); // true
console.log(sameValueZero(+0, -0)); // true
console.log(sameValueZero(10, 10)); // true
```

Why does `a !== a` detect `NaN`?

Because `NaN` is the only JavaScript value that is not equal to itself under strict equality.

### **Where are they used?**

| JavaScript operation         | Equality algorithm |
| ---------------------------- | ------------------ |
| `===`                        | Strict Equality    |
| `Object.is()`                | SameValue          |
| `Array.prototype.includes()` | SameValueZero      |
| `Array.prototype.indexOf()`  | Strict Equality    |
| `Set.has()`                  | SameValueZero      |
| `Map` key matching           | SameValueZero      |

## **3. Why does&#x20;**`includes(undefined)`**&#x20;return&#x20;**`true`**&#x20;for&#x20;**`new Array(3)`**?**

Consider:

```javascript
const arr = new Array(3);

console.log(arr.length); // 3
console.log(Object.keys(arr)); // []
console.log(arr.includes(undefined)); // true
```

The array has three empty slots, also called holes.

A hole is not an explicitly stored `undefined` value.

However, `includes()` reads each index as if accessing the property.

```javascript
console.log(arr[0]); // undefined
console.log(arr[1]); // undefined
console.log(arr[2]); // undefined
```

Therefore:

```javascript
arr.includes(undefined); // true
```

### **Compare with an explicitly populated array**

```javascript
const a = new Array(3);
const b = [undefined, undefined, undefined];

console.log(Object.hasOwn(a, 0)); // false
console.log(Object.hasOwn(b, 0)); // true
```

Both arrays return `true` for:

```javascript
.includes(undefined)
```

But their indexed properties are different.

**Interview takeaway:** A hole and an explicit `undefined` can produce the same result when reading an array index, but they are not structurally identical.

## **4. Why can't&#x20;**`find()`**&#x20;reliably distinguish a matched&#x20;**`undefined`**&#x20;from no match?**

Because `find()` returns `undefined` in both situations.

### **Example A: Match found**

```javascript
const arr = [10, undefined, 30];

const result = arr.find((value) => value === undefined);

console.log(result); // undefined
```

### **Example B: No match**

```javascript
const arr = [10, 20, 30];

const result = arr.find((value) => value === undefined);

console.log(result); // undefined
```

Both results are identical.

### **Solution A: Use&#x20;**`findIndex()`

```javascript
const arr = [10, undefined, 30];

const index = arr.findIndex((value) => value === undefined);

console.log(index); // 1
```

If no match exists, `findIndex()` returns `-1`.

### **Solution B: Use&#x20;**`some()`**&#x20;when you only need existence**

```javascript
const arr = [10, undefined, 30];

const exists = arr.some((value) => value === undefined);

console.log(exists); // true
```

### **Solution C: Return an explicit result object**

```javascript
function findWithStatus(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];

    if (callback(value, i, arr)) {
      return {
        found: true,
        value,
        index: i,
      };
    }
  }

  return {
    found: false,
    value: undefined,
    index: -1,
  };
}
```

Usage:

```javascript
const result = findWithStatus(
  [10, undefined, 30],
  (value) => value === undefined,
);

console.log(result);
```

Output:

```javascript
{
  found: true,
  value: undefined,
  index: 1
}
```

Notice that this implementation visits holes too, just like native `find()`.

## **5. Implement&#x20;**`includes()`**&#x20;without using built-in array methods**

We need to reproduce the important behavior of native `includes()`:

- SameValueZero comparison.
- Sparse array handling.
- Negative `fromIndex`.
- No mutation.
- Array-like object support.

### **Implementation**

```javascript
function customIncludes(array, searchElement, fromIndex = 0) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  const obj = Object(array);
  const length = Number(obj.length) >>> 0;

  if (length === 0) {
    return false;
  }

  let start = Number(fromIndex) || 0;

  if (start === Infinity) return false;
  if (start === -Infinity) start = 0;

  start = Math.trunc(start);

  if (start < 0) {
    start = Math.max(length + start, 0);
  }

  for (let i = start; i < length; i++) {
    const value = obj[i];

    if (
      value === searchElement ||
      (value !== value && searchElement !== searchElement)
    ) {
      return true;
    }
  }

  return false;
}
```

### **Test cases**

```javascript
console.log(customIncludes([1, 2, 3], 2));
// true

console.log(customIncludes([1, 2, 3], 5));
// false

console.log(customIncludes([NaN], NaN));
// true

console.log(customIncludes([+0], -0));
// true

console.log(customIncludes(new Array(3), undefined));
// true

console.log(customIncludes([10, 20, 30], 20, -2));
// true
```

### **Complexity**

- Time: O(N) worst case.
- Auxiliary space: O(1).

**Implementation note:** This is an interview-friendly approximation for ordinary arrays and array-like objects, not a complete specification-level polyfill. Native `includes()` also has precise handling for `length` conversion, `fromIndex` conversion, and property access through proxies and getters.

## **6. How would you check whether an array contains an object with a particular&#x20;**`id`**?**

Suppose:

```javascript
const users = [
  { id: 101, name: "John" },
  { id: 102, name: "Alex" },
  { id: 103, name: "Sam" },
];
```

### **Approach A:&#x20;**`some()`**&#x20;– recommended for existence**

```javascript
const exists = users.some((user) => user.id === 102);

console.log(exists); // true
```

Use this when you only need a Boolean.

### **Approach B:&#x20;**`find()`**&#x20;– retrieve the object**

```javascript
const user = users.find((user) => user.id === 102);

console.log(user);
// { id: 102, name: "Alex" }
```

### **Approach C:&#x20;**`findIndex()`**&#x20;– retrieve its position**

```javascript
const index = users.findIndex((user) => user.id === 102);

console.log(index); // 1
```

### **Approach D:&#x20;**`Set`**&#x20;– repeated lookups**

```javascript
const userIds = new Set();

for (const user of users) {
  userIds.add(user.id);
}

console.log(userIds.has(102)); // true
```

| Requirement         | Method        |
| ------------------- | ------------- |
| Check existence     | `some()`      |
| Get matching object | `find()`      |
| Get matching index  | `findIndex()` |
| Repeated ID lookups | `Set`         |

Remember that object comparisons are reference-based. For example:

```javascript
const a = { id: 1 };
const b = { id: 1 };

console.log(a === b); // false
```

Compare `id` explicitly when you want logical object matching.

## **7. When would you choose&#x20;**`Set.has()`**&#x20;over&#x20;**`includes()`**?**

Use `includes()` when you have a small array or perform occasional membership checks.

Use `Set.has()` when you perform many membership checks against the same collection.

### **Example: Repeated searches**

```javascript
const users = Array.from({ length: 100000 }, (_, i) => i);

// Array lookup
console.log(users.includes(99999));

// Set lookup
const userSet = new Set(users);

console.log(userSet.has(99999));
```

### **Complexity comparison**

| Operation        | Average time |
| ---------------- | ------------ |
| `includes()`     | O(N)         |
| `Set.has()`      | O(1)         |
| `new Set(array)` | O(N)         |

Example:

```javascript
const allowedIds = [101, 102, 103, 104, 105];

// Build once
const allowedIdSet = new Set(allowedIds);

// Reuse for many checks
console.log(allowedIdSet.has(103));
console.log(allowedIdSet.has(105));
console.log(allowedIdSet.has(999));
```

### **Important differences**

**1. Duplicate values**

```javascript
const arr = [1, 2, 2, 3];

console.log(arr.includes(2)); // true

const set = new Set(arr);

console.log(set.size); // 3
```

**2. Equality**

Both use SameValueZero:

```javascript
const arr = [NaN];
const set = new Set([NaN]);

console.log(arr.includes(NaN)); // true
console.log(set.has(NaN)); // true
```

**3. Memory**

A `Set` requires additional memory to store its entries.

**Interview takeaway:** Don't convert an array to a Set for just one lookup. The conversion itself costs O(N). It becomes useful when the same collection is searched repeatedly.

## **8. How do&#x20;**`includes()`**,&#x20;**`indexOf()`**, and&#x20;**`find()`**&#x20;behave with inherited indexed properties?**

This is a particularly interesting JavaScript prototype-chain question.

### **Example**

```javascript
Array.prototype[1] = 100;

const arr = new Array(3);

console.log(arr);
console.log(Object.hasOwn(arr, 1)); // false
console.log(1 in arr); // true
```

Index `1` is not an own property, but it exists on `Array.prototype`.

Now consider the three methods.

### **A.&#x20;**`includes()`

```javascript
console.log(arr.includes(100));
// true
```

`includes()` reads the value at each index using property access.

Because index `1` is inherited, it reads `100`.

### **B.&#x20;**`indexOf()`

```javascript
console.log(arr.indexOf(100));
// 1
```

`indexOf()` checks whether the property exists using the equivalent of `HasProperty`.

`HasProperty` checks both own and inherited properties.

Therefore, it also finds the inherited value.

### **C.&#x20;**`find()`

```javascript
console.log(arr.find((value) => value === 100));
// 100
```

`find()` also reads every index, including holes.

It therefore sees the inherited value at index `1`.

### **Comparison**

| Method       | Reads inherited indexed properties? | Visits absent holes? |
| ------------ | ----------------------------------- | -------------------- |
| `includes()` | Yes                                 | Yes                  |
| `indexOf()`  | Yes                                 | No                   |
| `find()`     | Yes                                 | Yes                  |

### **Important: What if there is no inherited property?**

```javascript
const arr = new Array(3);

console.log(arr.includes(undefined));
// true

console.log(arr.indexOf(undefined));
// -1

console.log(arr.find((x) => x === undefined));
// undefined
```

Here, `indexOf()` skips absent indices because `HasProperty` returns false.

`includes()` and `find()` read the indices and obtain `undefined`.

**Cleanup:**

Always remove the temporary prototype modification:

```javascript
delete Array.prototype[1];
```

Avoid modifying built-in prototypes in production applications.

# **Final interview cheat sheet**

| Concept           | Key point                           |
| ----------------- | ----------------------------------- |
| `includes()`      | SameValueZero; visits holes         |
| `indexOf()`       | Strict equality; skips absent holes |
| `find()`          | Callback-based; visits holes        |
| `findIndex()`     | Returns index or `-1`               |
| `some()`          | Returns Boolean                     |
| `Set.has()`       | Average O(1) membership lookup      |
| `Object.is()`     | SameValue comparison                |
| `===`             | Strict equality                     |
| `in`              | Checks own and inherited properties |
| `Object.hasOwn()` | Checks own properties only          |

## **Additional senior-level practice**

Try implementing these next:

1. Implement `customIndexOf()` with native-like behavior.
2. Implement `customFind()` without built-in array methods.
3. Implement `customSome()` and `customEvery()`.
4. Implement `customIncludes()` that correctly handles `Symbol`, `BigInt`, `NaN`, and negative `fromIndex`.
5. Explain the difference between `HasProperty` and `Get` in JavaScript.
6. Explain why modifying `Array.prototype` can affect array iteration.
7. Implement a membership lookup utility that chooses between an array and a Set based on expected lookup frequency.

The most important distinction to remember for interviews is `includes()`**&#x20;and&#x20;**`find()`**&#x20;read every index, whereas&#x20;**`indexOf()`**&#x20;first checks whether the property exists.**

# **JavaScript Array Methods – 7 Custom Implementations**

We'll implement these methods using loops rather than built-in array iteration methods.

The important concepts behind these implementations are:

- SameValueZero vs strict equality.
- Sparse arrays and holes.
- Own properties vs inherited properties.
- `HasProperty` vs `Get`.
- Negative indexes and type conversion.
- Early termination.
- Time and space complexity.

One important rule: JavaScript array methods are generic. Most can operate on array-like objects, not just actual arrays.

# **1. Implement&#x20;**`customIndexOf()`**&#x20;with native-like behavior**

## **Problem statement**

Implement a function equivalent to `Array.prototype.indexOf()`.

Requirements:

1. Return the first matching index.
2. Return `-1` if no match exists.
3. Use strict equality (`===`).
4. Skip empty slots in sparse arrays.
5. Support negative `fromIndex`.
6. Support array-like objects.

### **Implementation**

```javascript
function customIndexOf(array, searchElement, fromIndex = 0) {
  if (array == null) {
    throw new TypeError("Cannot read properties of null or undefined");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  if (length === 0) {
    return -1;
  }

  let start = toIntegerOrInfinity(fromIndex);

  if (start === Infinity) {
    return -1;
  }

  if (start === -Infinity) {
    start = 0;
  } else if (start < 0) {
    start = Math.max(length + start, 0);
  }

  for (let i = start; i < length; i++) {
    // Equivalent to HasProperty
    if (i in obj) {
      if (obj[i] === searchElement) {
        return i;
      }
    }
  }

  return -1;
}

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
  const number = toIntegerOrInfinity(value);

  if (number <= 0) return 0;
  if (number === Infinity) return Number.MAX_SAFE_INTEGER;

  return Math.min(number, Number.MAX_SAFE_INTEGER);
}
```

### **Test cases**

```javascript
console.log(customIndexOf([10, 20, 30], 20));
// 1

console.log(customIndexOf([10, 20, 30], 50));
// -1

console.log(customIndexOf([10, 20, 30], 20, -2));
// 1

console.log(customIndexOf([NaN], NaN));
// -1
```

### **Sparse array test**

```javascript
const arr = new Array(3);

console.log(customIndexOf(arr, undefined));
// -1
```

Why?

The array has holes, not actual `undefined` properties. `indexOf()` skips those holes.

### **Complexity**

- Time: O(N) worst case.
- Space: O(1).

# **2. Implement&#x20;**`customFind()`**&#x20;without built-in array methods**

## **Problem statement**

Implement a function equivalent to `Array.prototype.find()`.

Requirements:

1. Return the first matching element.
2. Return `undefined` if no match exists.
3. Accept a callback.
4. Support `thisArg`.
5. Visit sparse array holes.
6. Pass `(value, index, array)` to the callback.

### **Implementation**

```javascript
function customFind(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  for (let i = 0; i < length; i++) {
    // Get reads the index even if it is a hole.
    const value = obj[i];

    if (callback.call(thisArg, value, i, obj)) {
      return value;
    }
  }

  return undefined;
}
```

### **Example**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Alex" },
  { id: 3, name: "Sam" },
];

const result = customFind(users, (user) => user.id === 2);

console.log(result);
// { id: 2, name: "Alex" }
```

### **Sparse array test**

```javascript
const arr = new Array(3);

customFind(arr, (value, index) => {
  console.log(index, value);
  return false;
});
```

Output:

```plaintext
0 undefined
1 undefined
2 undefined
```

Unlike `indexOf()`, `find()` visits holes.

### **Complexity**

- Time: O(N) worst case.
- Space: O(1).

### **Important correction: exact numeric conversion**

For specification-like behavior, replace the earlier `toIntegerOrInfinity()` helper with this version:

```javascript
function toIntegerOrInfinity(value) {
  // Unary + follows JavaScript ToNumber semantics:
  // unlike Number(1n), +1n throws TypeError.
  const number = +value;

  if (Number.isNaN(number) || number === 0) {
    return 0;
  }

  if (!Number.isFinite(number)) {
    return number;
  }

  return Math.trunc(number);
}

function toLength(value) {
  const length = toIntegerOrInfinity(value);

  if (length <= 0) return 0;
  if (length === Infinity) return Number.MAX_SAFE_INTEGER;

  return Math.min(length, Number.MAX_SAFE_INTEGER);
}
```

This matters because native array methods use abstract `ToNumber` conversion. For example:

```javascript
Number(10n); // 10
+10n; // TypeError

Number(Symbol("x")); // TypeError
```

# **3. Implement&#x20;**`customSome()`**&#x20;and&#x20;**`customEvery()`

## **Problem statement**

Implement two methods that test whether array elements satisfy a condition.

- `some()` returns `true` if at least one element matches.
- `every()` returns `true` only if all elements match.

Both methods skip holes but visit inherited indexed properties.

### **Implementation: customSome**

```javascript
function customSome(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  for (let i = 0; i < length; i++) {
    if (i in obj) {
      const value = obj[i];

      if (callback.call(thisArg, value, i, obj)) {
        return true;
      }
    }
  }

  return false;
}
```

### **Example**

```javascript
const numbers = [1, 3, 5, 8, 9];

console.log(customSome(numbers, (value) => value % 2 === 0));
// true
```

It stops at the first even number.

### **Implementation: customEvery**

```javascript
function customEvery(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  for (let i = 0; i < length; i++) {
    if (i in obj) {
      const value = obj[i];

      if (!callback.call(thisArg, value, i, obj)) {
        return false;
      }
    }
  }

  return true;
}
```

### **Example**

```javascript
const numbers = [2, 4, 6, 8];

console.log(customEvery(numbers, (value) => value % 2 === 0));
// true

console.log(customEvery(numbers, (value) => value > 5));
// false
```

### **Important: Empty array behavior**

```javascript
console.log([].some((x) => x > 0));
// false

console.log([].every((x) => x > 0));
// true
```

Why does `every()` return `true`?

Because there is no element that violates the condition. This is called _vacuous truth_.

### **Sparse array behavior**

```javascript
const arr = new Array(3);

console.log(customSome(arr, (x) => x === undefined));
// false

console.log(customEvery(arr, (x) => x === undefined));
// true
```

Both methods skip holes, so neither callback is executed.

### **Complexity**

| Method    | Best case | Worst case |
| --------- | --------- | ---------- |
| `some()`  | O(1)      | O(N)       |
| `every()` | O(1)      | O(N)       |

Auxiliary space: O(1).

# **4. Implement&#x20;**`customIncludes()`**&#x20;handling Symbol, BigInt, NaN, and negative fromIndex**

## **Problem statement**

Implement native-like `includes()` behavior.

Requirements:

1. Use SameValueZero.
2. Support `NaN`.
3. Support `Symbol` and `BigInt` as search values.
4. Handle positive and negative `fromIndex`.
5. Visit sparse array holes.
6. Support array-like objects.
7. Throw for `Symbol` or `BigInt` used as `fromIndex`, as native `includes()` does.

### **Implementation**

```javascript
function sameValueZero(a, b) {
  return a === b || (a !== a && b !== b);
}

function customIncludes(array, searchElement, fromIndex = 0) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  if (length === 0) {
    return false;
  }

  let start = toIntegerOrInfinity(fromIndex);

  if (start === Infinity) {
    return false;
  }

  if (start === -Infinity) {
    start = 0;
  } else if (start < 0) {
    start = Math.max(length + start, 0);
  }

  for (let i = start; i < length; i++) {
    const value = obj[i];

    if (sameValueZero(value, searchElement)) {
      return true;
    }
  }

  return false;
}
```

### **Test 1: NaN**

```javascript
console.log(customIncludes([1, NaN, 3], NaN));
// true
```

### **Test 2: Symbol**

```javascript
const token = Symbol("token");

console.log(customIncludes([token], token));
// true

console.log(customIncludes([token], Symbol("token")));
// false
```

Symbols compare by identity. Two separately created symbols with the same description are different values.

### **Test 3: BigInt**

```javascript
console.log(customIncludes([10n, 20n, 30n], 20n));
// true

console.log(customIncludes([10n, 20n], 20));
// false
```

BigInt and Number values are different types and do not compare equal under SameValueZero.

### **Test 4: Negative&#x20;**`fromIndex`

```javascript
const arr = [10, 20, 30, 40, 50];

console.log(customIncludes(arr, 40, -2));
// true

console.log(customIncludes(arr, 10, -2));
// false
```

A negative `fromIndex` is calculated from the end:

\\[ start = \max(length + fromIndex, 0) \\]

### **Test 5: Negative infinity and positive infinity**

```javascript
console.log(customIncludes([10, 20], 10, -Infinity));
// true

console.log(customIncludes([10, 20], 10, Infinity));
// false
```

### **Test 6: Invalid&#x20;**`fromIndex`

```javascript
console.log(customIncludes([1, 2], 1, 1n));
// TypeError

console.log(customIncludes([1, 2], 1, Symbol("index")));
// TypeError
```

These match native conversion behavior.

### **Test 7: Sparse array**

```javascript
const sparse = new Array(3);

console.log(customIncludes(sparse, undefined));
// true
```

### **Complexity**

- Time: O(N) worst case.
- Auxiliary space: O(1).

This implementation closely follows the native algorithm for ordinary arrays and array-like objects. Full specification equivalence for exotic objects, proxies, and unusual property access behavior requires additional care.

# **5. Difference between&#x20;**`HasProperty`**&#x20;and&#x20;**`Get`

These are two fundamental JavaScript object operations.

## `HasProperty`

Checks whether a property exists on an object or anywhere in its prototype chain.

Equivalent JavaScript operator:

```javascript
property in object;
```

Example:

```javascript
const parent = {
  name: "John",
};

const child = Object.create(parent);

console.log("name" in child);
// true

console.log(Object.hasOwn(child, "name"));
// false
```

The property exists, but it is inherited.

## `Get`

Reads the value of a property, searching the prototype chain if necessary.

Equivalent JavaScript syntax:

```javascript
object[property];
```

Example:

```javascript
const parent = {
  name: "John",
};

const child = Object.create(parent);

console.log(child.name);
// John
```

### **Key differences**

| Feature                | HasProperty     | Get            |
| ---------------------- | --------------- | -------------- |
| Purpose                | Check existence | Read value     |
| Checks prototype chain | Yes             | Yes            |
| Returns                | Boolean         | Property value |
| JavaScript equivalent  | `key in obj`    | `obj[key]`     |

### **Important example: Missing property vs undefined**

```javascript
const obj = {
  name: undefined,
};

console.log("name" in obj);
// true

console.log(obj.name);
// undefined

console.log("age" in obj);
// false

console.log(obj.age);
// undefined
```

Both property reads return `undefined`, but their existence is different.

### **How array methods use these operations**

This is particularly important for sparse arrays.

```javascript
const arr = new Array(3);

console.log(arr.includes(undefined));
// true

console.log(arr.indexOf(undefined));
// -1

console.log(arr.find((x) => x === undefined));
// undefined
```

Conceptually:

| Method       | Operation                 |
| ------------ | ------------------------- |
| `includes()` | `Get`                     |
| `indexOf()`  | `HasProperty`, then `Get` |
| `find()`     | `Get`                     |
| `some()`     | `HasProperty`, then `Get` |
| `every()`    | `HasProperty`, then `Get` |

This explains why `includes()` and `find()` visit holes, while `indexOf()`, `some()`, and `every()` skip absent properties.

# **6. Why can modifying&#x20;**`Array.prototype`**&#x20;affect array iteration?**

JavaScript objects use prototype inheritance.

Arrays inherit from `Array.prototype`, so adding an indexed property to the prototype can affect arrays that don't have that index themselves.

### **Example**

```javascript
Array.prototype[1] = 100;

const arr = [10, , 30];

console.log(arr[1]);
// 100

console.log(1 in arr);
// true

console.log(Object.hasOwn(arr, 1));
// false
```

The array has a hole at index `1`, but the prototype supplies its value.

### **Effect on different iteration methods**

```javascript
Array.prototype[1] = 100;

const arr = [10, , 30];

arr.forEach((value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
0 10
1 100
2 30
```

`forEach()` visits index `1` because the property exists in the prototype chain.

### **Compare different iteration mechanisms**

```javascript
Array.prototype[1] = 100;

const arr = [10, , 30];

console.log("for...of");

for (const value of arr) {
  console.log(value);
}

console.log("for...in");

for (const key in arr) {
  console.log(key, arr[key]);
}
```

Expected behavior:

| Iteration                   | Inherited index `1`                     |
| --------------------------- | --------------------------------------- |
| `for` loop reading `arr[i]` | Reads `100`                             |
| `for...of`                  | Yields `100`                            |
| `for...in`                  | Enumerates `1` because it is enumerable |
| `forEach()`                 | Visits index `1`                        |
| `map()`                     | Visits index `1`                        |
| `filter()`                  | Visits index `1`                        |
| `indexOf()`                 | Can find inherited value                |
| `includes()`                | Reads inherited value                   |
| `find()`                    | Reads inherited value                   |

`for...in` has an additional difference: it enumerates enumerable inherited properties, not just indexed array properties.

### **Why is prototype pollution dangerous?**

Suppose a library adds an unexpected property:

```javascript
Array.prototype[0] = "unexpected";
```

Now:

```javascript
const values = new Array(2);

values.forEach((value) => {
  console.log(value);
});
```

The callback executes for the inherited index.

This can cause:

- Unexpected iteration results.
- Incorrect calculations.
- Unexpected behavior in third-party libraries.
- Security and data-integrity problems.

**Best practice:** Avoid modifying built-in prototypes such as `Array.prototype`, `Object.prototype`, and `String.prototype`.

Clean up examples that modify prototypes:

```javascript
delete Array.prototype[1];
delete Array.prototype[0];
```

# **7. Implement a membership lookup utility choosing between Array and Set**

## **Problem statement**

We have a collection of IDs and need to check membership.

For example:

```javascript
const userIds = [101, 102, 103, 104, 105];
```

If we perform only one lookup, an array is simple.

If we perform thousands of lookups, a Set is generally more efficient.

We want a utility that chooses a strategy based on:

- Collection size.
- Expected number of lookups.
- Configurable thresholds.

## **Implementation**

```javascript
function createMembershipLookup(
  values,
  { expectedLookups = 1, minSetSize = 32, minExpectedLookups = 3 } = {},
) {
  if (!Number.isInteger(expectedLookups) || expectedLookups < 0) {
    throw new TypeError("expectedLookups must be a non-negative integer");
  }

  if (!Number.isInteger(minSetSize) || minSetSize < 0) {
    throw new TypeError("minSetSize must be a non-negative integer");
  }

  if (!Number.isInteger(minExpectedLookups) || minExpectedLookups < 0) {
    throw new TypeError("minExpectedLookups must be a non-negative integer");
  }

  const items = Array.from(values);

  const useSet =
    items.length >= minSetSize && expectedLookups >= minExpectedLookups;

  if (useSet) {
    const set = new Set(items);

    return {
      has(value) {
        return set.has(value);
      },

      strategy: "Set",
      size: items.length,
    };
  }

  return {
    has(value) {
      for (let i = 0; i < items.length; i++) {
        if (sameValueZero(items[i], value)) {
          return true;
        }
      }

      return false;
    },

    strategy: "Array",
    size: items.length,
  };
}
```

### **Example A: Small collection**

```javascript
const smallLookup = createMembershipLookup([101, 102, 103], {
  expectedLookups: 1,
});

console.log(smallLookup.strategy);
// Array

console.log(smallLookup.has(102));
// true
```

### **Example B: Large collection with repeated lookups**

```javascript
const largeLookup = createMembershipLookup(
  Array.from({ length: 100000 }, (_, i) => i),
  {
    expectedLookups: 1000,
  },
);

console.log(largeLookup.strategy);
// Set

console.log(largeLookup.has(99999));
// true
```

### **Complexity comparison**

Let:

- N = number of collection elements.
- Q = expected number of lookups.

| Strategy | Construction      | Lookup       | Total expected cost |
| -------- | ----------------- | ------------ | ------------------- |
| Array    | O(1), if retained | O(N)         | O(Q × N)            |
| Set      | O(N)              | Average O(1) | O(N + Q)            |

The thresholds in this utility are configurable heuristics, not universal performance break-even points. Actual performance depends on the JavaScript engine, data size, memory pressure, and lookup distribution.

### **Important considerations**

1. A Set removes duplicates.
2. Both strategies use SameValueZero comparison.
3. The utility snapshots its input using `Array.from()`, so subsequent changes to the original collection don't affect lookups.
4. Set requires additional memory.
5. If the collection changes frequently, rebuilding the Set can be expensive.

# **Final interview revision**

## **Array method behavior matrix**

| Method        | Comparison      | Visits holes? | Returns |
| ------------- | --------------- | ------------- | ------- |
| `includes()`  | SameValueZero   | Yes           | Boolean |
| `indexOf()`   | Strict equality | No            | Index   |
| `find()`      | Callback        | Yes           | Element |
| `some()`      | Callback        | No            | Boolean |
| `every()`     | Callback        | No            | Boolean |
| `findIndex()` | Callback        | Yes           | Index   |

**Important internal operations**

- `Get`: Reads a property, including inherited properties.
- `HasProperty`: Checks own and inherited property existence.
- `Object.hasOwn()`: Checks only own properties.
- `SameValueZero`: Treats `NaN` as equal to itself and `+0` as equal to `-0`.

## **Additional senior-level challenges**

1. Implement `customMap()` and `customFilter()` with native-like sparse-array behavior.
2. Implement `customReduce()` including the no-initial-value case.
3. Explain how array methods behave if the callback deletes or adds elements during iteration.
4. Explain why array methods capture the initial length before starting iteration.
5. Implement a generic `ToLength()` helper and explain its conversion rules.
6. Explain how proxies can intercept `Get` and `HasProperty`.
7. Implement a `WeakSet`-based cycle detector for nested objects.

**Most important interview concept:** Understand the difference between reading an indexed property (`Get`) and checking whether it exists (`HasProperty`). This single distinction explains many otherwise surprising behaviors of JavaScript array methods.

# **JavaScript Array Internals – 7 Advanced Interview Questions**

These topics are important for understanding how native JavaScript array methods work internally, especially with sparse arrays, prototype inheritance, callbacks, and proxies.

We'll use specification-inspired implementations rather than simple loops wherever possible.

# **1. Implement&#x20;**`customMap()`**&#x20;and&#x20;**`customFilter()`**&#x20;with native-like sparse-array behavior**

## **A.&#x20;**`customMap()`

### **Problem statement**

Implement a custom version of `Array.prototype.map()`.

Requirements:

1. Return a new array.
2. Preserve the original array's length.
3. Skip holes in the source array.
4. Preserve holes at corresponding indexes.
5. Visit inherited indexed properties.
6. Pass `(value, index, array)` to the callback.
7. Support `thisArg`.

### **Implementation**

```javascript
function customMap(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  // Native map creates an array with the original length.
  const result = new Array(length);

  for (let i = 0; i < length; i++) {
    // HasProperty checks own and inherited properties.
    if (i in obj) {
      const value = obj[i];

      const mappedValue = callback.call(thisArg, value, i, obj);

      // Assignment creates the corresponding result property.
      result[i] = mappedValue;
    }
  }

  return result;
}
```

### **Example 1: Normal array**

```javascript
const numbers = [1, 2, 3];

const result = customMap(numbers, (value) => value * 2);

console.log(result);
// [2, 4, 6]
```

### **Example 2: Sparse array**

```javascript
const numbers = [1, , 3];

const result = customMap(numbers, (value) => value * 2);

console.log(result);
// [2, empty, 6]

console.log(result.length);
// 3

console.log(Object.hasOwn(result, 1));
// false
```

The hole remains a hole because the callback is not executed for index `1`.

### **Example 3: Inherited indexed property**

```javascript
const prototype = { 1: 100 };
const numbers = [10, , 30];

Object.setPrototypeOf(numbers, prototype);

const result = customMap(numbers, (value) => value * 2);

console.log(result);
// [20, 200, 60]
```

Index `1` is inherited, so `map()` visits it.

For actual arrays, replacing the prototype this way removes the normal `Array.prototype` from the chain. In production, use a carefully controlled prototype setup or a temporary `Array.prototype` property when demonstrating inheritance.

### **Complexity**

- Time: O(N).
- Space: O(N) for the result.

## **B.&#x20;**`customFilter()`

### **Problem statement**

Implement a custom version of `Array.prototype.filter()`.

Requirements:

1. Return a new array.
2. Include only elements passing the callback.
3. Skip holes.
4. Visit inherited indexed properties.
5. Produce a compact result without holes.
6. Support `thisArg`.

### **Implementation**

```javascript
function customFilter(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  const result = [];
  let resultIndex = 0;

  for (let i = 0; i < length; i++) {
    if (i in obj) {
      const value = obj[i];

      if (callback.call(thisArg, value, i, obj)) {
        result[resultIndex] = value;
        resultIndex++;
      }
    }
  }

  return result;
}
```

### **Example**

```javascript
const numbers = [1, , 2, 3, , 4];

const result = customFilter(numbers, (value) => value % 2 === 0);

console.log(result);
// [2, 4]
```

Unlike `map()`, `filter()` does not preserve the original array length or hole positions.

### **Comparison**

| Feature                  | `map()`             | `filter()`          |
| ------------------------ | ------------------- | ------------------- |
| Returns new array        | Yes                 | Yes                 |
| Preserves source length  | Yes                 | No                  |
| Preserves holes          | Yes                 | No                  |
| Skips holes              | Yes                 | Yes                 |
| Visits inherited indexes | Yes                 | Yes                 |
| Callback arguments       | Value, index, array | Value, index, array |

**Interview takeaway:** `map()` preserves index positions; `filter()` compacts the matching values.

# **2. Implement&#x20;**`customReduce()`**&#x20;including the no-initial-value case**

## **Problem statement**

Implement a custom version of `Array.prototype.reduce()`.

Requirements:

1. Accept a callback and optional initial value.
2. If an initial value exists, use it as the accumulator.
3. Otherwise, use the first present element as the accumulator.
4. Skip holes.
5. Visit inherited indexed properties.
6. Throw a `TypeError` if the array has no present elements and no initial value.

### **Implementation**

```javascript
function customReduce(array, callback, ...initialArgs) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = toLength(obj.length);

  const hasInitialValue = initialArgs.length > 0;

  let accumulator;
  let startIndex = 0;

  if (hasInitialValue) {
    accumulator = initialArgs[0];
  } else {
    let found = false;

    while (startIndex < length) {
      if (startIndex in obj) {
        accumulator = obj[startIndex];
        found = true;
        startIndex++;
        break;
      }

      startIndex++;
    }

    if (!found) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
  }

  for (let i = startIndex; i < length; i++) {
    if (i in obj) {
      accumulator = callback(accumulator, obj[i], i, obj);
    }
  }

  return accumulator;
}
```

### **Example A: With initial value**

```javascript
const numbers = [1, 2, 3, 4];

const result = customReduce(numbers, (acc, value) => acc + value, 0);

console.log(result);
// 10
```

### **Example B: Without initial value**

```javascript
const numbers = [1, 2, 3, 4];

const result = customReduce(numbers, (acc, value) => acc + value);

console.log(result);
// 10
```

The first present element (`1`) becomes the accumulator. The callback starts at index `1`.

### **Example C: Sparse array**

```javascript
const numbers = [, , 10, 20];

const result = customReduce(numbers, (acc, value) => acc + value);

console.log(result);
// 30
```

The first present element is `10`, not index `0`.

### **Example D: Empty array**

```javascript
customReduce([], (acc, value) => acc + value);
// TypeError
```

But:

```javascript
customReduce([], (acc, value) => acc + value, 0);
// 0
```

### **Important interview edge case: Explicit&#x20;**`undefined`

```javascript
const result = customReduce(
  [10, 20],
  (acc, value) => {
    console.log(acc, value);
    return value;
  },
  undefined,
);
```

Output:

```plaintext
undefined 10
10 20
```

An explicitly supplied `undefined` is still an initial value.

That is why we use:

```javascript
initialArgs.length > 0;
```

instead of:

```javascript
initialValue !== undefined;
```

### **Complexity**

- Time: O(N).
- Auxiliary space: O(1).

# **3. How do array methods behave if callbacks delete or add elements during iteration?**

This is an important question because array methods capture the initial length but check indexed properties dynamically.

Consider:

```javascript
const arr = [10, 20, 30, 40];

const result = arr.map((value, index) => {
  if (index === 0) {
    delete arr[2];
    arr[3] = 100;
    arr.push(50);
  }

  return value * 2;
});

console.log(result);
```

Output:

```javascript
[20, 40, empty, 200];
```

Let's understand why.

## **Case A: Deleting a future element**

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index) => {
  if (index === 0) {
    delete arr[2];
  }

  return value * 2;
});

console.log(result);
// [20, 40, empty]
```

When the loop reaches index `2`, the property no longer exists.

`map()` checks `HasProperty`, so it skips that index.

## **Case B: Adding a future element inside the original length**

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index) => {
  if (index === 0) {
    arr[1] = 200;
  }

  return value * 2;
});

console.log(result);
// [20, 400, 60]
```

The updated value is read when the iteration reaches index `1`.

## **Case C: Adding an element beyond the original length**

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index) => {
  if (index === 0) {
    arr.push(40);
  }

  return value * 2;
});

console.log(result);
// [20, 40, 60]
```

The newly appended element is not processed because the original length was `3`.

## **Case D: Changing an element that was already processed**

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index) => {
  if (index === 2) {
    arr[0] = 999;
  }

  return value * 2;
});

console.log(result);
// [20, 40, 60]

console.log(arr);
// [999, 20, 30]
```

The callback for index `0` has already executed. Changing that value afterward does not rerun the callback.

## **Summary**

| Callback mutation                       | Behavior                                     |
| --------------------------------------- | -------------------------------------------- |
| Delete future index                     | Future iteration skips it                    |
| Add future index within original length | Future iteration may visit it                |
| Modify future value                     | Future iteration reads updated value         |
| Append beyond original length           | New element is not visited                   |
| Modify already visited value            | Callback is not rerun                        |
| Modify array length                     | Initial iteration boundary remains unchanged |

These behaviors apply to the standard array iteration methods with their respective property-checking rules. For example, `find()` reads holes rather than skipping them.

# **4. Why do array methods capture the initial length before iteration?**

Native array iteration methods generally follow this sequence:

1. Convert the input to an object.
2. Read its `length`.
3. Convert the length to an integer in the valid range.
4. Iterate from index `0` up to the captured length.
5. Check or read each indexed property according to the method's algorithm.

Example:

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index) => {
  if (index === 0) {
    arr.push(40, 50);
  }

  return value * 2;
});

console.log(result);
// [20, 40, 60]

console.log(arr);
// [10, 20, 30, 40, 50]
```

Although the array grows to length `5`, `map()` only processes the original three indexes.

### **Why does JavaScript do this?**

It provides a predictable iteration boundary.

Without capturing the initial length, repeatedly appending elements could make an iteration continue indefinitely.

For example, a hypothetical dynamic-length loop:

```javascript
for (let i = 0; i < arr.length; i++) {
  arr.push(100);
}
```

This can continue forever because `arr.length` keeps increasing.

### **Important distinction**

Capturing the length does not snapshot the array's values.

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index) => {
  if (index === 0) {
    arr[1] = 200;
  }

  return value;
});

console.log(result);
// [10, 200, 30]
```

The iteration boundary is fixed, but future property values are read when their indexes are processed.

**Interview takeaway:** Native array iteration methods generally capture the initial length but dynamically inspect indexed properties during iteration.

# **5. Implement generic&#x20;**`ToLength()`**&#x20;and explain conversion rules**

`ToLength` is an ECMAScript abstract operation used by many array methods.

Its purpose is to convert a value into a valid array-like length.

The resulting value is always between:

\\[ 0 \le length \le 2^{53}-1 \\]

The maximum is `Number.MAX_SAFE_INTEGER`.

## **Conversion rules**

| Input       | `ToLength` result         |
| ----------- | ------------------------- |
| `undefined` | 0                         |
| `null`      | 0                         |
| `true`      | 1                         |
| `false`     | 0                         |
| `"5"`       | 5                         |
| `"hello"`   | 0                         |
| `3.8`       | 3                         |
| `-3`        | 0                         |
| `NaN`       | 0                         |
| `Infinity`  | `Number.MAX_SAFE_INTEGER` |
| `-Infinity` | 0                         |
| `10n`       | TypeError                 |
| `Symbol()`  | TypeError                 |

## **Implementation**

```javascript
function toIntegerOrInfinity(value) {
  // Unary + performs ToNumber conversion.
  const number = +value;

  if (Number.isNaN(number) || number === 0) {
    return 0;
  }

  if (!Number.isFinite(number)) {
    return number;
  }

  return Math.trunc(number);
}

function toLength(value) {
  const integer = toIntegerOrInfinity(value);

  if (integer <= 0) {
    return 0;
  }

  return Math.min(integer, Number.MAX_SAFE_INTEGER);
}
```

### **Test cases**

```javascript
console.log(toLength(undefined));
// 0

console.log(toLength(null));
// 0

console.log(toLength(true));
// 1

console.log(toLength("5"));
// 5

console.log(toLength(3.8));
// 3

console.log(toLength(-10));
// 0

console.log(toLength(NaN));
// 0

console.log(toLength(Infinity));
// 9007199254740991
```

BigInt and Symbol:

```javascript
console.log(toLength(10n));
// TypeError

console.log(toLength(Symbol("length")));
// TypeError
```

### **Important:&#x20;**`Number()`**&#x20;versus unary&#x20;**`+`

```javascript
console.log(Number(10n));
// 10

console.log(+10n);
// TypeError
```

Native `ToLength` uses `ToNumber` semantics, which reject BigInt and Symbol. Therefore, unary `+` is appropriate in this helper.

### **Where is&#x20;**`ToLength`**&#x20;useful?**

Consider an array-like object:

```javascript
const arrayLike = {
  0: "React",
  1: "JavaScript",
  length: "2",
};

console.log(
  Array.prototype.map.call(arrayLike, (value) => value.toUpperCase()),
);

// ["REACT", "JAVASCRIPT"]
```

The string `"2"` is converted into a numeric length.

**Important:** `ToLength` is an internal ECMAScript operation, not a built-in JavaScript function that you can directly call.

# **6. How can proxies intercept&#x20;**`Get`**&#x20;and&#x20;**`HasProperty`**?**

A JavaScript `Proxy` allows us to intercept fundamental object operations.

Two important traps:

- `get`: intercepts property reads.
- `has`: intercepts property existence checks using `in`.

## **A. Intercept&#x20;**`Get`**&#x20;using&#x20;**`get`

```javascript
const target = {
  name: "John",
  age: 25,
};

const proxy = new Proxy(target, {
  get(target, property, receiver) {
    console.log("GET:", property);

    return Reflect.get(target, property, receiver);
  },
});

console.log(proxy.name);
```

Output:

```plaintext
GET: name
John
```

When JavaScript evaluates:

```javascript
proxy.name;
```

The proxy's `get` trap is called.

## **B. Intercept&#x20;**`HasProperty`**&#x20;using&#x20;**`has`

```javascript
const target = {
  name: "John",
};

const proxy = new Proxy(target, {
  has(target, property) {
    console.log("HAS:", property);

    return Reflect.has(target, property);
  },
});

console.log("name" in proxy);
console.log("age" in proxy);
```

Output:

```plaintext
HAS: name
true
HAS: age
false
```

## **C. Observe how array methods use proxy traps**

This is especially interesting for interviews.

```javascript
const target = [10, , 30];

const proxy = new Proxy(target, {
  get(target, property, receiver) {
    console.log("GET:", property);

    return Reflect.get(target, property, receiver);
  },

  has(target, property) {
    console.log("HAS:", property);

    return Reflect.has(target, property);
  },
});

console.log(proxy.includes(undefined));
```

Conceptually, the important operations are:

```plaintext
GET: length
GET: 0
GET: 1
```

`includes()` reads each index, including the hole at index `1`.

Now try `indexOf()`:

```javascript
console.log(proxy.indexOf(undefined));
```

Conceptually:

```plaintext
GET: length
HAS: 0
HAS: 1
HAS: 2
```

It skips index `1` because that property does not exist.

For present indexes, it also performs a property read to compare the value.

## **D. Compare proxy behavior**

| Operation                      | Proxy trap                                  |
| ------------------------------ | ------------------------------------------- |
| `proxy.name`                   | `get`                                       |
| `"name" in proxy`              | `has`                                       |
| `proxy.name = "Alex"`          | `set`                                       |
| `delete proxy.name`            | `deleteProperty`                            |
| `Object.keys(proxy)`           | `ownKeys` and descriptor-related operations |
| `Object.hasOwn(proxy, "name")` | `getOwnPropertyDescriptor`                  |

### **Important: Proxy invariants**

Proxy traps cannot arbitrarily violate JavaScript object invariants.

For example, a non-configurable, non-writable own property must report its actual value through the `get` trap.

```javascript
const target = {};

Object.defineProperty(target, "id", {
  value: 101,
  writable: false,
  configurable: false,
});

const proxy = new Proxy(target, {
  get() {
    return 999;
  },
});

console.log(proxy.id);
// TypeError
```

The proxy violates an invariant, so JavaScript throws a `TypeError`.

**Interview takeaway:** `get` intercepts property reads, while `has` intercepts property existence checks. Native array methods can indirectly invoke these traps.

# **7. Implement a WeakSet-based cycle detector for nested objects**

## **Problem statement**

Consider a nested object:

```javascript
const user = {
  name: "John",
  address: {
    city: "Pune",
  },
};

user.address.parent = user;
```

The object contains a circular reference:

```plaintext
user
 └── address
      └── parent
           └── user
                └── ...
```

We want to detect whether an object contains a circular reference.

## **Approach A: WeakSet with recursive traversal**

A `WeakSet` tracks objects we've already visited.

```javascript
function hasCycle(value, seen = new WeakSet()) {
  if (
    value === null ||
    (typeof value !== "object" && typeof value !== "function")
  ) {
    return false;
  }

  if (seen.has(value)) {
    return true;
  }

  seen.add(value);

  for (const key of Reflect.ownKeys(value)) {
    if (hasCycle(value[key], seen)) {
      return true;
    }
  }

  return false;
}
```

### **Example A: No circular reference**

```javascript
const user = {
  name: "John",
  address: {
    city: "Pune",
  },
};

console.log(hasCycle(user));
// false
```

### **Example B: Circular reference**

```javascript
const user = {
  name: "John",
};

user.self = user;

console.log(hasCycle(user));
// true
```

### **Example C: Nested circular reference**

```javascript
const obj = {
  a: {
    b: {},
  },
};

obj.a.b.parent = obj;

console.log(hasCycle(obj));
// true
```

### **Complexity**

Let N be the number of reachable objects and properties.

- Time: O(N) for ordinary object graphs.
- Space: O(N) for the WeakSet.
- Recursive call stack: O(D), where D is maximum traversal depth.

The recursive implementation can overflow the call stack for deeply nested objects.

## **Important correction: Shared references are not necessarily cycles**

Consider:

```javascript
const shared = {
  value: 100,
};

const obj = {
  first: shared,
  second: shared,
};
```

There is no circular reference.

However, the previous implementation returns `true` because it sees the same object twice.

This is a critical distinction:

- **Repeated reference:** An object is reachable through multiple paths.
- **Cycle:** An object is reachable again along its own current traversal path.

For accurate cycle detection, track the current recursion path and remove objects when returning from a branch.

## **Approach B: Correct cycle detection using an ancestor WeakSet**

```javascript
function hasCycle(value, ancestors = new WeakSet()) {
  if (
    value === null ||
    (typeof value !== "object" && typeof value !== "function")
  ) {
    return false;
  }

  if (ancestors.has(value)) {
    return true;
  }

  ancestors.add(value);

  try {
    for (const key of Reflect.ownKeys(value)) {
      if (hasCycle(value[key], ancestors)) {
        return true;
      }
    }

    return false;
  } finally {
    ancestors.delete(value);
  }
}
```

### **Test 1: Shared reference**

```javascript
const shared = { value: 100 };

const obj = {
  first: shared,
  second: shared,
};

console.log(hasCycle(obj));
// false
```

### **Test 2: Actual cycle**

```javascript
const obj = {
  name: "John",
};

obj.self = obj;

console.log(hasCycle(obj));
// true
```

### **Test 3: Nested cycle**

```javascript
const obj = {
  a: {
    b: {},
  },
};

obj.a.b.parent = obj;

console.log(hasCycle(obj));
// true
```

### **Why does&#x20;**`finally`**&#x20;matter?**

```javascript
ancestors.add(value);

try {
  // Visit nested properties
} finally {
  ancestors.delete(value);
}
```

It ensures that an object is removed from the current traversal path even if an error occurs.

This allows shared references in separate branches without incorrectly reporting a cycle.

### **Production considerations**

The recursive implementation is appropriate for interview demonstrations, but a production implementation may need additional protections:

- Very deep objects can cause stack overflow.
- Getters can execute code when properties are read.
- Proxies can intercept property enumeration and reads.
- Functions can also contain properties and participate in cycles.
- Only enumerable properties are not enough if you want to detect cycles through non-enumerable or symbol properties.

If you want to avoid executing getters, inspect own property descriptors and traverse only data-property values:

```javascript
function hasCycleWithoutGetters(value, ancestors = new WeakSet()) {
  if (
    value === null ||
    (typeof value !== "object" && typeof value !== "function")
  ) {
    return false;
  }

  if (ancestors.has(value)) {
    return true;
  }

  ancestors.add(value);

  try {
    const descriptors = Object.getOwnPropertyDescriptors(value);

    for (const key of Reflect.ownKeys(descriptors)) {
      const descriptor = descriptors[key];

      if (
        Object.hasOwn(descriptor, "value") &&
        hasCycleWithoutGetters(descriptor.value, ancestors)
      ) {
        return true;
      }
    }

    return false;
  } finally {
    ancestors.delete(value);
  }
}
```

This avoids invoking ordinary getters, although proxies can still intercept descriptor operations.

# **Final senior JavaScript interview cheat sheet**

## **Array methods: internal behavior**

| Method        | Checks property? | Reads property? | Skips holes? |
| ------------- | ---------------- | --------------- | ------------ |
| `map()`       | `HasProperty`    | `Get`           | Yes          |
| `filter()`    | `HasProperty`    | `Get`           | Yes          |
| `reduce()`    | `HasProperty`    | `Get`           | Yes          |
| `some()`      | `HasProperty`    | `Get`           | Yes          |
| `every()`     | `HasProperty`    | `Get`           | Yes          |
| `find()`      | No               | `Get`           | No           |
| `findIndex()` | No               | `Get`           | No           |
| `includes()`  | No               | `Get`           | No           |
| `indexOf()`   | `HasProperty`    | `Get`           | Yes          |

## **Important concepts to remember**

1. **Initial length:** Most array iteration methods capture the initial length.
2. **Dynamic values:** Future indexed properties are checked or read when their indexes are reached.
3. **Sparse arrays:** A hole is not the same as an own property containing `undefined`.
4. **Prototype chain:** Inherited indexed properties can be visited.
5. **Proxies:** `get` and `has` can intercept the corresponding operations.
6. **WeakSet:** Useful for tracking visited objects without strongly retaining them.
7. **Cycle detection:** Track the current ancestor path to distinguish genuine cycles from shared references.

## **Suggested next coding exercises**

- Implement `customFlat()` with a configurable depth.
- Implement `customFlatMap()`.
- Implement `customGroupBy()`.
- Implement a cycle-safe `deepClone()` supporting circular references.
- Implement a cycle-safe deep equality function.
- Implement an iterative cycle detector without recursion.

These exercises build directly on array internals, property descriptors, prototypes, recursion, and JavaScript object identity.

# **JavaScript: Advanced Array Methods and Object Utilities**

Below are six interview-style implementations with edge cases, examples, and complexity.

The implementations aim to be practical and understandable. They are not complete ECMAScript specification polyfills, especially where array subclasses, proxies, accessors, or custom species behavior are involved.

## **1. Implement&#x20;**`customFlat()`**&#x20;with configurable depth**

**Problem statement:** Flatten nested arrays up to a specified depth without modifying the original array.

**Input**

```javascript
const arr = [1, [2, [3, [4]]]];
customFlat(arr, 2);
```

**Output**

```javascript
[1, 2, 3, [4]];
```

**Implementation — iterative**

```javascript
function customFlat(array, depth = 1) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  const maxDepth = Math.max(0, Math.trunc(Number(depth)) || 0);
  const result = [];
  const stack = [];

  // Process each item with its remaining flattening depth.
  for (let i = array.length - 1; i >= 0; i--) {
    stack.push({
      value: array[i],
      depth: maxDepth,
      source: array,
      index: i,
    });
  }

  while (stack.length) {
    const item = stack.pop();

    // Match flat() behavior: skip holes.
    if (!(item.index in item.source)) continue;

    const value = item.value;

    if (Array.isArray(value) && item.depth > 0) {
      for (let i = value.length - 1; i >= 0; i--) {
        stack.push({
          value: value[i],
          depth: item.depth - 1,
          source: value,
          index: i,
        });
      }
    } else {
      result.push(value);
    }
  }

  return result;
}
```

**Examples**

```javascript
const values = [1, [2, [3, [4]]]];

console.log(customFlat(values, 0));
// [1, [2, [3, [4]]]]

console.log(customFlat(values, 1));
// [1, 2, [3, [4]]]

console.log(customFlat(values, 2));
// [1, 2, 3, [4]]

console.log(customFlat(values, Infinity));
// Note: this implementation treats Infinity as a non-finite depth.
// See the fully Infinity-aware version below.
```

For production-quality handling of `Infinity`, normalize it separately:

```javascript
function normalizeDepth(depth) {
  const number = Number(depth);

  if (Number.isNaN(number) || number <= 0) return 0;
  if (number === Infinity) return Infinity;

  return Math.floor(number);
}
```

**Important edge cases**

- `flat(0)` returns a shallow copy with holes removed.
- `flat(1)` flattens one nested level.
- Holes in arrays being flattened are skipped.
- Non-array values are preserved.
- The original array is not modified.
- A self-referencing array with `Infinity` depth needs cycle protection; native `flat()` can encounter unbounded traversal in that case.

**Complexity:** \\(O(N)\\) time and \\(O(N)\\) auxiliary space for the flattened output and traversal stack, where \\(N\\) is the number of visited elements.

### **Corrected implementation**

The first version above reads an indexed value before checking whether the property exists. To better match native `flat()` behavior, check property presence before reading it. This version also handles `Infinity` and prevents infinite traversal of cyclic arrays by preserving a cycle reference as a value.

```javascript
function customFlat(array, depth = 1) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  const number = Number(depth);
  const maxDepth =
    number === Infinity
      ? Infinity
      : !Number.isFinite(number) || number <= 0
        ? 0
        : Math.floor(number);

  const result = [];
  const active = new WeakSet();

  const stack = [
    {
      array,
      index: 0,
      depth: maxDepth,
    },
  ];

  active.add(array);

  while (stack.length) {
    const frame = stack[stack.length - 1];

    if (frame.index >= frame.array.length) {
      active.delete(frame.array);
      stack.pop();
      continue;
    }

    const index = frame.index++;

    if (!(index in frame.array)) continue;

    const value = frame.array[index];

    if (Array.isArray(value) && frame.depth > 0 && !active.has(value)) {
      active.add(value);

      stack.push({
        array: value,
        index: 0,
        depth: frame.depth === Infinity ? Infinity : frame.depth - 1,
      });
    } else {
      result.push(value);
    }
  }

  return result;
}
```

Example:

```javascript
const arr = [1, [2, [3, [4]]]];

console.log(customFlat(arr, 2));
// [1, 2, 3, [4]]

console.log(customFlat(arr, Infinity));
// [1, 2, 3, 4]

const cyclic = [1];
cyclic.push(cyclic);

console.log(customFlat(cyclic, Infinity));
// [1, cyclic]
```

The cycle policy here is intentional: an array already on the active traversal path is kept as a value rather than flattened again.

## **2. Implement&#x20;**`customFlatMap()`

**Problem statement:** Map each element using a callback, then flatten the callback results by exactly one level.

**Input**

```javascript
const numbers = [1, 2, 3];

customFlatMap(numbers, (n) => [n, n * 2]);
```

**Output**

```javascript
[1, 2, 2, 4, 3, 6];
```

**Implementation**

```javascript
function customFlatMap(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = obj.length >>> 0;
  const result = [];

  for (let i = 0; i < length; i++) {
    if (!(i in obj)) continue;

    const mapped = callback.call(thisArg, obj[i], i, obj);

    if (Array.isArray(mapped)) {
      for (let j = 0; j < mapped.length; j++) {
        if (j in mapped) {
          result.push(mapped[j]);
        }
      }
    } else {
      result.push(mapped);
    }
  }

  return result;
}
```

**Examples**

```javascript
console.log([1, 2, 3].flatMap((n) => [n, n * 2]));
// [1, 2, 2, 4, 3, 6]

console.log([1, 2, 3].flatMap((n) => n * 2));
// [2, 4, 6]

console.log([1, 2].flatMap((n) => [[n]]));
// [[1], [2]]
```

**Important:** `flatMap()` only flattens one level. It does not recursively flatten nested arrays.

**Complexity:** \\(O(N + M)\\) time, where \\(N\\) is the input length and \\(M\\) is the number of output elements. Output space is \\(O(M)\\).

> Interview note: `flatMap()` is conceptually similar to `map().flat(1)`, but it can avoid creating the intermediate mapped array.

## **3. Implement&#x20;**`customGroupBy()`

**Problem statement:** Group array elements by a key returned from a callback.

**Input**

```javascript
const users = [
  { name: "A", role: "admin" },
  { name: "B", role: "user" },
  { name: "C", role: "admin" },
];
```

**Output**

```javascript
{
  admin: [
    { name: "A", role: "admin" },
    { name: "C", role: "admin" }
  ],
  user: [
    { name: "B", role: "user" }
  ]
}
```

**Implementation — object grouping**

```javascript
function customGroupBy(array, callback) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(array);
  const length = obj.length >>> 0;

  // Null prototype avoids special inherited keys.
  const result = Object.create(null);

  for (let i = 0; i < length; i++) {
    if (!(i in obj)) continue;

    const value = obj[i];
    const key = callback(value, i, obj);
    const propertyKey = typeof key === "symbol" ? key : String(key);

    if (!Object.hasOwn(result, propertyKey)) {
      result[propertyKey] = [];
    }

    result[propertyKey].push(value);
  }

  return result;
}
```

**Usage**

```javascript
const grouped = customGroupBy(users, (user) => user.role);

console.log(grouped.admin.length); // 2
console.log(grouped.user.length); // 1
```

### **Object grouping vs Map grouping**

| Feature     | Object grouping            | Map grouping          |
| ----------- | -------------------------- | --------------------- |
| Keys        | Strings and symbols        | Any value             |
| Object keys | Converted to property keys | Preserved by identity |
| Prototype   | Can use null prototype     | No object prototype   |
| Iteration   | `Object.keys()` / symbols  | `for...of`            |
| Best use    | Simple categories          | Arbitrary keys        |

If keys can be objects, use a `Map`:

```javascript
function customMapGroupBy(iterable, callback) {
  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const result = new Map();
  let index = 0;

  for (const value of iterable) {
    const key = callback(value, index++);

    if (!result.has(key)) {
      result.set(key, []);
    }

    result.get(key).push(value);
  }

  return result;
}
```

Example:

```javascript
const key1 = { category: "A" };
const key2 = { category: "A" };

const result = customMapGroupBy([key1, key2], (value) => value);

console.log(result.size); // 2
```

**Complexity:** \\(O(N)\\) expected time and \\(O(N)\\) space.

## **4. Implement a cycle-safe&#x20;**`deepClone()`

**Problem statement:** Create a deep copy of an object while preserving circular references and shared references.

**Input**

```javascript
const original = {
  name: "John",
  address: {
    city: "Pune",
  },
};

original.self = original;
```

**Expected behavior**

- Nested objects are copied.
- Circular references are preserved.
- Shared references remain shared in the clone.
- The original object is not modified.

**Implementation**

```javascript
function deepClone(value, seen = new WeakMap()) {
  // Primitives and functions are returned unchanged.
  if (value === null || typeof value !== "object") {
    return value;
  }

  // Return an already-created clone for circular/shared references.
  if (seen.has(value)) {
    return seen.get(value);
  }

  // Date
  if (value instanceof Date) {
    return new Date(value.getTime());
  }

  // RegExp
  if (value instanceof RegExp) {
    const clone = new RegExp(value.source, value.flags);
    clone.lastIndex = value.lastIndex;
    return clone;
  }

  // Map
  if (value instanceof Map) {
    const clone = new Map();
    seen.set(value, clone);

    for (const [key, val] of value) {
      clone.set(deepClone(key, seen), deepClone(val, seen));
    }

    return clone;
  }

  // Set
  if (value instanceof Set) {
    const clone = new Set();
    seen.set(value, clone);

    for (const item of value) {
      clone.add(deepClone(item, seen));
    }

    return clone;
  }

  // Typed arrays and DataView
  if (ArrayBuffer.isView(value)) {
    if (value instanceof DataView) {
      const buffer = deepClone(value.buffer, seen);

      return new DataView(buffer, value.byteOffset, value.byteLength);
    }

    return new value.constructor(value);
  }

  // ArrayBuffer
  if (value instanceof ArrayBuffer) {
    const clone = value.slice(0);
    seen.set(value, clone);
    return clone;
  }

  // Arrays and ordinary objects
  const clone = Array.isArray(value)
    ? []
    : Object.create(Object.getPrototypeOf(value));

  seen.set(value, clone);

  for (const key of Reflect.ownKeys(value)) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);

    if (!descriptor) continue;

    if (Object.hasOwn(descriptor, "value")) {
      descriptor.value = deepClone(descriptor.value, seen);
    }

    Object.defineProperty(clone, key, descriptor);
  }

  return clone;
}
```

**Test cases**

```javascript
const original = {
  name: "John",
  nested: { age: 30 },
};

original.self = original;

const cloned = deepClone(original);

console.log(cloned !== original); // true
console.log(cloned.nested !== original.nested); // true
console.log(cloned.self === cloned); // true
```

Shared reference test:

```javascript
const shared = { value: 10 };

const original = {
  first: shared,
  second: shared,
};

const cloned = deepClone(original);

console.log(cloned.first === cloned.second); // true
console.log(cloned.first !== shared); // true
```

**Why&#x20;**`WeakMap`**&#x20;instead of&#x20;**`WeakSet`**?**

A `WeakSet` can tell us whether an object has been visited. A `WeakMap` additionally stores the corresponding clone.

```javascript
seen.set(originalObject, clonedObject);
```

When the same object is encountered again, return its existing clone. This handles both circular and shared references.

**Limitations of this implementation**

- Functions are returned unchanged.
- Custom class instances retain their prototype, but their internal private fields and internal slots are not reconstructed.
- Some built-in types, such as `WeakMap`, `WeakSet`, and `Promise`, need special handling or an explicit unsupported-type policy.
- Typed-array cloning can require extra handling to preserve shared backing-buffer identity across multiple views.
- Cross-realm built-ins and proxies require additional care.
- Property descriptors are preserved, including getters and setters; accessor functions themselves are not cloned.

`structuredClone()` is a useful native alternative for many supported data types and circular structures, but it does not preserve every property descriptor or custom prototype.

## **5. Implement a cycle-safe deep equality function**

**Problem statement:** Compare two values recursively, including nested objects and circular references.

**Input**

```javascript
const a = { name: "John" };
const b = { name: "John" };

a.self = a;
b.self = b;

deepEqual(a, b);
```

**Output**

```javascript
true;
```

**Implementation**

This version supports primitives, arrays, ordinary objects, dates, regular expressions, Maps, and Sets. Map keys and Set members are compared using their native identity/value membership semantics; object keys and members are not recursively matched.

```javascript
function deepEqual(a, b, pairs = new WeakMap()) {
  if (Object.is(a, b)) return true;

  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  // Different prototypes mean different object types.
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  // Circular reference handling.
  if (pairs.has(a)) {
    return pairs.get(a) === b;
  }

  pairs.set(a, b);

  // Date
  if (a instanceof Date) {
    return a.getTime() === b.getTime();
  }

  // RegExp
  if (a instanceof RegExp) {
    return (
      a.source === b.source &&
      a.flags === b.flags &&
      a.lastIndex === b.lastIndex
    );
  }

  // Map: keys use native identity; values are deeply compared.
  if (a instanceof Map) {
    if (a.size !== b.size) return false;

    for (const [key, value] of a) {
      if (!b.has(key)) return false;

      if (!deepEqual(value, b.get(key), pairs)) {
        return false;
      }
    }

    return true;
  }

  // Set: membership uses native identity/value semantics.
  if (a instanceof Set) {
    if (a.size !== b.size) return false;

    for (const value of a) {
      if (!b.has(value)) return false;
    }

    return true;
  }

  // ArrayBuffer
  if (a instanceof ArrayBuffer) {
    if (a.byteLength !== b.byteLength) return false;

    const x = new Uint8Array(a);
    const y = new Uint8Array(b);

    return x.every((value, index) => value === y[index]);
  }

  // Typed arrays and DataView
  if (ArrayBuffer.isView(a)) {
    if (a.constructor !== b.constructor || a.byteLength !== b.byteLength) {
      return false;
    }

    const x = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);

    const y = new Uint8Array(b.buffer, b.byteOffset, b.byteLength);

    return x.every((value, index) => value === y[index]);
  }

  // Arrays and ordinary objects:
  // compare all own string and symbol keys.
  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.hasOwn(b, key)) return false;

    const descA = Object.getOwnPropertyDescriptor(a, key);
    const descB = Object.getOwnPropertyDescriptor(b, key);

    if (
      descA.enumerable !== descB.enumerable ||
      descA.configurable !== descB.configurable
    ) {
      return false;
    }

    const isDataA = Object.hasOwn(descA, "value");
    const isDataB = Object.hasOwn(descB, "value");

    if (isDataA !== isDataB) return false;

    if (isDataA) {
      if (descA.writable !== descB.writable) return false;

      if (!deepEqual(descA.value, descB.value, pairs)) {
        return false;
      }
    } else {
      if (descA.get !== descB.get || descA.set !== descB.set) {
        return false;
      }
    }
  }

  return true;
}
```

**Test cases**

```javascript
console.log(deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })); // true

console.log(deepEqual([1, 2, 3], [1, 2, 3])); // true

console.log(deepEqual({ a: 1 }, { a: 2 })); // false

const x = {};
x.self = x;

const y = {};
y.self = y;

console.log(deepEqual(x, y)); // true
```

**Why use a&#x20;**`WeakMap`**?**

It remembers which object in the first graph has already been paired with which object in the second graph.

This prevents infinite recursion and ensures that a previously paired object is compared against the same corresponding object.

**Important limitation: graph structure**

Consider:

```javascript
const shared = {};

const a = {
  first: shared,
  second: shared,
};

const b = {
  first: {},
  second: {},
};
```

A strict graph-isomorphism comparison should return `false`, because `a.first` and `a.second` refer to the same object, while `b.first` and `b.second` do not.

The one-way pairing above does not enforce that distinction. For strict graph equality, maintain a reverse mapping as well:

```javascript
// Add a second WeakMap named reversePairs.
// Before creating a new pair:
if (pairs.has(a)) return pairs.get(a) === b;
if (reversePairs.has(b)) return false;

pairs.set(a, b);
reversePairs.set(b, a);
```

Pass both maps through recursive calls. This enforces a one-to-one correspondence between objects in the two graphs.

**Complexity:** For ordinary objects and arrays, approximately \\(O(N)\\) time and \\(O(N)\\) mapping space, assuming property lookups are constant-time. The Map/Set implementation above has native-identity membership semantics.

## **6. Implement an iterative cycle detector without recursion**

**Problem statement:** Detect whether an object graph contains a circular reference without using recursive function calls.

**Input**

```javascript
const obj = {
  name: "John",
  address: {
    city: "Pune",
  },
};

obj.self = obj;
```

**Output**

```javascript
true;
```

### **Implementation — iterative DFS**

Use:

- `WeakSet` to track objects on the current DFS path.
- Explicit stack instead of recursive calls.
- Enter/exit frames to track when an object is added to or removed from the active path.

```javascript
function hasCycleIterative(root) {
  function isObject(value) {
    return (
      value !== null &&
      (typeof value === "object" || typeof value === "function")
    );
  }

  if (!isObject(root)) return false;

  const active = new WeakSet();

  const stack = [
    {
      type: "enter",
      value: root,
    },
  ];

  while (stack.length) {
    const frame = stack.pop();

    if (frame.type === "exit") {
      active.delete(frame.value);
      continue;
    }

    const value = frame.value;

    if (!isObject(value)) continue;

    if (active.has(value)) {
      return true;
    }

    active.add(value);

    // Remove this object from the active path after its children.
    stack.push({
      type: "exit",
      value,
    });

    const descriptors = Object.getOwnPropertyDescriptors(value);

    for (const key of Reflect.ownKeys(descriptors)) {
      const descriptor = descriptors[key];

      // Inspect data properties without invoking getters.
      if (Object.hasOwn(descriptor, "value")) {
        stack.push({
          type: "enter",
          value: descriptor.value,
        });
      }
    }
  }

  return false;
}
```

### **Test cases**

**Case 1: Circular object**

```javascript
const a = {};
a.self = a;

console.log(hasCycleIterative(a));
// true
```

**Case 2: Nested circular reference**

```javascript
const a = {
  child: {
    parent: null,
  },
};

a.child.parent = a;

console.log(hasCycleIterative(a));
// true
```

**Case 3: Shared reference, but no cycle**

```javascript
const shared = { value: 10 };

const a = {
  first: shared,
  second: shared,
};

console.log(hasCycleIterative(a));
// false
```

**Case 4: No circular reference**

```javascript
const a = {
  user: {
    address: {
      city: "Pune",
    },
  },
};

console.log(hasCycleIterative(a));
// false
```

### **Why use an active-path WeakSet instead of a global visited WeakSet?**

**Shared reference — not a cycle**

No cycle

The shared object is reached through two different branches, but neither branch points back to one of its ancestors.

**Circular reference — cycle**

Cycle detected

The child points back to an object already on the active traversal path.

| Approach                 | Shared reference               | Circular reference      |
| ------------------------ | ------------------------------ | ----------------------- |
| Global `visited` WeakSet | Can incorrectly report a cycle | Detects                 |
| Active-path `WeakSet`    | Correctly allows it            | Detects                 |
| Recursion                | Possible stack overflow        | Possible stack overflow |
| Iterative DFS            | Avoids call-stack overflow     | Detects                 |

**Complexity**

- Time: \\(O(V + E)\\), where \\(V\\) is the number of objects and \\(E\\) is the number of inspected property references.
- Space: \\(O(V)\\) for the explicit stack and active-path tracking.

One limitation: `Object.getOwnPropertyDescriptors()` can trigger Proxy traps, but it does not invoke ordinary property getters.

## **Interview revision summary**

| Problem                   | Key concept                         | Main data structure |
| ------------------------- | ----------------------------------- | ------------------- |
| `customFlat()`            | Depth-controlled flattening         | Stack               |
| `customFlatMap()`         | Map then flatten one level          | Array               |
| `customGroupBy()`         | Group by computed key               | Object / Map        |
| `deepClone()`             | Preserve circular/shared references | WeakMap             |
| `deepEqual()`             | Recursive structural comparison     | WeakMap             |
| Iterative cycle detection | DFS without recursion               | Stack + WeakSet     |

### **Important senior-level follow-up questions**

1. How would you implement `deepClone()` without recursion?
2. How would you preserve shared `ArrayBuffer` references across multiple typed-array views?
3. How would you implement deep equality for Maps and Sets with structurally equal object keys?
4. How would you distinguish a circular reference from a shared reference?
5. How would you detect cycles without invoking getters?
6. How would you handle extremely deeply nested arrays in `customFlat()`?
7. What is the difference between `Object.groupBy()` and `Map.groupBy()`?
8. Why does `structuredClone()` not behave exactly like a custom deep clone?
9. How would you handle Proxy objects safely?
10. How would you implement iterative deep equality without recursion?

**Key interview takeaway:** The most important distinction across these problems is choosing the correct tracking strategy: `WeakMap` for mapping original objects to clones or corresponding objects, `WeakSet` for tracking active objects, and an explicit stack when recursion depth is a concern.

# **Advanced JavaScript Interview Follow-ups**

These ten questions test object-graph traversal, identity, memory sharing, equality semantics, and JavaScript built-in behavior.

A useful foundation:

- **Object identity:** two references point to the exact same object.
- **Structural equality:** two different objects contain equivalent data.
- **Shared reference:** multiple properties point to one object.
- **Circular reference:** following object references eventually leads back to an object already on the current traversal path.

## **1. How would you implement&#x20;**`deepClone()`**&#x20;without recursion?**

Use an explicit stack instead of recursive function calls.

The important idea is to create a clone immediately, store the original-to-clone mapping in a `WeakMap`, and then process its properties iteratively.

**Implementation — iterative clone for arrays and ordinary objects**

```javascript
function deepCloneIterative(root) {
  if (root === null || typeof root !== "object") {
    return root;
  }

  const seen = new WeakMap();
  const stack = [];

  function createClone(value) {
    if (value === null || typeof value !== "object") {
      return value;
    }

    if (seen.has(value)) {
      return seen.get(value);
    }

    const clone = Array.isArray(value)
      ? []
      : Object.create(Object.getPrototypeOf(value));

    seen.set(value, clone);
    stack.push({ source: value, target: clone });

    return clone;
  }

  const result = createClone(root);

  while (stack.length) {
    const { source, target } = stack.pop();

    for (const key of Reflect.ownKeys(source)) {
      const descriptor = Object.getOwnPropertyDescriptor(source, key);

      if (!descriptor) continue;

      if (Object.hasOwn(descriptor, "value")) {
        descriptor.value = createClone(descriptor.value);
      }

      Object.defineProperty(target, key, descriptor);
    }
  }

  return result;
}
```

**Test**

```javascript
const shared = { score: 100 };

const original = {
  first: shared,
  second: shared,
};

original.self = original;

const cloned = deepCloneIterative(original);

console.log(cloned !== original); // true
console.log(cloned.self === cloned); // true
console.log(cloned.first === cloned.second); // true
console.log(cloned.first !== shared); // true
```

**Why does this work?**

1. Create the root clone.
2. Store its mapping in `WeakMap`.
3. Push the original and cloned objects onto the stack.
4. Process each object's own properties.
5. For each nested object, reuse an existing clone or create and schedule a new one.
6. Continue until the stack is empty.

**Complexity:** \\(O(V + E)\\) time and \\(O(V)\\) auxiliary space, where \\(V\\) is the number of objects and \\(E\\) is the number of property references.

**Limitation:** This implementation handles ordinary objects and arrays. It does not yet reconstruct Maps, Sets, typed arrays, Dates, RegExps, or other built-ins.

## **2. How would you preserve shared&#x20;**`ArrayBuffer`**&#x20;references across multiple typed-array views?**

This is a subtle deep-cloning problem.

Consider:

```javascript
const buffer = new ArrayBuffer(16);

const first = new Uint8Array(buffer, 0, 8);
const second = new Uint16Array(buffer, 4, 4);

const original = {
  buffer,
  first,
  second,
};
```

Both views share the same backing buffer.

A naive implementation:

```javascript
const firstClone = new Uint8Array(first);
const secondClone = new Uint16Array(second);
```

creates separate buffers and loses the original sharing relationship.

### **Correct strategy**

Maintain a `WeakMap` for every original object, including the backing buffer.

When cloning a typed-array view:

1. Clone its backing buffer using the shared `WeakMap`.
2. Reuse the cloned buffer if it has already been cloned.
3. Preserve `byteOffset` and `length`.
4. Construct the view over the cloned buffer.

**Implementation**

```javascript
function cloneBinaryView(value, seen) {
  const clonedBuffer = deepCloneIterative(value.buffer);

  if (value instanceof DataView) {
    return new DataView(clonedBuffer, value.byteOffset, value.byteLength);
  }

  return new value.constructor(clonedBuffer, value.byteOffset, value.length);
}
```

However, calling `deepCloneIterative()` independently here would create a separate mapping. The better design is to use one shared `seen` map for the entire clone operation.

Here is the relevant factory logic to integrate into the iterative implementation:

```javascript
function createBinaryClone(value, seen) {
  if (value instanceof ArrayBuffer) {
    const clone = value.slice(0);
    seen.set(value, clone);
    return clone;
  }

  if (ArrayBuffer.isView(value)) {
    let clonedBuffer = seen.get(value.buffer);

    if (!clonedBuffer) {
      clonedBuffer = value.buffer.slice(0);
      seen.set(value.buffer, clonedBuffer);
    }

    const clone =
      value instanceof DataView
        ? new DataView(clonedBuffer, value.byteOffset, value.byteLength)
        : new value.constructor(clonedBuffer, value.byteOffset, value.length);

    seen.set(value, clone);
    return clone;
  }

  return null;
}
```

The key is that `createBinaryClone()` and the object traversal must share the same `seen` map.

**Test**

```javascript
const buffer = new ArrayBuffer(16);

const original = {
  buffer,
  first: new Uint8Array(buffer, 0, 8),
  second: new Uint16Array(buffer, 4, 4),
};

// After cloning:
console.log(cloned.first.buffer === cloned.buffer); // true
console.log(cloned.second.buffer === cloned.buffer); // true
console.log(cloned.first.byteOffset); // 0
console.log(cloned.second.byteOffset); // 4
```

The expected result is that all three properties refer to the same cloned backing buffer.

## **3. How would you implement deep equality for Maps and Sets with structurally equal object keys?**

Native `Map` and `Set` use identity-based matching for object values.

For example:

```javascript
const mapA = new Map([[{ id: 1 }, { name: "John" }]]);

const mapB = new Map([[{ id: 1 }, { name: "John" }]]);

console.log(mapA.has([...mapB.keys()][0]));
// false
```

The keys are structurally identical but are different object references.

### **Required strategy**

For structural equality:

- Compare Map sizes.
- Find a structurally equivalent key in the other Map.
- Compare the associated values.
- For Sets, find a structurally equivalent member.
- Handle circular references and shared references using paired-object mappings.

The difficult part is that Map and Set iteration order should not determine equality if we want unordered structural comparison.

**Conceptual Map implementation**

```javascript
function mapEntriesEqual(mapA, mapB, equal) {
  if (mapA.size !== mapB.size) return false;

  const unmatched = [...mapB.entries()];

  for (const [keyA, valueA] of mapA) {
    const index = unmatched.findIndex(([keyB, valueB]) => {
      return equal(keyA, keyB) && equal(valueA, valueB);
    });

    if (index === -1) return false;

    unmatched.splice(index, 1);
  }

  return true;
}
```

**Conceptual Set implementation**

```javascript
function setValuesEqual(setA, setB, equal) {
  if (setA.size !== setB.size) return false;

  const unmatched = [...setB];

  for (const valueA of setA) {
    const index = unmatched.findIndex((valueB) => equal(valueA, valueB));

    if (index === -1) return false;

    unmatched.splice(index, 1);
  }

  return true;
}
```

Here `equal` represents a deep equality function.

**Important limitation:** These snippets are conceptual helpers, not a complete cycle-safe implementation. In particular, each candidate comparison must use isolated comparison state. Otherwise, a failed candidate can leave incorrect object-pair mappings behind.

For a fully correct implementation, use **backtracking**:

1. Select an entry or member from the first collection.
2. Try each unmatched candidate in the second collection.
3. Clone the current pair mappings for the trial.
4. Compare the candidate recursively or iteratively.
5. Commit the mappings only if the candidate succeeds.
6. Backtrack if it fails.

This matters when object keys have ambiguous structural matches.

**Complexity:** A simple greedy search is approximately \\(O(N^2)\\) candidate comparisons, but can produce incorrect results with ambiguous matches. A backtracking implementation can take factorial time in the worst case.

**Interview takeaway:** Deep equality for unordered Maps and Sets is a matching problem, not just a straightforward key-by-key comparison.

## **4. How would you distinguish a circular reference from a shared reference?**

Use two different concepts:

- `visited`: objects encountered anywhere in the traversal.
- `active`: objects currently on the DFS path.

A circular reference means the current traversal reaches an object already in `active`.

A shared reference means an object was visited before, but is no longer in the current path.

**Example — shared reference**

```javascript
const shared = { value: 10 };

const obj = {
  first: shared,
  second: shared,
};
```

Both properties point to the same object, but there is no cycle.

**Example — circular reference**

```javascript
const obj = {
  name: "A",
};

obj.child = {
  parent: obj,
};
```

The child points back to its ancestor.

### **Iterative implementation**

```javascript
function analyzeReferences(root) {
  const visited = new WeakSet();
  const active = new WeakSet();

  const stack = [
    {
      type: "enter",
      value: root,
    },
  ];

  let hasCycle = false;
  let hasSharedReference = false;

  function isObject(value) {
    return (
      value !== null &&
      (typeof value === "object" || typeof value === "function")
    );
  }

  while (stack.length) {
    const frame = stack.pop();
    const value = frame.value;

    if (frame.type === "exit") {
      active.delete(value);
      continue;
    }

    if (!isObject(value)) continue;

    if (active.has(value)) {
      hasCycle = true;
      continue;
    }

    if (visited.has(value)) {
      hasSharedReference = true;
      continue;
    }

    visited.add(value);
    active.add(value);

    stack.push({
      type: "exit",
      value,
    });

    const descriptors = Object.getOwnPropertyDescriptors(value);

    for (const key of Reflect.ownKeys(descriptors)) {
      const descriptor = descriptors[key];

      if (Object.hasOwn(descriptor, "value")) {
        stack.push({
          type: "enter",
          value: descriptor.value,
        });
      }
    }
  }

  return {
    hasCycle,
    hasSharedReference,
  };
}
```

**Tests**

```javascript
const shared = {};
console.log(
  analyzeReferences({
    a: shared,
    b: shared,
  }),
);
// { hasCycle: false, hasSharedReference: true }

const circular = {};
circular.self = circular;

console.log(analyzeReferences(circular));
// { hasCycle: true, hasSharedReference: false }
```

**Important:** `visited` and `active` serve different purposes. Using only one global `WeakSet` cannot reliably distinguish these two cases.

## **5. How would you detect cycles without invoking getters?**

Reading a property normally can invoke its getter:

```javascript
const obj = {
  get data() {
    console.log("Getter executed");
    return {};
  },
};

console.log(obj.data);
```

If cycle detection reads `obj[key]`, it executes that getter.

### **Solution: inspect property descriptors**

```javascript
function hasCycleWithoutGetters(root) {
  const active = new WeakSet();

  function isObject(value) {
    return (
      value !== null &&
      (typeof value === "object" || typeof value === "function")
    );
  }

  if (!isObject(root)) return false;

  const stack = [
    {
      type: "enter",
      value: root,
    },
  ];

  while (stack.length) {
    const frame = stack.pop();

    if (frame.type === "exit") {
      active.delete(frame.value);
      continue;
    }

    const value = frame.value;

    if (!isObject(value)) continue;

    if (active.has(value)) return true;

    active.add(value);

    stack.push({
      type: "exit",
      value,
    });

    const descriptors = Object.getOwnPropertyDescriptors(value);

    for (const key of Reflect.ownKeys(descriptors)) {
      const descriptor = descriptors[key];

      // Ignore getters and setters.
      if (Object.hasOwn(descriptor, "value")) {
        stack.push({
          type: "enter",
          value: descriptor.value,
        });
      }
    }
  }

  return false;
}
```

**Test**

```javascript
let getterCalls = 0;

const obj = {
  self: null,

  get dangerous() {
    getterCalls++;
    return {};
  },
};

obj.self = obj;

console.log(hasCycleWithoutGetters(obj)); // true
console.log(getterCalls); // 0
```

**Important distinction**

| Operation                            | Invokes ordinary getter? |
| ------------------------------------ | ------------------------ |
| `obj[key]`                           | Yes                      |
| `Reflect.get(obj, key)`              | Yes                      |
| `Object.getOwnPropertyDescriptor()`  | No                       |
| `Object.getOwnPropertyDescriptors()` | No                       |
| `Reflect.ownKeys()`                  | No ordinary getter       |

However, Proxy traps can still execute when inspecting a Proxy. JavaScript does not provide a standard, reliable `isProxy()` check.

## **6. How would you handle extremely deeply nested arrays in&#x20;**`customFlat()`**?**

Avoid recursive flattening:

```javascript
// Risk: can overflow the call stack for deeply nested arrays.
function flatten(array) {
  return array.reduce((result, value) => {
    return result.concat(Array.isArray(value) ? flatten(value) : value);
  }, []);
}
```

Use an explicit stack.

The implementation below:

- Handles arbitrary nesting without recursive calls.
- Supports configurable depth and `Infinity`.
- Skips holes.
- Does not modify the input.
- Preserves cyclic arrays as values instead of repeatedly flattening them.

```javascript
function customFlat(array, depth = 1) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  const number = Number(depth);

  const maxDepth =
    number === Infinity
      ? Infinity
      : Number.isNaN(number) || number <= 0
        ? 0
        : Math.floor(number);

  const result = [];
  const active = new WeakSet();

  const stack = [
    {
      array,
      index: 0,
      depth: maxDepth,
    },
  ];

  active.add(array);

  while (stack.length) {
    const frame = stack[stack.length - 1];

    if (frame.index >= frame.array.length) {
      active.delete(frame.array);
      stack.pop();
      continue;
    }

    const index = frame.index++;

    if (!(index in frame.array)) continue;

    const value = frame.array[index];

    if (Array.isArray(value) && frame.depth > 0 && !active.has(value)) {
      active.add(value);

      stack.push({
        array: value,
        index: 0,
        depth: frame.depth === Infinity ? Infinity : frame.depth - 1,
      });
    } else {
      result.push(value);
    }
  }

  return result;
}
```

**Deep nesting test**

```javascript
let nested = 1;

for (let i = 0; i < 100000; i++) {
  nested = [nested];
}

const result = customFlat(nested, Infinity);

console.log(result);
// [1]
```

**Complexity:** \\(O(N)\\) time and \\(O(D + N)\\) total space, where \\(D\\) is nesting depth and \\(N\\) is the output size.

For very large arrays, output memory can become the limiting factor even when recursion is eliminated.

## **7. What is the difference between&#x20;**`Object.groupBy()`**&#x20;and&#x20;**`Map.groupBy()`**?**

Both group iterable values using a callback, but they differ in how they store grouping keys.

### `Object.groupBy()`

- Converts callback results into property keys.
- Keys are strings or symbols.
- Returns an object with a null prototype.
- Suitable for grouping by categories such as role, status, or department.

```javascript
const users = [
  { name: "A", role: "admin" },
  { name: "B", role: "user" },
  { name: "C", role: "admin" },
];

const result = Object.groupBy(users, (user) => user.role);

console.log(result.admin);
// [{ name: "A", role: "admin" }, { name: "C", role: "admin" }]

console.log(Object.getPrototypeOf(result));
// null
```

### `Map.groupBy()`

- Preserves keys without converting them to property keys.
- Supports objects, functions, numbers, symbols, and other values as keys.
- Returns a `Map`.
- Suitable when grouping by object identity or other non-string keys.

```javascript
const teamA = { id: 1 };
const teamB = { id: 2 };

const employees = [
  { name: "John", team: teamA },
  { name: "Mary", team: teamB },
  { name: "David", team: teamA },
];

const result = Map.groupBy(employees, (employee) => employee.team);

console.log(result.get(teamA));
// John and David

console.log(result.size);
// 2
```

### **Comparison**

| Feature     | `Object.groupBy()`             | `Map.groupBy()`       |
| ----------- | ------------------------------ | --------------------- |
| Return type | Object                         | Map                   |
| Key types   | Strings and symbols            | Any value             |
| Object keys | Converted to property keys     | Preserved by identity |
| Prototype   | Null                           | Map prototype         |
| Access      | `result.admin`                 | `result.get(key)`     |
| Iteration   | Object methods                 | `for...of`            |
| Ordering    | Object property ordering rules | Map insertion order   |

**Interesting edge case**

```javascript
const values = [1, 2, 3, 4];

const objectGroups = Object.groupBy(values, (value) => value % 2);

const mapGroups = Map.groupBy(values, (value) => value % 2);

console.log(objectGroups);
// { "0": [2, 4], "1": [1, 3] }

console.log(mapGroups.get(0));
// [2, 4]
```

`Object.groupBy()` converts numeric keys to strings. `Map.groupBy()` preserves them as numbers.

**Interview takeaway:** Use `Object.groupBy()` for property-key-based grouping and `Map.groupBy()` when key identity or arbitrary key types matter.

## **8. Why doesn't&#x20;**`structuredClone()`**&#x20;behave exactly like a custom deep clone?**

`structuredClone()` is a built-in API based on the structured clone algorithm. It is designed to copy supported data structures, not reproduce every detail of an arbitrary JavaScript object.

### **Example: circular references**

```javascript
const original = {
  name: "John",
};

original.self = original;

const cloned = structuredClone(original);

console.log(cloned !== original); // true
console.log(cloned.self === cloned); // true
```

Circular references are supported.

### **Important differences**

| Feature                 | `structuredClone()`                         | Custom deep clone                               |
| ----------------------- | ------------------------------------------- | ----------------------------------------------- |
| Circular references     | Supported                                   | Depends on implementation                       |
| Shared references       | Preserved                                   | Depends on implementation                       |
| Date                    | Supported                                   | Must implement                                  |
| Map / Set               | Supported                                   | Must implement                                  |
| ArrayBuffer             | Supported                                   | Must implement                                  |
| Typed arrays            | Supported                                   | Must implement                                  |
| Functions               | Not cloneable                               | Can preserve reference or define another policy |
| Symbol values           | Not cloneable                               | Can preserve reference or define another policy |
| Symbol-keyed properties | Not preserved as ordinary object properties | Can preserve them                               |
| Getters/setters         | Does not preserve descriptors/accessors     | Can preserve descriptors                        |
| Custom prototypes       | Not generally preserved                     | Can preserve prototype                          |
| Property descriptors    | Not preserved                               | Can preserve descriptors                        |
| WeakMap / WeakSet       | Not cloneable                               | Requires explicit policy                        |

### **Example: custom prototype**

```javascript
class User {
  constructor(name) {
    this.name = name;
  }

  greet() {
    return `Hello ${this.name}`;
  }
}

const original = new User("John");

const cloned = structuredClone(original);

console.log(cloned.name); // John
console.log(cloned instanceof User); // false
```

The cloned value is not an instance of the original custom class.

### **Example: property descriptors**

```javascript
const original = {};

Object.defineProperty(original, "id", {
  value: 100,
  enumerable: false,
  writable: false,
  configurable: false,
});

const cloned = structuredClone(original);

console.log(Object.getOwnPropertyDescriptor(cloned, "id"));
```

The original property descriptor is not reproduced.

### **Transferable objects**

Another important feature is transfer:

```javascript
const buffer = new ArrayBuffer(16);

const cloned = structuredClone({ buffer }, { transfer: [buffer] });
```

Transfer moves ownership of the transferable resource rather than making an ordinary independent copy. The original buffer becomes detached.

**Interview takeaway:** `structuredClone()` is excellent for supported data, but a custom clone is necessary when preserving property descriptors, custom prototypes, or specific application-defined semantics matters.

## **9. How would you handle Proxy objects safely?**

This question is about an important JavaScript limitation: **there is no standard built-in API to reliably identify a Proxy.**

A Proxy can intercept operations such as:

- `get`
- `set`
- `has`
- `ownKeys`
- `getOwnPropertyDescriptor`
- `getPrototypeOf`

For example:

```javascript
const target = { value: 10 };

const proxy = new Proxy(target, {
  get(target, key, receiver) {
    console.log("get trap:", key);
    return Reflect.get(target, key, receiver);
  },
});

console.log(proxy.value);
```

A deep clone or equality implementation can execute Proxy traps simply by inspecting properties.

### **Safer design choices**

**1. Define an explicit Proxy policy**

For example, reject unknown objects from untrusted sources if the application cannot safely inspect them.

**2. Avoid invoking ordinary getters**

Use descriptors instead of property reads:

```javascript
const descriptor = Object.getOwnPropertyDescriptor(obj, "value");

if (descriptor && Object.hasOwn(descriptor, "value")) {
  console.log(descriptor.value);
}
```

This avoids ordinary getter execution, but a Proxy can still intercept the descriptor operation.

**3. Use a trusted input boundary**

If an application owns the data, normalize it into plain objects and arrays before deep cloning or comparing it.

**4. Do not assume&#x20;**`try/catch`**&#x20;makes Proxy inspection safe**

```javascript
try {
  const keys = Reflect.ownKeys(proxy);
} catch (error) {
  // Handle an exception from a trap or invariant violation.
}
```

This catches thrown errors but cannot prevent a trap from executing side effects or consuming excessive resources.

**5. Define depth and work limits**

For untrusted or complex object graphs, impose limits on:

- Maximum object count.
- Maximum property count.
- Maximum traversal depth.
- Maximum processing time, enforced outside the traversal where appropriate.

### **Revoked Proxy example**

```javascript
const { proxy, revoke } = Proxy.revocable({ value: 10 }, {});

revoke();

try {
  console.log(Reflect.ownKeys(proxy));
} catch (error) {
  console.log(error instanceof TypeError);
  // true
}
```

Even basic inspection can throw.

**Interview takeaway:** You cannot make arbitrary Proxy inspection completely side-effect-free. Define a trust boundary, handle exceptions, and avoid assuming descriptor inspection is trap-free.

## **10. How would you implement iterative deep equality without recursion?**

Use an explicit stack containing pairs of values that need to be compared.

Use two `WeakMap` instances:

- `leftToRight`: maps objects from the first graph to objects in the second.
- `rightToLeft`: ensures that the mapping is one-to-one.

This handles both circular references and shared-reference relationships.

### **Implementation — iterative deep equality**

This version supports:

- Primitives.
- Arrays and ordinary objects.
- Circular and shared references.
- Symbol properties.
- Property descriptors.
- Dates and RegExps.
- ArrayBuffers and typed-array views.

```javascript
function deepEqualIterative(rootA, rootB) {
  const leftToRight = new WeakMap();
  const rightToLeft = new WeakMap();

  const stack = [
    {
      a: rootA,
      b: rootB,
    },
  ];

  function isObject(value) {
    return (
      value !== null &&
      (typeof value === "object" || typeof value === "function")
    );
  }

  while (stack.length) {
    const { a, b } = stack.pop();

    if (Object.is(a, b)) continue;

    if (!isObject(a) || !isObject(b)) {
      return false;
    }

    if (typeof a === "function" || typeof b === "function") {
      return false;
    }

    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
      return false;
    }

    // Enforce a one-to-one object correspondence.
    if (leftToRight.has(a)) {
      if (leftToRight.get(a) !== b) return false;
      continue;
    }

    if (rightToLeft.has(b)) {
      return false;
    }

    leftToRight.set(a, b);
    rightToLeft.set(b, a);

    // Date
    if (a instanceof Date) {
      if (a.getTime() !== b.getTime()) return false;
      continue;
    }

    // RegExp
    if (a instanceof RegExp) {
      if (
        a.source !== b.source ||
        a.flags !== b.flags ||
        a.lastIndex !== b.lastIndex
      ) {
        return false;
      }

      continue;
    }

    // ArrayBuffer
    if (a instanceof ArrayBuffer) {
      if (a.byteLength !== b.byteLength) return false;

      const bytesA = new Uint8Array(a);
      const bytesB = new Uint8Array(b);

      for (let i = 0; i < bytesA.length; i++) {
        if (bytesA[i] !== bytesB[i]) return false;
      }

      continue;
    }

    // Typed arrays and DataView
    if (ArrayBuffer.isView(a)) {
      if (
        a.constructor !== b.constructor ||
        a.byteLength !== b.byteLength ||
        a.byteOffset !== b.byteOffset
      ) {
        return false;
      }

      const bytesA = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);

      const bytesB = new Uint8Array(b.buffer, b.byteOffset, b.byteLength);

      for (let i = 0; i < bytesA.length; i++) {
        if (bytesA[i] !== bytesB[i]) return false;
      }

      // Compare backing-buffer graph relationships too.
      stack.push({
        a: a.buffer,
        b: b.buffer,
      });

      continue;
    }

    // Map and Set need special unordered matching.
    if (a instanceof Map || a instanceof Set) {
      if (a.size !== b.size) return false;

      // This basic implementation only supports identical
      // object identity for their contents.
      const valuesA = a instanceof Map ? [...a.entries()] : [...a.values()];

      const valuesB = b instanceof Map ? [...b.entries()] : [...b.values()];

      for (let i = 0; i < valuesA.length; i++) {
        if (!Object.is(valuesA[i], valuesB[i])) {
          return false;
        }
      }

      continue;
    }

    // Ordinary objects and arrays.
    const keysA = Reflect.ownKeys(a);
    const keysB = Reflect.ownKeys(b);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
      if (!Object.hasOwn(b, key)) return false;

      const descA = Object.getOwnPropertyDescriptor(a, key);
      const descB = Object.getOwnPropertyDescriptor(b, key);

      if (
        descA.enumerable !== descB.enumerable ||
        descA.configurable !== descB.configurable
      ) {
        return false;
      }

      const dataA = Object.hasOwn(descA, "value");
      const dataB = Object.hasOwn(descB, "value");

      if (dataA !== dataB) return false;

      if (dataA) {
        if (descA.writable !== descB.writable) {
          return false;
        }

        stack.push({
          a: descA.value,
          b: descB.value,
        });
      } else {
        if (descA.get !== descB.get || descA.set !== descB.set) {
          return false;
        }
      }
    }
  }

  return true;
}
```

**Important scope note:** The Map/Set section above compares entries in iteration order and uses identity for their contents. It is not the unordered structural matching solution discussed in question 3. A fully structural Map/Set implementation needs candidate matching and backtracking.

### **Test cases**

**Case 1: Nested objects**

```javascript
console.log(deepEqualIterative({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }));
// true
```

**Case 2: Different values**

```javascript
console.log(deepEqualIterative({ a: 1 }, { a: 2 }));
// false
```

**Case 3: Circular references**

```javascript
const a = {};
a.self = a;

const b = {};
b.self = b;

console.log(deepEqualIterative(a, b));
// true
```

**Case 4: Shared reference vs separate objects**

```javascript
const shared = {};

const a = {
  first: shared,
  second: shared,
};

const b = {
  first: {},
  second: {},
};

console.log(deepEqualIterative(a, b));
// false
```

**Case 5: Sparse arrays**

```javascript
const a = new Array(2);
a[1] = 10;

const b = [undefined, 10];

console.log(deepEqualIterative(a, b));
// false
```

The first array has a hole at index `0`; the second has an own property containing `undefined`.

### **Complexity**

For supported ordinary object graphs:

- **Time:** \\(O(V + E)\\), excluding the cost of byte comparisons for binary data.
- **Space:** \\(O(V + E)\\) in the worst case for the stack and object-pair mappings.

The explicit stack prevents JavaScript call-stack overflow for deeply nested structures.

## **Final interview comparison**

| Problem                         | Main challenge                   | Best technique                    |
| ------------------------------- | -------------------------------- | --------------------------------- |
| Iterative deep clone            | Circular references              | Stack + WeakMap                   |
| Shared ArrayBuffers             | Preserve backing-buffer identity | Shared WeakMap                    |
| Structural Map/Set equality     | Unordered matching               | Backtracking                      |
| Shared vs circular references   | Distinguish graph paths          | Visited + active sets             |
| Cycle detection without getters | Avoid property reads             | Property descriptors              |
| Deeply nested flat              | Avoid recursion overflow         | Explicit stack                    |
| GroupBy                         | Key conversion and identity      | Object / Map                      |
| Structured clone                | Supported clone semantics        | Native structured clone algorithm |
| Proxy handling                  | Traps and side effects           | Trust boundaries                  |
| Iterative deep equality         | Compare object graphs            | Stack + two WeakMaps              |

## **Five particularly important interview traps**

1. **A global&#x20;**`WeakSet`**&#x20;is not sufficient for cycle detection.** It confuses shared references with circular references.
2. **A&#x20;**`WeakMap`**&#x20;is essential for cloning.** It preserves the relationship between original objects and their clones.
3. **Typed-array views can share one backing buffer.** Cloning each view independently breaks that relationship.
4. **Deep equality is more complicated than comparing property values.** You must consider prototypes, descriptors, symbols, sparse arrays, and graph topology.
5. **Iterative algorithms avoid call-stack overflow, not memory exhaustion.** An explicit stack and output structures still consume memory.

**Suggested practice order:** Implement iterative deep clone first, then iterative cycle detection, then iterative deep equality. These three exercises reinforce the same object-graph traversal techniques.
