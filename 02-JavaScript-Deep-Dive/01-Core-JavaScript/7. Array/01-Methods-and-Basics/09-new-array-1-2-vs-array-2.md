Your explanation is **correct**. There are a few important JavaScript interview details worth adding, especially around array holes, `undefined`, and array methods.

## **1.&#x20;**`new Array(1, 2)`

When multiple arguments are passed, they become array elements.

```javascript
const arr = new Array(1, 2);

console.log(arr); // [1, 2]
console.log(arr.length); // 2

console.log(0 in arr); // true
console.log(1 in arr); // true
```

Both indexes contain actual values.

## **2.&#x20;**`Array(2)`

When exactly one numeric argument is passed, JavaScript treats it as the array length.

```javascript
const arr = Array(2);

console.log(arr); // [ <2 empty items> ]
console.log(arr.length); // 2

console.log(0 in arr); // false
console.log(1 in arr); // false
```

These are holes, not actual `undefined` elements.

## **3. Important difference:&#x20;**`Array(2)`**&#x20;vs&#x20;**`Array(undefined)`

```javascript
const a = Array(2);
const b = Array(undefined);

console.log(a); // [ <2 empty items> ]
console.log(b); // [undefined]

console.log(a.length); // 2
console.log(b.length); // 1
```

Why?

- `Array(2)` → one numeric argument → interpreted as length.
- `Array(undefined)` → one non-numeric argument → stored as an element.

## **4. Difference between holes and&#x20;**`undefined`

```javascript
const sparse = Array(3);

const filled = [undefined, undefined, undefined];

console.log(sparse.length); // 3
console.log(filled.length); // 3

console.log(0 in sparse); // false
console.log(0 in filled); // true

console.log(Object.hasOwn(sparse, 0)); // false
console.log(Object.hasOwn(filled, 0)); // true
```

**Visual representation**

**Sparse array:&#x20;**`Array(3)`

## **—**

Index 0

Hole

## **—**

Index 1

Hole

## **—**

Index 2

Hole

**Dense array:&#x20;**`[undefined, undefined, undefined]`

## **undefined**

Index 0

Present

## **undefined**

Index 1

Present

## **undefined**

Index 2

Present

## **5. How array methods behave with holes**

This is particularly important for JavaScript interviews.

```javascript
const arr = Array(3);

console.log(arr.map((x) => 1));
// [ <3 empty items> ]

console.log(arr.filter((x) => true));
// []

console.log(arr.forEach((x) => console.log(x)));
// Nothing logged

console.log(arr.find((x) => x === undefined));
// undefined

console.log(arr.includes(undefined));
// true

console.log(arr.indexOf(undefined));
// -1

console.log(arr.findIndex((x) => x === undefined));
// 0
```

Why the differences?

| Method            | Visits holes?               |
| ----------------- | --------------------------- |
| `map()`           | No                          |
| `filter()`        | No                          |
| `forEach()`       | No                          |
| `reduce()`        | No                          |
| `some()`          | No                          |
| `every()`         | No                          |
| `find()`          | Yes                         |
| `findIndex()`     | Yes                         |
| `findLast()`      | Yes                         |
| `findLastIndex()` | Yes                         |
| `includes()`      | Treats holes as `undefined` |
| `indexOf()`       | Skips holes                 |

One subtlety: methods such as `map()` and `filter()` use property-existence checks, so inherited numeric properties can also be visited.

## **6. How to create an array with actual&#x20;**`undefined`**&#x20;values**

If you want three actual elements:

```javascript
const arr1 = Array(3).fill(undefined);

const arr2 = Array.from({ length: 3 });

const arr3 = [...Array(3)];

console.log(arr1); // [undefined, undefined, undefined]
console.log(arr2); // [undefined, undefined, undefined]
console.log(arr3); // [undefined, undefined, undefined]
```

All three produce dense arrays.

## **7. Senior JavaScript interview questions**

Try these:

1. What is the difference between `new Array(5)` and `[...Array(5)]`?
2. Why does `Array(3).map(() => 1)` not produce `[1, 1, 1]`?
3. What is the difference between `Object.keys(Array(3))` and `Object.keys([undefined, undefined, undefined])`?
4. What happens when you execute `Array(-1)`?
5. What happens when you execute `Array(2.5)`?
6. What is the difference between `Array.of(3)` and `Array(3)`?
7. Why does `Array.from({ length: 3 }, (_, i) => i)` produce `[0, 1, 2]`?
8. What happens when you execute `delete arr[0]`?
9. What is the difference between `0 in arr` and `Object.hasOwn(arr, 0)`?
10. How would you implement a custom `fill()` method that correctly handles sparse arrays?

**Key interview takeaway:** `Array(n)` creates an array with length `n`, but it does not create `n` actual elements. Understanding that distinction is essential when working with sparse arrays and JavaScript array methods.

# **JavaScript Array – 10 Interview Questions and Answers**

These questions test your understanding of **sparse arrays, array holes, array constructors, property existence, and array methods**.

## **1. What is the difference between&#x20;**`new Array(5)`**&#x20;and&#x20;**`[...Array(5)]`**?**

Both arrays have a `length` of `5`, but their elements are different.

**Example:**

```javascript
const arr1 = new Array(5);
const arr2 = [...Array(5)];

console.log(arr1); // [ <5 empty items> ]
console.log(arr2); // [undefined, undefined, undefined, undefined, undefined]

console.log(arr1.length); // 5
console.log(arr2.length); // 5
```

**Key difference:**

| Feature                | `new Array(5)` | `[...Array(5)]`         |
| ---------------------- | -------------- | ----------------------- |
| Length                 | 5              | 5                       |
| Structure              | Sparse         | Dense                   |
| Own indexed properties | None           | 5                       |
| `0 in arr`             | false          | true                    |
| `Object.keys()`        | `[]`           | `["0","1","2","3","4"]` |

**Why?**

- `new Array(5)` creates an array with five empty slots.
- Array spreading uses the array iterator, which yields `undefined` for holes.
- The spread syntax creates actual indexed properties containing `undefined`.

## **2. Why does&#x20;**`Array(3).map(() => 1)`**&#x20;not produce&#x20;**`[1, 1, 1]`**?**

Because `Array(3)` creates three empty slots, and `map()` skips empty slots.

```javascript
const result = Array(3).map(() => 1);

console.log(result); // [ <3 empty items> ]
```

The callback is never executed because there are no existing indexed properties.

**Solutions:**

```javascript
// Solution 1: fill()
const a = Array(3).fill(1);

// Solution 2: Array.from()
const b = Array.from({ length: 3 }, () => 1);

// Solution 3: spread
const c = [...Array(3)].map(() => 1);

console.log(a); // [1, 1, 1]
console.log(b); // [1, 1, 1]
console.log(c); // [1, 1, 1]
```

**Interview point:** `map()` preserves holes in the resulting array.

## **3. What is the difference between&#x20;**`Object.keys(Array(3))`**&#x20;and&#x20;**`Object.keys([undefined, undefined, undefined])`**?**

`Object.keys()` returns enumerable own property names.

```javascript
const sparse = Array(3);
const dense = [undefined, undefined, undefined];

console.log(Object.keys(sparse));
// []

console.log(Object.keys(dense));
// ["0", "1", "2"]
```

**Why?**

A sparse array has a `length` property but no indexed properties.

A dense array has three actual indexed properties, each containing `undefined`.

```javascript
console.log(Object.hasOwn(sparse, 0)); // false
console.log(Object.hasOwn(dense, 0)); // true
```

Remember:

- `length` is non-enumerable.
- Array indexes are enumerable own properties when they exist.
- `undefined` is still a valid stored value.

## **4. What happens when you execute&#x20;**`Array(-1)`**?**

It throws a `RangeError`.

```javascript
const arr = Array(-1);

// RangeError: Invalid array length
```

**Why?**

When `Array()` receives exactly one numeric argument, JavaScript interprets it as the desired array length.

The length must be an integer between `0` and `2^32 - 1`.

Examples:

```javascript
Array(0); // []
Array(5); // 5 empty slots
Array(-1); // RangeError
Array(2.5); // RangeError
```

**Important distinction:**

```javascript
Array(-1); // RangeError
Array("-1"); // ["-1"]
Array(undefined); // [undefined]
```

When the argument is not a Number, it is treated as an array element.

## **5. What happens when you execute&#x20;**`Array(2.5)`**?**

It throws a `RangeError`.

```javascript
const arr = Array(2.5);

// RangeError: Invalid array length
```

The single numeric argument is interpreted as the array length, and fractional lengths are invalid.

Compare:

```javascript
Array(2); // [ <2 empty items> ]
Array(2.5); // RangeError
Array(2, 5); // [2, 5]
Array(2.5, 5); // [2.5, 5]
```

**Interview point:** The special length interpretation applies only when exactly one argument is passed and that argument is a Number.

## **6. What is the difference between&#x20;**`Array.of(3)`**&#x20;and&#x20;**`Array(3)`**?**

`Array.of()` always treats its arguments as elements.

```javascript
const a = Array.of(3);
const b = Array(3);

console.log(a); // [3]
console.log(b); // [ <3 empty items> ]

console.log(a.length); // 1
console.log(b.length); // 3
```

More examples:

```javascript
console.log(Array.of(1, 2, 3));
// [1, 2, 3]

console.log(Array(1, 2, 3));
// [1, 2, 3]

console.log(Array.of(5));
// [5]

console.log(Array(5));
// [ <5 empty items> ]
```

**When should you use&#x20;**`Array.of()`**?**

Use it when you want to create an array from values without the single-number length ambiguity.

## **7. Why does&#x20;**`Array.from({ length: 3 }, (_, i) => i)`**&#x20;produce&#x20;**`[0, 1, 2]`**?**

Because `Array.from()` supports array-like objects.

```javascript
const result = Array.from({ length: 3 }, (_, i) => i);

console.log(result); // [0, 1, 2]
```

Let's understand it step by step.

**Step 1: Array-like object**

```javascript
const obj = {
  length: 3,
};
```

An array-like object has a valid `length` property and can have indexed properties. It does not need to be an actual array.

**Step 2: Array.from() reads the length**

```javascript
Array.from(obj);
```

Produces:

```javascript
[undefined, undefined, undefined];
```

**Step 3: Mapping function**

```javascript
(_, i) => i;
```

- `_` represents the current value.
- `i` represents the current index.

Therefore:

| Index | Value     | Callback result |
| ----- | --------- | --------------- |
| 0     | undefined | 0               |
| 1     | undefined | 1               |
| 2     | undefined | 2               |

Final result:

```javascript
[0, 1, 2];
```

**Important:** Unlike `map()`, `Array.from()` creates properties for every index in the resulting array, even when the source is array-like and has missing indexes.

## **8. What happens when you execute&#x20;**`delete arr[0]`**?**

It deletes the indexed property but does not change the array's length.

```javascript
const arr = [10, 20, 30];

delete arr[0];

console.log(arr);
// [ <1 empty item>, 20, 30 ]

console.log(arr.length); // 3
console.log(0 in arr); // false
```

Compare `delete` with `splice()`:

```javascript
const arr1 = [10, 20, 30];
delete arr1[0];

console.log(arr1); // [ <1 empty item>, 20, 30 ]
console.log(arr1.length); // 3
```

```javascript
const arr2 = [10, 20, 30];
arr2.splice(0, 1);

console.log(arr2); // [20, 30]
console.log(arr2.length); // 2
```

| Feature                   | `delete arr[0]` | `arr.splice(0, 1)` |
| ------------------------- | --------------- | ------------------ |
| Removes property          | Yes             | Yes                |
| Shifts remaining elements | No              | Yes                |
| Changes length            | No              | Yes                |
| Creates a hole            | Yes             | No                 |

**Interview point:** `delete` removes a property, not an array position.

## **9. What is the difference between&#x20;**`0 in arr`**&#x20;and&#x20;**`Object.hasOwn(arr, 0)`**?**

Both check whether an indexed property exists, but they differ when the property is inherited.

```javascript
const arr = [10, 20, 30];

console.log(0 in arr); // true
console.log(Object.hasOwn(arr, 0)); // true
```

Now consider an array with a hole:

```javascript
const arr = Array(3);

console.log(0 in arr); // false
console.log(Object.hasOwn(arr, 0)); // false
```

Now add an inherited indexed property:

```javascript
const arr = Array(3);

Array.prototype[0] = 100;

console.log(0 in arr); // true
console.log(Object.hasOwn(arr, 0)); // false

console.log(arr[0]); // 100

delete Array.prototype[0];
```

**Difference:**

| Operation               | Checks                       |
| ----------------------- | ---------------------------- |
| `0 in arr`              | Own and inherited properties |
| `Object.hasOwn(arr, 0)` | Own properties only          |

**When should you use each?**

- Use `in` when inherited properties should count.
- Use `Object.hasOwn()` when you only care whether the array itself contains the index.

For sparse array detection, `Object.hasOwn()` is generally the clearer choice.

## **10. How would you implement a custom&#x20;**`fill()`**&#x20;method that correctly handles sparse arrays?**

First, understand native `fill()` behavior.

```javascript
const arr = Array(3);

arr.fill(100);

console.log(arr); // [100, 100, 100]

console.log(0 in arr); // true
```

Native `fill()` creates or overwrites indexed properties throughout the selected range, including holes.

### **Custom implementation**

```javascript
function customFill(array, value, start = 0, end = array.length) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  const obj = Object(array);
  const length = Math.min(
    Math.max(Number(obj.length) || 0, 0),
    Number.MAX_SAFE_INTEGER,
  );

  // Normalize start
  let from = Math.trunc(Number(start) || 0);

  from = from < 0 ? Math.max(length + from, 0) : Math.min(from, length);

  // Normalize end
  let to = end === undefined ? length : Math.trunc(Number(end) || 0);

  to = to < 0 ? Math.max(length + to, 0) : Math.min(to, length);

  // Fill every index, including holes
  for (let i = from; i < to; i++) {
    obj[i] = value;
  }

  return obj;
}
```

### **Test cases**

**Test 1: Fill a sparse array**

```javascript
const arr = Array(3);

customFill(arr, 10);

console.log(arr);
// [10, 10, 10]
```

**Test 2: Fill a specific range**

```javascript
const arr = [1, 2, 3, 4, 5];

customFill(arr, 100, 1, 4);

console.log(arr);
// [1, 100, 100, 100, 5]
```

**Test 3: Negative indexes**

```javascript
const arr = [1, 2, 3, 4, 5];

customFill(arr, 99, -3, -1);

console.log(arr);
// [1, 2, 99, 99, 5]
```

**Test 4: Fill a sparse array partially**

```javascript
const arr = Array(5);

customFill(arr, 7, 1, 3);

console.log(arr);
// [ <1 empty item>, 7, 7, <2 empty items> ]

console.log(Object.keys(arr));
// ["1", "2"]
```

### **Complexity**

| Complexity      | Value                                         |
| --------------- | --------------------------------------------- |
| Time            | O(k), where k is the number of indexes filled |
| Auxiliary space | O(1)                                          |
| Mutation        | Yes, modifies the original array-like object  |

**Important production-level caveat:** This is an educational implementation, not a complete specification-level polyfill for native `Array.prototype.fill()`. Native `fill()` uses JavaScript's abstract operations for coercion and property assignment, including special handling for `BigInt`, `Symbol`, proxies, and property descriptors. Also, native `fill()` uses `ToIntegerOrInfinity` for index normalization.

# **Important interview summary**

| Concept           | Key takeaway                                 |
| ----------------- | -------------------------------------------- |
| Sparse array      | Has missing indexed properties               |
| Dense array       | Has actual indexed properties                |
| `Array(3)`        | Creates three holes                          |
| `[...Array(3)]`   | Creates three `undefined` elements           |
| `map()`           | Skips holes                                  |
| `Array.from()`    | Creates an element for every resulting index |
| `fill()`          | Fills holes by creating indexed properties   |
| `delete`          | Removes a property without changing length   |
| `splice()`        | Removes elements and shifts indexes          |
| `in`              | Checks own and inherited properties          |
| `Object.hasOwn()` | Checks only own properties                   |
| `Array.of()`      | Treats all arguments as elements             |

## **Senior-level follow-up questions**

Try answering these without running the code first.

**1. Prototype pollution and sparse arrays**

```javascript
Array.prototype[1] = 100;

const arr = Array(3);

console.log(arr.map((x) => x * 2));
console.log(arr.filter((x) => true));
console.log(arr.find((x) => x === undefined));
console.log([...arr]);

delete Array.prototype[1];
```

**2. Mutation during iteration**

```javascript
const arr = [1, 2, 3];

const result = arr.map((value, index) => {
  if (index === 0) {
    arr[1] = 100;
    arr.push(4);
  }

  return value;
});

console.log(result);
```

**3. Sparse array and reduce**

```javascript
const arr = Array(5);

const result = arr.reduce((acc, value) => {
  return acc + 1;
}, 0);

console.log(result);
```

**4. Inherited property and&#x20;**`Object.keys()`

```javascript
const arr = Array(3);

Array.prototype[0] = 100;

console.log(0 in arr);
console.log(Object.hasOwn(arr, 0));
console.log(Object.keys(arr));
console.log(arr.map((x) => x * 2));

delete Array.prototype[0];
```

**5. Implement a custom&#x20;**`map()`**&#x20;method** that:

- Preserves sparse array holes.
- Supports callback arguments `(value, index, array)`.
- Supports `thisArg`.
- Handles inherited indexed properties.
- Does not mutate the original array.

These follow-ups test the deeper distinction between **array length, own properties, inherited properties, and iteration semantics**.
