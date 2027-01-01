# **JavaScript Array Creation – Interview Notes and Code Review**

Your notes cover the major array creation techniques. They are a good starting point for JavaScript interviews, especially when discussing sparse arrays, memory allocation, and V8 optimizations.

There are a few important technical corrections and additional concepts worth understanding.

## **1. Array creation methods – comparison**

| Method         | Example                   | Best use                              |
| -------------- | ------------------------- | ------------------------------------- |
| Array literal  | `[1, 2, 3]`               | Normal arrays                         |
| Constructor    | `new Array(5)`            | Creating a specific length with holes |
| `Array.of()`   | `Array.of(5)`             | Consistent constructor behavior       |
| `Array.from()` | `Array.from({length: 5})` | Creating or converting arrays         |
| `fill()`       | `Array(5).fill(0)`        | Initializing primitive values         |
| Spread         | `[...set]`                | Converting iterables                  |
| Typed arrays   | `new Int32Array(5)`       | Numeric and binary operations         |

## **2. Important correction: Array literals aren't guaranteed to be fastest**

You mentioned:

> Array literals are the fastest way to create arrays.

This is a useful general guideline, but not an absolute guarantee.

Modern JavaScript engines such as V8 optimize arrays according to their element types and usage patterns.

For example:

```javascript
const numbers = [1, 2, 3];

numbers.push(4);
numbers.push(5);
```

This is a common optimized pattern.

However, changing the element types or creating holes can affect the engine's internal representation.

```javascript
const arr = [1, 2, 3];

arr.push("hello");
delete arr[1];
```

V8 uses different internal element representations depending on the array's contents and structure. These implementation details can change between engine versions.

**Interview answer:** Array literals are generally the clearest and most idiomatic choice. Don't claim they are universally fastest without benchmarking the actual workload.

## **3. Sparse arrays vs dense arrays**

This is one of the most important JavaScript interview topics.

### **Sparse array**

```javascript
const arr = new Array(5);

console.log(arr.length); // 5
console.log(arr[0]); // undefined

console.log(0 in arr); // false
```

The array has five empty slots, not five explicitly assigned `undefined` values.

### **Dense array**

```javascript
const arr = Array(5).fill(undefined);

console.log(arr.length); // 5
console.log(arr[0]); // undefined

console.log(0 in arr); // true
```

The distinction:

| Feature                    | Sparse array          | Dense array |
| -------------------------- | --------------------- | ----------- |
| Length                     | 5                     | 5           |
| Index 0 exists             | No                    | Yes         |
| Value at index 0           | `undefined` when read | `undefined` |
| `map()` visits index 0     | No                    | Yes         |
| `forEach()` visits index 0 | No                    | Yes         |
| `0 in arr`                 | false                 | true        |

### **Interactive example**

**Experiment: sparse vs dense arrays**

SparseDense

map()forEach()

Array contents

# **[ <3 empty slots> ]**

**Visited indexes**

# **, ,&#x20;**

Number of callback executions: 3

## **4. Why&#x20;**`map()`**&#x20;skips sparse array slots**

Consider:

```javascript
const arr = new Array(3);

const result = arr.map(() => 100);

console.log(result);
// [ <3 empty slots> ]
```

`map()` checks whether each index exists before executing the callback.

Equivalent conceptual logic:

```javascript
function customMap(arr, callback) {
  const result = new Array(arr.length);

  for (let i = 0; i < arr.length; i++) {
    if (i in arr) {
      result[i] = callback(arr[i], i, arr);
    }
  }

  return result;
}
```

Compare with:

```javascript
const arr = Array.from({ length: 3 });

console.log(arr.map(() => 100));
// [100, 100, 100]
```

`Array.from()` creates actual indexed properties, even when the source values are `undefined`.

## **5.&#x20;**`Array.from()`**&#x20;vs&#x20;**`Array.fromAsync()`

Both are useful in modern JavaScript interviews.

### **Array.from()**

Works with synchronous iterables and array-like objects.

```javascript
const numbers = Array.from({ length: 5 }, (_, index) => index + 1);

console.log(numbers);
// [1, 2, 3, 4, 5]
```

### **Array.fromAsync()**

Converts an asynchronous iterable or iterable of promises into a Promise that resolves to an array.

```javascript
async function example() {
  const values = await Array.fromAsync([
    Promise.resolve(10),
    Promise.resolve(20),
    Promise.resolve(30),
  ]);

  console.log(values);
  // [10, 20, 30]
}

example();
```

Important distinction:

- `Array.from()` is synchronous.
- `Array.fromAsync()` returns a Promise.
- `Array.fromAsync()` consumes asynchronous iterables sequentially.

## **6. The&#x20;**`fill()`**&#x20;reference-sharing problem**

Your example is correct and especially important for multidimensional arrays.

### **Incorrect approach**

```javascript
const matrix = new Array(3).fill([]);

matrix[0].push(10);

console.log(matrix);
// [[10], [10], [10]]
```

Why?

All three positions reference the same array object.

**Shared reference**

**matrix[0]**

**matrix[1]**

**matrix[2]**

**Same array object**

# **[10]**

### **Correct approach**

```javascript
const matrix = Array.from({ length: 3 }, () => []);

matrix[0].push(10);

console.log(matrix);
// [[10], [], []]
```

Every callback invocation creates a new array.

For a two-dimensional numeric matrix:

```javascript
const rows = 3;
const columns = 4;

const matrix = Array.from({ length: rows }, () => Array(columns).fill(0));

console.log(matrix);
```

Output:

```javascript
[
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];
```

## **7. Spread operator vs&#x20;**`Array.from()`

Both can convert iterables into arrays.

```javascript
const set = new Set([1, 2, 3]);

const a = [...set];
const b = Array.from(set);
```

Both produce:

```javascript
[1, 2, 3];
```

But `Array.from()` supports a mapping callback:

```javascript
const result = Array.from(new Set([1, 2, 3]), (value) => value * 2);

console.log(result);
// [2, 4, 6]
```

Spread requires a separate map:

```javascript
const result = [...new Set([1, 2, 3])].map((value) => value * 2);
```

**Interview distinction:** Spread requires an iterable. `Array.from()` additionally supports array-like objects.

## **8. Typed arrays – important details**

Typed arrays represent fixed-length numeric data with defined element types.

| Typed array     | Element type            | Bytes per element |
| --------------- | ----------------------- | ----------------- |
| `Int8Array`     | Signed 8-bit integer    | 1                 |
| `Uint8Array`    | Unsigned 8-bit integer  | 1                 |
| `Int16Array`    | Signed 16-bit integer   | 2                 |
| `Uint16Array`   | Unsigned 16-bit integer | 2                 |
| `Int32Array`    | Signed 32-bit integer   | 4                 |
| `Float32Array`  | 32-bit floating point   | 4                 |
| `Float64Array`  | 64-bit floating point   | 8                 |
| `BigInt64Array` | Signed 64-bit BigInt    | 8                 |

Example:

```javascript
const values = new Int8Array([10, 20, 130]);

console.log(values);
// Int8Array(3) [10, 20, -126]
```

Why `-126`?

An 8-bit signed integer can represent values from -128 to 127. The value 130 wraps around in the 8-bit representation.

Typed arrays have some important differences:

```javascript
const arr = new Int32Array(3);

arr[0] = 10;
arr[1] = 20;
arr[2] = 30;

console.log(arr.length); // 3

// No push() or pop()
console.log(typeof arr.push); // undefined
```

A nuance: typed arrays are fixed-length views over an underlying `ArrayBuffer` or `SharedArrayBuffer`, but the underlying buffer may be resizable when created with the appropriate options. A typed-array view itself does not have ordinary array `push()` and `pop()` methods.

## **9. Performance considerations**

Avoid making absolute performance claims without measuring them.

For example, compare these approaches:

```javascript
const N = 1_000_000;

// Approach 1
const a = Array.from({ length: N }, (_, i) => i);

// Approach 2
const b = new Array(N);

for (let i = 0; i < N; i++) {
  b[i] = i;
}

// Approach 3
const c = [];

for (let i = 0; i < N; i++) {
  c.push(i);
}
```

All create the same sequence.

Which is fastest depends on the JavaScript engine, runtime version, hardware, and workload. Benchmark with warm-up iterations and multiple measurements rather than assuming a particular winner.

## **10. Senior JavaScript interview questions**

Here are 15 important follow-up questions.

1. What is the difference between an empty array and an array containing empty slots?
2. Why does `map()` skip sparse array elements?
3. Why does `Array.from({ length: 5 })` create actual indexed properties?
4. What is the difference between `Array(5)` and `Array.of(5)`?
5. What is the difference between `Array.from()` and spread?
6. Why does `new Array(3).fill([])` create shared references?
7. How would you create a 2D array without shared references?
8. What is the difference between `delete arr[1]` and `arr.splice(1, 1)`?
9. What happens when you assign `arr[100] = 10` to an empty array?
10. What is the difference between `length` and the number of existing elements?
11. How do `for...in`, `for...of`, and `forEach()` behave with sparse arrays?
12. What are V8 packed and holey element kinds?
13. What are typed arrays, and when should you use them?
14. What is the difference between `Array.from()` and `Array.fromAsync()`?
15. How would you implement a custom version of `Array.from()`?

**Recommended next topic:** Sparse arrays, JavaScript array internals, and implementation of polyfills for `map()`, `filter()`, `reduce()`, `flat()`, and `Array.from()`. These build directly on the array-creation concepts above.

# **JavaScript Arrays – 15 Interview Follow-up Questions**

These questions focus on sparse arrays, array creation, iteration behavior, memory references, V8 internals, typed arrays, and implementing `Array.from()`.

## **1. What is the difference between an empty array and an array containing empty slots?**

An empty array has no elements and a length of `0`. A sparse array can have a positive length but missing indexed properties.

```javascript
const empty = [];

const sparse = new Array(3);

console.log(empty.length); // 0
console.log(sparse.length); // 3

console.log(0 in empty); // false
console.log(0 in sparse); // false
```

Compare that with an array containing explicit `undefined` values:

```javascript
const dense = [undefined, undefined, undefined];

console.log(dense.length); // 3
console.log(0 in dense); // true
```

| Array                               | Length | Index 0 exists? |
| ----------------------------------- | ------ | --------------- |
| `[]`                                | 0      | No              |
| `new Array(3)`                      | 3      | No              |
| `[undefined, undefined, undefined]` | 3      | Yes             |

**Interview point:** A missing slot is not the same as an indexed property whose value is `undefined`.

## **2. Why does&#x20;**`map()`**&#x20;skip sparse array elements?**

Methods such as `map()`, `forEach()`, and `filter()` check whether an indexed property exists before invoking the callback.

```javascript
const numbers = [10, , 30];

const result = numbers.map((value, index) => {
  console.log(index, value);
  return value * 2;
});

console.log(result);
// [20, empty, 60]
```

The callback runs only for indexes `0` and `2`.

Compare:

```javascript
const numbers = [10, undefined, 30];

numbers.map((value, index) => {
  console.log(index, value);
});
```

Here, the callback runs three times because index `1` exists and contains `undefined`.

**Why?**

Conceptually, `map()` performs a property-existence check similar to:

```javascript
if (index in array) {
  callback(array[index], index, array);
}
```

The actual specification uses property operations that also account for inherited indexed properties.

**Complexity:** O(N) time, O(N) output space.

## **3. Why does&#x20;**`Array.from({ length: 5 })`**&#x20;create actual indexed properties?**

`Array.from()` accepts array-like objects with a `length` property.

```javascript
const result = Array.from({ length: 5 });

console.log(result);
// [undefined, undefined, undefined, undefined, undefined]

console.log(0 in result); // true
```

It creates an indexed property for every position, even when the source has no corresponding indexed property.

Compare:

```javascript
const sparse = new Array(5);
const dense = Array.from({ length: 5 });

console.log(0 in sparse); // false
console.log(0 in dense); // true
```

You can also supply a mapping callback:

```javascript
const numbers = Array.from({ length: 5 }, (_, index) => index + 1);

console.log(numbers);
// [1, 2, 3, 4, 5]
```

**Use case:** Creating initialized arrays, sequences, and matrix rows.

## **4. What is the difference between&#x20;**`Array(5)`**&#x20;and&#x20;**`Array.of(5)`**?**

`Array(5)` interprets a single numeric argument as the desired length.

`Array.of(5)` creates an array containing the number `5`.

```javascript
const a = Array(5);
const b = Array.of(5);

console.log(a);
// [empty × 5]

console.log(b);
// [5]

console.log(a.length); // 5
console.log(b.length); // 1
```

More examples:

```javascript
console.log(Array(1, 2, 3));
// [1, 2, 3]

console.log(Array.of(1, 2, 3));
// [1, 2, 3]

console.log(Array(1));
// [empty]

console.log(Array.of(1));
// [1]
```

**Interview takeaway:** `Array.of()` avoids the single-number constructor ambiguity.

## **5. What is the difference between&#x20;**`Array.from()`**&#x20;and spread?**

Both can convert iterables into arrays, but `Array.from()` also supports array-like objects and accepts a mapping callback.

**Spread syntax**

```javascript
const set = new Set([10, 20, 30]);

const result = [...set];

console.log(result);
// [10, 20, 30]
```

Spread requires an iterable.

**Array.from() with an array-like object**

```javascript
const arrayLike = {
  0: "A",
  1: "B",
  length: 2,
};

console.log(Array.from(arrayLike));
// ["A", "B"]

// [...arrayLike] would throw TypeError
```

**Mapping callback**

```javascript
const result = Array.from(new Set([1, 2, 3]), (value) => value * 2);

console.log(result);
// [2, 4, 6]
```

With spread, you need another operation:

```javascript
const result = [...new Set([1, 2, 3])].map((value) => value * 2);
```

| Feature              | `Array.from()` | Spread |
| -------------------- | -------------- | ------ |
| Iterable             | Yes            | Yes    |
| Array-like object    | Yes            | No     |
| Mapping callback     | Yes            | No     |
| Produces a new array | Yes            | Yes    |
| Supports strings     | Yes            | Yes    |

**Important:** Both are shallow conversions. Nested objects are not cloned.

## **6. Why does&#x20;**`new Array(3).fill([])`**&#x20;create shared references?**

Because `fill()` stores the exact same object reference at every index.

```javascript
const matrix = new Array(3).fill([]);

matrix[0].push(10);

console.log(matrix);
// [[10], [10], [10]]

console.log(matrix[0] === matrix[1]);
// true
```

All three indexes reference one array object.

**Reference illustration**

**One shared array**

[10]

**matrix[0]**

Same object

**matrix[1]**

Same object

**matrix[2]**

Same object

`fill()` does not create a new object for each position.

## **7. How would you create a 2D array without shared references?**

Use `Array.from()` with a callback that creates a new row each time.

```javascript
const rows = 3;
const cols = 4;

const matrix = Array.from({ length: rows }, () => Array(cols).fill(0));

matrix[0][0] = 100;

console.log(matrix);
```

Output:

```javascript
[
  [100, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];
```

Verify references:

```javascript
console.log(matrix[0] === matrix[1]);
// false
```

You can also initialize each cell using its coordinates:

```javascript
const matrix = Array.from({ length: 3 }, (_, row) =>
  Array.from({ length: 4 }, (_, col) => row + col),
);

console.log(matrix);
```

**Complexity:**

- Time: O(rows × cols)
- Space: O(rows × cols)

**Interview point:** Create the inner array inside the outer callback, not outside it.

## **8. What is the difference between&#x20;**`delete arr[1]`**&#x20;and&#x20;**`arr.splice(1, 1)`**?**

`delete` removes the property but preserves the array length and creates a hole.

`splice()` removes the element and shifts subsequent elements to the left.

```javascript
const a = [10, 20, 30];

delete a[1];

console.log(a);
// [10, empty, 30]

console.log(a.length);
// 3
```

Using `splice()`:

```javascript
const b = [10, 20, 30];

b.splice(1, 1);

console.log(b);
// [10, 30]

console.log(b.length);
// 2
```

| Behavior         | `delete` | `splice()`              |
| ---------------- | -------- | ----------------------- |
| Removes property | Yes      | Yes                     |
| Shifts elements  | No       | Yes                     |
| Changes length   | No       | Yes                     |
| Creates a hole   | Yes      | No, for ordinary arrays |
| Mutates original | Yes      | Yes                     |

**Complexity:**

- `delete`: typically O(1) property operation, though engine behavior varies.
- `splice`: O(N) in the general case because elements may need shifting.

**Recommendation:** Use `splice()` when you want to remove an element from an ordinary array.

## **9. What happens when you assign&#x20;**`arr[100] = 10`**&#x20;to an empty array?**

JavaScript expands the array's length to `101`.

```javascript
const arr = [];

arr[100] = 10;

console.log(arr.length);
// 101

console.log(arr[0]);
// undefined

console.log(arr[100]);
// 10

console.log(0 in arr);
// false

console.log(100 in arr);
// true
```

Indexes `0` through `99` are holes.

Visual representation:

```javascript
[
  empty,
  empty,
  empty,
  // ...
  empty,
  10,
];
```

The array has a length of 101, but only one own indexed property.

**Interview point:** Assigning an index greater than or equal to the current length updates the `length` property to index + 1.

## **10. What is the difference between&#x20;**`length`**&#x20;and the number of existing elements?**

`length` represents one greater than the greatest array index that exists as an own array index property. It does not count how many elements actually exist.

```javascript
const arr = [];

arr[2] = "A";
arr[5] = "B";

console.log(arr.length);
// 6
```

Count existing own indexed properties:

```javascript
const count = Object.keys(arr).filter((key) => {
  const index = Number(key);

  return (
    Number.isInteger(index) &&
    index >= 0 &&
    String(index) === key &&
    index < arr.length
  );
}).length;

console.log(count);
// 2
```

For ordinary arrays with no custom enumerable properties, a simpler approach is:

```javascript
const count = Object.keys(arr).length;
```

But that simpler version can include custom enumerable properties that are not array indexes.

A reusable helper:

```javascript
function countExistingIndexes(arr) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (Object.hasOwn(arr, i)) {
      count++;
    }
  }

  return count;
}
```

**Complexity:** O(N) time and O(1) auxiliary space.

Note: `Object.hasOwn()` excludes inherited properties, which is useful when counting the array's own indexed elements.

## **11. How do&#x20;**`for...in`**,&#x20;**`for...of`**, and&#x20;**`forEach()`**&#x20;behave with sparse arrays?**

Consider:

```javascript
const arr = ["A", , "C"];
```

`for...in`

Iterates over enumerable property keys that exist, including custom enumerable properties.

```javascript
for (const key in arr) {
  console.log(key, arr[key]);
}
```

Output for this array:

```plaintext
0 A
2 C
```

It skips the hole.

`for...of`

Uses the array iterator and visits every position up to the array's length. A hole is read as `undefined`.

```javascript
for (const value of arr) {
  console.log(value);
}
```

Output:

```plaintext
A
undefined
C
```

`forEach()`

Skips missing indexed properties.

```javascript
arr.forEach((value, index) => {
  console.log(index, value);
});
```

Output:

```plaintext
0 A
2 C
```

Comparison:

| Method      | Visits holes?                                                  | Iterates values or keys? |
| ----------- | -------------------------------------------------------------- | ------------------------ |
| `for...in`  | No, unless inherited enumerable properties exist               | Keys                     |
| `for...of`  | Yes, reads them as `undefined`                                 | Values                   |
| `forEach()` | No, unless inherited indexed properties affect property lookup | Values + index           |

**Senior interview point:** Avoid `for...in` for ordinary array iteration because it can also visit custom enumerable properties and inherited enumerable properties.

## **12. What are V8 packed and holey element kinds?**

V8 is the JavaScript engine used by Chrome and Node.js. It uses internal representations called _elements kinds_ to optimize array operations.

Two broad categories are:

- **Packed:** Indexed elements are present without holes.
- **Holey:** One or more indexed positions are missing.

Example:

```javascript
const packed = [10, 20, 30];

const holey = [10, , 30];
```

**Packed array**

**10**

Present

**20**

Present

**30**

Present

**Holey array**

**10**

Present

**Hole**

Missing

**30**

Present

V8 also specializes arrays based on the kinds of values they contain.

Examples of conceptual element kinds:

| Kind                  | Example        |
| --------------------- | -------------- |
| Small integers (Smi)  | `[1, 2, 3]`    |
| Doubles               | `[1.5, 2.5]`   |
| General tagged values | `[1, "A", {}]` |
| Holey variants        | `[1, , 3]`     |

A simplified transition example:

```javascript
const arr = [1, 2, 3];

// May require a more general elements representation
arr.push("hello");

// Introduces a hole
delete arr[1];
```

**Why does this matter?**

- Packed arrays can often use more efficient internal paths.
- Holey arrays require additional handling for missing indexes.
- Changing element types can cause representation transitions.

**Senior-level takeaway:** Write clear, predictable code. Don't sacrifice correctness or readability to force a particular V8 optimization. Internal implementation details can change between engine versions.

## **13. What are typed arrays, and when should you use them?**

Typed arrays are array-like objects designed to store numeric data using fixed-width binary representations.

Unlike ordinary arrays, their elements have defined numeric types.

Examples:

```javascript
const numbers = new Int8Array([10, 20, 30]);

console.log(numbers);
// Int8Array(3) [10, 20, 30]
```

Common typed arrays:

| Type             | Element size |
| ---------------- | ------------ |
| `Int8Array`      | 8 bits       |
| `Uint8Array`     | 8 bits       |
| `Int16Array`     | 16 bits      |
| `Uint16Array`    | 16 bits      |
| `Int32Array`     | 32 bits      |
| `Uint32Array`    | 32 bits      |
| `Float32Array`   | 32 bits      |
| `Float64Array`   | 64 bits      |
| `BigInt64Array`  | 64 bits      |
| `BigUint64Array` | 64 bits      |

Example of fixed-width conversion:

```javascript
const arr = new Int8Array([130]);

console.log(arr[0]);
// -126
```

An 8-bit signed integer wraps into its representable range.

### **Ordinary arrays vs typed arrays**

| Feature            | Array              | Typed array              |
| ------------------ | ------------------ | ------------------------ |
| Element types      | Mixed              | Specific numeric type    |
| Sparse holes       | Possible           | No ordinary sparse holes |
| Length             | Can grow or shrink | Fixed for the view       |
| Numeric storage    | General JS values  | Fixed-width binary data  |
| `push()` / `pop()` | Yes                | No                       |
| Binary data        | Less direct        | Designed for it          |

### **When should you use typed arrays?**

- Image and pixel processing.
- Audio and video processing.
- WebGL and WebGPU data.
- Binary file parsing.
- Large numeric datasets.
- Performance-sensitive numerical calculations.

Example:

```javascript
const pixels = new Uint8Array(4);

pixels[0] = 255; // Red
pixels[1] = 100; // Green
pixels[2] = 50; // Blue
pixels[3] = 255; // Alpha

console.log(pixels);
```

**Important:** Typed arrays are views over an `ArrayBuffer` or `SharedArrayBuffer`. Their view length is fixed, although modern JavaScript also supports resizable backing buffers in supported environments.

## **14. What is the difference between&#x20;**`Array.from()`**&#x20;and&#x20;**`Array.fromAsync()`**?**

`Array.from()` converts synchronous iterables and array-like objects into arrays.

`Array.fromAsync()` asynchronously consumes async iterables, synchronous iterables, or array-like objects, resolving values as needed.

### **Array.from()**

```javascript
const result = Array.from([1, 2, 3]);

console.log(result);
// [1, 2, 3]
```

### **Array.fromAsync()**

```javascript
async function example() {
  const result = await Array.fromAsync([
    Promise.resolve(10),
    Promise.resolve(20),
    Promise.resolve(30),
  ]);

  console.log(result);
  // [10, 20, 30]
}

example();
```

### **Main differences**

| Feature                       | `Array.from()` | `Array.fromAsync()` |
| ----------------------------- | -------------- | ------------------- |
| Return type                   | Array          | Promise of Array    |
| Synchronous iterable          | Yes            | Yes                 |
| Async iterable                | No             | Yes                 |
| Resolves promises in elements | No             | Yes                 |
| Mapping callback              | Synchronous    | Can be asynchronous |

### **Async mapping example**

```javascript
async function example() {
  const result = await Array.fromAsync([1, 2, 3], async (value) => value * 10);

  console.log(result);
  // [10, 20, 30]
}

example();
```

### **Async generator example**

```javascript
async function* generateNumbers() {
  yield 10;
  yield 20;
  yield 30;
}

async function example() {
  const result = await Array.fromAsync(generateNumbers());

  console.log(result);
  // [10, 20, 30]
}

example();
```

**Important interview detail:** `Array.fromAsync()` processes elements sequentially, awaiting each value and its mapping result before moving on. It is not equivalent to starting every asynchronous mapping operation concurrently with `Promise.all()`.

## **15. How would you implement a custom version of&#x20;**`Array.from()`**?**

First, understand the requirements.

A simplified implementation should:

1. Accept an iterable or array-like object.
2. Reject `null` and `undefined`.
3. Support an optional mapping callback.
4. Support an optional `thisArg`.
5. Return a new array.
6. Preserve iteration order.

### **Implementation**

```javascript
function myArrayFrom(source, mapFn, thisArg) {
  if (source == null) {
    throw new TypeError("Cannot convert null or undefined to an object");
  }

  const result = [];

  const mapper = mapFn === undefined ? null : mapFn;

  if (mapper !== null && typeof mapper !== "function") {
    throw new TypeError("Mapping function must be callable");
  }

  const iteratorMethod = source[Symbol.iterator];

  // Case 1: Iterable
  if (typeof iteratorMethod === "function") {
    const iterator = iteratorMethod.call(source);
    let index = 0;

    while (true) {
      const step = iterator.next();

      if (typeof step !== "object" || step === null) {
        throw new TypeError("Iterator result is not an object");
      }

      if (step.done) break;

      const value = mapper
        ? mapper.call(thisArg, step.value, index)
        : step.value;

      result.push(value);
      index++;
    }

    return result;
  }

  // Case 2: Array-like object
  const object = Object(source);
  const length = Number(object.length) || 0;
  const normalizedLength = Math.min(
    Math.max(Math.trunc(length), 0),
    Number.MAX_SAFE_INTEGER,
  );

  for (let index = 0; index < normalizedLength; index++) {
    const value = object[index];

    result.push(mapper ? mapper.call(thisArg, value, index) : value);
  }

  return result;
}
```

### **Test cases**

**Test 1: Array**

```javascript
console.log(myArrayFrom([1, 2, 3]));
// [1, 2, 3]
```

**Test 2: String**

```javascript
console.log(myArrayFrom("hello"));
// ["h", "e", "l", "l", "o"]
```

**Test 3: Set**

```javascript
console.log(myArrayFrom(new Set([10, 20, 30])));
// [10, 20, 30]
```

**Test 4: Array-like object**

```javascript
const obj = {
  0: "A",
  1: "B",
  length: 2,
};

console.log(myArrayFrom(obj));
// ["A", "B"]
```

**Test 5: Mapping callback**

```javascript
console.log(myArrayFrom([1, 2, 3], (value) => value * 2));

// [2, 4, 6]
```

**Test 6:&#x20;**`thisArg`

```javascript
const context = {
  multiplier: 10,
};

const result = myArrayFrom(
  [1, 2, 3],
  function (value) {
    return value * this.multiplier;
  },
  context,
);

console.log(result);
// [10, 20, 30]
```

### **Complexity**

Let N be the number of elements.

- Time: O(N)
- Auxiliary space: O(N) for the returned array.

### **Important limitations of this simplified polyfill**

This implementation is useful for understanding the concept, but it is not a fully specification-compliant replacement for native `Array.from()`.

A production-quality implementation must also account for:

- Constructor behavior when called as `Array.from` or through a subclass.
- Iterator closing when iteration or mapping throws.
- Exact `ToLength` and property-creation semantics.
- Array-like length conversion and validation.
- The precise specification behavior for iterator records.

**Senior interview point:** Explain the difference between implementing the core behavior and implementing the full ECMAScript specification.

## **Quick revision – 15 questions**

| #   | Core concept         | Key takeaway                         |
| --- | -------------------- | ------------------------------------ |
| 1   | Empty vs sparse      | Missing property vs no elements      |
| 2   | `map()`              | Skips missing indexes                |
| 3   | `Array.from()`       | Creates indexed properties           |
| 4   | `Array.of()`         | Avoids numeric constructor ambiguity |
| 5   | Spread               | Requires iterable                    |
| 6   | `fill([])`           | Shares object references             |
| 7   | 2D array             | Create each row independently        |
| 8   | `delete` vs `splice` | Hole vs shifting                     |
| 9   | Index assignment     | Updates length                       |
| 10  | Array length         | Not an element count                 |
| 11  | Iteration            | Different hole behavior              |
| 12  | V8 elements          | Packed vs holey                      |
| 13  | Typed arrays         | Fixed-width numeric storage          |
| 14  | `fromAsync()`        | Asynchronous consumption             |
| 15  | Polyfill             | Iterable + array-like handling       |

## **Recommended next senior-level practice**

1. Implement `map()`, `filter()`, and `reduce()` from scratch.
2. Implement `flat()` with configurable depth.
3. Implement `Array.from()` with iterator closing and specification-level edge cases.
4. Implement sparse-array-aware `slice()` and `splice()`.
5. Explain how JavaScript handles array indexes, property descriptors, and the `length` property.

These are excellent follow-ups because they test not just array methods, but JavaScript's object model and iteration protocol.

# **Advanced JavaScript Arrays – 5 Senior-Level Implementations**

These exercises go beyond basic array methods. They test sparse-array behavior, callback semantics, iterators, property descriptors, mutation, and ECMAScript specification details.

One important rule applies throughout:

**A sparse array is not the same as an array containing&#x20;**`undefined`**.** A correct implementation must preserve that distinction whenever the native method does.

We'll implement each method separately, test edge cases, and explain its complexity.

# **1. Implement&#x20;**`map()`**,&#x20;**`filter()`**, and&#x20;**`reduce()`**&#x20;from scratch**

## **A. Custom&#x20;**`map()`

### **Problem statement**

Create a function that:

- Accepts an array and callback.
- Passes `value`, `index`, and the original array to the callback.
- Preserves sparse holes.
- Returns a new array.
- Does not mutate the original array.

### **Implementation**

```javascript
function myMap(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(array);
  const length = source.length >>> 0;
  const result = new Array(length);

  for (let index = 0; index < length; index++) {
    if (index in source) {
      result[index] = callback.call(thisArg, source[index], index, source);
    }
  }

  return result;
}

const arr = [1, , 3];

const result = myMap(arr, (value) => value * 2);

console.log(result); // [2, empty, 6]
console.log(1 in result); // false
```

### **Explanation**

1. Validate the source and callback.
2. Read the array-like length.
3. Allocate a result array with the same length.
4. Check whether each index exists.
5. Execute the callback only for existing indexes.
6. Assign the mapped value at the same index.

The `index in source` check is important: it preserves holes and also follows normal JavaScript property lookup, including inherited indexed properties.

### **Complexity**

- Time: O(N)
- Auxiliary space: O(N) for the result.

## **B. Custom&#x20;**`filter()`

### **Problem statement**

Return a new array containing only elements for which the callback returns a truthy value.

Unlike `map()`, `filter()` creates a compact result. It does not preserve the original indexes or holes.

### **Implementation**

```javascript
function myFilter(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(array);
  const length = source.length >>> 0;
  const result = [];

  for (let index = 0; index < length; index++) {
    if (index in source) {
      const value = source[index];

      if (callback.call(thisArg, value, index, source)) {
        result.push(value);
      }
    }
  }

  return result;
}

const numbers = [1, , 2, 3, 4];

const result = myFilter(numbers, (value) => value % 2 === 0);

console.log(result);
// [2, 4]
```

### **Explanation**

- Missing indexes are skipped.
- Existing `undefined` values are passed to the callback.
- Only values passing the predicate are appended.
- The result contains no holes from the original array.

### **Complexity**

- Time: O(N)
- Auxiliary space: O(K), where K is the number of matching elements.

## **C. Custom&#x20;**`reduce()`

### **Problem statement**

Implement reduction with:

- An accumulator.
- A callback receiving accumulator, value, index, and original array.
- Optional initial value.
- Correct handling of sparse arrays.
- Correct error behavior for an empty array without an initial value.

### **Implementation**

```javascript
function myReduce(array, callback, initialValue) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(array);
  const length = source.length >>> 0;

  let index = 0;
  let accumulator;

  if (arguments.length >= 3) {
    accumulator = initialValue;
  } else {
    let found = false;

    while (index < length) {
      if (index in source) {
        accumulator = source[index];
        found = true;
        index++;
        break;
      }

      index++;
    }

    if (!found) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
  }

  for (; index < length; index++) {
    if (index in source) {
      accumulator = callback(accumulator, source[index], index, source);
    }
  }

  return accumulator;
}

const numbers = [1, 2, 3, 4];

const total = myReduce(numbers, (acc, value) => acc + value, 0);

console.log(total); // 10
```

### **Dry run**

Input:

```javascript
const arr = [10, , 30, 40];

const result = myReduce(arr, (acc, value) => acc + value);
```

| Index | Value | Action                 | Accumulator |
| ----- | ----- | ---------------------- | ----------- |
| 0     | 10    | Initialize accumulator | 10          |
| 1     | Hole  | Skip                   | 10          |
| 2     | 30    | Add                    | 40          |
| 3     | 40    | Add                    | 80          |

Output: `80`

### **Important edge cases**

```javascript
myReduce([], (a, b) => a + b, 0);
// 0

myReduce([], (a, b) => a + b);
// TypeError

myReduce([, , 5], (a, b) => a + b);
// 5

myReduce([1, 2, 3], (a, b) => a + b);
// 6
```

**Key difference:** `reduce()` does not use `thisArg`. Its callback is invoked without a specified `this` value.

### **Comparison**

| Method     | Skips holes? | Output            | Mutates original?              |
| ---------- | ------------ | ----------------- | ------------------------------ |
| `map()`    | Yes          | Same-length array | No                             |
| `filter()` | Yes          | Compact array     | No                             |
| `reduce()` | Yes          | Accumulator       | No, unless callback mutates it |

**Specification note:** These are educational implementations. `length >>> 0` is a simplified conversion and is not a fully correct implementation of ECMAScript `LengthOfArrayLike`, especially for very large lengths.

# **2. Implement&#x20;**`flat()`**&#x20;with configurable depth**

## **Problem statement**

Implement a function that:

- Flattens nested arrays.
- Accepts a configurable depth.
- Preserves the order of elements.
- Skips sparse holes at flattened levels.
- Does not mutate the original array.

Native `flat()` defaults to depth `1`.

### **Examples**

```javascript
const arr = [1, [2, [3, [4]]]];

console.log(arr.flat());
// [1, 2, [3, [4]]]

console.log(arr.flat(2));
// [1, 2, 3, [4]]

console.log(arr.flat(Infinity));
// [1, 2, 3, 4]
```

## **Implementation – iterative approach**

An iterative implementation avoids recursion-depth problems with deeply nested arrays.

```javascript
function myFlat(array, depth = 1) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  // Simplified ToIntegerOrInfinity conversion.
  depth = Number(depth);

  if (Number.isNaN(depth) || depth < 0) {
    depth = 0;
  } else if (depth !== Infinity) {
    depth = Math.floor(depth);
  }

  const result = [];

  const stack = [
    {
      array,
      index: 0,
      depth,
    },
  ];

  while (stack.length > 0) {
    const frame = stack[stack.length - 1];

    if (frame.index >= frame.array.length) {
      stack.pop();
      continue;
    }

    const index = frame.index++;

    // Skip missing properties.
    if (!(index in frame.array)) {
      continue;
    }

    const value = frame.array[index];

    if (Array.isArray(value) && frame.depth > 0) {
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

const input = [1, [2, [3, [4]]]];

console.log(myFlat(input));
// [1, 2, [3, [4]]]

console.log(myFlat(input, 2));
// [1, 2, 3, [4]]

console.log(myFlat(input, Infinity));
// [1, 2, 3, 4]
```

### **Dry run**

Input:

```javascript
const arr = [1, [2, [3]]];

myFlat(arr, 2);
```

| Step | Current value | Action                |
| ---- | ------------- | --------------------- |
| 1    | `1`           | Add to result         |
| 2    | `[2, [3]]`    | Flatten one level     |
| 3    | `2`           | Add to result         |
| 4    | `[3]`         | Flatten another level |
| 5    | `3`           | Add to result         |

Output:

```javascript
[1, 2, 3];
```

### **Sparse-array behavior**

```javascript
const arr = [1, , [2, , 3]];

console.log(myFlat(arr, 1));
// [1, 2, 3]
```

The holes are skipped rather than converted into explicit `undefined` values.

### **Complexity**

Let N be the number of visited elements across all flattened levels and D the maximum nesting depth.

- Time: O(N)
- Auxiliary space: O(N) for the output and O(D) for the explicit traversal stack.

**Trade-off:** A recursive implementation is shorter, but a deeply nested array can exceed the JavaScript call stack. The iterative implementation avoids that particular limitation.

# **3. Implement&#x20;**`Array.from()`**&#x20;with iterator closing and specification-level edge cases**

This is the most advanced implementation in this set.

## **Problem statement**

Implement an `Array.from()`-like function supporting:

1. Iterable inputs.
2. Array-like inputs.
3. Optional mapping callback.
4. Optional `thisArg`.
5. Promise-free synchronous iteration.
6. Iterator closing if processing fails.
7. Correct handling of sparse array-like inputs.
8. Validation of iterator and iterator-result objects.

We'll implement a close approximation of the native algorithm for ordinary arrays. It will not implement every constructor/species detail of the full ECMAScript algorithm.

## **Important concepts**

**Iterable:** An object that exposes `[Symbol.iterator]()`.

```javascript
const iterable = new Set([10, 20, 30]);

console.log([...iterable]);
```

**Array-like:** An object with a `length` property and potentially indexed properties.

```javascript
const arrayLike = {
  0: "A",
  1: "B",
  length: 2,
};
```

**Iterator closing:** If an error occurs while consuming an iterator, JavaScript can call the iterator's optional `return()` method to allow cleanup.

For example, a custom iterator might use `return()` to release a resource.

## **Implementation**

```javascript
const MAX_SAFE_LENGTH = Number.MAX_SAFE_INTEGER;

function toLength(value) {
  const number = Number(value);

  if (Number.isNaN(number) || number <= 0) {
    return 0;
  }

  if (number === Infinity) {
    return MAX_SAFE_LENGTH;
  }

  return Math.min(Math.floor(number), MAX_SAFE_LENGTH);
}

function createDataProperty(object, key, value) {
  Object.defineProperty(object, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}

function closeIterator(iterator, originalError) {
  try {
    const returnMethod = iterator.return;

    if (returnMethod != null) {
      if (typeof returnMethod !== "function") {
        throw new TypeError("Iterator return is not callable");
      }

      const returnResult = returnMethod.call(iterator);

      if (typeof returnResult !== "object" || returnResult === null) {
        throw new TypeError("Iterator return must return an object");
      }
    }
  } catch {
    // Preserve the original processing error.
  }

  throw originalError;
}

function myArrayFrom(source, mapFn, thisArg) {
  if (source == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  if (mapFn !== undefined && typeof mapFn !== "function") {
    throw new TypeError("Mapping function must be callable");
  }

  const mapping = mapFn !== undefined;

  const iteratorMethod = source[Symbol.iterator];

  // Case 1: Iterable input
  if (iteratorMethod !== undefined && iteratorMethod !== null) {
    if (typeof iteratorMethod !== "function") {
      throw new TypeError("Iterator method must be callable");
    }

    const iterator = iteratorMethod.call(source);

    if (typeof iterator !== "object" || iterator === null) {
      throw new TypeError("Iterator must be an object");
    }

    const nextMethod = iterator.next;

    if (typeof nextMethod !== "function") {
      throw new TypeError("Iterator next must be callable");
    }

    const result = [];
    let index = 0;

    while (true) {
      let step;

      try {
        step = nextMethod.call(iterator);

        if (typeof step !== "object" || step === null) {
          throw new TypeError("Iterator result must be an object");
        }

        if (step.done) {
          break;
        }

        if (index >= MAX_SAFE_LENGTH) {
          throw new TypeError("Array-like length exceeds limit");
        }

        let value = step.value;

        if (mapping) {
          value = mapFn.call(thisArg, value, index);
        }

        createDataProperty(result, index, value);
        index++;
      } catch (error) {
        closeIterator(iterator, error);
      }
    }

    return result;
  }

  // Case 2: Array-like input
  const object = Object(source);
  const length = toLength(object.length);

  if (length > 0xffffffff) {
    throw new TypeError("Array length exceeds maximum array length");
  }

  const result = new Array(length);

  for (let index = 0; index < length; index++) {
    let value = object[index];

    if (mapping) {
      value = mapFn.call(thisArg, value, index);
    }

    createDataProperty(result, index, value);
  }

  return result;
}
```

## **Test cases**

**1. Array**

```javascript
console.log(myArrayFrom([1, 2, 3]));
// [1, 2, 3]
```

**2. Set**

```javascript
console.log(myArrayFrom(new Set([10, 20, 30])));
// [10, 20, 30]
```

**3. Array-like input**

```javascript
console.log(
  myArrayFrom({
    0: "A",
    1: "B",
    length: 2,
  }),
);
// ["A", "B"]
```

**4. Mapping callback**

```javascript
console.log(myArrayFrom([1, 2, 3], (value) => value * 10));
// [10, 20, 30]
```

**5. Sparse array-like input**

```javascript
const sparse = new Array(3);

const result = myArrayFrom(sparse);

console.log(result);
// [undefined, undefined, undefined]

console.log(0 in result);
// true
```

Notice the difference: `Array.from()` reads each position and creates an output property even when the source position is missing.

## **Iterator closing test**

```javascript
let closed = false;

const customIterable = {
  [Symbol.iterator]() {
    let count = 0;

    return {
      next() {
        count++;

        return {
          value: count,
          done: false,
        };
      },

      return() {
        closed = true;
        return { done: true };
      },
    };
  },
};

try {
  myArrayFrom(customIterable, (value) => {
    if (value === 2) {
      throw new Error("Mapping failed");
    }

    return value;
  });
} catch (error) {
  console.log(error.message);
  // Mapping failed
}

console.log(closed);
// true
```

The mapping callback fails on the second value, so the implementation invokes the iterator's `return()` method.

### **Important specification caveats**

This is a teaching implementation, not a drop-in replacement for native `Array.from()`.

A fully compliant implementation must handle additional details, including:

- `Array.from` constructor behavior and subclassing.
- Exact `ToLength` and `ToIntegerOrInfinity` abstract operations.
- Iterator completion and abrupt-completion precedence.
- Array creation through the appropriate constructor.
- Maximum length and property-creation semantics.
- Exact treatment of errors thrown by iterator getters, `next`, `done`, `value`, and `return`.

The implementation above also deliberately uses ordinary arrays as its output.

### **Complexity**

For N yielded or array-like elements:

- Time: O(N)
- Space: O(N) for the output.
- Iterator traversal: O(N).

# **4. Implement sparse-array-aware&#x20;**`slice()`**&#x20;and&#x20;**`splice()`

These two methods look similar, but their mutation behavior is very different.

- `slice()` returns a shallow copy and does not mutate the original.
- `splice()` removes, replaces, or inserts elements and mutates the original.

Both should preserve holes correctly.

## **A. Custom&#x20;**`slice()`

### **Problem statement**

Implement `slice(start, end)` that:

- Supports positive and negative indexes.
- Does not mutate the original.
- Preserves sparse holes.
- Returns a shallow copy.

### **Implementation**

```javascript
function normalizeIndex(index, length) {
  const number = Number(index);

  if (Number.isNaN(number)) return 0;

  if (number === Infinity) return length;
  if (number === -Infinity) return 0;

  const integer = Math.trunc(number);

  return integer < 0
    ? Math.max(length + integer, 0)
    : Math.min(integer, length);
}

function mySlice(array, start = 0, end = array.length) {
  if (array == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  const source = Object(array);
  const length = source.length >>> 0;

  const from = normalizeIndex(start, length);
  const to = normalizeIndex(end, length);

  const count = Math.max(to - from, 0);
  const result = new Array(count);

  for (let index = 0; index < count; index++) {
    const sourceIndex = from + index;

    if (sourceIndex in source) {
      result[index] = source[sourceIndex];
    }
  }

  return result;
}

const arr = [10, , 30, 40];

const result = mySlice(arr, 1, 4);

console.log(result);
// [empty, 30, 40]

console.log(0 in result);
// false
```

### **Dry run**

Input:

```javascript
const arr = [10, , 30, 40];

mySlice(arr, 1, 4);
```

| Source index | Exists?       | Result index     |
| ------------ | ------------- | ---------------- |
| 1            | No            | 0 remains a hole |
| 2            | Yes, value 30 | 1 gets 30        |
| 3            | Yes, value 40 | 2 gets 40        |

Output:

```javascript
[empty, 30, 40];
```

### **Negative index examples**

```javascript
const arr = [10, 20, 30, 40, 50];

console.log(mySlice(arr, -3));
// [30, 40, 50]

console.log(mySlice(arr, 1, -1));
// [20, 30, 40]

console.log(mySlice(arr, -2, -1));
// [40]
```

### **Complexity**

- Time: O(K), where K is the number of positions in the selected range.
- Space: O(K) for the result.

## **B. Custom&#x20;**`splice()`

### **Problem statement**

Implement `splice()` that:

- Removes elements starting at an index.
- Optionally inserts new elements.
- Supports negative starting indexes.
- Preserves holes in removed elements.
- Preserves holes when shifting elements.
- Mutates the original array.

### **Implementation**

```javascript
function mySplice(array, start, deleteCount, ...items) {
  if (array == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  const length = array.length >>> 0;

  // Native splice() with no arguments does nothing.
  if (arguments.length === 1) {
    return [];
  }

  const actualStart = normalizeIndex(start, length);

  let actualDeleteCount;

  if (arguments.length === 2) {
    actualDeleteCount = length - actualStart;
  } else {
    const number = Number(deleteCount);

    if (Number.isNaN(number) || number < 0) {
      actualDeleteCount = 0;
    } else if (number === Infinity) {
      actualDeleteCount = length - actualStart;
    } else {
      actualDeleteCount = Math.min(Math.trunc(number), length - actualStart);
    }
  }

  const itemCount = items.length;
  const newLength = length - actualDeleteCount + itemCount;

  if (newLength > 0xffffffff) {
    throw new TypeError("Invalid array length");
  }

  // Preserve holes in the deleted section.
  const removed = new Array(actualDeleteCount);

  for (let k = 0; k < actualDeleteCount; k++) {
    const from = actualStart + k;

    if (from in array) {
      removed[k] = array[from];
    }
  }

  // Case 1: Fewer elements inserted than deleted.
  if (itemCount < actualDeleteCount) {
    for (let k = actualStart; k < length - actualDeleteCount; k++) {
      const from = k + actualDeleteCount;
      const to = k + itemCount;

      if (from in array) {
        array[to] = array[from];
      } else {
        delete array[to];
      }
    }

    // Delete trailing properties.
    for (let k = length; k > newLength; k--) {
      delete array[k - 1];
    }
  }

  // Case 2: More elements inserted than deleted.
  else if (itemCount > actualDeleteCount) {
    for (let k = length - actualDeleteCount; k > actualStart; k--) {
      const from = k + actualDeleteCount - 1;
      const to = k + itemCount - 1;

      if (from in array) {
        array[to] = array[from];
      } else {
        delete array[to];
      }
    }
  }

  // Insert new items.
  for (let k = 0; k < itemCount; k++) {
    array[actualStart + k] = items[k];
  }

  array.length = newLength;

  return removed;
}
```

### **Example 1: Remove elements**

```javascript
const arr = [10, 20, 30, 40, 50];

const removed = mySplice(arr, 1, 2);

console.log(arr);
// [10, 40, 50]

console.log(removed);
// [20, 30]
```

### **Example 2: Insert elements**

```javascript
const arr = [10, 20, 40];

mySplice(arr, 2, 0, 25, 30);

console.log(arr);
// [10, 20, 25, 30, 40]
```

### **Example 3: Replace elements**

```javascript
const arr = [10, 20, 30, 40];

const removed = mySplice(arr, 1, 2, 99);

console.log(arr);
// [10, 99, 40]

console.log(removed);
// [20, 30]
```

### **Example 4: Preserve holes**

```javascript
const arr = [10, , 30, 40];

const removed = mySplice(arr, 1, 2);

console.log(arr);
// [10, 40]

console.log(removed);
// [empty, 30]

console.log(0 in removed);
// false
```

### **Example 5: Negative start**

```javascript
const arr = [10, 20, 30, 40];

mySplice(arr, -2, 1);

console.log(arr);
// [10, 20, 40]
```

### **Complexity**

| Operation            | Time       |
| -------------------- | ---------- |
| Remove elements      | O(N)       |
| Insert elements      | O(N)       |
| Replace elements     | O(N)       |
| Create removed array | O(K) space |

N is the original array length, and K is the number of removed elements.

### **Important limitations**

This is a simplified implementation for ordinary, mutable arrays. It does not reproduce all native `splice()` behavior for:

- Proxies and exotic objects.
- Non-writable properties.
- Non-configurable indexed properties.
- Inherited indexed setters.
- Exact abrupt-completion behavior.

A production implementation must also use the precise ECMAScript abstract operations and handle partial mutations when property operations fail.

# **5. How JavaScript handles array indexes, property descriptors, and the&#x20;**`length`**&#x20;property**

This is an important senior-level JavaScript topic because arrays are not fundamentally a separate primitive data structure. They are specialized objects with additional behavior.

## **A. How JavaScript represents array indexes**

Consider:

```javascript
const arr = [];

arr[0] = "A";
arr[1] = "B";
arr[5] = "F";

console.log(arr);
console.log(arr.length); // 6
```

JavaScript arrays are objects with indexed properties and a special `length` property.

An array index is an integer from:

\\[ 0 \text{ to } 2^{32}-2 \\]

The maximum valid array index is:

```javascript
4294967294;
```

The string `"4294967295"` is not an array index.

### **Example**

```javascript
const arr = [];

arr[2] = "A";
arr[100] = "B";
arr[4294967295] = "C";

console.log(arr.length);
// 101

console.log(arr[4294967295]);
// C
```

Why is the length 101 instead of 4294967296?

Because `4294967295` is an ordinary object property, not an array index.

Check it:

```javascript
console.log(Object.keys(arr));

// ["2", "100", "4294967295"]
```

The last property does not affect array length.

## **B. Array property descriptors**

JavaScript properties have descriptors that define how properties behave.

There are two main descriptor types:

1. Data descriptors.
2. Accessor descriptors.

### **1. Data descriptor**

```javascript
const arr = [10, 20];

console.log(Object.getOwnPropertyDescriptor(arr, "0"));
```

Output:

```javascript
{
  value: 10,
  writable: true,
  enumerable: true,
  configurable: true
}
```

Meaning:

| Property       | Meaning                            |
| -------------- | ---------------------------------- |
| `value`        | Stored value                       |
| `writable`     | Can the value be changed?          |
| `enumerable`   | Does it appear in enumeration?     |
| `configurable` | Can it be deleted or reconfigured? |

### **2. Accessor descriptor**

```javascript
const obj = {
  _value: 10,

  get value() {
    return this._value;
  },

  set value(newValue) {
    this._value = newValue;
  },
};

console.log(Object.getOwnPropertyDescriptor(obj, "value"));
```

An accessor descriptor contains `get` and `set` functions rather than a `value` and `writable` field.

### **3. Define an array property manually**

```javascript
const arr = [];

Object.defineProperty(arr, "0", {
  value: 100,
  writable: false,
  enumerable: true,
  configurable: false,
});

console.log(arr[0]);
// 100

arr[0] = 200;

console.log(arr[0]);
// 100 (in non-strict mode)
```

In strict mode, assigning to a non-writable property throws a `TypeError`.

Also notice that defining index `0` automatically updates the array's length:

```javascript
console.log(arr.length);
// 1
```

**Important:** `Object.defineProperty()` defaults omitted descriptor flags to `false`. This differs from ordinary assignment, which creates writable, enumerable, configurable properties.

## **C. The special&#x20;**`length`**&#x20;property**

Every ordinary array has a special `length` property.

```javascript
const arr = [10, 20, 30];

console.log(Object.getOwnPropertyDescriptor(arr, "length"));
```

Output:

```javascript
{
  value: 3,
  writable: true,
  enumerable: false,
  configurable: false
}
```

The `length` property is:

- Writable by default.
- Non-enumerable.
- Non-configurable.

### **1. Increasing length**

```javascript
const arr = [10, 20];

arr.length = 5;

console.log(arr);
// [10, 20, empty × 3]

console.log(arr.length);
// 5

console.log(2 in arr);
// false
```

Increasing length creates holes, not explicit `undefined` elements.

### **2. Decreasing length**

```javascript
const arr = [10, 20, 30, 40];

arr.length = 2;

console.log(arr);
// [10, 20]

console.log(arr.length);
// 2
```

Reducing length deletes indexed properties at or above the new length.

### **3. Invalid length**

```javascript
const arr = [10, 20];

arr.length = -1;
// RangeError
```

Other invalid values include:

```javascript
arr.length = 1.5; // RangeError
arr.length = 4294967296; // RangeError
```

The array length must be an integer from `0` through `2^32 - 1`.

### **4. Length is not configurable**

```javascript
const arr = [10, 20];

delete arr.length;

console.log(arr.length);
// 2
```

Deleting `length` fails because it is non-configurable. In strict mode, the deletion throws a `TypeError`.

## **D. What happens when length is non-writable?**

```javascript
const arr = [10, 20];

Object.defineProperty(arr, "length", {
  writable: false,
});
```

Now:

```javascript
arr.push(30);
```

Throws a `TypeError` in strict mode because the array cannot extend its length.

Even this fails:

```javascript
arr[2] = 30;
```

But modifying an existing writable property can still work:

```javascript
arr[0] = 100;

console.log(arr);
// [100, 20]
```

The important distinction is that changing an existing indexed value does not require changing `length`.

## **E. What if a non-configurable property prevents shrinking the array?**

This is a useful interview edge case.

```javascript
const arr = [10, 20, 30, 40];

Object.defineProperty(arr, "2", {
  configurable: false,
});

try {
  arr.length = 1;
} catch (error) {
  console.log(error.name);
  // TypeError in strict mode
}

console.log(arr.length);
// 3

console.log(arr);
// [10, 20, 30]
```

Why is the length `3` rather than `4` or `1`?

When JavaScript reduces an array's length, it deletes indexed properties from the end. It successfully deletes index `3`, but cannot delete the non-configurable index `2`.

Consequently, the length is restored to `3`, and the operation fails.

This is a subtle but important detail: a failed length reduction can partially delete elements.

## **F.&#x20;**`delete`**,&#x20;**`length`**, and&#x20;**`splice()`**&#x20;together**

Consider:

```javascript
const arr = [10, 20, 30, 40];

delete arr[1];

console.log(arr.length);
// 4

console.log(1 in arr);
// false
```

The length remains unchanged.

Now:

```javascript
arr.splice(1, 1);

console.log(arr.length);
// 3
```

`splice()` removes an element and shifts subsequent properties.

Compare the three operations:

| Operation          | Removes indexed property?     | Changes length? |
| ------------------ | ----------------------------- | --------------- |
| `delete arr[1]`    | Yes                           | No              |
| `arr.splice(1, 1)` | Yes, and shifts               | Yes             |
| `arr.length = 1`   | Deletes indexes at or above 1 | Yes             |

## **G. Interview experiment: inspect an array's internal properties**

Try this:

```javascript
const arr = [];

arr[0] = "A";
arr[2] = "C";
arr[5] = "F";

console.log(Object.keys(arr));

console.log(Object.getOwnPropertyNames(arr));

console.log(Object.getOwnPropertyDescriptor(arr, "length"));

console.log(1 in arr);
console.log(2 in arr);
console.log(5 in arr);
```

Expected output:

```plaintext
["0", "2", "5"]

["0", "2", "5", "length"]

{
  value: 6,
  writable: true,
  enumerable: false,
  configurable: false
}

false
true
true
```

This demonstrates:

- Holes are missing indexed properties.
- `Object.keys()` excludes non-enumerable properties.
- `Object.getOwnPropertyNames()` includes `length`.
- `in` checks property existence, including inherited properties.

# **Final revision: important interview distinctions**

| Concept              | Senior-level takeaway                                                       |
| -------------------- | --------------------------------------------------------------------------- |
| Sparse arrays        | Missing properties are different from `undefined`                           |
| `map()`              | Preserves holes                                                             |
| `filter()`           | Produces a compact result                                                   |
| `reduce()`           | Skips holes and requires an initial value for an empty array                |
| `flat()`             | Flattens arrays and skips holes at flattened levels                         |
| `Array.from()`       | Produces indexed properties for each position                               |
| `slice()`            | Copies without mutating and preserves holes                                 |
| `splice()`           | Mutates and shifts indexed properties                                       |
| Array indexes        | Valid range is 0 through 2³² − 2                                            |
| `length`             | Highest valid array index plus one, or zero when there are no array indexes |
| Property descriptors | Control writability, enumerability, and configurability                     |
| V8 elements kinds    | Engine optimization detail, not ECMAScript behavior                         |

## **10 additional senior-level interview questions**

1. Why does `Object.keys()` skip holes but `Object.getOwnPropertyNames()` include `length`?
2. What is the difference between `index in arr` and `Object.hasOwn(arr, index)`?
3. What happens if `Array.prototype[1]` exists and an array has a hole at index `1`?
4. Why does `map()` visit an inherited indexed property?
5. What happens if the `map()` callback adds or deletes elements during iteration?
6. How does JavaScript handle array length changes while `forEach()` is executing?
7. Why does `Object.freeze()` prevent changing array length?
8. What happens if you define an array index with `configurable: false` and then call `splice()`?
9. How would you implement a sparse-array-aware `reverse()`?
10. How do proxies intercept array index assignments and changes to `length`?

**Recommended next step:** Work through these 10 questions with runnable JavaScript examples. They connect array methods to property lookup, prototypes, descriptors, and the JavaScript object model.

# **JavaScript Arrays – 10 Advanced Interview Questions**

These questions explore the connection between arrays, prototypes, property descriptors, iteration algorithms, and proxies.

A key concept to remember:

**JavaScript arrays are specialized objects. Array methods use property lookup and iteration rules, not simply a scan of physically stored values.**

# **1. Why does&#x20;**`Object.keys()`**&#x20;skip holes but&#x20;**`Object.getOwnPropertyNames()`**&#x20;include&#x20;**`length`**?**

Consider:

```javascript
const arr = ["A", , "C"];

console.log(Object.keys(arr));
// ["0", "2"]

console.log(Object.getOwnPropertyNames(arr));
// ["0", "2", "length"]
```

### **Explanation**

`Object.keys()` returns own properties that are enumerable.

`Object.getOwnPropertyNames()` returns all own string-keyed properties, including non-enumerable properties.

An array's `length` property is non-enumerable.

A hole is not a property at all.

Inspect the descriptors:

```javascript
console.log(Object.getOwnPropertyDescriptor(arr, "0"));

console.log(Object.getOwnPropertyDescriptor(arr, "length"));
```

Output:

```javascript
{
  value: "A",
  writable: true,
  enumerable: true,
  configurable: true
}

{
  value: 3,
  writable: true,
  enumerable: false,
  configurable: false
}
```

### **Comparison**

| Property                | `Object.keys()` | `Object.getOwnPropertyNames()` |
| ----------------------- | --------------- | ------------------------------ |
| Enumerable index        | Yes             | Yes                            |
| Sparse hole             | No              | No                             |
| Non-enumerable property | No              | Yes                            |
| Array `length`          | No              | Yes                            |

**Interview takeaway:** A hole is an absent property; `length` is a real, non-enumerable property.

# **2. What is the difference between&#x20;**`index in arr`**&#x20;and&#x20;**`Object.hasOwn(arr, index)`**?**

Both check whether a property exists, but they differ in whether inherited properties count.

### **Example**

```javascript
const arr = ["A", , "C"];

console.log(1 in arr);
// false

console.log(Object.hasOwn(arr, 1));
// false
```

Now add an indexed property to the prototype:

```javascript
Array.prototype[1] = "B";

console.log(1 in arr);
// true

console.log(Object.hasOwn(arr, 1));
// false

console.log(arr[1]);
// "B"

delete Array.prototype[1];
```

### **Explanation**

- `in` searches the object and its prototype chain.
- `Object.hasOwn()` checks only the object's own properties.

**Prototype lookup**

**arr**

Own indexes: 0 and 2

Index 1 missing

Prototype lookup

**Array.prototype**

Index 1 = "B"

### **When should you use each?**

| Operation                   | Purpose                                       |
| --------------------------- | --------------------------------------------- |
| `index in arr`              | Check whether property lookup succeeds        |
| `Object.hasOwn(arr, index)` | Check whether the array itself owns the index |

**Senior interview point:** Use `Object.hasOwn()` when you specifically need to distinguish an own element from an inherited indexed property.

# **3. What happens if&#x20;**`Array.prototype[1]`**&#x20;exists and an array has a hole at index&#x20;**`1`**?**

The array can retrieve the inherited value even though it has no own property at that index.

```javascript
Array.prototype[1] = "Inherited";

const arr = ["A", , "C"];

console.log(arr[1]);
// "Inherited"

console.log(1 in arr);
// true

console.log(Object.hasOwn(arr, 1));
// false

delete Array.prototype[1];
```

The prototype chain supplies the missing property.

### **Important: Iteration behavior**

```javascript
Array.prototype[1] = "Inherited";

const arr = ["A", , "C"];

console.log(arr.map((value) => value));
// ["A", "Inherited", "C"]

console.log(arr.filter(() => true));
// ["A", "Inherited", "C"]

console.log([...arr]);
// ["A", "Inherited", "C"]

delete Array.prototype[1];
```

Why?

- `map()` checks property existence through the prototype chain.
- `filter()` does the same.
- The default array iterator reads values by index, so it also finds the inherited value.

However:

```javascript
Array.prototype[1] = "Inherited";

const arr = ["A", , "C"];

console.log(Object.hasOwn(arr, 1));
// false

delete Array.prototype[1];
```

The array still has no own property at index `1`.

**Interview takeaway:** Sparse arrays can behave differently when their prototype chain contains indexed properties.

# **4. Why does&#x20;**`map()`**&#x20;visit an inherited indexed property?**

Because the ECMAScript algorithm for `map()` uses property-existence checks that include inherited properties.

Conceptually:

```javascript
if (index in array) {
  result[index] = callback(array[index], index, array);
}
```

It does not exclusively use `Object.hasOwn()`.

### **Example**

```javascript
Array.prototype[1] = 200;

const arr = [100, , 300];

const result = arr.map((value) => value * 2);

console.log(result);
// [200, 400, 600]

console.log(Object.hasOwn(result, 1));
// true

delete Array.prototype[1];
```

Notice:

- The source index `1` is inherited.
- `map()` visits it.
- The resulting array gets its own index `1`.

### **What if the custom map used&#x20;**`Object.hasOwn()`**?**

```javascript
function ownOnlyMap(array, callback) {
  const result = new Array(array.length);

  for (let i = 0; i < array.length; i++) {
    if (Object.hasOwn(array, i)) {
      result[i] = callback(array[i], i, array);
    }
  }

  return result;
}
```

This implementation intentionally ignores inherited indexed properties.

It is therefore not fully equivalent to native `map()`.

**Senior interview takeaway:** Choosing `in` versus `Object.hasOwn()` can change the observable behavior of a polyfill.

# **5. What happens if the&#x20;**`map()`**&#x20;callback adds or deletes elements during iteration?**

This is one of the most important array-method edge cases.

Native `map()` captures the array-like length before beginning its iteration. It then checks whether each index exists when that index is reached.

### **Case A: Add an element at a future index**

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index, array) => {
  if (index === 0) {
    array[3] = 40;
  }

  return value * 2;
});

console.log(result);
// [20, 40, 60]

console.log(arr);
// [10, 20, 30, 40]
```

Why doesn't the result contain `80`?

Because `map()` captured the original length of `3`. Index `3` is outside that original iteration range.

### **Case B: Delete a future element**

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index, array) => {
  if (index === 0) {
    delete array[1];
  }

  return value * 2;
});

console.log(result);
// [20, empty, 60]
```

Index `1` is checked when the loop reaches it. It no longer exists, so the callback is skipped.

### **Case C: Add an element into a future hole**

```javascript
const arr = [10, , 30];

const result = arr.map((value, index, array) => {
  if (index === 0) {
    array[1] = 20;
  }

  return value * 2;
});

console.log(result);
// [20, 40, 60]
```

Index `1` exists by the time `map()` reaches it, so the callback runs.

### **Case D: Change an element that has already been processed**

```javascript
const arr = [10, 20, 30];

const result = arr.map((value, index, array) => {
  if (index === 1) {
    array[0] = 999;
  }

  return value * 2;
});

console.log(result);
// [20, 40, 60]

console.log(arr);
// [999, 20, 30]
```

Changing index `0` does not cause the callback to run again.

### **Summary**

| Modification                      | Native `map()` behavior          |
| --------------------------------- | -------------------------------- |
| Add index beyond original length  | Ignored                          |
| Delete future index               | Callback skipped                 |
| Fill future hole                  | Callback runs                    |
| Change previously processed value | No callback rerun                |
| Change future value               | Callback sees updated value      |
| Change array length               | Original iteration limit remains |

**Interview takeaway:** `map()` captures the initial length, but checks property existence and reads the value dynamically at each index.

# **6. How does JavaScript handle array length changes while&#x20;**`forEach()`**&#x20;is executing?**

`forEach()` follows the same important iteration rule as `map()`:

1. Capture the initial length.
2. Iterate from index `0` to initial length minus one.
3. Check property existence at each index.
4. Read the current value when processing that index.

### **Example: Increase length**

```javascript
const arr = [10, 20, 30];

arr.forEach((value, index, array) => {
  if (index === 0) {
    array.push(40, 50);
  }

  console.log(value);
});
```

Output:

```plaintext
10
20
30
```

The newly appended elements are not visited.

### **Example: Decrease length**

```javascript
const arr = [10, 20, 30, 40];

arr.forEach((value, index, array) => {
  if (index === 0) {
    array.length = 2;
  }

  console.log(value);
});
```

Output:

```plaintext
10
20
```

Reducing length deletes indexes `2` and `3`. When iteration reaches those indexes, they no longer exist.

### **Comparison with a dynamic&#x20;**`for`**&#x20;loop**

```javascript
const arr = [10, 20, 30];

for (let i = 0; i < arr.length; i++) {
  if (i === 0) {
    arr.push(40);
  }

  console.log(arr[i]);
}
```

Output:

```plaintext
10
20
30
40
```

Here `arr.length` is checked on every loop condition, so newly appended elements are visited.

**Senior takeaway:** Don't assume `forEach()` behaves like a `for` loop with a dynamic length condition.

# **7. Why does&#x20;**`Object.freeze()`**&#x20;prevent changing array length?**

`Object.freeze()` makes an object non-extensible and its own properties non-configurable. For data properties, it also makes them non-writable.

An array's `length` property is already non-configurable, but it is writable by default. Freezing makes it non-writable.

### **Example**

```javascript
const arr = [10, 20, 30];

Object.freeze(arr);

console.log(Object.getOwnPropertyDescriptor(arr, "length"));
```

Output:

```javascript
{
  value: 3,
  writable: false,
  enumerable: false,
  configurable: false
}
```

Now:

```javascript
arr.push(40);
// TypeError in strict mode

arr.length = 1;
// TypeError in strict mode

delete arr[0];
// TypeError in strict mode
```

### **What about reading?**

```javascript
console.log(arr[0]);
// 10

console.log(arr.length);
// 3
```

Reading remains allowed.

### **Is&#x20;**`Object.freeze()`**&#x20;deep?**

No.

```javascript
const arr = [{ value: 10 }];

Object.freeze(arr);

arr[0].value = 100;

console.log(arr[0].value);
// 100
```

The array itself is frozen, but its nested object is not.

**Interview takeaway:** `Object.freeze()` is shallow. It prevents changing the array's own indexed properties and length, but does not recursively freeze nested objects.

# **8. What happens if you define an array index with&#x20;**`configurable: false`**&#x20;and then call&#x20;**`splice()`**?**

This is a subtle property-descriptor problem.

Consider:

```javascript
const arr = [10, 20, 30, 40];

Object.defineProperty(arr, "2", {
  configurable: false,
});
```

Now try:

```javascript
arr.splice(1, 2);
```

The operation needs to:

- Remove indexes `1` and `2`.
- Shift remaining elements.
- Delete trailing properties.
- Update length.

But index `2` cannot be deleted.

In strict mode, the operation throws a `TypeError`.

### **Example**

```javascript
"use strict";

const arr = [10, 20, 30, 40];

Object.defineProperty(arr, "2", {
  configurable: false,
});

try {
  arr.splice(1, 2);
} catch (error) {
  console.log(error.name);
  // TypeError
}

console.log(arr);
console.log(arr.length);
```

### **Important: Mutation can be partial**

A failed `splice()` does not necessarily roll back earlier operations.

Depending on the exact operation and the property that prevents modification, some earlier property changes may already have occurred.

### **Another example: non-writable property**

```javascript
"use strict";

const arr = [10, 20, 30];

Object.defineProperty(arr, "1", {
  writable: false,
});

try {
  arr.splice(0, 1);
} catch (error) {
  console.log(error.name);
  // TypeError
}
```

Why?

After removing the first element, `splice()` needs to move values between indexes. A non-writable destination can prevent the shift.

**Senior interview takeaway:** Array methods that mutate the original can fail when property descriptors prevent assignment or deletion. Never assume an exception means the original array is unchanged.

# **9. How would you implement a sparse-array-aware&#x20;**`reverse()`**?**

## **Problem statement**

Reverse an array in place while:

- Preserving holes.
- Preserving existing indexed values.
- Mutating the original.
- Using O(1) auxiliary space.

### **Implementation**

```javascript
function myReverse(array) {
  if (array == null) {
    throw new TypeError("Cannot convert null or undefined");
  }

  const object = Object(array);
  const length = object.length >>> 0;

  let lower = 0;
  let upper = length - 1;

  while (lower < upper) {
    const lowerExists = lower in object;
    const upperExists = upper in object;

    if (lowerExists && upperExists) {
      const lowerValue = object[lower];
      const upperValue = object[upper];

      object[lower] = upperValue;
      object[upper] = lowerValue;
    } else if (!lowerExists && upperExists) {
      object[lower] = object[upper];
      delete object[upper];
    } else if (lowerExists && !upperExists) {
      object[upper] = object[lower];
      delete object[lower];
    }

    lower++;
    upper--;
  }

  return object;
}

const arr = [10, , 30, 40, , 60];

const result = myReverse(arr);

console.log(result);
// [60, empty, 40, 30, empty, 10]

console.log(1 in result);
// false

console.log(4 in result);
// false
```

### **Explanation**

The algorithm compares two positions:

- `lower`: starting from the beginning.
- `upper`: starting from the end.

There are four possible cases.

| Lower exists? | Upper exists? | Action                            |
| ------------- | ------------- | --------------------------------- |
| Yes           | Yes           | Swap values                       |
| No            | Yes           | Copy upper to lower, delete upper |
| Yes           | No            | Copy lower to upper, delete lower |
| No            | No            | Do nothing                        |

### **Dry run**

Input:

```javascript
[10, , 30, 40, , 60];
```

| Step | Lower | Upper | Operation              |
| ---- | ----- | ----- | ---------------------- |
| 1    | 0     | 5     | Swap 10 and 60         |
| 2    | 1     | 4     | Both holes, do nothing |
| 3    | 2     | 3     | Swap 30 and 40         |

Output:

```javascript
[60, , 40, 30, , 10];
```

### **Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Important limitation**

This implementation demonstrates sparse-array reversal for ordinary mutable arrays. It is not a fully specification-compliant implementation of native `reverse()` for proxies, inherited setters, accessors, and non-configurable properties.

Notice that it uses `in`, so inherited indexed properties participate in reversal, consistent with the general property-lookup behavior of native array reversal.

# **10. How do proxies intercept array index assignments and changes to&#x20;**`length`**?**

A Proxy allows you to intercept object operations through traps.

For arrays, useful traps include:

- `get`
- `set`
- `deleteProperty`
- `defineProperty`
- `has`
- `ownKeys`

### **A. Intercept array index assignments**

```javascript
const arr = new Proxy([], {
  set(target, property, value, receiver) {
    console.log("SET:", property, value);

    return Reflect.set(target, property, value, receiver);
  },
});

arr[0] = 10;
arr[1] = 20;
arr.length = 1;
```

Possible output:

```plaintext
SET: 0 10
SET: 1 20
SET: length 1
```

The `set` trap receives the property name and assigned value.

### **B. Intercept deletion**

```javascript
const arr = new Proxy([10, 20, 30], {
  deleteProperty(target, property) {
    console.log("DELETE:", property);

    return Reflect.deleteProperty(target, property);
  },
});

delete arr[1];
```

Output:

```plaintext
DELETE: 1
```

### **C. Intercept&#x20;**`length`**&#x20;changes**

```javascript
const arr = new Proxy([10, 20, 30], {
  set(target, property, value, receiver) {
    if (property === "length") {
      console.log("Length changing to:", value);
    }

    return Reflect.set(target, property, value, receiver);
  },
});

arr.length = 1;
```

Output:

```plaintext
Length changing to: 1
```

The actual array behavior still happens because `Reflect.set()` forwards the operation.

### **D. Intercept property definition**

```javascript
const arr = new Proxy([], {
  defineProperty(target, property, descriptor) {
    console.log("DEFINE:", property, descriptor);

    return Reflect.defineProperty(target, property, descriptor);
  },
});

Object.defineProperty(arr, "0", {
  value: 100,
  writable: true,
  enumerable: true,
  configurable: true,
});
```

This catches explicit property-definition operations.

### **E. Important:&#x20;**`set`**&#x20;can also trigger&#x20;**`defineProperty`

Consider:

```javascript
const arr = new Proxy([], {
  set(target, property, value, receiver) {
    console.log("SET:", property);

    return Reflect.set(target, property, value, receiver);
  },

  defineProperty(target, property, descriptor) {
    console.log("DEFINE:", property);

    return Reflect.defineProperty(target, property, descriptor);
  },
});

arr[0] = 10;
```

You may see both:

```plaintext
SET: 0
DEFINE: 0
```

Why?

`Reflect.set()` receives the proxy as the receiver. The ordinary property-setting algorithm can then define the property on that receiver, which invokes its `defineProperty` trap.

This is why Proxy traps should be designed carefully to avoid duplicate logging or unintended side effects.

### **F. Build a simple array monitor**

```javascript
function createArrayMonitor(initial = []) {
  return new Proxy(initial, {
    set(target, property, value, receiver) {
      const oldValue = target[property];

      console.log({
        operation: "set",
        property,
        oldValue,
        newValue: value,
      });

      return Reflect.set(target, property, value, receiver);
    },

    deleteProperty(target, property) {
      console.log({
        operation: "delete",
        property,
      });

      return Reflect.deleteProperty(target, property);
    },
  });
}

const numbers = createArrayMonitor([10, 20]);

numbers[0] = 100;
numbers.push(30);
delete numbers[1];
numbers.length = 1;
```

This can be useful for:

- Debugging state mutations.
- Tracking array changes.
- Building reactive systems.
- Implementing validation layers.
- Monitoring application state.

### **Proxy limitations**

A Proxy does not change the fundamental array rules.

For example:

- Setting a valid array index still affects length.
- Setting `length` still follows array-length rules.
- Non-configurable and non-writable properties still impose invariants.
- Proxy traps must return values consistent with those invariants.

For example, a `set` trap cannot report success when attempting to change a non-writable, non-configurable data property to a different value.

# **Final interview revision**

| #   | Question                                   | Most important concept                    |
| --- | ------------------------------------------ | ----------------------------------------- |
| 1   | `Object.keys()` vs `getOwnPropertyNames()` | Enumerability                             |
| 2   | `in` vs `hasOwn()`                         | Prototype lookup                          |
| 3   | Inherited array indexes                    | Prototype chain                           |
| 4   | `map()` inherited properties               | HasProperty semantics                     |
| 5   | Callback mutation                          | Initial length, dynamic property checks   |
| 6   | `forEach()` length changes                 | Length captured once                      |
| 7   | `Object.freeze()`                          | Non-writable properties                   |
| 8   | `splice()` with descriptors                | Partial mutation and property constraints |
| 9   | Sparse `reverse()`                         | Preserve holes                            |
| 10  | Proxy arrays                               | Intercept property operations             |

## **5 particularly important distinctions to remember**

1. `in` includes inherited properties; `Object.hasOwn()` does not.
2. `map()` captures the initial length but checks each index dynamically.
3. `forEach()` does not visit elements appended beyond the original length.
4. Failed array mutations can leave partial changes.
5. Proxy traps intercept operations, but they cannot violate JavaScript's property invariants.

**Recommended next topic:** JavaScript Proxy and Reflect internals — implement a reactive object, validation proxy, read-only proxy, property-access logger, and a simple Vue-style dependency-tracking system.
