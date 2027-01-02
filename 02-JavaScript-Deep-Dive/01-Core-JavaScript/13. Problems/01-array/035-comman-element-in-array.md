# **Common Elements in Two Arrays – JavaScript**

Your two solutions are correct. Both find the elements that exist in both arrays.

## **1. Problem Statement**

Given two arrays, find all elements that are present in both arrays.

## **2. Input**

```javascript
const firstArray = [1, 2, 3, 4, 5, 77, 876, 453];

const secondArray = [1, 2, 45, 4, 231, 453];
```

## **3. Output**

```javascript
[1, 2, 4, 453];
```

## **4. Explanation of your approaches**

### **Approach 1: forEach() + includes()**

```javascript
function findCommonElements(firstArray, secondArray) {
  const commonItems = [];

  firstArray.forEach((currentElement) => {
    if (secondArray.includes(currentElement)) {
      commonItems.push(currentElement);
    }
  });

  return commonItems;
}
```

- `forEach()` iterates over the first array.
- `includes()` checks whether the second array contains the current element.
- Matching elements are pushed into the result.

### **Approach 2: filter() + includes()**

```javascript
function findCommonElements(firstArray, secondArray) {
  return firstArray.filter((currentElement) =>
    secondArray.includes(currentElement),
  );
}
```

This is shorter and more readable.

**Complexity of both approaches:**

- Time: O(n × m)
- Space: O(n) for the result in the worst case.

Here, `n` and `m` are the lengths of the two arrays.

One important difference: both approaches preserve duplicates from `firstArray`.

```javascript
findCommonElements([1, 1, 2, 3], [1, 2]);
// [1, 1, 2]
```

## **5. Optimized approach: Set**

For larger arrays, use a Set to improve lookup performance.

```javascript
function findCommonElements(firstArray, secondArray) {
  const secondArraySet = new Set(secondArray);

  return firstArray.filter((currentElement) =>
    secondArraySet.has(currentElement),
  );
}

console.log(
  findCommonElements(
    [1, 2, 3, 4, 5, 77, 876, 453],
    [1, 2, 45, 4, 231, 453],
  ),
);

// [1, 2, 4, 453]
```

**Complexity:**

- Time: O(n + m) average.
- Space: O(m + n) including the result; O(m) auxiliary space for the Set.

Set uses SameValueZero equality, so it can also match `NaN`.

## **6. Alternative: Find unique common elements**

If duplicates should appear only once in the result:

```javascript
function findUniqueCommonElements(firstArray, secondArray) {
  const secondArraySet = new Set(secondArray);

  return [
    ...new Set(
      firstArray.filter((currentElement) =>
        secondArraySet.has(currentElement),
      ),
    ),
  ];
}

console.log(findUniqueCommonElements([1, 1, 2, 3, 3], [1, 2, 2, 3]));

// [1, 2, 3]
```

## **7. Alternative: Using Map to handle frequency**

If you want to consider how many times each element occurs in both arrays, use a frequency Map.

```javascript
function findCommonElementsWithFrequency(firstArray, secondArray) {
  const elementFrequencyMap = new Map();

  for (const currentNumber of firstArray) {
    elementFrequencyMap.set(
      currentNumber,
      (elementFrequencyMap.get(currentNumber) || 0) + 1,
    );
  }

  const commonItems = [];

  for (const currentNumber of secondArray) {
    const remainingCount = elementFrequencyMap.get(currentNumber) || 0;

    if (remainingCount > 0) {
      commonItems.push(currentNumber);
      elementFrequencyMap.set(currentNumber, remainingCount - 1);
    }
  }

  return commonItems;
}

console.log(
  findCommonElementsWithFrequency([1, 1, 2, 3], [1, 1, 1, 2, 4]),
);

// [1, 1, 2]
```

This returns common elements up to the minimum frequency in the two arrays.

## **8. Interview follow-up questions**

Here are 10 important variations:

1. Find common elements without using `includes()`.
2. Find common elements without using `Set`.
3. Find unique common elements, removing duplicates.
4. Find common elements in three arrays.
5. Find common elements in multiple arrays.
6. Find common elements while preserving the order of the second array.
7. Find common elements in two sorted arrays using two pointers.
8. Find common elements in two unsorted arrays with O(n + m) average time.
9. Find common objects based on their `id` property.
10. Find common elements with frequency, considering duplicate counts.

**Senior interview tip:** Understand the difference between set intersection and multiset intersection:

- Set intersection: each common value appears once.
- Multiset intersection: each common value appears `min(countInFirstArray, countInSecondArray)` times.

`Set` is generally the best choice for unique common elements, while `Map` is useful when duplicate frequencies matter.

# **Common Elements in Arrays – 10 JavaScript Interview Solutions**

We will use these two arrays for the first examples:

```javascript
const firstArray = [1, 2, 3, 4, 5, 2, 453];
const secondArray = [1, 2, 45, 4, 231, 453, 2];
```

Expected common elements:

```javascript
[1, 2, 4, 2, 453];
```

**Important distinction:** Some questions ask for every matching occurrence; others ask for unique values only. The implementation changes depending on that requirement.

## **1. Find common elements without using&#x20;**`includes()`

Use nested loops to compare every element.

```javascript
function findCommonElements(firstArray, secondArray) {
  const commonItems = [];

  for (const firstItem of firstArray) {
    for (const secondItem of secondArray) {
      if (firstItem === secondItem) {
        commonItems.push(firstItem);
        break;
      }
    }
  }

  return commonItems;
}

console.log(findCommonElements(firstArray, secondArray));
// [1, 2, 4, 2, 453]
```

The `break` prevents adding the same `firstArray` occurrence more than once, even if the value appears multiple times in `secondArray`.

**Complexity:**

- Time: O(n × m)
- Auxiliary space: O(1), excluding the result.

## **2. Find common elements without using&#x20;**`Set`

Use an object as a lookup table.

```javascript
function findCommonElements(firstArray, secondArray) {
  const secondArrayLookup = Object.create(null);
  const commonItems = [];

  for (const currentNumber of secondArray) {
    secondArrayLookup[currentNumber] = true;
  }

  for (const currentNumber of firstArray) {
    if (secondArrayLookup[currentNumber]) {
      commonItems.push(currentNumber);
    }
  }

  return commonItems;
}

console.log(findCommonElements(firstArray, secondArray));
// [1, 2, 4, 2, 453]
```

`Object.create(null)` creates an object without a prototype, avoiding inherited property-name collisions.

**Limitation:** Object keys are converted to strings. This approach is intended for primitive values with unambiguous string representations, such as integers. For general values, use a Map.

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(m).

## **3. Find unique common elements, removing duplicates**

Use a Set to track which common values have already been added.

```javascript
function findUniqueCommonElements(firstArray, secondArray) {
  const secondArraySet = new Set(secondArray);
  const seenCommonItems = new Set();
  const uniqueCommonItems = [];

  for (const currentNumber of firstArray) {
    if (
      secondArraySet.has(currentNumber) &&
      !seenCommonItems.has(currentNumber)
    ) {
      uniqueCommonItems.push(currentNumber);
      seenCommonItems.add(currentNumber);
    }
  }

  return uniqueCommonItems;
}

console.log(
  findUniqueCommonElements([1, 2, 2, 3, 4, 4], [2, 3, 3, 4, 5]),
);

// [2, 3, 4]
```

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(n + m), including the result.

## **4. Find common elements in three arrays**

Use two Sets to check membership in the other arrays.

```javascript
function findCommonInThreeArrays(firstArray, secondArray, thirdArray) {
  const secondArraySet = new Set(secondArray);
  const thirdArraySet = new Set(thirdArray);

  const commonItems = [];
  const seenCommonItems = new Set();

  for (const currentNumber of firstArray) {
    if (
      secondArraySet.has(currentNumber) &&
      thirdArraySet.has(currentNumber) &&
      !seenCommonItems.has(currentNumber)
    ) {
      commonItems.push(currentNumber);
      seenCommonItems.add(currentNumber);
    }
  }

  return commonItems;
}

console.log(
  findCommonInThreeArrays([1, 2, 3, 4, 5], [2, 3, 4, 6], [2, 4, 7, 8]),
);

// [2, 4]
```

**Explanation:**

- `2` exists in all three arrays.
- `4` exists in all three arrays.
- Other values are excluded.

**Complexity:**

- Time: O(n + m + p) average.
- Auxiliary space: O(m + p + r), where `r` is the result size.

## **5. Find common elements in multiple arrays**

Use the first array as the starting point, then keep only values found in every subsequent array.

This version returns unique common elements.

```javascript
function findCommonInMultipleArrays(inputArrays) {
  if (inputArrays.length === 0) return [];

  let commonItems = [...new Set(inputArrays[0])];

  for (let arrayIndex = 1; arrayIndex < inputArrays.length; arrayIndex++) {
    const currentArraySet = new Set(inputArrays[arrayIndex]);

    commonItems = commonItems.filter((currentElement) =>
      currentArraySet.has(currentElement),
    );

    if (commonItems.length === 0) break;
  }

  return commonItems;
}

console.log(
  findCommonInMultipleArrays([
    [1, 2, 3, 4, 5],
    [2, 3, 4, 6],
    [2, 4, 7, 8],
    [2, 4, 9],
  ]),
);

// [2, 4]
```

**Explanation:**

```plaintext
Array 1: [1, 2, 3, 4, 5]
Array 2: [2, 3, 4, 6]
         [2, 3, 4]
Array 3: [2, 4, 7, 8]
         [2, 4]
Array 4: [2, 4, 9]
         [2, 4]
```

**Complexity:** Approximately O(total input elements) average, with intermediate Sets and result arrays. More precisely, each filtering pass costs O(size of the current result + size of the next array).

## **6. Find common elements while preserving the order of the second array**

Build a Set from the first array, then iterate over the second array.

```javascript
function findCommonPreservingSecondOrder(firstArray, secondArray) {
  const firstArraySet = new Set(firstArray);

  return secondArray.filter((currentElement) =>
    firstArraySet.has(currentElement),
  );
}

console.log(
  findCommonPreservingSecondOrder([1, 2, 3, 4, 5], [4, 2, 45, 1, 2]),
);

// [4, 2, 1, 2]
```

Notice that the result follows the order of `secondArray`, not `firstArray`.

**If unique values are required:**

```javascript
function findUniqueCommonPreservingSecondOrder(firstArray, secondArray) {
  const firstArraySet = new Set(firstArray);
  const seenCommonItems = new Set();

  return secondArray.filter((currentElement) => {
    if (
      !firstArraySet.has(currentElement) ||
      seenCommonItems.has(currentElement)
    ) {
      return false;
    }

    seenCommonItems.add(currentElement);
    return true;
  });
}

console.log(
  findUniqueCommonPreservingSecondOrder([1, 2, 3, 4, 5], [4, 2, 45, 1, 2]),
);

// [4, 2, 1]
```

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(n), excluding the result.

## **7. Find common elements in two sorted arrays using two pointers**

Because both arrays are sorted, we don't need nested loops or a Set.

**Input:**

```javascript
const firstSortedArray = [1, 2, 2, 3, 4, 6];
const secondSortedArray = [2, 2, 4, 5, 6];
```

**Implementation:**

```javascript
function findCommonInSortedArrays(firstSortedArray, secondSortedArray) {
  let firstIndex = 0;
  let secondIndex = 0;

  const commonItems = [];

  while (
    firstIndex < firstSortedArray.length &&
    secondIndex < secondSortedArray.length
  ) {
    if (firstSortedArray[firstIndex] === secondSortedArray[secondIndex]) {
      commonItems.push(firstSortedArray[firstIndex]);
      firstIndex++;
      secondIndex++;
    } else if (firstSortedArray[firstIndex] < secondSortedArray[secondIndex]) {
      firstIndex++;
    } else {
      secondIndex++;
    }
  }

  return commonItems;
}

console.log(
  findCommonInSortedArrays([1, 2, 2, 3, 4, 6], [2, 2, 4, 5, 6]),
);

// [2, 2, 4, 6]
```

**How it works:**

**Two-pointer walkthrough**

firstSortedArray = [1, 2, 2, 3, 4, 6] · secondSortedArray = [2, 2, 4, 5, 6]

| **firstSortedArray[firstIndex]** | **secondSortedArray[secondIndex]** | **Action**       |
| -------------------------------- | ---------------------------------- | ---------------- |
| 1                                | 2                                  | Move firstIndex  |
| 2                                | 2                                  | Match: add 2     |
| 2                                | 2                                  | Match: add 2     |
| 3                                | 4                                  | Move firstIndex  |
| 4                                | 4                                  | Match: add 4     |
| 6                                | 5                                  | Move secondIndex |
| 6                                | 6                                  | Match: add 6     |

**Result: [2, 2, 4, 6]**

Each pointer only moves forward.

**Complexity:**

- Time: O(n + m).
- Auxiliary space: O(1), excluding the result.

This returns the multiset intersection: each value appears the minimum number of times it occurs in the two arrays.

For unique common elements, skip repeated matches before adding them.

## **8. Find common elements in two unsorted arrays with O(n + m) average time**

Use a Set for efficient membership checking.

```javascript
function findCommonInUnsortedArrays(firstArray, secondArray) {
  const firstArraySet = new Set(firstArray);
  const commonItems = [];

  for (const currentNumber of new Set(secondArray)) {
    if (firstArraySet.has(currentNumber)) {
      commonItems.push(currentNumber);
    }
  }

  return commonItems;
}

console.log(
  findCommonInUnsortedArrays([1, 2, 2, 3, 4], [2, 2, 3, 5, 4]),
);

// [2, 3, 4]
```

This version returns unique common elements in the order of their first occurrence in `secondArray`.

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(n + m), including the result.

This is the same underlying lookup technique as question 2, but unlike question 2, this version uses Set and explicitly removes duplicates.

## **9. Find common objects based on their&#x20;**`id`**&#x20;property**

For objects, two separate objects with identical properties are not equal by reference.

For example:

```javascript
{ id: 1 } === { id: 1 } // false
```

So compare their `id` properties.

```javascript
function findCommonObjectsById(firstObjects, secondObjects) {
  const firstObjectIds = new Set(
    firstObjects.map((currentItem) => currentItem.id),
  );

  return secondObjects.filter((currentItem) =>
    firstObjectIds.has(currentItem.id),
  );
}

const primaryUsers = [
  { id: 1, name: "Amit" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Priya" },
];

const secondaryUsers = [
  { id: 2, name: "Rahul Updated" },
  { id: 3, name: "Priya" },
  { id: 4, name: "John" },
];

console.log(findCommonObjectsById(primaryUsers, secondaryUsers));
```

**Output:**

```javascript
[
  { id: 2, name: "Rahul Updated" },
  { id: 3, name: "Priya" },
];
```

Notice that the returned objects come from `secondObjects`.

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(n), excluding the result.

**Important edge case:** This assumes every object has a valid `id`. If missing IDs should not match each other, explicitly validate them:

```javascript
function findCommonObjectsById(firstObjects, secondObjects) {
  const firstObjectIds = new Set(
    firstObjects
      .filter((currentItem) => currentItem.id != null)
      .map((currentItem) => currentItem.id),
  );

  return secondObjects.filter(
    (currentItem) =>
      currentItem.id != null && firstObjectIds.has(currentItem.id),
  );
}
```

## **10. Find common elements with frequency, considering duplicate counts**

This is called **multiset intersection**.

For every value, the result contains the minimum frequency from both arrays.

**Input:**

```javascript
const firstArray = [1, 1, 1, 2, 2, 3, 4];
const secondArray = [1, 1, 2, 2, 2, 3, 5];
```

**Output:**

```javascript
[1, 1, 2, 2, 3];
```

### **Implementation using Map**

```javascript
function findCommonWithFrequency(firstArray, secondArray) {
  const elementFrequencyMap = new Map();
  const commonItems = [];

  // Count elements in the first array
  for (const currentNumber of firstArray) {
    elementFrequencyMap.set(
      currentNumber,
      (elementFrequencyMap.get(currentNumber) || 0) + 1,
    );
  }

  // Match elements from the second array
  for (const currentNumber of secondArray) {
    const remainingCount = elementFrequencyMap.get(currentNumber) || 0;

    if (remainingCount > 0) {
      commonItems.push(currentNumber);
      elementFrequencyMap.set(currentNumber, remainingCount - 1);
    }
  }

  return commonItems;
}

console.log(
  findCommonWithFrequency([1, 1, 1, 2, 2, 3, 4], [1, 1, 2, 2, 2, 3, 5]),
);

// [1, 1, 2, 2, 3]
```

### **Explanation**

| Element | Frequency in firstArray | Frequency in secondArray | Result frequency |
| ------- | ----------------------- | ------------------------ | ---------------- |
| 1       | 3                       | 2                        | 2                |
| 2       | 2                       | 3                        | 2                |
| 3       | 1                       | 1                        | 1                |
| 4       | 1                       | 0                        | 0                |
| 5       | 0                       | 1                        | 0                |

The result frequency is the minimum of the two frequencies.

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(k), where k is the number of distinct values in `firstArray`, excluding the result.

## **Quick comparison for interviews**

| Requirement                 | Best approach              | Time                          |
| --------------------------- | -------------------------- | ----------------------------- |
| No `includes()`             | Nested loops               | O(n × m)                      |
| No Set                      | Object lookup              | O(n + m) average              |
| Unique common elements      | Set                        | O(n + m) average              |
| Three arrays                | Multiple Sets              | O(n + m + p) average          |
| Multiple arrays             | Iterative Set intersection | Depends on intermediate sizes |
| Preserve second array order | Set + filter               | O(n + m) average              |
| Both arrays sorted          | Two pointers               | O(n + m)                      |
| Unsorted arrays             | Set lookup                 | O(n + m) average              |
| Objects by ID               | Set of IDs                 | O(n + m) average              |
| Match duplicate frequencies | Map                        | O(n + m) average              |

## **Important edge cases to practice**

1. One or both arrays are empty.
2. Arrays contain duplicate values.
3. Arrays contain negative numbers.
4. Arrays contain `NaN`, `undefined`, or `null`.
5. Arrays contain objects with duplicate IDs.
6. Arrays are already sorted.
7. Arrays contain very different sizes.
8. Arrays contain strings and numbers representing the same value, such as `1` and `"1"`.

**Interview takeaway:** Always clarify whether the expected result should preserve duplicates, preserve the order of either input array, or return unique values. These requirements determine the correct implementation.
