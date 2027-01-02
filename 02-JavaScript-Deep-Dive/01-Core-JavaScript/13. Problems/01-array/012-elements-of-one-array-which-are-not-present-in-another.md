# **Elements of One Array Which Are Not Present in Another Array**

## **1. Problem Statement**

Given two arrays, `firstArray` and `secondArray`, return the elements of `firstArray` that are not present in `secondArray`.

The original arrays should remain unchanged.

## **2. Input**

```javascript
const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];
```

## **3. Output**

```javascript
[1, 3];
```

## **4. Explanation**

- `1` is not present in `secondArray`, so keep it.
- `2` is present in `secondArray`, so remove it.
- `3` is not present in `secondArray`, so keep it.
- `4` is present in `secondArray`, so remove it.

Result: `[1, 3]`.

## **5. Approach 1: Using&#x20;**`filter()`**&#x20;and&#x20;**`indexOf()`

Your first implementation:

```javascript
function getElementsNotPresent(firstArray, secondArray) {
  return firstArray.filter(function (currentValue) {
    return this.indexOf(currentValue) < 0;
  }, secondArray);
}

const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];

console.log(getElementsNotPresent(firstArray, secondArray));
// [1, 3]
```

### **Explanation**

```javascript
firstArray.filter(function (currentValue) {
  return this.indexOf(currentValue) < 0;
}, secondArray);
```

The second argument of `filter()` is `thisArg`.

Here:

```javascript
this === secondArray;
```

Therefore:

```javascript
this.indexOf(currentValue);
```

searches for the current `firstArray` element inside `secondArray`.

| Current value | `secondArray.indexOf(currentValue)` | Condition | Result |
| ------------- | ----------------------------------- | --------- | ------ |
| 1             | -1                                  | true      | Keep   |
| 2             | 0                                   | false     | Remove |
| 3             | -1                                  | true      | Keep   |
| 4             | 1                                   | false     | Remove |

**Complexity:**

- Time: O(n × m).
- Space: O(n) for the resulting array.

## **6. Approach 2: Using&#x20;**`filter()`**&#x20;and&#x20;**`includes()`

Your second implementation:

```javascript
function getElementsNotPresent(firstArray, secondArray) {
  return firstArray.filter((currentValue) => !secondArray.includes(currentValue));
}

const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];

console.log(getElementsNotPresent(firstArray, secondArray));
// [1, 3]
```

### **Explanation**

1. `filter()` iterates through `firstArray`.
2. `includes()` checks whether each value exists in `secondArray`.
3. `!` reverses the result.
4. Only values not found in `secondArray` are retained.

**Complexity:**

- Time: O(n × m).
- Space: O(n) for the result.

### **Difference between the two approaches**

| Feature           | `indexOf()`     | `includes()`  |
| ----------------- | --------------- | ------------- |
| Return value      | Index or -1     | Boolean       |
| Equality          | Strict equality | SameValueZero |
| Finds `NaN`       | No              | Yes           |
| Checks membership | Indirectly      | Directly      |
| Readability       | Less direct     | More readable |

I recommend `includes()` for the simple implementation.

## **7. Approach 3: Optimized using&#x20;**`Set`

For larger arrays, use a Set to improve expected lookup performance.

```javascript
function getElementsNotPresent(firstArray, secondArray) {
  const excludedValuesSet = new Set(secondArray);

  return firstArray.filter((currentValue) => !excludedValuesSet.has(currentValue));
}

const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];

console.log(getElementsNotPresent(firstArray, secondArray));
// [1, 3]
```

### **Explanation**

1. Convert `secondArray` into a Set.
2. Iterate through `firstArray`.
3. Check membership using `Set.has()`.
4. Keep values that are not present.

**Complexity:**

| Operation          | Complexity                 |
| ------------------ | -------------------------- |
| Create Set         | O(m) expected              |
| Filter firstArray  | O(n) expected              |
| Total              | O(n + m) expected          |
| Extra space        | O(n + m), including result |

## **8. Important Edge Cases**

### **Case 1: Empty second array**

```javascript
getElementsNotPresent([1, 2, 3], []);
// [1, 2, 3]
```

### **Case 2: Empty first array**

```javascript
getElementsNotPresent([], [1, 2]);
// []
```

### **Case 3: Duplicate values**

```javascript
getElementsNotPresent([1, 2, 2, 3], [2]);
// [1, 3]
```

All occurrences of `2` are removed.

### **Case 4:&#x20;**`NaN`

```javascript
getElementsNotPresent([1, NaN, 2], [NaN]);
// [1, 2]
```

The Set and `includes()` approaches handle this correctly. The `indexOf()` approach does not find `NaN`.

### **Case 5: Objects**

```javascript
const firstArray = [{ id: 1 }, { id: 2 }];
const secondArray = [{ id: 1 }];

console.log(getElementsNotPresent(firstArray, secondArray));
```

A normal Set compares objects by reference, so the `{ id: 1 }` object in `firstArray` is not considered equal to the different `{ id: 1 }` object in `secondArray`.

To compare by ID:

```javascript
function getElementsNotPresent(firstArray, secondArray) {
  const excludedIds = new Set(secondArray.map((currentItem) => currentItem.id));

  return firstArray.filter((currentItem) => !excludedIds.has(currentItem.id));
}
```

## **9. Alternative approaches and complexity**

| Approach                  | Time              | Extra space     |
| ------------------------- | ----------------- | --------------- |
| `filter()` + `indexOf()`  | O(n × m)          | O(n)            |
| `filter()` + `includes()` | O(n × m)          | O(n)            |
| `filter()` + `Set`        | O(n + m) expected | O(n + m)        |
| Nested loops              | O(n × m)          | O(n) for output |

## **10. Interview Follow-up Questions**

1. How would you return elements present in both arrays (intersection)?
2. How would you return unique elements from both arrays (symmetric difference)?
3. How would you remove duplicate values from the result?
4. How would you compare objects by `id`?
5. How would you implement this without modifying either array?
6. How would you implement it in-place using two pointers?
7. What is the difference between Set difference and multiset difference?
8. How do sparse arrays affect `filter()`, `includes()`, and `indexOf()`?
9. How would you handle case-insensitive string comparison?
10. How would you process very large arrays using generators?

**Interview recommendation:** Use `filter()` + `Set` for the optimized general-purpose primitive-value solution. Use a comparator or key-based lookup when working with objects.

# **Array Difference – 10 Advanced JavaScript Interview Questions**

We will use these two arrays throughout:

```javascript
const firstArray = [1, 2, 3, 4, 5, 2];
const secondArray = [2, 4, 6];
```

Before implementing the solutions, understand these three operations:

| Operation            | Meaning                         | Example        |
| -------------------- | ------------------------------- | -------------- |
| Difference           | In first array, not second      | `[1, 3, 5]`    |
| Intersection         | Present in both                 | `[2, 4]`       |
| Symmetric difference | Present in either, but not both | `[1, 3, 5, 6]` |

## **1. Return elements present in both arrays (intersection)**

**Problem statement:** Return elements from `firstArray` that also exist in `secondArray`.

### **Approach A:&#x20;**`filter()`**&#x20;+&#x20;**`includes()`

```javascript
function getIntersection(firstArray, secondArray) {
  return firstArray.filter((currentValue) => secondArray.includes(currentValue));
}

console.log(getIntersection([1, 2, 3, 4, 5], [2, 4, 6]));

// [2, 4]
```

- Time: O(n × m).
- Space: O(n) for the result.

### **Approach B:&#x20;**`filter()`**&#x20;+&#x20;**`Set`

```javascript
function getIntersection(firstArray, secondArray) {
  const secondArraySet = new Set(secondArray);

  return firstArray.filter((currentValue) => secondArraySet.has(currentValue));
}

console.log(getIntersection([1, 2, 3, 4, 5], [2, 4, 6]));

// [2, 4]
```

- Expected time: O(n + m).
- Space: O(n + m), including the Set and result.

**Important:** If `firstArray` contains duplicates, this approach preserves them.

```javascript
getIntersection([1, 2, 2, 3], [2]);
// [2, 2]
```

## **2. Return unique elements from both arrays (symmetric difference)**

**Problem statement:** Return values that appear in exactly one of the arrays.

Input:

```javascript
const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4, 5, 6];
```

Output:

```javascript
[1, 3, 5, 6];
```

### **Approach: Two Sets**

```javascript
function getSymmetricDifference(firstArray, secondArray) {
  const firstSet = new Set(firstArray);
  const secondSet = new Set(secondArray);

  const symmetricDifferenceValues = [];

  for (const currentValue of firstSet) {
    if (!secondSet.has(currentValue)) {
      symmetricDifferenceValues.push(currentValue);
    }
  }

  for (const currentValue of secondSet) {
    if (!firstSet.has(currentValue)) {
      symmetricDifferenceValues.push(currentValue);
    }
  }

  return symmetricDifferenceValues;
}

console.log(getSymmetricDifference([1, 2, 3, 4], [2, 4, 5, 6]));

// [1, 3, 5, 6]
```

**Explanation:**

1. Create a Set for each array.
2. Add values from the first Set that are missing from the second.
3. Add values from the second Set that are missing from the first.
4. Return the combined result.

**Complexity:**

- Expected time: O(n + m).
- Space: O(n + m).

This implementation removes duplicates because Sets store unique values.

## **3. Remove duplicate values from the result**

Use `Set` to remove duplicate primitive values.

```javascript
function getUniqueDifference(firstArray, secondArray) {
  const excludedValuesSet = new Set(secondArray);

  const filteredValues = firstArray.filter(
    (currentValue) => !excludedValuesSet.has(currentValue),
  );

  return [...new Set(filteredValues)];
}

console.log(getUniqueDifference([1, 2, 2, 3, 3, 4], [2]));

// [1, 3, 4]
```

### **Alternative: Use Set directly**

```javascript
function getUniqueDifference(firstArray, secondArray) {
  const excludedValuesSet = new Set(secondArray);
  const uniqueRemainingValues = new Set();

  for (const currentValue of firstArray) {
    if (!excludedValuesSet.has(currentValue)) {
      uniqueRemainingValues.add(currentValue);
    }
  }

  return [...uniqueRemainingValues];
}
```

**Important:** Set removes duplicate primitive values, but objects are compared by reference.

```javascript
const objectSet = new Set([{ id: 1 }, { id: 1 }]);

console.log(objectSet.size); // 2
```

These are two different object references.

## **4. Compare objects by&#x20;**`id`

When objects have different references but the same ID, compare their IDs instead.

**Input:**

```javascript
const firstArray = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sam" },
  { id: 3, name: "John" },
];

const secondArray = [{ id: 2, name: "Sam" }];
```

**Output:**

```javascript
[
  { id: 1, name: "Alex" },
  { id: 3, name: "John" },
];
```

### **Solution: Set of IDs**

```javascript
function getDifferenceById(firstArray, secondArray) {
  const excludedIds = new Set(secondArray.map((currentItem) => currentItem.id));

  return firstArray.filter((currentItem) => !excludedIds.has(currentItem.id));
}

console.log(getDifferenceById(firstArray, secondArray));
```

### **Intersection by ID**

```javascript
function getIntersectionById(firstArray, secondArray) {
  const secondArrayIds = new Set(
    secondArray.map((currentItem) => currentItem.id),
  );

  return firstArray.filter((currentItem) => secondArrayIds.has(currentItem.id));
}
```

### **Symmetric difference by ID**

```javascript
function getSymmetricDifferenceById(firstArray, secondArray) {
  const firstArrayIds = new Set(
    firstArray.map((currentItem) => currentItem.id),
  );
  const secondArrayIds = new Set(
    secondArray.map((currentItem) => currentItem.id),
  );

  return [
    ...firstArray.filter((currentItem) => !secondArrayIds.has(currentItem.id)),
    ...secondArray.filter((currentItem) => !firstArrayIds.has(currentItem.id)),
  ];
}
```

**Complexity:** Expected O(n + m) time and O(n + m) space.

Note that symmetric difference by ID treats objects with the same ID as equal, even if their other properties differ.

## **5. Implement without modifying either original array**

The `filter()` approach naturally creates a new result array.

```javascript
function getArrayDifference(firstArray, secondArray) {
  const excludedValuesSet = new Set(secondArray);

  return firstArray.filter((currentValue) => !excludedValuesSet.has(currentValue));
}

const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];

const differenceValues = getArrayDifference(firstArray, secondArray);

console.log(differenceValues); // [1, 3]
console.log(firstArray); // [1, 2, 3, 4]
console.log(secondArray); // [2, 4]
```

### **Verify that the inputs are unchanged**

```javascript
const firstArray = [1, 2, 3];
const secondArray = [2];

const firstArrayCopy = [...firstArray];
const secondArrayCopy = [...secondArray];

getArrayDifference(firstArray, secondArray);

console.log(JSON.stringify(firstArray) === JSON.stringify(firstArrayCopy)); // true

console.log(JSON.stringify(secondArray) === JSON.stringify(secondArrayCopy)); // true
```

For nested objects, spreading an array creates only a shallow copy. However, this implementation does not mutate the objects themselves.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m), including lookup and result.

## **6. Implement in-place using two pointers**

**Problem statement:** Remove every value from `firstArray` that exists in `secondArray`, modifying `firstArray` while preserving the order of retained values.

### **Solution**

```javascript
function removeElementsInPlace(firstArray, secondArray) {
  const excludedValuesSet = new Set(secondArray);

  let writeIndex = 0;

  for (let readIndex = 0; readIndex < firstArray.length; readIndex++) {
    if (!excludedValuesSet.has(firstArray[readIndex])) {
      firstArray[writeIndex] = firstArray[readIndex];
      writeIndex++;
    }
  }

  firstArray.length = writeIndex;

  return firstArray;
}

const firstArray = [1, 2, 3, 4, 5];
const secondArray = [2, 4];

console.log(removeElementsInPlace(firstArray, secondArray));
// [1, 3, 5]
```

### **How the pointers work**

- `readIndex`: examines each original element.
- `writeIndex`: tracks the next position for a retained element.
- When a value should be kept, copy it to `firstArray[writeIndex]`.
- Finally, truncate the unused portion.

Example:

| Read value | Action | Write index |
| ---------- | ------ | ----------- |
| 1          | Keep   | 1           |
| 2          | Remove | 1           |
| 3          | Keep   | 2           |
| 4          | Remove | 2           |
| 5          | Keep   | 3           |

Result: `[1, 3, 5]`.

**Complexity:**

- Time: O(n + m) expected.
- Extra space: O(m) for the Set.
- No separate result array.

If absolutely no additional data structure is allowed, replace Set membership with a nested loop. That reduces auxiliary space to O(1), but increases time to O(n × m).

## **7. Difference between Set difference and multiset difference**

This is an important interview distinction.

### **Set difference**

Set difference removes every occurrence of a value if that value exists in the second array.

```javascript
function getSetDifference(firstArray, secondArray) {
  const excludedValuesSet = new Set(secondArray);

  return firstArray.filter((currentValue) => !excludedValuesSet.has(currentValue));
}

console.log(getSetDifference([1, 2, 2, 2, 3], [2]));

// [1, 3]
```

All occurrences of `2` are removed.

### **Multiset difference**

Multiset difference considers duplicate counts.

```javascript
function getMultisetDifference(firstArray, secondArray) {
  const excludedValueCounts = new Map();

  for (const currentValue of secondArray) {
    excludedValueCounts.set(
      currentValue,
      (excludedValueCounts.get(currentValue) ?? 0) + 1,
    );
  }

  const remainingValues = [];

  for (const currentValue of firstArray) {
    const remainingCount = excludedValueCounts.get(currentValue) ?? 0;

    if (remainingCount > 0) {
      excludedValueCounts.set(currentValue, remainingCount - 1);
    } else {
      remainingValues.push(currentValue);
    }
  }

  return remainingValues;
}

console.log(getMultisetDifference([1, 2, 2, 2, 3], [2]));

// [1, 2, 2, 3]
```

### **Comparison**

| Feature                 | Set difference          | Multiset difference                 |
| ----------------------- | ----------------------- | ----------------------------------- |
| Duplicate counts matter | No                      | Yes                                 |
| Data structure          | Set                     | Map                                 |
| Matching value          | Removes all occurrences | Removes specified count             |
| Expected time           | O(n + m)                | O(n + m)                            |
| Typical use             | Unique membership       | Inventory, quantities, transactions |

**Real-world example:**

Suppose an inventory contains five products with ID `101`, and a removal request contains two products with ID `101`.

- Set difference removes all five.
- Multiset difference removes only two.

## **8. How sparse arrays affect&#x20;**`filter()`**,&#x20;**`includes()`**, and&#x20;**`indexOf()`

A sparse array contains empty slots.

```javascript
const sparseArray = [1, , 3];

console.log(sparseArray.length); // 3
console.log(1 in sparseArray); // false
```

An empty slot is not the same as an explicit `undefined`.

### **Compare the methods**

```javascript
const sparseArray = [1, , 3];

console.log(sparseArray.filter(() => true));
// [1, 3]

console.log(sparseArray.includes(undefined));
// true

console.log(sparseArray.indexOf(undefined));
// -1
```

| Method       | Hole behavior               |
| ------------ | --------------------------- |
| `filter()`   | Skips holes                 |
| `includes()` | Treats holes as `undefined` |
| `indexOf()`  | Skips holes                 |

### **Why?**

`filter()` and `indexOf()` check whether an index exists before processing it.

`includes()` reads the value at each index, so a missing slot is observed as `undefined`.

### **Interview edge case**

```javascript
const firstSparseArray = [1, , 3];
const secondArray = [undefined];

console.log(
  firstSparseArray.filter((currentValue) => !secondArray.includes(currentValue)),
);

// [1, 3]
```

The hole is skipped by `filter()`.

**Important:** `filter()` also considers inherited indexed properties. It skips a hole only when no property exists at that index, including on the prototype chain.

## **9. Handle case-insensitive string comparison**

JavaScript string comparisons are case-sensitive.

```javascript
console.log("Apple" === "apple");
// false
```

To compare strings without considering case, normalize them first.

### **Approach A:&#x20;**`toLowerCase()`**&#x20;+ Set**

```javascript
function getCaseInsensitiveDifference(sourceStrings, excludedStrings) {
  const normalizedExcludedStrings = new Set(
    excludedStrings.map((currentString) => currentString.toLowerCase()),
  );

  return sourceStrings.filter(
    (currentString) =>
      !normalizedExcludedStrings.has(currentString.toLowerCase()),
  );
}

const sourceStrings = ["Apple", "Banana", "Orange"];
const excludedStrings = ["apple", "ORANGE"];

console.log(getCaseInsensitiveDifference(sourceStrings, excludedStrings));

// ["Banana"]
```

This preserves the original casing of retained values.

### **Approach B:&#x20;**`localeCompare()`

```javascript
function getCaseInsensitiveDifference(sourceStrings, excludedStrings) {
  return sourceStrings.filter(
    (currentString) =>
      !excludedStrings.some(
        (excludedString) =>
          currentString.localeCompare(excludedString, undefined, {
            sensitivity: "accent",
          }) === 0,
      ),
  );
}
```

Here:

- Case differences are ignored.
- Accent differences are preserved.

For example, `"café"` and `"cafe"` are not considered equal.

**Complexity:**

- Set approach: O(n + m) expected, plus normalization costs.
- `localeCompare()` approach: O(n × m) comparisons.

**Interview consideration:** For international text, case normalization can be more complicated than calling `toLowerCase()`. Use locale-aware comparison when language-specific collation matters.

## **10. Process very large arrays using generators**

When the result is large, creating a complete result array may consume unnecessary memory.

A generator produces values one at a time using `yield`.

### **Implementation**

```javascript
function* createDifferenceGenerator(firstArray, secondArray) {
  const excludedValuesSet = new Set(secondArray);

  for (const currentValue of firstArray) {
    if (!excludedValuesSet.has(currentValue)) {
      yield currentValue;
    }
  }
}
```

### **Usage**

```javascript
const firstArray = [1, 2, 3, 4, 5, 6];
const secondArray = [2, 4];

const differenceIterator = createDifferenceGenerator(firstArray, secondArray);

console.log([...differenceIterator]);
// [1, 3, 5, 6]
```

### **Process values one at a time**

```javascript
const differenceIterator = createDifferenceGenerator(
  [1, 2, 3, 4, 5, 6],
  [2, 4],
);

for (const currentValue of differenceIterator) {
  console.log(currentValue);
}
```

Output:

```plaintext
1
3
5
6
```

### **Stop processing early**

```javascript
const differenceIterator = createDifferenceGenerator(
  [1, 2, 3, 4, 5, 6],
  [2, 4],
);

for (const currentValue of differenceIterator) {
  console.log(currentValue);

  if (currentValue === 3) {
    break;
  }
}
```

Output:

```plaintext
1
3
```

The generator stops when the consumer stops requesting values.

### **Support generic iterables**

We can make the function work with arrays, Sets, and other iterables:

```javascript
function* createDifferenceGenerator(sourceIterable, excludedIterable) {
  const excludedValuesSet = new Set(excludedIterable);

  for (const currentValue of sourceIterable) {
    if (!excludedValuesSet.has(currentValue)) {
      yield currentValue;
    }
  }
}
```

Example:

```javascript
const sourceIterable = new Set([1, 2, 3, 4, 5]);
const excludedIterable = new Set([2, 4]);

console.log([...createDifferenceGenerator(sourceIterable, excludedIterable)]);

// [1, 3, 5]
```

### **Complexity**

| Resource            | Complexity        |
| ------------------- | ----------------- |
| Time                | O(n + m) expected |
| Lookup memory       | O(m)              |
| Result array memory | O(1) additional   |
| Output              | Lazy              |

The generator avoids allocating a complete result array, but it still stores `secondArray` in a Set.

**Important for extremely large datasets:** If both inputs cannot fit in memory, a generator alone is insufficient. You need a streaming or external-storage strategy, such as database indexing, partitioned processing, or external sorting. Exact membership requires access to an exact lookup structure.

## **Final interview revision**

| Question                    | Best approach                          |
| --------------------------- | -------------------------------------- |
| Intersection                | `filter()` + `Set`                     |
| Symmetric difference        | Two Sets                               |
| Unique result               | `Set`                                  |
| Object comparison           | Set of IDs                             |
| Preserve original arrays    | `filter()`                             |
| In-place removal            | Two pointers                           |
| Duplicate counts            | Map frequency counter                  |
| Sparse arrays               | Understand property-existence behavior |
| Case-insensitive comparison | Normalize + Set                        |
| Large datasets              | Generator / streaming                  |

**Key concepts to remember:**

1. `Set` uses SameValueZero equality.
2. `Map` is useful for tracking duplicate frequencies.
3. `filter()` preserves the order of retained elements.
4. Two pointers enable in-place compaction.
5. Generators provide lazy output, reducing result-memory requirements.
6. Object comparison requires an explicit equality rule.
