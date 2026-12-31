```js
function sortBy(collection, property) {
  // do not remove
  "use strict";
  const result = [...collection];
  result.sort((a, b) => {
    const keys = property.split(".");
    const aItem = keys.reduce((result, item) => {
      if (result[item] !== undefined) {
        return result[item];
      } else {
      }
    }, a);
    const bItem = keys.reduce((result, item) => {
      if (result[item] !== undefined) {
        return result[item];
      } else {
      }
    }, b);
    if (aItem == undefined || bItem == undefined) return 0;

    return aItem - bItem;
  });
  return result;
}

const arrayOne = [{ a: 1 }, { a: 3 }, { a: 2 }];

// expected output: [{a: 1}, {a: 2}, {a: 3}];
sortBy(arrayOne, "a");

const arrayTwo = [
  { a: 1, b: "z" },
  { a: 2, b: "y" },
  { a: 1, b: "x" },
  { a: 2, b: "w" },
];

// expected output: [{a: 1, b: 'z'}, {a: 1, b: 'x'}, {a: 2, b: 'y'}, {a: 2, b: 'w'}];
sortBy(arrayTwo, "a");

const arrayThree = [
  { a: 1, b: { c: 4 } },
  { a: 2, b: { c: 2 } },
  { a: 3, b: { c: 1 } },
  { a: 4, b: { c: 0 } },
];

// expected output: [{"a":4,"b":{"c":0}},{"a":3,"b":{"c":1}},{"a":2,"b":{"c":2}},{"a":1,"b":{"c":4}}]
sortBy(arrayThree, "b.c");

```

```js
function sortBy(collection, property) {
  // do not remove
  "use strict";

  // write your solution below
  return collection.sort((firstObj, secondObj) => {
    let propArray = property.split(".");
    let aitem = propArray.reduce((acc, curr, i) => {
      return acc ? acc[curr] : undefined;
    }, firstObj);
    let bitem = propArray.reduce((acc, curr) => {
      return acc ? acc[curr] : undefined;
    }, secondObj);
    if (aitem == undefined || bitem == undefined) return 0;
    return aitem - bitem;
  });
}

// console.log(s)


```

```
Given an array arr and a function fn, return a sorted array sortedArr. You can assume fn only returns numbers and those numbers determine the sort order of sortedArr. sortedArr must be sorted in ascending order by fn output.

You may assume that fn will never duplicate numbers for a given array.



Example 1:

Input: arr = [5, 4, 1, 2, 3], fn = (x) => x
Output: [1, 2, 3, 4, 5]
Explanation: fn simply returns the number passed to it so the array is sorted in ascending order.
Example 2:

Input: arr = [{"x": 1}, {"x": 0}, {"x": -1}], fn = (d) => d.x
Output: [{"x": -1}, {"x": 0}, {"x": 1}]
Explanation: fn returns the value for the "x" key. So the array is sorted based on that value.
Example 3:

Input: arr = [[3, 4], [5, 2], [10, 1]], fn = (x) => x[1]
Output: [[10, 1], [5, 2], [3, 4]]
Explanation: arr is sorted in ascending order by number at index=1.

```

```js
function sortBy(arr, fn) {
  return arr.slice().sort((a, b) => fn(a) - fn(b));
}
```

Here’s a comprehensive solution with all of the code examples for sorting using the `sortBy` function:

### 1. **Function Definition:**

The `sortBy` function is designed to take an array (`arr`) and a sorting function (`fn`). It then sorts the array based on the return value of the function applied to each element.

```javascript
function sortBy(arr, fn) {
  return arr.slice().sort((a, b) => fn(a) - fn(b));
}
```

### 2. **Examples:**

#### Example 1: **Sort by the number itself**

In this case, the array consists of numbers, and we want to sort them in ascending order. The function `fn` simply returns the number itself.

```javascript
// Example 1: Sort by the number itself
const arr1 = [5, 4, 1, 2, 3];
const fn1 = (x) => x;  // Sorting by the number itself
console.log(sortBy(arr1, fn1)); 
// Output: [1, 2, 3, 4, 5]
```

#### Example 2: **Sort by the value of the `x` key in an object**

In this case, the array consists of objects, and we want to sort the array based on the value of the `x` key in each object. The function `fn` extracts the `x` key from each object.

```javascript
// Example 2: Sort by the value of the "x" key
const arr2 = [{"x": 1}, {"x": 0}, {"x": -1}];
const fn2 = (d) => d.x;  // Sorting by the "x" key in each object
console.log(sortBy(arr2, fn2)); 
// Output: [{"x": -1}, {"x": 0}, {"x": 1}]
```

#### Example 3: **Sort by the second element of each sub-array**

Here, the array consists of sub-arrays, and we want to sort based on the second element of each sub-array. The function `fn` extracts the second element (`x[1]`).

```javascript
// Example 3: Sort by the second element of each sub-array
const arr3 = [[3, 4], [5, 2], [10, 1]];
const fn3 = (x) => x[1];  // Sorting by the second element of each sub-array
console.log(sortBy(arr3, fn3)); 
// Output: [[10, 1], [5, 2], [3, 4]]
```

#### Example 4: **Sort by a nested object property**

In this example, the array contains objects with nested properties. We sort by the nested property `b.c`.

```javascript
// Example 4: Sort by a nested object property
const arr4 = [
  { a: 1, b: { c: 4 } },
  { a: 2, b: { c: 2 } },
  { a: 3, b: { c: 1 } },
  { a: 4, b: { c: 0 } },
];
const fn4 = (x) => x.b.c;  // Sorting by nested property "b.c"
console.log(sortBy(arr4, fn4)); 
// Output: [{"a":4,"b":{"c":0}},{"a":3,"b":{"c":1}},{"a":2,"b":{"c":2}},{"a":1,"b":{"c":4}}]
```

### 3. **Summary of All Examples in One Code Block**

```javascript
// The sortBy function
function sortBy(arr, fn) {
  return arr.slice().sort((a, b) => fn(a) - fn(b));
}

// Example 1: Sort by the number itself
const arr1 = [5, 4, 1, 2, 3];
const fn1 = (x) => x;  // Sorting by the number itself
console.log(sortBy(arr1, fn1)); 
// Output: [1, 2, 3, 4, 5]

// Example 2: Sort by the value of the "x" key
const arr2 = [{"x": 1}, {"x": 0}, {"x": -1}];
const fn2 = (d) => d.x;  // Sorting by the "x" key in each object
console.log(sortBy(arr2, fn2)); 
// Output: [{"x": -1}, {"x": 0}, {"x": 1}]

// Example 3: Sort by the second element of each sub-array
const arr3 = [[3, 4], [5, 2], [10, 1]];
const fn3 = (x) => x[1];  // Sorting by the second element of each sub-array
console.log(sortBy(arr3, fn3)); 
// Output: [[10, 1], [5, 2], [3, 4]]

// Example 4: Sort by a nested object property
const arr4 = [
  { a: 1, b: { c: 4 } },
  { a: 2, b: { c: 2 } },
  { a: 3, b: { c: 1 } },
  { a: 4, b: { c: 0 } },
];
const fn4 = (x) => x.b.c;  // Sorting by nested property "b.c"
console.log(sortBy(arr4, fn4)); 
// Output: [{"a":4,"b":{"c":0}},{"a":3,"b":{"c":1}},{"a":2,"b":{"c":2}},{"a":1,"b":{"c":4}}]
```

### 4. **Explanation:**

- The `sortBy` function works by first creating a shallow copy of the array using `arr.slice()`. This ensures that the original array is not mutated.
- It then sorts the copy of the array using the provided comparison function, which is derived from the sorting function `fn`.
- `fn` is a function that returns a value used to determine the sorting order. In the examples above, `fn` is either a simple function that extracts a number, a property value, or a nested property value.

---

This should give you a complete solution with the examples and the `sortBy` function working across different use cases!

Here is the complete guide and solution for LeetCode #2724: **Sort By** (sorting an array in ascending order based on the return value of a callback function).

---

<details><summary>Show Solution</summary>


```javascript
/**
 * Sorts an array in ascending order based on the output of a fn callback.
 *
 * @param {Array} arr - The input array.
 * @param {Function} fn - Function that returns a sort key for each item.
 * @return {Array} The sorted array.
 */
var sortBy = function(arr, fn) {
  return arr.sort((a, b) => fn(a) - fn(b));
};

```

---


</details>

### Alternative Implementation Approaches

#### 1. Immutable Approach (Without Mutating Original Array)

The built-in `arr.sort()` mutates the original array in place. If you need to keep the original array unchanged, copy it first using the spread operator (`[...arr]`) or `toSorted()`:

```javascript
// Copy using spread operator
var sortBy = function(arr, fn) {
  return [...arr].sort((a, b) => fn(a) - fn(b));
};

// Modern Array.prototype.toSorted() (ES2023)
var sortBy = function(arr, fn) {
  return arr.toSorted((a, b) => fn(a) - fn(b));
};

```

#### 2. Pre-computed Keys (Schwartzian Transform)

If `fn` is computationally expensive, evaluate `fn(item)` once per element instead of repeatedly inside the $O(n \log n)$ comparator:

```javascript
var sortBy = function(arr, fn) {
  return arr
    .map((item) => ({ item, key: fn(item) }))
    .sort((a, b) => a.key - b.key)
    .map((pair) => pair.item);
};

```

---

### Usage Examples

#### Example 1: Sort Numbers Directly

```javascript
const arr = [5, 4, 1, 2, 3];
const fn = (x) => x;

console.log(sortBy(arr, fn));
// Output: [1, 2, 3, 4, 5]

```

#### Example 2: Sort Objects by Property Value

```javascript
const arr = [{x: 1}, {x: 0}, {x: -1}];
const fn = (d) => d.x;

console.log(sortBy(arr, fn));
// Output: [{x: -1}, {x: 0}, {x: 1}]

```

#### Example 3: Sort Nested Arrays by Index

```javascript
const arr = [[3, 4], [5, 2], [10, 1]];
const fn = (x) => x[1];

console.log(sortBy(arr, fn));
// Output: [[10, 1], [5, 2], [3, 4]]

```

---

### Key Takeaways

1. **Comparator Function Mechanics:** JavaScript's `.sort((a, b) => ...)` expects a comparator returning:

- A negative number if `a` should come before `b`.

- A positive number if `a` should come after `b`.
- `0` if their order relative to each other remains unchanged.
Therefore, `fn(a) - fn(b)` produces ascending numerical order.

1. **Avoid Default `.sort()` Without Arguments:** Without a custom comparator, `.sort()` converts numbers to strings (`"10"` before `"2"`), producing incorrect numerical sorts.

# `sortBy.md`** – Complete JavaScript Sorting Guide**

Your notes contain three related but different sorting problems:

1. **Sort by a property path:** `sortBy(collection, "b.c")`.
2. **Sort by a callback:** `sortBy(arr, item => item.x)`.
3. **Sort without mutating the original array:** using spread, `slice()`, or `toSorted()`.

The callback-based solution is correct for the LeetCode #2724 problem. However, the property-path implementations have some bugs that should be fixed.

## **1. Review of the property-path implementation**

Your original code:

```javascript
const aItem = keys.reduce((result, item) => {
  if (result[item] !== undefined) {
    return result[item];
  } else {
  }
}, a);
```

### **Problems**

**1. Missing return in **`else`

If a property is missing, `reduce()` returns `undefined` for that step. This can make subsequent property access fail.

**2. Nested property access**

The second implementation uses:

```javascript
return acc ? acc[curr] : undefined;
```

This incorrectly stops when a valid intermediate value is `0`, `false`, or `""`.

**3. Undefined and null handling**

You should handle both `null` and `undefined` explicitly.

**4. Numeric-only comparison**

```javascript
return aitem - bitem;
```

This is suitable for numeric sort keys, but not for strings or dates.

**5. Unnecessary property splitting**

`property.split(".")` is currently executed for every comparator call. Calculate it once before sorting.

**6. Mutation**

Your first implementation copies the array, but the second implementation directly calls `collection.sort()`, modifying the original array.

## **2. Recommended solution – Sort by nested property**

Recommended

```javascript

function getNestedValue(obj, path) {
  return path.split(".").reduce((value, key) => {
    return value == null ? undefined : value[key];
  }, obj);
}

function sortBy(collection, property) {
  const keys = property.split(".");

  const getValue = obj =>
    keys.reduce(
      (value, key) => value == null ? undefined : value[key],
      obj
    );

  return collection.slice().sort((a, b) => {
    const valueA = getValue(a);
    const valueB = getValue(b);

    if (valueA == null && valueB == null) return 0;
    if (valueA == null) return 1;
    if (valueB == null) return -1;

    if (typeof valueA === "string" &&
        typeof valueB === "string") {
      return valueA.localeCompare(valueB);
    }

    return valueA - valueB;
  });
}

```

This implementation:

- Supports nested paths such as `"b.c"`.
- Handles missing intermediate properties.
- Sorts numbers numerically.
- Sorts strings alphabetically.
- Places missing values at the end.
- Preserves the original array.

The implementation assumes comparable values of consistent types. For mixed types, define an explicit ordering policy.

### **Example 1 – Sort by a simple property**

```javascript
const arrayOne = [
  { a: 1 },
  { a: 3 },
  { a: 2 }
];

console.log(sortBy(arrayOne, "a"));
```

Output:

```javascript
[{ a: 1 }, { a: 2 }, { a: 3 }]
```

### **Example 2 – Duplicate sort values**

```javascript
const arrayTwo = [
  { a: 1, b: "z" },
  { a: 2, b: "y" },
  { a: 1, b: "x" },
  { a: 2, b: "w" }
];

console.log(sortBy(arrayTwo, "a"));
```

Output:

```javascript
[
  { a: 1, b: "z" },
  { a: 1, b: "x" },
  { a: 2, b: "y" },
  { a: 2, b: "w" }
]
```

Equal keys preserve their original relative order because JavaScript sorting is stable.

### **Example 3 – Sort by a nested property**

```javascript
const arrayThree = [
  { a: 1, b: { c: 4 } },
  { a: 2, b: { c: 2 } },
  { a: 3, b: { c: 1 } },
  { a: 4, b: { c: 0 } }
];

console.log(sortBy(arrayThree, "b.c"));
```

Output:

```javascript
[
  { a: 4, b: { c: 0 } },
  { a: 3, b: { c: 1 } },
  { a: 2, b: { c: 2 } },
  { a: 1, b: { c: 4 } }
]
```

## **3. Alternative approaches for property sorting**

### **Approach A – Using **`for...of`

This avoids `reduce()` and can be easier to debug.

```javascript
function getNestedValue(obj, path) {
  let value = obj;

  for (const key of path.split(".")) {
    if (value == null) return undefined;
    value = value[key];
  }

  return value;
}

function sortBy(collection, property) {
  return [...collection].sort((a, b) => {
    const x = getNestedValue(a, property);
    const y = getNestedValue(b, property);

    if (x == null && y == null) return 0;
    if (x == null) return 1;
    if (y == null) return -1;

    return typeof x === "string" && typeof y === "string"
      ? x.localeCompare(y)
      : x - y;
  });
}
```

**When to use:** When you want straightforward nested-property traversal and easy debugging.

### **Approach B – Using **`Intl.Collator`** for string sorting**

For language-aware string comparison:

```javascript
function sortStrings(arr) {
  const collator = new Intl.Collator("en", {
    sensitivity: "base",
    numeric: true
  });

  return [...arr].sort(collator.compare);
}

console.log(sortStrings(["item10", "item2", "item1"]));
// ["item1", "item2", "item10"]
```

This is useful for sorting names, product labels, and human-readable values.

## **4. LeetCode #2724 – Sort By callback function**

The problem gives an array and a callback function. Sort the array in ascending order based on the number returned by the callback.

