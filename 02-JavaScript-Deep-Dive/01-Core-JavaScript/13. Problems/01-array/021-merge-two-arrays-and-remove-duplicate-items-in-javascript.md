# **Merge Two Arrays and Remove Duplicate Items in JavaScript**

Your first two implementations are correct. They merge two arrays and use `Set` to remove duplicate values.

Your third implementation also works for primitive values, but uses a different approach.

Let's understand all three.

## **1. Problem Statement**

Given two arrays, merge them into one array and remove duplicate elements.

**Input:**

```javascript
const firstArray = [1, 2, 3, 4, 5, 6];
const secondArray = [3, 4, 5, 7];
```

**Output:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

## **2. Approach 1: Spread operator + Set**

```javascript
const firstArray = [1, 2, 3, 4, 5, 6];
const secondArray = [3, 4, 5, 7];

const combinedArray = [...firstArray, ...secondArray];

const uniqueMergedArray = [...new Set(combinedArray)];

console.log(uniqueMergedArray);
```

Output:

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

### **Explanation**

**Step 1: Merge arrays**

```javascript
const combinedArray = [...firstArray, ...secondArray];
```

Result:

```javascript
[1, 2, 3, 4, 5, 6, 3, 4, 5, 7];
```

**Step 2: Remove duplicates**

```javascript
new Set(combinedArray);
```

Result:

```javascript
Set(7) {1, 2, 3, 4, 5, 6, 7}
```

**Step 3: Convert Set into an array**

```javascript
[...new Set(combinedArray)];
```

Result:

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

`Set` preserves insertion order and uses SameValueZero equality.

## **3. Approach 2: concat() + Set**

Your second approach does exactly the same thing.

```javascript
const firstArray = [1, 2, 3, 4, 5, 6];
const secondArray = [3, 4, 5, 7];

const combinedArray = firstArray.concat(secondArray);

const uniqueMergedArray = [...new Set(combinedArray)];

console.log(uniqueMergedArray);
```

### **Difference between spread and concat**

| Spread                            | concat                                |
| --------------------------------- | ------------------------------------- |
| `[...firstArray, ...secondArray]` | `firstArray.concat(secondArray)`      |
| Creates a new array               | Creates a new array                   |
| Expands iterable values           | Concatenates arrays and values        |
| Supports multiple iterables       | Supports multiple arguments           |

Both approaches are non-mutating.

## **4. Approach 3: concat() + filter() + indexOf()**

Your third implementation:

```javascript
const firstArray = [1, 5, 3];
const secondArray = [4, 5, 6];

const mergedArray = firstArray.concat(
  secondArray.filter((currentItem) => firstArray.indexOf(currentItem) < 0),
);

console.log(mergedArray);
```

Output:

```javascript
[1, 5, 3, 4, 6];
```

### **Explanation**

```javascript
secondArray.filter((currentItem) => firstArray.indexOf(currentItem) < 0);
```

Checks whether each element of `secondArray` exists in `firstArray`.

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
firstArray.concat([4, 6]);
```

Result:

```javascript
[1, 5, 3, 4, 6];
```

**Important:** This approach only removes duplicates from `secondArray` that already exist in `firstArray`. It does not remove duplicates already present within either input array.

## **5. Recommended approach: Set directly**

You can simplify your first implementation into one line:

```javascript
function mergeUniqueArrays(firstArray, secondArray) {
  return [...new Set([...firstArray, ...secondArray])];
}

console.log(mergeUniqueArrays([1, 2, 3, 4, 5, 6], [3, 4, 5, 7]));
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
function mergeUniqueArrays(firstArray, secondArray) {
  const uniqueItems = [];

  for (const currentItem of [...firstArray, ...secondArray]) {
    if (!uniqueItems.includes(currentItem)) {
      uniqueItems.push(currentItem);
    }
  }

  return uniqueItems;
}

console.log(mergeUniqueArrays([1, 2, 3], [2, 3, 4]));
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

Let `n` be the length of `firstArray` and `m` be the length of `secondArray`.

| Approach                   | Time              | Additional space |
| -------------------------- | ----------------- | ---------------- |
| Spread + Set               | O(n + m) expected | O(n + m)         |
| concat + Set               | O(n + m) expected | O(n + m)         |
| concat + filter + indexOf  | O(n × m)          | O(n + m)         |
| Without Set using includes | O((n + m)²)       | O(n + m)         |

## **8. Important Edge Cases**

### **Case 1: Empty arrays**

```javascript
mergeUniqueArrays([], [1, 2, 3]);
// [1, 2, 3]
```

### **Case 2: Both arrays contain the same elements**

```javascript
mergeUniqueArrays([1, 2], [1, 2]);
// [1, 2]
```

### **Case 3: Duplicate values inside the same array**

```javascript
mergeUniqueArrays([1, 1, 2], [2, 2, 3]);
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
const firstObjects = [{ id: 1 }, { id: 2 }];
const secondObjects = [{ id: 1 }, { id: 3 }];

console.log([...new Set([...firstObjects, ...secondObjects])]);
```

This returns four objects because objects are compared by reference, not by their properties.

To remove duplicates based on `id`:

```javascript
function mergeUniqueById(firstObjects, secondObjects) {
  return [
    ...new Map(
      [...firstObjects, ...secondObjects].map((currentObject) => [
        currentObject.id,
        currentObject,
      ]),
    ).values(),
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

These problems build on your previous `mergeUniqueArrays()` implementation.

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
const firstSortedArray = [1, 2, 3, 5, 7];
const secondSortedArray = [2, 3, 4, 6, 7];
```

**Output:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

### **Solution: Two pointers**

```javascript
function mergeSortedUniqueArrays(firstSortedArray, secondSortedArray) {
  let firstIndex = 0;
  let secondIndex = 0;

  const mergedUniqueValues = [];

  while (
    firstIndex < firstSortedArray.length &&
    secondIndex < secondSortedArray.length
  ) {
    let nextValue;

    if (firstSortedArray[firstIndex] < secondSortedArray[secondIndex]) {
      nextValue = firstSortedArray[firstIndex++];
    } else if (firstSortedArray[firstIndex] > secondSortedArray[secondIndex]) {
      nextValue = secondSortedArray[secondIndex++];
    } else {
      nextValue = firstSortedArray[firstIndex];
      firstIndex++;
      secondIndex++;
    }

    if (
      mergedUniqueValues.length === 0 ||
      mergedUniqueValues[mergedUniqueValues.length - 1] !== nextValue
    ) {
      mergedUniqueValues.push(nextValue);
    }
  }

  while (firstIndex < firstSortedArray.length) {
    const remainingValue = firstSortedArray[firstIndex++];

    if (
      mergedUniqueValues.length === 0 ||
      mergedUniqueValues[mergedUniqueValues.length - 1] !== remainingValue
    ) {
      mergedUniqueValues.push(remainingValue);
    }
  }

  while (secondIndex < secondSortedArray.length) {
    const remainingValue = secondSortedArray[secondIndex++];

    if (
      mergedUniqueValues.length === 0 ||
      mergedUniqueValues[mergedUniqueValues.length - 1] !== remainingValue
    ) {
      mergedUniqueValues.push(remainingValue);
    }
  }

  return mergedUniqueValues;
}

console.log(mergeSortedUniqueArrays([1, 2, 3, 5, 7], [2, 3, 4, 6, 7]));
```

### **Explanation**

We maintain two pointers:

- `firstIndex` points to the current element in `firstSortedArray`.
- `secondIndex` points to the current element in `secondSortedArray`.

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
const firstArray = [1, 2, 3, 4, 5];
const secondArray = [3, 4, 5, 6, 7];
```

**Output:**

```javascript
[3, 4, 5];
```

### **Solution: Set**

```javascript
function findArrayIntersection(firstArray, secondArray) {
  const secondArraySet = new Set(secondArray);
  const commonValues = [];
  const seenCommonValues = new Set();

  for (const currentValue of firstArray) {
    if (secondArraySet.has(currentValue) && !seenCommonValues.has(currentValue)) {
      commonValues.push(currentValue);
      seenCommonValues.add(currentValue);
    }
  }

  return commonValues;
}

console.log(findArrayIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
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
function findSortedArrayIntersection(firstSortedArray, secondSortedArray) {
  let firstIndex = 0;
  let secondIndex = 0;

  const commonValues = [];

  while (
    firstIndex < firstSortedArray.length &&
    secondIndex < secondSortedArray.length
  ) {
    if (firstSortedArray[firstIndex] < secondSortedArray[secondIndex]) {
      firstIndex++;
    } else if (firstSortedArray[firstIndex] > secondSortedArray[secondIndex]) {
      secondIndex++;
    } else {
      const matchedValue = firstSortedArray[firstIndex];

      if (
        commonValues.length === 0 ||
        commonValues[commonValues.length - 1] !== matchedValue
      ) {
        commonValues.push(matchedValue);
      }

      while (firstSortedArray[firstIndex] === matchedValue) firstIndex++;
      while (secondSortedArray[secondIndex] === matchedValue) secondIndex++;
    }
  }

  return commonValues;
}
```

Time: O(n + m), auxiliary space O(1), excluding output.

## **3. Find the difference between two arrays**

### **Problem Statement**

Find elements that exist in the first array but not in the second array.

This is also called the **relative complement** or one-sided difference.

**Input:**

```javascript
const firstArray = [1, 2, 3, 4, 5];
const secondArray = [3, 4, 6];
```

**Output:**

```javascript
[1, 2, 5];
```

### **Solution: Set + filter**

```javascript
function findArrayDifference(firstArray, secondArray) {
  const excludedValues = new Set(secondArray);

  return [...new Set(firstArray)].filter(
    (currentValue) => !excludedValues.has(currentValue),
  );
}

console.log(findArrayDifference([1, 2, 3, 4, 5], [3, 4, 6]));
```

### **Explanation**

- Convert `secondArray` into a Set.
- Remove duplicates from `firstArray`.
- Keep values that don't exist in `secondArray`.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m), including the result.

### **Important distinction**

Difference is directional:

```javascript
findArrayDifference([1, 2, 3], [2, 3]);
// [1]

findArrayDifference([2, 3], [1, 2, 3]);
// []
```

## **4. Find the symmetric difference between two arrays**

### **Problem Statement**

Find elements that exist in either array but not in both arrays.

**Input:**

```javascript
const firstArray = [1, 2, 3, 4];
const secondArray = [3, 4, 5, 6];
```

**Output:**

```javascript
[1, 2, 5, 6];
```

### **Solution: Set**

```javascript
function findSymmetricDifference(firstArray, secondArray) {
  const firstArraySet = new Set(firstArray);
  const secondArraySet = new Set(secondArray);

  return [
    ...[...firstArraySet].filter(
      (currentValue) => !secondArraySet.has(currentValue),
    ),
    ...[...secondArraySet].filter(
      (currentValue) => !firstArraySet.has(currentValue),
    ),
  ];
}

console.log(findSymmetricDifference([1, 2, 3, 4], [3, 4, 5, 6]));
```

### **Explanation**

There are two operations:

1. Find values in `firstArray` that don't exist in `secondArray`.
2. Find values in `secondArray` that don't exist in `firstArray`.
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
const firstObjects = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
];

const secondObjects = [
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
function mergeObjectsById(firstObjects, secondObjects) {
  const objectsById = new Map();

  for (const currentObject of [...firstObjects, ...secondObjects]) {
    objectsById.set(currentObject.id, currentObject);
  }

  return [...objectsById.values()];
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
objectsById.set(currentObject.id, currentObject);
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
function mergeObjectsById(firstObjects, secondObjects) {
  const objectsById = new Map();

  for (const currentObject of [...firstObjects, ...secondObjects]) {
    if (!objectsById.has(currentObject.id)) {
      objectsById.set(currentObject.id, currentObject);
    }
  }

  return [...objectsById.values()];
}
```

The important interview question is: **When duplicate IDs exist, should the first or last object win?**

Also, if missing IDs are allowed, validate them explicitly; otherwise, all objects without an ID would share the same `undefined` Map key.

## **6. Remove duplicates without using&#x20;**`Set`**,&#x20;**`includes`**, or&#x20;**`indexOf`

### **Problem Statement**

Remove duplicate values without using built-in membership methods.

**Input:**

```javascript
const inputValues = [1, 2, 2, 3, 4, 4, 5];
```

**Output:**

```javascript
[1, 2, 3, 4, 5];
```

### **Solution: Nested loops**

```javascript
function removeDuplicatesManually(inputValues) {
  const uniqueValues = [];

  for (let inputIndex = 0; inputIndex < inputValues.length; inputIndex++) {
    let isDuplicate = false;

    for (
      let uniqueIndex = 0;
      uniqueIndex < uniqueValues.length;
      uniqueIndex++
    ) {
      if (inputValues[inputIndex] === uniqueValues[uniqueIndex]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      uniqueValues.push(inputValues[inputIndex]);
    }
  }

  return uniqueValues;
}

console.log(removeDuplicatesManually([1, 2, 2, 3, 4, 4, 5]));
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
function areSameValueZero(firstValue, secondValue) {
  return (
    firstValue === secondValue ||
    (firstValue !== firstValue && secondValue !== secondValue)
  );
}
```

Replace:

```javascript
if (inputValues[inputIndex] === uniqueValues[uniqueIndex])
```

with:

```javascript
if (areSameValueZero(inputValues[inputIndex], uniqueValues[uniqueIndex]))
```

Now it also treats `NaN` values as duplicates.

## **7. Merge multiple arrays and remove duplicates**

### **Problem Statement**

Merge any number of arrays and remove duplicate values.

**Input:**

```javascript
const firstArray = [1, 2, 3];
const secondArray = [3, 4, 5];
const thirdArray = [5, 6, 7];
```

**Output:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

### **Solution: Rest parameters + Set**

```javascript
function mergeMultipleArrays(...inputArrays) {
  return [...new Set(inputArrays.flat())];
}

console.log(mergeMultipleArrays([1, 2, 3], [3, 4, 5], [5, 6, 7]));
```

### **Explanation**

```javascript
...inputArrays
```

Collects all arguments into an array.

```javascript
inputArrays.flat();
```

Combines the arrays into one array (flattening one level by default).

```javascript
new Set(...)
```

Removes duplicates.

### **Alternative: Reduce**

```javascript
function mergeMultipleArrays(...inputArrays) {
  return inputArrays
    .reduce(
      (accumulatedItems, currentArray) => [...accumulatedItems, ...currentArray],
      [],
    )
    .filter(
      (currentValue, currentIndex, combinedArray) =>
        combinedArray.indexOf(currentValue) === currentIndex,
    );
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
const inputValues = [5, 2, 3, 2, 5, 1, 3];
```

**Output:**

```javascript
[5, 2, 3, 1];
```

### **Solution: Set**

```javascript
function getUniqueValuesInOrder(inputValues) {
  return [...new Set(inputValues)];
}

console.log(getUniqueValuesInOrder([5, 2, 3, 2, 5, 1, 3]));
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
function getUniqueValuesInOrder(inputValues) {
  return inputValues.filter(
    (currentValue, currentIndex) =>
      inputValues.indexOf(currentValue) === currentIndex,
  );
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
function getUniqueObjectsByProperties(items, propertyNames) {
  const seenObjectsByKey = new Map();

  for (const currentItem of items) {
    const compositeKey = JSON.stringify(
      propertyNames.map((propertyName) => currentItem[propertyName]),
    );

    if (!seenObjectsByKey.has(compositeKey)) {
      seenObjectsByKey.set(compositeKey, currentItem);
    }
  }

  return [...seenObjectsByKey.values()];
}

const users = [
  { name: "John", age: 25 },
  { name: "David", age: 30 },
  { name: "John", age: 25 },
  { name: "John", age: 35 },
];

console.log(getUniqueObjectsByProperties(users, ["name", "age"]));
```

### **Explanation**

For each object:

```javascript
propertyNames.map((propertyName) => currentItem[propertyName]);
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
function getUniqueObjectsByProperties(items, propertyNames) {
  const uniqueItems = [];

  for (const currentItem of items) {
    const isDuplicate = uniqueItems.some((existingItem) =>
      propertyNames.every((propertyName) =>
        Object.is(existingItem[propertyName], currentItem[propertyName]),
      ),
    );

    if (!isDuplicate) {
      uniqueItems.push(currentItem);
    }
  }

  return uniqueItems;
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
function getUniqueItemsWithComparator(items, areItemsEqual) {
  const uniqueItems = [];

  for (const currentItem of items) {
    const hasMatch = uniqueItems.some((existingItem) =>
      areItemsEqual(existingItem, currentItem),
    );

    if (!hasMatch) {
      uniqueItems.push(currentItem);
    }
  }

  return uniqueItems;
}

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 1, name: "John Updated" },
  { id: 3, name: "Peter" },
];

const uniqueUsers = getUniqueItemsWithComparator(
  users,
  (firstUser, secondUser) => firstUser.id === secondUser.id,
);

console.log(uniqueUsers);
```

### **Explanation**

The comparator decides whether two values are duplicates:

```javascript
(firstUser, secondUser) => firstUser.id === secondUser.id;
```

The function checks every new item against the existing result.

If a matching item exists, it skips the new item.

If no match exists, it adds the item.

### **Another example: Case-insensitive strings**

```javascript
const names = ["John", "JOHN", "David", "david", "Peter"];

const uniqueNames = getUniqueItemsWithComparator(
  names,
  (firstName, secondName) => firstName.toLowerCase() === secondName.toLowerCase(),
);

console.log(uniqueNames);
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
