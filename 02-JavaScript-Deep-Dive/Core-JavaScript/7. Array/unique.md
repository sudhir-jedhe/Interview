***unique.md***

Your code provides several useful functions for working with arrays and objects, especially when handling uniqueness, duplicates, and filtering based on specific criteria. Let's break down each function and its purpose, followed by a quick walkthrough of its usage:

### 1. **`uniqueElements(arr)`**

This function returns an array with only unique elements. It works by converting the array into a `Set` (which inherently stores only unique values), and then spreads the values back into an array.

```javascript
const uniqueElements = arr => [...new Set(arr)];
```

- **Example:**

  ```javascript
  uniqueElements([1, 2, 2, 3, 4, 4, 5]); // [1, 2, 3, 4, 5]
  ```

### 2. **`hasDuplicates(arr)`**

This function checks if the array contains any duplicate elements. It compares the length of the original array with the size of the set. If they differ, it means there are duplicates.

```javascript
const hasDuplicates = arr => arr.length !== new Set(arr).size;
```

- **Example:**

  ```javascript
  hasDuplicates([1, 2, 2, 3, 4, 4, 5]); // true
  hasDuplicates([1, 2, 3, 4, 5]); // false
  ```

### 3. **`allDistinct(arr)`**

This function checks if all elements in the array are distinct. It works by comparing the length of the array with the size of the set. If the lengths match, all elements are unique.

```javascript
const allDistinct = arr => arr.length === new Set(arr).size;
```

- **Example:**

  ```javascript
  allDistinct([1, 2, 2, 3, 4, 4, 5]); // false
  allDistinct([1, 2, 3, 4, 5]); // true
  ```

### 4. **`removeNonUnique(arr)`**

This function removes elements that appear more than once, leaving only the unique ones. It converts the array to a `Set`, and then filters for elements that appear only once in the original array.

```javascript
const removeNonUnique = arr =>
  [...new Set(arr)].filter(i => arr.indexOf(i) === arr.lastIndexOf(i));
```

- **Example:**

  ```javascript
  removeNonUnique([1, 2, 2, 3, 4, 4, 5]); // [1, 3, 5]
  ```

### 5. **`removeUnique(arr)`**

This function removes elements that are unique, leaving only the duplicates. It does this by using the `indexOf` and `lastIndexOf` methods to detect duplicate values and retain them.

```javascript
const removeUnique = arr =>
  [...new Set(arr)].filter(i => arr.indexOf(i) !== arr.lastIndexOf(i));
```

- **Example:**

  ```javascript
  removeUnique([1, 2, 2, 3, 4, 4, 5]); // [2, 4]
  ```

### 6. **`uniqueElementsBy(arr, fn)`**

This function allows you to extract unique elements based on a custom comparison function (`fn`). It uses the `reduce` method to accumulate elements into an array, ensuring that no element with the same comparison result is added.

```javascript
const uniqueElementsBy = (arr, fn) =>
  arr.reduce((acc, v) => {
    if (!acc.some(x => fn(v, x))) acc.push(v);
    return acc;
  }, []);
```

- **Example:**

  ```javascript
  const data = [
    { id: 0, value: 'a' },
    { id: 1, value: 'b' },
    { id: 2, value: 'c' },
    { id: 1, value: 'd' },
    { id: 0, value: 'e' }
  ];

  const idComparator = (a, b) => a.id === b.id;
  uniqueElementsBy(data, idComparator);
  // [ { id: 0, value: 'a' }, { id: 1, value: 'b' }, { id: 2, value: 'c' } ]
  ```

### 7. **`hasDuplicatesBy(arr, fn)`**

This function checks if there are duplicates based on a custom function (`fn`). It maps the array through the custom function, then compares the size of the resulting array to the original array.

```javascript
const hasDuplicatesBy = (arr, fn) => arr.length !== new Set(arr.map(fn)).size;
```

- **Example:**

  ```javascript
  const idMap = a => a.id;
  hasDuplicatesBy(data, idMap); // true
  ```

### 8. **`removeNonUniqueBy(arr, fn)`**

This function removes non-unique elements based on a custom comparison function (`fn`). It filters elements where the comparison function indicates that the element is non-unique.

```javascript
const removeNonUniqueBy = (arr, fn) =>
  arr.filter((v, i) => arr.every((x, j) => (i === j) === fn(v, x, i, j)));
```

- **Example:**

  ```javascript
  removeNonUniqueBy(data, idComparator); // [ { id: 2, value: 'c' } ]
  ```

### **Summary of Use Cases**

- **`uniqueElements()`**: For extracting unique elements from an array of primitive values.
- **`hasDuplicates()`**: To check if there are duplicates in the array.
- **`allDistinct()`**: To check if all elements are distinct.
- **`removeNonUnique()`**: To remove elements that appear more than once.
- **`removeUnique()`**: To remove elements that appear only once.
- **`uniqueElementsBy()`**: To get unique elements based on a custom condition (e.g., by a property like `id`).
- **`hasDuplicatesBy()`**: To check for duplicates based on a custom condition.
- **`removeNonUniqueBy()`**: To remove elements based on custom conditions (e.g., duplicates based on `id`).

### **Why This is Useful**

These functions give you flexible and efficient ways to work with arrays, especially when dealing with complex data structures (like arrays of objects). They help to filter, deduplicate, and check for duplicates in various ways, both for simple and more complex scenarios.

# **JavaScript Array Uniqueness – Senior Developer Interview Notes**

Your `unique.md` covers eight useful utility functions. The implementations are mostly correct, but there are some important differences in behavior, performance, and edge cases.

Let's review each function, improve the implementations, and explore alternative approaches.

## **1. Understand all eight functions**

Consider this input:

```javascript
const arr = [1, 2, 2, 3, 4, 4, 5];
```

**Expected behavior**

| `uniqueElements()`  | [1, 2, 3, 4, 5] |
| ------------------- | --------------- |
| `hasDuplicates()`   | `true`          |
| `allDistinct()`     | `false`         |
| `removeNonUnique()` | [1, 3, 5]       |
| `removeUnique()`    | [2, 4]          |

### **1.1 uniqueElements()**

Returns distinct values, preserving the order of first occurrence.

```javascript
const uniqueElements = arr => [...new Set(arr)];

console.log(uniqueElements([1, 2, 2, 3]));
// [1, 2, 3]
```

- Time: \\(O(n)\\) expected.
- Space: \\(O(n)\\).

### **1.2 hasDuplicates()**

Checks whether at least one duplicate exists.

```javascript
const hasDuplicates = arr =>
    arr.length !== new Set(arr).size;

console.log(hasDuplicates([1, 2, 2, 3]));
// true
```

Alternative: stop immediately when a duplicate is encountered.

```javascript
function hasDuplicates(arr) {
    const seen = new Set();

    for (const value of arr) {
        if (seen.has(value)) return true;
        seen.add(value);
    }

    return false;
}
```

The second approach can be faster when a duplicate appears early.

### **1.3 allDistinct()**

Checks whether every element is unique.

```javascript
const allDistinct = arr =>
    arr.length === new Set(arr).size;

console.log(allDistinct([1, 2, 3]));
// true
```

Alternative:

```javascript
function allDistinct(arr) {
    const seen = new Set();

    for (const value of arr) {
        if (seen.has(value)) return false;
        seen.add(value);
    }

    return true;
}
```

Note that `allDistinct` is logically the opposite of `hasDuplicates`.

### **1.4 removeNonUnique()**

Keeps elements that occur exactly once.

Your implementation:

```javascript
const removeNonUnique = arr =>
    [...new Set(arr)].filter(
        value => arr.indexOf(value) === arr.lastIndexOf(value)
    );
```

Example:

```javascript
removeNonUnique([1, 2, 2, 3, 4, 4, 5]);
// [1, 3, 5]
```

**Performance improvement:**

```javascript
function removeNonUnique(arr) {
    const frequency = new Map();

    for (const value of arr) {
        frequency.set(value, (frequency.get(value) || 0) + 1);
    }

    return arr.filter(value => frequency.get(value) === 1);
}
```

- Time: \\(O(n)\\) expected.
- Space: \\(O(k)\\).

This version also preserves the original order.

### **1.5 removeUnique()**

Removes values that occur exactly once and retains values that appear multiple times.

Your implementation:

```javascript
const removeUnique = arr =>
    [...new Set(arr)].filter(
        value => arr.indexOf(value) !== arr.lastIndexOf(value)
    );
```

Example:

```javascript
removeUnique([1, 2, 2, 3, 4, 4, 5]);
// [2, 4]
```

Optimized implementation:

```javascript
function removeUnique(arr) {
    const frequency = new Map();

    for (const value of arr) {
        frequency.set(value, (frequency.get(value) || 0) + 1);
    }

    return arr.filter(value => frequency.get(value) > 1);
}
```

**Important difference:** Your original function returns each duplicated value once. The optimized implementation above retains every occurrence of duplicated values.

For example:

```javascript
removeUnique([1, 2, 2, 2, 3]);

// Original implementation: [2]
// Optimized implementation: [2, 2, 2]
```

Choose based on the intended requirement.

### **1.6 uniqueElementsBy()**

Returns the first object for each unique comparison result.

Your implementation:

```javascript
const uniqueElementsBy = (arr, fn) =>
    arr.reduce((acc, value) => {
        if (!acc.some(existing => fn(value, existing))) {
            acc.push(value);
        }

        return acc;
    }, []);
```

Example:

```javascript
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 1, name: "Alex" },
    { id: 3, name: "Sam" }
];

const result = uniqueElementsBy(
    users,
    (a, b) => a.id === b.id
);

console.log(result);
```

Output:

```javascript
[
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 3, name: "Sam" }
]
```

**Performance issue:** `some()` scans the accumulated result for every element.

- Time: \\(O(n^2)\\) worst case.
- Space: \\(O(n)\\).

Optimized implementation for a unique key:

```javascript
function uniqueElementsBy(arr, keyFn) {
    const seen = new Set();
    const result = [];

    for (const item of arr) {
        const key = keyFn(item);

        if (!seen.has(key)) {
            seen.add(key);
            result.push(item);
        }
    }

    return result;
}
```

Usage:

```javascript
const result = uniqueElementsBy(users, user => user.id);
```

- Time: \\(O(n)\\) expected.
- Space: \\(O(n)\\).

The optimized version uses a key extractor rather than a pairwise comparator. These are different APIs, so don't replace one with the other without considering the requirement.

### **1.7 hasDuplicatesBy()**

Checks for duplicates using a derived key.

```javascript
const hasDuplicatesBy = (arr, keyFn) =>
    arr.length !== new Set(arr.map(keyFn)).size;
```

Example:

```javascript
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 1, name: "Alex" }
];

console.log(
    hasDuplicatesBy(users, user => user.id)
);
// true
```

Optimized early-return version:

```javascript
function hasDuplicatesBy(arr, keyFn) {
    const seen = new Set();

    for (const item of arr) {
        const key = keyFn(item);

        if (seen.has(key)) return true;

        seen.add(key);
    }

    return false;
}
```

### **1.8 removeNonUniqueBy()**

Your original implementation:

```javascript
const removeNonUniqueBy = (arr, fn) =>
    arr.filter((value, i) =>
        arr.every((other, j) =>
            (i === j) === fn(value, other, i, j)
        )
    );
```

This implementation has an important issue: it assumes the comparator returns `true` for the same element and `false` for different elements. It also performs pairwise comparisons.

A clearer comparator-based implementation is:

```javascript
function removeNonUniqueBy(arr, comparator) {
    return arr.filter((value, index) =>
        arr.every((other, otherIndex) =>
            index === otherIndex ||
            !comparator(value, other)
        )
    );
}
```

Example:

```javascript
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 1, name: "Alex" },
    { id: 3, name: "Sam" }
];

const result = removeNonUniqueBy(
    users,
    (a, b) => a.id === b.id
);

console.log(result);
```

Output:

```javascript
[
    { id: 2, name: "David" },
    { id: 3, name: "Sam" }
]
```

It keeps only objects whose IDs occur exactly once.

- Time: \\(O(n^2)\\).
- Space: \\(O(n)\\) for the output in the worst case.

Optimized version using a key extractor:

```javascript
function removeNonUniqueByKey(arr, keyFn) {
    const frequency = new Map();

    for (const item of arr) {
        const key = keyFn(item);
        frequency.set(key, (frequency.get(key) || 0) + 1);
    }

    return arr.filter(item => frequency.get(keyFn(item)) === 1);
}
```

- Time: \\(O(n)\\) expected.
- Space: \\(O(k)\\).

## **2. Important comparison: Set vs Map**

| Requirement                            | Best choice        |
| -------------------------------------- | ------------------ |
| Remove primitive duplicates            | Set                |
| Check for duplicates                   | Set                |
| Count occurrences                      | Map                |
| Keep elements occurring once           | Map                |
| Keep elements occurring multiple times | Map                |
| Unique objects by ID                   | Map or Set         |
| Custom pairwise comparison             | Comparator + loops |

## **3. Edge cases worth knowing**

```javascript
console.log(uniqueElements([NaN, NaN, 1]));
// [NaN, 1]

console.log(uniqueElements([0, -0]));
// [0]

console.log(uniqueElements([null, undefined, null]));
// [null, undefined]

const a = { id: 1 };
const b = { id: 1 };

console.log(uniqueElements([a, b]).length);
// 2
```

Remember:

- `Set` compares objects by reference.
- `Map` also compares object keys by reference.
- For objects, use a property such as `id` when logical equality is required.
- `indexOf()` does not find `NaN`, whereas `Set` and `Map` handle `NaN` correctly.

## **4. Complexity comparison**

Let `n` be the number of elements and `k` the number of distinct keys.

| Function            | Original approach | Optimized approach |
| ------------------- | ----------------- | ------------------ |
| `uniqueElements`    | O(n)              | O(n)               |
| `hasDuplicates`     | O(n)              | O(n), early exit   |
| `allDistinct`       | O(n)              | O(n), early exit   |
| `removeNonUnique`   | O(n²)             | O(n) expected      |
| `removeUnique`      | O(n²)             | O(n) expected      |
| `uniqueElementsBy`  | O(n²)             | O(n) expected      |
| `hasDuplicatesBy`   | O(n)              | O(n), early exit   |
| `removeNonUniqueBy` | O(n²)             | O(n) expected      |

## **5. Senior React / JavaScript real-world scenarios**

These utilities are particularly useful when working with API responses.

**Scenario: An API returns duplicate users, and you need to display each user only once.**

```javascript
const apiUsers = [
    { id: 101, name: "John" },
    { id: 102, name: "David" },
    { id: 101, name: "John Updated" },
    { id: 103, name: "Alex" }
];

const uniqueUsers = uniqueElementsBy(
    apiUsers,
    (a, b) => a.id === b.id
);
```

For a large response, prefer the key-based implementation:

```javascript
const uniqueUsers = uniqueElementsBy(
    apiUsers,
    user => user.id
);
```

React rendering:

```javascript
function UserList({ users }) {
    const uniqueUsers = uniqueElementsBy(
        users,
        user => user.id
    );

    return (
        <ul>
            {uniqueUsers.map(user => (
                <li key={user.id}>
                    {user.name}
                </li>
            ))}
        </ul>
    );
}
```

For production, consider deduplicating data at the API or data-processing layer if several components need the same result. Also define whether the first or latest record should win.

## **6. Interview questions**

**15 interview questions**

15/15 revealed

**1. What is the difference between uniqueElements and removeNonUnique?**

uniqueElements keeps one copy of every value. removeNonUnique keeps only values whose frequency is exactly one.

**2. What is the difference between removeUnique and removeNonUnique?**

removeUnique removes values occurring exactly once; removeNonUnique removes values occurring more than once.

**3. Why is Set useful for duplicate detection?**

Set stores distinct values and exposes its size, allowing a simple comparison with the original array length.

**4. Why is Map better for frequency counting?**

Map stores each key with its count, allowing efficient frequency updates and lookups.

**5. Why can indexOf and lastIndexOf be inefficient?**

Each call may scan the array, producing O(n²) total work when used for every element.

**6. How do you remove duplicate objects by ID?**

Use a Set of IDs or a Map keyed by ID.

**7. How do you keep the latest object by ID?**

Use a Map and overwrite the value whenever the same ID appears again.

**8. How do you keep only objects with unique IDs?**

Count IDs using a Map, then filter objects whose ID count equals one.

**9. What is the difference between a comparator and a key extractor?**

A comparator compares two items. A key extractor maps each item to a value that represents its identity.

**10. Why does Set treat NaN as a duplicate of NaN?**

Set uses SameValueZero equality.

**11. Does Set compare two objects by their properties?**

No. Objects are compared by reference identity.

**12. How can you optimize hasDuplicates?**

Iterate with a Set and return immediately when an element is already present.

**13. How would you preserve the original array?**

Create a new result array and avoid modifying the input.

**14. How would you deduplicate paginated API results?**

Maintain a Set of IDs across pages and append only unseen records.

**15. How would you handle duplicate records with conflicting data?**

Define a deterministic policy such as first wins, latest timestamp wins, or merge by field. Do not silently choose without a business rule.

Hide all answers

## **7. Recommended utility collection**

For everyday JavaScript and senior interviews, these are the implementations worth remembering:

```javascript
// 1. Unique primitive values
const uniqueElements = arr => [...new Set(arr)];

// 2. Check duplicates
const hasDuplicates = arr => {
    const seen = new Set();

    for (const value of arr) {
        if (seen.has(value)) return true;
        seen.add(value);
    }

    return false;
};

// 3. Check all distinct
const allDistinct = arr => !hasDuplicates(arr);

// 4. Count frequencies
function getFrequency(arr) {
    const map = new Map();

    for (const value of arr) {
        map.set(value, (map.get(value) || 0) + 1);
    }

    return map;
}

// 5. Keep values occurring exactly once
function removeNonUnique(arr) {
    const frequency = getFrequency(arr);

    return arr.filter(value => frequency.get(value) === 1);
}

// 6. Keep all occurrences of duplicated values
function removeUnique(arr) {
    const frequency = getFrequency(arr);

    return arr.filter(value => frequency.get(value) > 1);
}

// 7. Unique objects by key
function uniqueBy(arr, keyFn) {
    const seen = new Set();

    return arr.filter(item => {
        const key = keyFn(item);

        if (seen.has(key)) return false;

        seen.add(key);
        return true;
    });
}

// 8. Keep objects with unique keys
function removeNonUniqueByKey(arr, keyFn) {
    const frequency = new Map();

    for (const item of arr) {
        const key = keyFn(item);
        frequency.set(key, (frequency.get(key) || 0) + 1);
    }

    return arr.filter(item => frequency.get(keyFn(item)) === 1);
}
```

**Key senior-level takeaway:** Most array uniqueness problems can be classified into three patterns:

1. **Set pattern:** Determine whether values are unique.
2. **Map frequency pattern:** Count occurrences and filter based on frequency.
3. **Key-based pattern:** Apply uniqueness to objects using an identifier.

Recognizing these patterns helps you solve many JavaScript coding interview problems without repeatedly writing nested loops.
