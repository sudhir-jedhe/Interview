# **Merge Two Arrays and Remove Duplicate Items in JavaScript**

Your first two implementations are correct. They merge two arrays and use `Set` to remove duplicate values.

Your third implementation also works for primitive values, but uses a different approach.

Let's understand all three.

## **1. Problem Statement**

Given two arrays, merge them into one array and remove duplicate elements.

**Input:**

```javascript
const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [3, 4, 5, 7];
```

**Output:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

## **2. Approach 1: Spread operator + Set**

```javascript
const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [3, 4, 5, 7];

const arr = [...arr1, ...arr2];

const mergedArr = [...new Set(arr)];

console.log(mergedArr);
```

Output:

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

### **Explanation**

**Step 1: Merge arrays**

```javascript
const arr = [...arr1, ...arr2];
```

Result:

```javascript
[1, 2, 3, 4, 5, 6, 3, 4, 5, 7];
```

**Step 2: Remove duplicates**

```javascript
new Set(arr);
```

Result:

```javascript
Set(7) {1, 2, 3, 4, 5, 6, 7}
```

**Step 3: Convert Set into an array**

```javascript
[...new Set(arr)];
```

Result:

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

`Set` preserves insertion order and uses SameValueZero equality.

## **3. Approach 2: concat() + Set**

Your second approach does exactly the same thing.

```javascript
const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [3, 4, 5, 7];

const arr = arr1.concat(arr2);

const mergedArr = [...new Set(arr)];

console.log(mergedArr);
```

### **Difference between spread and concat**

| Spread                      | concat                         |
| --------------------------- | ------------------------------ |
| `[...arr1, ...arr2]`        | `arr1.concat(arr2)`            |
| Creates a new array         | Creates a new array            |
| Expands iterable values     | Concatenates arrays and values |
| Supports multiple iterables | Supports multiple arguments    |

Both approaches are non-mutating.

## **4. Approach 3: concat() + filter() + indexOf()**

Your third implementation:

```javascript
const arr1 = [1, 5, 3];
const arr2 = [4, 5, 6];

const newArr = arr1.concat(arr2.filter((item) => arr1.indexOf(item) < 0));

console.log(newArr);
```

Output:

```javascript
[1, 5, 3, 4, 6];
```

### **Explanation**

```javascript
arr2.filter((item) => arr1.indexOf(item) < 0);
```

Checks whether each element of `arr2` exists in `arr1`.

| Element | indexOf result | Included? |
| ------- | -------------- | --------- |
| 4       | -1             | Yes       |
| 5       | 1              | No        |
| 6       | -1             | Yes       |

Filtered result:

```javascript
[4, 6];
```

Then:

```javascript
arr1.concat([4, 6]);
```

Result:

```javascript
[1, 5, 3, 4, 6];
```

**Important:** This approach only removes duplicates from `arr2` that already exist in `arr1`. It does not remove duplicates already present within either input array.

## **5. Recommended approach: Set directly**

You can simplify your first implementation into one line:

```javascript
function mergeUnique(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}

console.log(mergeUnique([1, 2, 3, 4, 5, 6], [3, 4, 5, 7]));
```

Output:

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

Recommended

&#x20;This is the simplest and most readable approach for primitive values.

## **6. Alternative: Without Set**

If an interviewer asks you to implement it without using `Set`:

```javascript
function mergeUnique(arr1, arr2) {
  const result = [];

  for (const item of [...arr1, ...arr2]) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }

  return result;
}

console.log(mergeUnique([1, 2, 3], [2, 3, 4]));
```

Output:

```javascript
[1, 2, 3, 4];
```

**Complexity:**

- Time: O((n + m)²) worst case.
- Space: O(n + m).

This is less efficient because `includes()` searches the result for every element.

## **7. Complexity Comparison**

Let `n` be the length of `arr1` and `m` be the length of `arr2`.

| Approach                   | Time              | Additional space |
| -------------------------- | ----------------- | ---------------- |
| Spread + Set               | O(n + m) expected | O(n + m)         |
| concat + Set               | O(n + m) expected | O(n + m)         |
| concat + filter + indexOf  | O(n × m)          | O(n + m)         |
| Without Set using includes | O((n + m)²)       | O(n + m)         |

## **8. Important Edge Cases**

### **Case 1: Empty arrays**

```javascript
mergeUnique([], [1, 2, 3]);
// [1, 2, 3]
```

### **Case 2: Both arrays contain the same elements**

```javascript
mergeUnique([1, 2], [1, 2]);
// [1, 2]
```

### **Case 3: Duplicate values inside the same array**

```javascript
mergeUnique([1, 1, 2], [2, 2, 3]);
// [1, 2, 3]
```

### **Case 4: NaN values**

```javascript
[...new Set([NaN, NaN, 1])];
// [NaN, 1]
```

`Set` treats `NaN` as equal to `NaN`.

### **Case 5: Objects**

```javascript
const arr1 = [{ id: 1 }, { id: 2 }];
const arr2 = [{ id: 1 }, { id: 3 }];

console.log([...new Set([...arr1, ...arr2])]);
```

This returns four objects because objects are compared by reference, not by their properties.

To remove duplicates based on `id`:

```javascript
function mergeUniqueById(arr1, arr2) {
  return [
    ...new Map([...arr1, ...arr2].map((item) => [item.id, item])).values(),
  ];
}
```

For the example, this returns objects with IDs `1`, `2`, and `3`. When an ID repeats, the last object wins.

## **9. Senior JavaScript Interview Follow-up Questions**

1. Merge two sorted arrays and remove duplicates.
2. Find the intersection of two arrays.
3. Find the difference between two arrays.
4. Find the symmetric difference between two arrays.
5. Merge arrays of objects and remove duplicates based on `id`.
6. Remove duplicates without using `Set`, `includes`, or `indexOf`.
7. Merge multiple arrays and remove duplicates.
8. Preserve the original array order while removing duplicates.
9. Remove duplicates based on multiple object properties.
10. Handle duplicate values based on a custom comparator.

**Key interview takeaway:** Use `Set` for unique primitive values, `Map` for uniqueness based on a key, and a custom comparator when the equality rule is more complex.

# **10 JavaScript Array Interview Problems – Merge, Intersection and Difference**

These problems build on your previous `mergeUnique()` implementation.

First, understand the differences:

| Operation            | Meaning                                             |
| -------------------- | --------------------------------------------------- |
| Merge                | Combine two arrays                                  |
| Union                | Combine and remove duplicates                       |
| Intersection         | Find common elements                                |
| Difference           | Find elements in the first array but not the second |
| Symmetric difference | Find elements present in either array, but not both |

Unless mentioned otherwise, the solutions below:

- Use primitive values.
- Preserve the order of first appearance.
- Do not mutate the input arrays.
- Use `Set` equality (SameValueZero).

## **1. Merge two sorted arrays and remove duplicates**

### **Problem Statement**

Given two sorted arrays, merge them into one sorted array and remove duplicate values.

**Input:**

```javascript
const arr1 = [1, 2, 3, 5, 7];
const arr2 = [2, 3, 4, 6, 7];
```

**Output:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

### **Solution: Two pointers**

```javascript
function mergeSortedUnique(arr1, arr2) {
  let i = 0;
  let j = 0;

  const result = [];

  while (i < arr1.length && j < arr2.length) {
    let value;

    if (arr1[i] < arr2[j]) {
      value = arr1[i++];
    } else if (arr1[i] > arr2[j]) {
      value = arr2[j++];
    } else {
      value = arr1[i];
      i++;
      j++;
    }

    if (result.length === 0 || result[result.length - 1] !== value) {
      result.push(value);
    }
  }

  while (i < arr1.length) {
    const value = arr1[i++];

    if (result.length === 0 || result[result.length - 1] !== value) {
      result.push(value);
    }
  }

  while (j < arr2.length) {
    const value = arr2[j++];

    if (result.length === 0 || result[result.length - 1] !== value) {
      result.push(value);
    }
  }

  return result;
}

console.log(mergeSortedUnique([1, 2, 3, 5, 7], [2, 3, 4, 6, 7]));
```

### **Explanation**

We maintain two pointers:

- `i` points to the current element in `arr1`.
- `j` points to the current element in `arr2`.

At each iteration:

1. Compare both elements.
2. Select the smaller one.
3. If equal, select it once and advance both pointers.
4. Append only if it differs from the previous result.

12352467

Divide · 0 comparisons

The values begin in their original order.

Merge step

8 · even7 · uneven

Shuffle and restart

Give feedback

**Complexity:**

- Time: O(n + m).
- Output space: O(n + m).
- Auxiliary space excluding output: O(1).

**Important:** Both arrays must already be sorted in ascending order.

## **2. Find the intersection of two arrays**

### **Problem Statement**

Find elements that exist in both arrays.

**Input:**

```javascript
const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 5, 6, 7];
```

**Output:**

```javascript
[3, 4, 5];
```

### **Solution: Set**

```javascript
function intersection(arr1, arr2) {
  const set2 = new Set(arr2);
  const result = [];
  const added = new Set();

  for (const value of arr1) {
    if (set2.has(value) && !added.has(value)) {
      result.push(value);
      added.add(value);
    }
  }

  return result;
}

console.log(intersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
```

### **Explanation**

1. Convert the second array into a Set.
2. Iterate over the first array.
3. Check whether each value exists in the second Set.
4. Use another Set to avoid duplicate output values.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(m + u), where `u` is the number of output values.

### **Alternative: Sorted arrays + two pointers**

If both arrays are sorted, we can avoid using a Set.

```javascript
function intersectionSorted(arr1, arr2) {
  let i = 0;
  let j = 0;

  const result = [];

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      i++;
    } else if (arr1[i] > arr2[j]) {
      j++;
    } else {
      const value = arr1[i];

      if (result.length === 0 || result[result.length - 1] !== value) {
        result.push(value);
      }

      while (arr1[i] === value) i++;
      while (arr2[j] === value) j++;
    }
  }

  return result;
}
```

Time: O(n + m), auxiliary space O(1), excluding output.

## **3. Find the difference between two arrays**

### **Problem Statement**

Find elements that exist in the first array but not in the second array.

This is also called the **relative complement** or one-sided difference.

**Input:**

```javascript
const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 6];
```

**Output:**

```javascript
[1, 2, 5];
```

### **Solution: Set + filter**

```javascript
function difference(arr1, arr2) {
  const set2 = new Set(arr2);

  return [...new Set(arr1)].filter((value) => !set2.has(value));
}

console.log(difference([1, 2, 3, 4, 5], [3, 4, 6]));
```

### **Explanation**

- Convert `arr2` into a Set.
- Remove duplicates from `arr1`.
- Keep values that don't exist in `arr2`.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m), including the result.

### **Important distinction**

Difference is directional:

```javascript
difference([1, 2, 3], [2, 3]);
// [1]

difference([2, 3], [1, 2, 3]);
// []
```

## **4. Find the symmetric difference between two arrays**

### **Problem Statement**

Find elements that exist in either array but not in both arrays.

**Input:**

```javascript
const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];
```

**Output:**

```javascript
[1, 2, 5, 6];
```

### **Solution: Set**

```javascript
function symmetricDifference(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);

  return [
    ...[...set1].filter((value) => !set2.has(value)),
    ...[...set2].filter((value) => !set1.has(value)),
  ];
}

console.log(symmetricDifference([1, 2, 3, 4], [3, 4, 5, 6]));
```

### **Explanation**

There are two operations:

1. Find values in `arr1` that don't exist in `arr2`.
2. Find values in `arr2` that don't exist in `arr1`.
3. Combine both results.

**Symmetric difference**

**Array 1**

# **1, 2, 3, 4**

**Array 2**

# **3, 4, 5, 6**

Only in Array 1

**1, 2**

Only in Array 2

**5, 6**

**Result: [1, 2, 5, 6]**

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m).

## **5. Merge arrays of objects and remove duplicates based on&#x20;**`id`

### **Problem Statement**

Merge two arrays of objects and remove duplicates based on the `id` property.

**Input:**

```javascript
const arr1 = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
];

const arr2 = [
  { id: 2, name: "David Updated" },
  { id: 3, name: "Peter" },
];
```

**Output:**

```javascript
[
  { id: 1, name: "John" },
  { id: 2, name: "David Updated" },
  { id: 3, name: "Peter" },
];
```

### **Solution: Map**

```javascript
function mergeObjectsById(arr1, arr2) {
  const map = new Map();

  for (const item of [...arr1, ...arr2]) {
    map.set(item.id, item);
  }

  return [...map.values()];
}

console.log(
  mergeObjectsById(
    [
      { id: 1, name: "John" },
      { id: 2, name: "David" },
    ],
    [
      { id: 2, name: "David Updated" },
      { id: 3, name: "Peter" },
    ],
  ),
);
```

### **Explanation**

```javascript
map.set(item.id, item);
```

- First occurrence of ID `2` inserts the object.
- Second occurrence of ID `2` replaces its value.
- The Map retains the original insertion position of that key.

Therefore, the last object wins, but the first insertion position is preserved.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m).

### **Alternative: Keep the first occurrence**

```javascript
function mergeObjectsById(arr1, arr2) {
  const map = new Map();

  for (const item of [...arr1, ...arr2]) {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  }

  return [...map.values()];
}
```

The important interview question is: **When duplicate IDs exist, should the first or last object win?**

Also, if missing IDs are allowed, validate them explicitly; otherwise, all objects without an ID would share the same `undefined` Map key.

## **6. Remove duplicates without using&#x20;**`Set`**,&#x20;**`includes`**, or&#x20;**`indexOf`

### **Problem Statement**

Remove duplicate values without using built-in membership methods.

**Input:**

```javascript
const arr = [1, 2, 2, 3, 4, 4, 5];
```

**Output:**

```javascript
[1, 2, 3, 4, 5];
```

### **Solution: Nested loops**

```javascript
function removeDuplicates(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    let exists = false;

    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        exists = true;
        break;
      }
    }

    if (!exists) {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
```

### **Explanation**

For every input element:

1. Search the result array manually.
2. If the element already exists, skip it.
3. Otherwise, add it.

**Complexity:**

- Time: O(n²) worst case.
- Space: O(n).

### **Important edge case: NaN**

The comparison:

```javascript
NaN === NaN; // false
```

So the implementation above does not remove duplicate `NaN` values.

To use SameValueZero equality without Set or includes:

```javascript
function sameValueZero(a, b) {
  return a === b || (a !== a && b !== b);
}
```

Replace:

```javascript
if (arr[i] === result[j])
```

with:

```javascript
if (sameValueZero(arr[i], result[j]))
```

Now it also treats `NaN` values as duplicates.

## **7. Merge multiple arrays and remove duplicates**

### **Problem Statement**

Merge any number of arrays and remove duplicate values.

**Input:**

```javascript
const arr1 = [1, 2, 3];
const arr2 = [3, 4, 5];
const arr3 = [5, 6, 7];
```

**Output:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

### **Solution: Rest parameters + Set**

```javascript
function mergeMultipleArrays(...arrays) {
  return [...new Set(arrays.flat())];
}

console.log(mergeMultipleArrays([1, 2, 3], [3, 4, 5], [5, 6, 7]));
```

### **Explanation**

```javascript
...arrays
```

Collects all arguments into an array.

```javascript
arrays.flat();
```

Combines the arrays into one array (flattening one level by default).

```javascript
new Set(...)
```

Removes duplicates.

### **Alternative: Reduce**

```javascript
function mergeMultipleArrays(...arrays) {
  return arrays
    .reduce((result, current) => [...result, ...current], [])
    .filter((value, index, arr) => arr.indexOf(value) === index);
}
```

This alternative is less efficient because `indexOf()` repeatedly searches the merged array.

**Recommended:** Use `Set` for primitive values.

**Complexity:**

- Time: O(N) expected, where N is the total number of elements.
- Space: O(N).

## **8. Preserve the original array order while removing duplicates**

### **Problem Statement**

Remove duplicates without changing the order in which values first appear.

**Input:**

```javascript
const arr = [5, 2, 3, 2, 5, 1, 3];
```

**Output:**

```javascript
[5, 2, 3, 1];
```

### **Solution: Set**

```javascript
function uniqueInOrder(arr) {
  return [...new Set(arr)];
}

console.log(uniqueInOrder([5, 2, 3, 2, 5, 1, 3]));
```

### **Explanation**

JavaScript Sets preserve insertion order.

When a duplicate value is encountered, it is ignored without changing the original position of the first occurrence.

For example:

```plaintext
Input:  5  2  3  2  5  1  3
        ↓  ↓  ↓     ↓  ↓
Output: 5  2  3     1
```

**Complexity:**

- Time: O(n) expected.
- Space: O(n).

### **Alternative: Filter**

```javascript
function uniqueInOrder(arr) {
  return arr.filter((value, index) => arr.indexOf(value) === index);
}
```

This preserves order but has O(n²) worst-case time complexity.

**Important:** `Set` preserves insertion order, not sorted order.

## **9. Remove duplicates based on multiple object properties**

### **Problem Statement**

Remove duplicate objects based on multiple properties, such as `name` and `age`.

**Input:**

```javascript
const users = [
  { name: "John", age: 25 },
  { name: "David", age: 30 },
  { name: "John", age: 25 },
  { name: "John", age: 35 },
];
```

**Output:**

```javascript
[
  { name: "John", age: 25 },
  { name: "David", age: 30 },
  { name: "John", age: 35 },
];
```

### **Solution: Map with composite key**

For string and number fields, JSON serialization can create a convenient composite key.

```javascript
function uniqueByProperties(arr, properties) {
  const map = new Map();

  for (const item of arr) {
    const key = JSON.stringify(properties.map((property) => item[property]));

    if (!map.has(key)) {
      map.set(key, item);
    }
  }

  return [...map.values()];
}

const users = [
  { name: "John", age: 25 },
  { name: "David", age: 30 },
  { name: "John", age: 25 },
  { name: "John", age: 35 },
];

console.log(uniqueByProperties(users, ["name", "age"]));
```

### **Explanation**

For each object:

```javascript
properties.map((property) => item[property]);
```

Creates an array of the selected property values.

For example:

```javascript
["John", 25];
```

Then:

```javascript
JSON.stringify(["John", 25]);
```

Creates a composite key:

```javascript
'["John",25]';
```

The Map stores only the first object for each key.

**Complexity:**

- Expected time: O(n × p × s), where `p` is the number of selected properties and `s` represents serialization cost.
- Space: O(n).

### **Alternative: Without serialization**

```javascript
function uniqueByProperties(arr, properties) {
  const result = [];

  for (const item of arr) {
    const duplicate = result.some((existing) =>
      properties.every((property) =>
        Object.is(existing[property], item[property]),
      ),
    );

    if (!duplicate) {
      result.push(item);
    }
  }

  return result;
}
```

This is more explicit about equality but takes O(n² × p) time in the worst case.

**Important:** JSON serialization is not a universal equality mechanism. Nested objects, `undefined`, special numeric values, and property types can require more careful handling.

## **10. Handle duplicate values based on a custom comparator**

### **Problem Statement**

Remove duplicates using a custom comparison function instead of JavaScript's default equality.

**Input:**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 1, name: "John Updated" },
  { id: 3, name: "Peter" },
];
```

We want to consider objects duplicates when their IDs match.

**Output:**

```javascript
[
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Peter" },
];
```

### **Solution: Custom comparator**

```javascript
function uniqueWithComparator(arr, comparator) {
  const result = [];

  for (const item of arr) {
    const exists = result.some((existing) => comparator(existing, item));

    if (!exists) {
      result.push(item);
    }
  }

  return result;
}

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 1, name: "John Updated" },
  { id: 3, name: "Peter" },
];

const uniqueUsers = uniqueWithComparator(users, (a, b) => a.id === b.id);

console.log(uniqueUsers);
```

### **Explanation**

The comparator decides whether two values are duplicates:

```javascript
(a, b) => a.id === b.id;
```

The function checks every new item against the existing result.

If a matching item exists, it skips the new item.

If no match exists, it adds the item.

### **Another example: Case-insensitive strings**

```javascript
const names = ["John", "JOHN", "David", "david", "Peter"];

const result = uniqueWithComparator(
  names,
  (a, b) => a.toLowerCase() === b.toLowerCase(),
);

console.log(result);
```

Output:

```javascript
["John", "David", "Peter"];
```

**Complexity:**

- Time: O(n² × c), where `c` is the cost of the comparator.
- Space: O(n).

### **Important interview consideration**

This approach keeps the **first occurrence**.

To keep the last occurrence, you can scan from right to left and reverse the result, provided the comparator defines consistent duplicate groups.

## **Final comparison table**

| #   | Problem                      | Recommended technique | Expected time       |
| --- | ---------------------------- | --------------------- | ------------------- |
| 1   | Merge sorted arrays          | Two pointers          | O(n + m)            |
| 2   | Intersection                 | Set                   | O(n + m)            |
| 3   | Difference                   | Set + filter          | O(n + m)            |
| 4   | Symmetric difference         | Two Sets              | O(n + m)            |
| 5   | Objects by ID                | Map                   | O(n + m)            |
| 6   | Without Set/includes/indexOf | Nested loops          | O(n²)               |
| 7   | Multiple arrays              | Rest + Set            | O(N)                |
| 8   | Preserve order               | Set                   | O(n)                |
| 9   | Multiple object properties   | Map / comparator      | Depends on approach |
| 10  | Custom comparator            | some + comparator     | O(n² × c)           |

## **Important senior interview follow-ups**

These are useful extensions of the above problems:

1. Difference between Set difference and multiset difference.
2. Find intersection while preserving duplicate frequencies.
3. Merge sorted arrays in-place with O(1) auxiliary space.
4. Merge objects by ID while choosing the newest version.
5. Implement a reusable `uniqueBy()` utility.
6. Handle circular references when comparing objects.
7. Implement intersection and difference for very large datasets.
8. Explain `Map` versus `Object` for frequency counting.
9. Handle `NaN`, `undefined`, `null`, and sparse arrays.
10. Implement all these operations using generators for lazy processing.

**My recommendation for interview preparation:** Focus especially on problems 1, 2, 5, 6, 9, and 10. They test two-pointer techniques, hash-based lookup, equality semantics, and reusable JavaScript utility design.&#x20;
