# **Find Non-Common Elements Between Two Arrays (Array Difference)**

Your code finds elements from `firstArray` that are **not present in&#x20;**`secondArray`.

This operation is called **Array Difference** or **Relative Complement**, not intersection.

## **1. Problem Statement**

Given two arrays, return elements from the first array that do not exist in the second array.

### **Input**

```javascript
const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];
```

### **Output**

```javascript
[1, 3];
```

### **Explanation**

- `1` is not present in `secondArray`.
- `2` is present, so exclude it.
- `3` is not present, so include it.
- `4` is present, so exclude it.

## **2. Approach 1 – Using&#x20;**`filter()`**&#x20;and&#x20;**`indexOf()`

Your first implementation:

```javascript
const nonCommonElements = firstArray.filter(function (currentElement) {
  return this.indexOf(currentElement) < 0;
}, secondArray);

console.log(nonCommonElements); // [1, 3]
```

### **How does the second argument work?**

The second argument of `filter()` is called `thisArg`.

```javascript
array.filter(callback, thisArg);
```

Inside a regular callback function, `this` refers to the supplied `thisArg`.

Therefore:

```javascript
this.indexOf(currentElement);
```

is equivalent to:

```javascript
secondArray.indexOf(currentElement);
```

For every element in `firstArray`, we check whether it exists in `secondArray`.

**Complexity:**

- Time: O(n × m)
- Space: O(k), where `k` is the number of matching output elements.

Here, `n` and `m` are the lengths of the two arrays.

## **3. Approach 2 – Using&#x20;**`filter()`**&#x20;and&#x20;**`includes()`

Your second implementation is simpler:

```javascript
const nonCommonElements = firstArray.filter((currentValue) => {
  return !secondArray.includes(currentValue);
});

console.log(nonCommonElements); // [1, 3]
```

Or:

```javascript
const nonCommonElements = firstArray.filter(
  (currentValue) => !secondArray.includes(currentValue),
);
```

`includes()` returns:

- `true` if the element exists.
- `false` if it does not exist.

The `!` operator reverses the result.

**Complexity:**

- Time: O(n × m)
- Space: O(k)

## **4. Approach 3 – Using&#x20;**`Set`**&#x20;(Optimized)**

For larger arrays, use a `Set` for efficient membership checking.

```javascript
function getArrayDifference(firstArray, secondArray) {
  const excludedValues = new Set(secondArray);

  return firstArray.filter((currentValue) => !excludedValues.has(currentValue));
}

const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];

console.log(getArrayDifference(firstArray, secondArray)); // [1, 3]
```

### **How does it work?**

1. Convert `secondArray` into a Set.
2. Iterate over `firstArray`.
3. Check whether each value exists in the Set.
4. Keep only values that don't exist.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(m + k).

Set membership is expected O(1) on average.

## **5. Difference vs Intersection vs Symmetric Difference**

These three operations are commonly asked in JavaScript interviews.

**Example arrays**

```javascript
const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4, 5, 6];
```

**A. Difference – Elements only in the first array**

```javascript
[1, 3];
```

A − B

**B. Intersection – Elements common to both arrays**

```javascript
[2, 4];
```

A ∩ B

**C. Symmetric difference – Elements present in either array, but not both**

```javascript
[1, 3, 5, 6];
```

(A − B) ∪ (B − A)

### **Implement all three using Set**

```javascript
function getArrayDifference(firstArray, secondArray) {
  const secondArrayValues = new Set(secondArray);

  return firstArray.filter(
    (currentValue) => !secondArrayValues.has(currentValue),
  );
}

function getArrayIntersection(firstArray, secondArray) {
  const secondArrayValues = new Set(secondArray);

  return firstArray.filter((currentValue) =>
    secondArrayValues.has(currentValue),
  );
}

function getSymmetricDifference(firstArray, secondArray) {
  const firstArrayValues = new Set(firstArray);
  const secondArrayValues = new Set(secondArray);

  return [
    ...firstArray.filter((currentValue) => !secondArrayValues.has(currentValue)),
    ...secondArray.filter((currentValue) => !firstArrayValues.has(currentValue)),
  ];
}

const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4, 5, 6];

console.log(getArrayDifference(firstArray, secondArray));
// [1, 3]

console.log(getArrayIntersection(firstArray, secondArray));
// [2, 4]

console.log(getSymmetricDifference(firstArray, secondArray));
// [1, 3, 5, 6]
```

## **6. Important interview edge cases**

### **A. Duplicate elements**

```javascript
const firstArray = [1, 2, 2, 3, 4];
const secondArray = [2, 4];

console.log(getArrayDifference(firstArray, secondArray));
// [1, 3]
```

Notice that duplicates of excluded values are removed because those values exist in `secondArray`.

However:

```javascript
const firstArray = [1, 1, 2, 3];
const secondArray = [2];

console.log(getArrayDifference(firstArray, secondArray));
// [1, 1, 3]
```

Duplicates in the first array are preserved.

### **B. Empty arrays**

```javascript
getArrayDifference([], [1, 2]); // []
getArrayDifference([1, 2], []); // [1, 2]
```

### **C. Objects**

```javascript
const firstObjects = [{ id: 1 }, { id: 2 }];
const secondObjects = [{ id: 1 }];

console.log(getArrayDifference(firstObjects, secondObjects).length); // 2
```

Why?

JavaScript compares objects by reference, not by their contents. The two `{ id: 1 }` objects are different references.

For object comparison by `id`:

```javascript
function getDifferenceById(firstArray, secondArray) {
  const excludedIds = new Set(secondArray.map((currentItem) => currentItem.id));

  return firstArray.filter((currentItem) => !excludedIds.has(currentItem.id));
}

const firstObjects = [{ id: 1 }, { id: 2 }];
const secondObjects = [{ id: 1 }];

console.log(getDifferenceById(firstObjects, secondObjects));
// [{ id: 2 }]
```

## **7. Interview follow-up questions**

1. How would you implement array intersection without using `includes()`?
2. How would you find symmetric difference between two arrays?
3. How would you remove duplicates from the result?
4. How would you compare objects by a specific property?
5. What is the difference between `Set.has()` and `Array.includes()`?
6. Does `Set` preserve insertion order?
7. How does `Set` handle `NaN` and duplicate values?
8. How would you implement difference while preserving duplicate counts (multiset difference)?

**Important distinction:** Your original implementation computes `firstArray − secondArray`, not a symmetric difference. It checks only whether elements of the first array exist in the second array. `<MemoryCite />`

# **JavaScript Array Intersection, Difference & Set – 8 Interview Questions**

Let's solve all eight questions with JavaScript implementations, examples, edge cases, and complexity analysis.

We'll use these arrays:

```javascript
const firstArray = [1, 2, 2, 3, 4];
const secondArray = [2, 2, 4, 5, 6];
```

## **1. How would you implement array intersection without using&#x20;**`includes()`**?**

**Intersection** means finding elements that exist in both arrays.

### **Approach 1 – Using&#x20;**`Set.has()`

```javascript
function getArrayIntersection(firstArray, secondArray) {
  const secondArrayValues = new Set(secondArray);

  return firstArray.filter((currentValue) =>
    secondArrayValues.has(currentValue),
  );
}

console.log(getArrayIntersection([1, 2, 3, 4], [2, 4, 5, 6]));

// [2, 4]
```

Explanation:

1. Convert the second array into a Set.
2. Iterate through the first array.
3. Check whether each element exists in the Set.
4. Keep matching elements.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(m + k), where `k` is the output size.

### **Approach 2 – Using nested loops (without&#x20;**`includes()`**&#x20;or&#x20;**`Set`**)**

```javascript
function getArrayIntersection(firstArray, secondArray) {
  const commonElements = [];

  for (let firstIndex = 0; firstIndex < firstArray.length; firstIndex++) {
    for (
      let secondIndex = 0;
      secondIndex < secondArray.length;
      secondIndex++
    ) {
      if (firstArray[firstIndex] === secondArray[secondIndex]) {
        commonElements.push(firstArray[firstIndex]);
        break;
      }
    }
  }

  return commonElements;
}

console.log(getArrayIntersection([1, 2, 3, 4], [2, 4, 5, 6]));

// [2, 4]
```

**Complexity:**

- Time: O(n × m).
- Space: O(k).

Note: This nested-loop implementation preserves duplicates from `firstArray`. It is not a mathematical set intersection when duplicate values exist.

## **2. How would you find symmetric difference between two arrays?**

Symmetric difference means elements that exist in either array, but not in both.

Mathematically:

\\[ (A-B)\cup(B-A) \\]

Example:

```javascript
const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4, 5, 6];

// Output: [1, 3, 5, 6]
```

### **Approach 1 – Using Set**

```javascript
function getSymmetricDifference(firstArray, secondArray) {
  const firstArrayValues = new Set(firstArray);
  const secondArrayValues = new Set(secondArray);

  const symmetricDiffElements = [];

  for (const currentValue of firstArrayValues) {
    if (!secondArrayValues.has(currentValue)) {
      symmetricDiffElements.push(currentValue);
    }
  }

  for (const currentValue of secondArrayValues) {
    if (!firstArrayValues.has(currentValue)) {
      symmetricDiffElements.push(currentValue);
    }
  }

  return symmetricDiffElements;
}

console.log(getSymmetricDifference([1, 2, 3, 4], [2, 4, 5, 6]));

// [1, 3, 5, 6]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m).

### **Approach 2 – Reusable difference function**

```javascript
function getArrayDifference(firstArray, secondArray) {
  const excludedValues = new Set(secondArray);

  return firstArray.filter((currentValue) => !excludedValues.has(currentValue));
}

function getSymmetricDifference(firstArray, secondArray) {
  return [
    ...getArrayDifference(firstArray, secondArray),
    ...getArrayDifference(secondArray, firstArray),
  ];
}
```

This is easier to maintain because we reuse the difference implementation.

## **3. How would you remove duplicates from the result?**

The simplest approach is using `Set`.

```javascript
function getUniqueIntersection(firstArray, secondArray) {
  const secondArrayValues = new Set(secondArray);

  return [
    ...new Set(
      firstArray.filter((currentValue) => secondArrayValues.has(currentValue)),
    ),
  ];
}

console.log(getUniqueIntersection([1, 2, 2, 3, 4, 4], [2, 2, 4, 5]));

// [2, 4]
```

Another approach is to use a Set while iterating:

```javascript
function getUniqueIntersection(firstArray, secondArray) {
  const secondArrayValues = new Set(secondArray);
  const uniqueCommonElements = new Set();

  for (const currentValue of firstArray) {
    if (secondArrayValues.has(currentValue)) {
      uniqueCommonElements.add(currentValue);
    }
  }

  return [...uniqueCommonElements];
}
```

### **Difference between the two implementations**

| Implementation               | Duplicate handling                   |
| ---------------------------- | ------------------------------------ |
| `filter()` + `Set`           | Removes duplicates after filtering   |
| `uniqueCommonElements` `Set` | Prevents duplicates during insertion |

**Complexity:**

- Time: O(n + m) expected.
- Space: O(m + k).

## **4. How would you compare objects by a specific property?**

JavaScript compares objects by reference, not by their contents.

```javascript
const firstObject = { id: 1 };
const secondObject = { id: 1 };

console.log(firstObject === secondObject); // false
```

Although both objects have the same `id`, they are different objects.

### **Approach – Compare using object ID**

```javascript
function getIntersectionById(firstArray, secondArray) {
  const secondArrayIds = new Set(
    secondArray.map((currentItem) => currentItem.id),
  );

  return firstArray.filter((currentItem) => secondArrayIds.has(currentItem.id));
}

const firstUsers = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];

const secondUsers = [
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];

console.log(getIntersectionById(firstUsers, secondUsers));
```

Output:

```javascript
[
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];
```

### **Make it reusable with a selector**

```javascript
function getIntersectionBy(firstArray, secondArray, getKey) {
  const secondArrayKeys = new Set(secondArray.map(getKey));

  return firstArray.filter((currentItem) =>
    secondArrayKeys.has(getKey(currentItem)),
  );
}

const matchingUsers = getIntersectionBy(
  firstUsers,
  secondUsers,
  (currentUser) => currentUser.id,
);

console.log(matchingUsers);
```

Now we can compare by different properties:

```javascript
// Compare by name.
getIntersectionBy(firstUsers, secondUsers, (currentUser) => currentUser.name);

// Compare by id.
getIntersectionBy(firstUsers, secondUsers, (currentUser) => currentUser.id);
```

**Complexity:**

- Time: O(n + m) expected, assuming the selector takes O(1).
- Space: O(m + k).

## **5. What is the difference between&#x20;**`Set.has()`**&#x20;and&#x20;**`Array.includes()`**?**

Both methods check whether a value exists.

| Feature             | `Set.has()`   | `Array.includes()`        |
| ------------------- | ------------- | ------------------------- |
| Data structure      | Set           | Array                     |
| Lookup              | Expected O(1) | O(n)                      |
| Duplicate values    | Stored once   | Can appear multiple times |
| Insertion order     | Preserved     | Preserved                 |
| Equality comparison | SameValueZero | SameValueZero             |
| Returns             | Boolean       | Boolean                   |

Example:

```javascript
const numbers = [10, 20, 30];
const numberSet = new Set(numbers);

console.log(numbers.includes(20)); // true
console.log(numberSet.has(20)); // true
```

### **When should you use each?**

Use `includes()` when:

- You already have a small array.
- You need a simple membership check.
- You don't need repeated lookups.

Use `Set.has()` when:

- You need many membership checks.
- You want unique values.
- You need efficient average lookup performance.

Important: Creating a Set has an O(n) construction cost. For just one lookup, converting an array into a Set may not be worthwhile.

## **6. Does&#x20;**`Set`**&#x20;preserve insertion order?**

**Yes.** JavaScript Set preserves insertion order when iterating.

```javascript
const numberSet = new Set();

numberSet.add(10);
numberSet.add(20);
numberSet.add(30);

console.log([...numberSet]);
// [10, 20, 30]
```

Adding an existing value does not create another entry:

```javascript
const numberSet = new Set([10, 20, 10, 30, 20]);

console.log([...numberSet]);
// [10, 20, 30]
```

Deleting and adding a value again places it at the end:

```javascript
const numberSet = new Set([10, 20, 30]);

numberSet.delete(20);
numberSet.add(20);

console.log([...numberSet]);
// [10, 30, 20]
```

**Interview takeaway:** Set provides uniqueness while preserving insertion order.

## **7. How does&#x20;**`Set`**&#x20;handle&#x20;**`NaN`**&#x20;and duplicate values?**

Set uses **SameValueZero** equality.

This means:

- `NaN` equals `NaN` for Set membership.
- `+0` and `-0` are treated as equal.
- Primitive values are compared by value.
- Objects are compared by reference.

### **Example 1 – NaN**

```javascript
const valueSet = new Set();

valueSet.add(NaN);
valueSet.add(NaN);

console.log(valueSet.size); // 1
console.log(valueSet.has(NaN)); // true
```

Interestingly:

```javascript
console.log(NaN === NaN); // false
```

But Set considers them equivalent.

### **Example 2 – Duplicate primitive values**

```javascript
const uniqueNumbers = new Set([1, 1, 2, 2, 3]);

console.log([...uniqueNumbers]);
// [1, 2, 3]
```

### **Example 3 – Objects**

```javascript
const firstObject = { id: 1 };
const secondObject = { id: 1 };

const objectSet = new Set([firstObject, secondObject]);

console.log(objectSet.size); // 2
```

Although the objects have identical properties, they are different references.

## **8. How would you implement difference while preserving duplicate counts (multiset difference)?**

This is a particularly interesting interview question.

Normal array difference checks only whether a value exists.

But **multiset difference** considers how many times each value appears.

Consider:

```javascript
const firstArray = [1, 2, 2, 2, 3, 4];
const secondArray = [2, 2, 4];
```

Normal difference:

```javascript
[1, 3];
```

Multiset difference:

```javascript
[1, 2, 3];
```

Why?

| Value | Count in firstArray | Count in secondArray | Remaining |
| ----- | ------------------- | -------------------- | --------- |
| 1     | 1                   | 0                    | 1         |
| 2     | 3                   | 2                    | 1         |
| 3     | 1                   | 0                    | 1         |
| 4     | 1                   | 1                    | 0         |

### **Approach – Using Map frequency counting**

```javascript
function getMultisetDifference(firstArray, secondArray) {
  const secondArrayCounts = new Map();

  // Count occurrences in secondArray.
  for (const currentValue of secondArray) {
    secondArrayCounts.set(
      currentValue,
      (secondArrayCounts.get(currentValue) || 0) + 1,
    );
  }

  const remainingElements = [];

  for (const currentValue of firstArray) {
    const availableCount = secondArrayCounts.get(currentValue) || 0;

    if (availableCount > 0) {
      // Consume one matching occurrence.
      secondArrayCounts.set(currentValue, availableCount - 1);
    } else {
      remainingElements.push(currentValue);
    }
  }

  return remainingElements;
}

console.log(getMultisetDifference([1, 2, 2, 2, 3, 4], [2, 2, 4]));

// [1, 2, 3]
```

### **How does it work?**

Initially, the frequency map contains:

```javascript
Map {
  2 => 2,
  4 => 1
}
```

Then we iterate through `firstArray`.

- `1`: Not present in the map → keep it.
- First `2`: Count is 2 → consume one.
- Second `2`: Count is 1 → consume one.
- Third `2`: Count is 0 → keep it.
- `3`: Not present → keep it.
- `4`: Count is 1 → consume one.

Final result:

```javascript
[1, 2, 3];
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u), where `u` is the number of unique values in `secondArray`, plus output space.

This implementation also works for `NaN` and primitive values because Map uses SameValueZero equality.

# **Final interview revision**

| Concept                   | Best technique        |
| ------------------------- | --------------------- |
| Array intersection        | Set                   |
| Array difference          | Set                   |
| Symmetric difference      | Two Sets              |
| Remove duplicates         | Set                   |
| Compare objects by ID     | Set + selector        |
| Membership checking       | Set.has               |
| Preserve insertion order  | Set                   |
| Handle NaN                | SameValueZero         |
| Preserve duplicate counts | Map frequency counter |

## **Practice challenge**

Try implementing these without looking at the solutions:

1. Find the union of two arrays without duplicates.
2. Find the intersection while preserving the minimum duplicate count.
3. Find the difference of two arrays while preserving duplicate counts.
4. Find symmetric difference while preserving duplicate counts.
5. Implement `getIntersectionBy()` that accepts a custom comparison key.
6. Implement array difference without using `Set`, `Map`, `includes()`, or `indexOf()`.

**Important senior-level distinction:** Set-based operations implement mathematical set semantics (unique values). Map frequency counting implements multiset semantics (duplicate counts matter). Choosing the correct one depends on the actual requirement.&#x20;

# **JavaScript Array Operations – 6 Interview Problems**

These six problems cover both **Set-based operations** and **multiset operations** (where duplicate counts matter).

We'll use these arrays for examples:

```javascript
const firstArray = [1, 2, 2, 2, 3, 4];
const secondArray = [2, 2, 4, 5, 5];
```

## **1. Find the union of two arrays without duplicates**

**Problem statement:** Combine two arrays and return each distinct value only once.

**Input:**

```javascript
[1, 2, 2, 3][(2, 3, 4)];
```

**Output:**

```javascript
[1, 2, 3, 4];
```

### **Approach 1 – Using Set (optimized)**

```javascript
function getArrayUnion(firstArray, secondArray) {
  return [...new Set([...firstArray, ...secondArray])];
}

console.log(getArrayUnion([1, 2, 2, 3], [2, 3, 4]));
// [1, 2, 3, 4]
```

### **Approach 2 – Without Set**

```javascript
function getArrayUnion(firstArray, secondArray) {
  const unionElements = [];

  for (const currentValue of [...firstArray, ...secondArray]) {
    let alreadyExists = false;

    for (const existingElement of unionElements) {
      if (
        Object.is(existingElement, currentValue) ||
        (existingElement === 0 && currentValue === 0)
      ) {
        alreadyExists = true;
        break;
      }
    }

    if (!alreadyExists) {
      unionElements.push(currentValue);
    }
  }

  return unionElements;
}
```

This version uses `Object.is()` for equality, with an extra check to treat `+0` and `-0` as equal, matching Set's SameValueZero behavior.

**Complexity:**

| Approach     | Time              | Space    |
| ------------ | ----------------- | -------- |
| Set          | O(n + m) expected | O(n + m) |
| Nested loops | O((n + m)²)       | O(n + m) |

## **2. Find intersection while preserving the minimum duplicate count**

**Problem statement:** Return common values, preserving duplicates up to the minimum frequency in either array.

**Input:**

```javascript
[1, 2, 2, 2, 3, 4][(2, 2, 4, 5)];
```

**Output:**

```javascript
[2, 2, 4];
```

Why?

| Value | firstArray count | secondArray count | Result count |
| ----- | ---------------- | ----------------- | ------------ |
| 1     | 1                | 0                 | 0            |
| 2     | 3                | 2                 | 2            |
| 3     | 1                | 0                 | 0            |
| 4     | 1                | 1                 | 1            |

### **Optimized approach – Map frequency counter**

```javascript
function getMultisetIntersection(firstArray, secondArray) {
  const secondArrayCounts = new Map();
  const commonElements = [];

  // Count values in secondArray.
  for (const currentValue of secondArray) {
    secondArrayCounts.set(
      currentValue,
      (secondArrayCounts.get(currentValue) || 0) + 1,
    );
  }

  // Consume matching occurrences.
  for (const currentValue of firstArray) {
    const availableCount = secondArrayCounts.get(currentValue) || 0;

    if (availableCount > 0) {
      commonElements.push(currentValue);
      secondArrayCounts.set(currentValue, availableCount - 1);
    }
  }

  return commonElements;
}

console.log(getMultisetIntersection([1, 2, 2, 2, 3, 4], [2, 2, 4, 5]));

// [2, 2, 4]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + k), where `u` is the number of unique values in `secondArray` and `k` is output size.

**Interview point:** Why do we decrement the frequency?

Because every matching element can be consumed only once. This ensures that the result contains no more copies than either input array.

## **3. Find difference while preserving duplicate counts**

**Problem statement:** Remove matching occurrences from `firstArray` according to their frequency in `secondArray`.

This is multiset subtraction:

\\[ count\_{result}(x)=\max(0,count\_{firstArray}(x)-count\_{secondArray}(x)) \\]

**Input:**

```javascript
[1, 2, 2, 2, 3, 4][(2, 2, 4)];
```

**Output:**

```javascript
[1, 2, 3];
```

### **Solution – Map frequency counter**

```javascript
function getMultisetDifference(firstArray, secondArray) {
  const secondArrayCounts = new Map();
  const remainingElements = [];

  // Count occurrences in secondArray.
  for (const currentValue of secondArray) {
    secondArrayCounts.set(
      currentValue,
      (secondArrayCounts.get(currentValue) || 0) + 1,
    );
  }

  for (const currentValue of firstArray) {
    const availableCount = secondArrayCounts.get(currentValue) || 0;

    if (availableCount > 0) {
      // Remove one occurrence.
      secondArrayCounts.set(currentValue, availableCount - 1);
    } else {
      // No matching occurrence remains.
      remainingElements.push(currentValue);
    }
  }

  return remainingElements;
}

console.log(getMultisetDifference([1, 2, 2, 2, 3, 4], [2, 2, 4]));

// [1, 2, 3]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + k).

**Important:** This operation is directional. `getMultisetDifference(firstArray, secondArray)` is not necessarily equal to `getMultisetDifference(secondArray, firstArray)`.

## **4. Find symmetric difference while preserving duplicate counts**

**Problem statement:** Return all values that remain after removing the common occurrences from both arrays.

For each value:

\\[ count\_{result}(x)=|count\_{firstArray}(x)-count\_{secondArray}(x)| \\]

**Input:**

```javascript
[1, 2, 2, 2, 3, 4][(2, 2, 4, 5, 5)];
```

**Output:**

```javascript
[1, 2, 3, 5, 5];
```

Why?

| Value | firstArray count | secondArray count | Result count |
| ----- | ---------------- | ----------------- | ------------ |
| 1     | 1                | 0                 | 1            |
| 2     | 3                | 2                 | 1            |
| 3     | 1                | 0                 | 1            |
| 4     | 1                | 1                 | 0            |
| 5     | 0                | 2                 | 2            |

### **Solution – Map frequency counter**

```javascript
function getMultisetSymmetricDifference(firstArray, secondArray) {
  const secondArrayCounts = new Map();
  const symmetricDiffElements = [];

  // Count secondArray occurrences.
  for (const currentValue of secondArray) {
    secondArrayCounts.set(
      currentValue,
      (secondArrayCounts.get(currentValue) || 0) + 1,
    );
  }

  // Consume matching values from firstArray.
  for (const currentValue of firstArray) {
    const availableCount = secondArrayCounts.get(currentValue) || 0;

    if (availableCount > 0) {
      secondArrayCounts.set(currentValue, availableCount - 1);
    } else {
      symmetricDiffElements.push(currentValue);
    }
  }

  // Remaining values belong to secondArray.
  for (const [currentValue, remainingCount] of secondArrayCounts) {
    for (let copyIndex = 0; copyIndex < remainingCount; copyIndex++) {
      symmetricDiffElements.push(currentValue);
    }
  }

  return symmetricDiffElements;
}

console.log(
  getMultisetSymmetricDifference([1, 2, 2, 2, 3, 4], [2, 2, 4, 5, 5]),
);

// [1, 2, 3, 5, 5]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + k).

Notice that this implementation preserves the order of unmatched elements from `firstArray`, followed by the remaining values from `secondArray`.

## **5. Implement&#x20;**`getIntersectionBy()`**&#x20;with a custom comparison key**

**Problem statement:** Find common objects based on a selected property instead of object reference.

**Input:**

```javascript
const firstUsers = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];

const secondUsers = [
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
  { id: 4, name: "Alex" },
];
```

**Output:** Objects from `firstUsers` whose IDs appear in `secondUsers`.

### **Solution**

```javascript
function getIntersectionBy(firstArray, secondArray, getKey) {
  const secondArrayKeys = new Set(secondArray.map(getKey));

  return firstArray.filter((currentItem) =>
    secondArrayKeys.has(getKey(currentItem)),
  );
}

const matchingUsers = getIntersectionBy(
  firstUsers,
  secondUsers,
  (currentUser) => currentUser.id,
);

console.log(matchingUsers);
```

Output:

```javascript
[
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];
```

### **Reusable examples**

```javascript
// Compare by ID.
getIntersectionBy(firstUsers, secondUsers, (currentUser) => currentUser.id);

// Compare by name.
getIntersectionBy(firstUsers, secondUsers, (currentUser) => currentUser.name);

// Compare by department.
getIntersectionBy(
  firstEmployees,
  secondEmployees,
  (currentEmployee) => currentEmployee.department,
);
```

### **Advanced: Preserve duplicate counts**

If you want object intersection by key while preserving minimum duplicate counts, use a frequency Map:

```javascript
function getIntersectionByMultiset(firstArray, secondArray, getKey) {
  const secondArrayKeyCounts = new Map();
  const matchingItems = [];

  for (const currentItem of secondArray) {
    const itemKey = getKey(currentItem);

    secondArrayKeyCounts.set(
      itemKey,
      (secondArrayKeyCounts.get(itemKey) || 0) + 1,
    );
  }

  for (const currentItem of firstArray) {
    const itemKey = getKey(currentItem);
    const availableCount = secondArrayKeyCounts.get(itemKey) || 0;

    if (availableCount > 0) {
      matchingItems.push(currentItem);
      secondArrayKeyCounts.set(itemKey, availableCount - 1);
    }
  }

  return matchingItems;
}
```

**Complexity:** O(n + m) expected time and O(u + k) space.

## **6. Implement array difference without&#x20;**`Set`**,&#x20;**`Map`**,&#x20;**`includes()`**, or&#x20;**`indexOf()`

**Problem statement:** Find values in `firstArray` that do not exist in `secondArray`, without using built-in membership lookup methods or collection types.

**Input:**

```javascript
[1, 2, 2, 3, 4][(2, 4)];
```

**Output:**

```javascript
[1, 3];
```

### **Approach 1 – Nested loops**

```javascript
function getArrayDifference(firstArray, secondArray) {
  const nonCommonElements = [];

  for (let firstIndex = 0; firstIndex < firstArray.length; firstIndex++) {
    let isPresentInSecondArray = false;

    for (
      let secondIndex = 0;
      secondIndex < secondArray.length;
      secondIndex++
    ) {
      if (firstArray[firstIndex] === secondArray[secondIndex]) {
        isPresentInSecondArray = true;
        break;
      }
    }

    if (!isPresentInSecondArray) {
      nonCommonElements.push(firstArray[firstIndex]);
    }
  }

  return nonCommonElements;
}

console.log(getArrayDifference([1, 2, 2, 3, 4], [2, 4]));

// [1, 3]
```

**Complexity:**

- Time: O(n × m).
- Space: O(k).

### **Approach 2 – Sorting + two pointers**

This approach avoids all the prohibited methods and improves the time complexity.

```javascript
function getSortedMultisetDifference(firstArray, secondArray) {
  const sortedFirst = [...firstArray].sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber,
  );
  const sortedSecond = [...secondArray].sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber,
  );

  const remainingElements = [];

  let firstPointer = 0;
  let secondPointer = 0;

  while (firstPointer < sortedFirst.length) {
    // secondArray is exhausted.
    if (secondPointer >= sortedSecond.length) {
      remainingElements.push(sortedFirst[firstPointer]);
      firstPointer++;
      continue;
    }

    if (sortedFirst[firstPointer] < sortedSecond[secondPointer]) {
      remainingElements.push(sortedFirst[firstPointer]);
      firstPointer++;
    } else if (sortedFirst[firstPointer] > sortedSecond[secondPointer]) {
      secondPointer++;
    } else {
      // Matching occurrence.
      firstPointer++;
      secondPointer++;
    }
  }

  return remainingElements;
}

console.log(getSortedMultisetDifference([1, 2, 2, 2, 3, 4], [2, 2, 4]));

// [1, 2, 3]
```

This second implementation performs **multiset difference**, because each matching occurrence consumes exactly one occurrence from the other array.

**Complexity:**

- Sorting: O(n log n + m log m).
- Two-pointer traversal: O(n + m).
- Auxiliary space: O(n + m) for copied arrays and sorting (implementation-dependent sorting space).

### **Comparison of approaches**

| Approach               | Time                 | Duplicate counts    | Modifies inputs? |
| ---------------------- | -------------------- | ------------------- | ---------------- |
| Nested loops           | O(n × m)             | Normal difference   | No               |
| Sorting + two pointers | O(n log n + m log m) | Multiset difference | No               |

# **Final revision: Which approach should you choose?**

| Requirement                                | Recommended approach   |
| ------------------------------------------ | ---------------------- |
| Union without duplicates                   | Set                    |
| Intersection without duplicates            | Set                    |
| Intersection with duplicate counts         | Map frequency          |
| Difference with duplicate counts           | Map frequency          |
| Symmetric difference with duplicate counts | Map frequency          |
| Compare objects by property                | Set + selector         |
| No collection methods allowed              | Nested loops           |
| No collection methods, better performance  | Sorting + two pointers |

## **Important interview follow-up questions**

Try answering these without looking at the code:

1. Why does a normal Set-based intersection not preserve duplicate counts?
2. Why do we decrement the frequency in multiset intersection?
3. What is the difference between set difference and multiset difference?
4. Can sorting + two pointers work with strings?
5. How would you handle `NaN` consistently in the nested-loop implementation?
6. How would you implement multiset union, where the result contains the maximum frequency of each value?
7. How would you implement these operations for objects using a composite key, such as `user.id + user.department`?

**Key takeaway:** Set is ideal for unique-value operations, Map is ideal for frequency-based operations, and two pointers are useful when sorting is permitted.

# **JavaScript Array Operations – 7 Interview Follow-up Questions**

These questions explore the difference between mathematical sets, multisets, sorting, equality comparisons, and object keys.

## **1. Why does a normal Set-based intersection not preserve duplicate counts?**

A JavaScript `Set` stores only **unique values**. It removes duplicates when values are inserted.

Example:

```javascript
const firstArray = [1, 2, 2, 2, 3];
const secondArray = [2, 2, 4];

const firstArraySet = new Set(firstArray);
const secondArraySet = new Set(secondArray);

console.log([...firstArraySet]);
// [1, 2, 3]

console.log([...secondArraySet]);
// [2, 4]
```

Now perform intersection:

```javascript
function getUniqueIntersection(firstArray, secondArray) {
  const secondArraySet = new Set(secondArray);

  return [...new Set(firstArray)].filter((currentValue) =>
    secondArraySet.has(currentValue),
  );
}

console.log(getUniqueIntersection(firstArray, secondArray));
// [2]
```

But the expected multiset intersection is:

```javascript
[2, 2];
```

Why?

| Array       | Original count of 2 | Set count of 2 |
| ----------- | ------------------- | -------------- |
| firstArray  | 3                   | 1              |
| secondArray | 2                   | 1              |

Set discards frequency information.

**Interview takeaway:**

- Set → uniqueness.
- Map → frequency counting.
- Use Map when duplicate counts matter.

## **2. Why do we decrement the frequency in multiset intersection?**

Because every occurrence in the second array can match only one occurrence in the first array.

Consider:

```javascript
const firstArray = [2, 2, 2, 3];
const secondArray = [2, 2];
```

Initially:

```javascript
Map {
  2 => 2
}
```

When iterating through `firstArray`:

**Frequency tracking**

| **Step** | **Value** | **Frequency** | **Action** |
| -------- | --------- | ------------- | ---------- |
| 1        | 2         | 2             | Add 2      |
| 2        | 2         | 1             | Add 2      |
| 3        | 2         | 0             | Skip 2     |
| 4        | 3         | 0             | Skip 3     |

Final result: [2, 2]

Code:

```javascript
function getMultisetIntersection(firstArray, secondArray) {
  const secondArrayCounts = new Map();
  const commonElements = [];

  for (const currentValue of secondArray) {
    secondArrayCounts.set(
      currentValue,
      (secondArrayCounts.get(currentValue) || 0) + 1,
    );
  }

  for (const currentValue of firstArray) {
    const availableCount = secondArrayCounts.get(currentValue) || 0;

    if (availableCount > 0) {
      commonElements.push(currentValue);
      secondArrayCounts.set(currentValue, availableCount - 1);
    }
  }

  return commonElements;
}
```

Without decrementing, the same occurrence from `secondArray` could incorrectly match multiple occurrences from `firstArray`.

**Complexity:** O(n + m) expected time, O(u + k) space.

## **3. What is the difference between set difference and multiset difference?**

Let's consider:

```javascript
const firstArray = [1, 2, 2, 2, 3];
const secondArray = [2, 2];
```

### **Set difference**

Set difference checks whether a value exists in the other array.

```javascript
function getUniqueSetDifference(firstArray, secondArray) {
  const secondArraySet = new Set(secondArray);

  return [...new Set(firstArray)].filter(
    (currentValue) => !secondArraySet.has(currentValue),
  );
}

console.log(getUniqueSetDifference(firstArray, secondArray));
// [1, 3]
```

All copies of `2` are excluded because `2` exists in the second array.

### **Multiset difference**

Multiset difference subtracts occurrence counts.

```javascript
function getMultisetDifference(firstArray, secondArray) {
  const secondArrayCounts = new Map();
  const remainingElements = [];

  for (const currentValue of secondArray) {
    secondArrayCounts.set(
      currentValue,
      (secondArrayCounts.get(currentValue) || 0) + 1,
    );
  }

  for (const currentValue of firstArray) {
    const availableCount = secondArrayCounts.get(currentValue) || 0;

    if (availableCount > 0) {
      secondArrayCounts.set(currentValue, availableCount - 1);
    } else {
      remainingElements.push(currentValue);
    }
  }

  return remainingElements;
}

console.log(getMultisetDifference(firstArray, secondArray));
// [1, 2, 3]
```

### **Comparison**

| Feature              | Set difference          | Multiset difference        |
| -------------------- | ----------------------- | -------------------------- |
| Duplicate handling   | Ignores duplicates      | Preserves counts           |
| Data structure       | Set                     | Map                        |
| Checks existence     | Yes                     | Yes                        |
| Decrements frequency | No                      | Yes                        |
| Typical use          | Unique tags, categories | Inventory, item quantities |

Mathematically:

Set difference:

\\[ A-B=\\{x\mid x\in A,\ x\notin B\\} \\]

Multiset difference:

\\[ count\_{A-B}(x)=\max(0,count_A(x)-count_B(x)) \\]

## **4. Can sorting + two pointers work with strings?**

**Yes.** Sorting and two pointers work with strings as long as you define a consistent ordering and comparison rule.

For example:

```javascript
const firstStrings = ["apple", "banana", "banana", "orange"];
const secondStrings = ["banana", "orange"];
```

We can calculate multiset difference.

### **Implementation**

```javascript
function getStringMultisetDifference(firstStrings, secondStrings) {
  const sortedFirstStrings = [...firstStrings].sort();
  const sortedSecondStrings = [...secondStrings].sort();

  const remainingStrings = [];

  let firstPointer = 0;
  let secondPointer = 0;

  while (firstPointer < sortedFirstStrings.length) {
    if (secondPointer >= sortedSecondStrings.length) {
      remainingStrings.push(sortedFirstStrings[firstPointer++]);
    } else if (
      sortedFirstStrings[firstPointer] < sortedSecondStrings[secondPointer]
    ) {
      remainingStrings.push(sortedFirstStrings[firstPointer++]);
    } else if (
      sortedFirstStrings[firstPointer] > sortedSecondStrings[secondPointer]
    ) {
      secondPointer++;
    } else {
      firstPointer++;
      secondPointer++;
    }
  }

  return remainingStrings;
}

console.log(
  getStringMultisetDifference(
    ["apple", "banana", "banana", "orange"],
    ["banana", "orange"],
  ),
);

// ["apple", "banana"]
```

### **Case-insensitive comparison**

If you want `"Apple"` and `"apple"` treated as equivalent, normalize the values before comparing.

```javascript
function getNormalizedStringDifference(firstStrings, secondStrings) {
  const sortedFirstNormalized = firstStrings
    .map((currentString) => currentString.toLowerCase())
    .sort();
  const sortedSecondNormalized = secondStrings
    .map((currentString) => currentString.toLowerCase())
    .sort();

  const remainingStrings = [];

  let firstPointer = 0;
  let secondPointer = 0;

  while (firstPointer < sortedFirstNormalized.length) {
    if (secondPointer >= sortedSecondNormalized.length) {
      remainingStrings.push(firstStrings[firstPointer++]);
    } else if (
      sortedFirstNormalized[firstPointer] <
      sortedSecondNormalized[secondPointer]
    ) {
      remainingStrings.push(firstStrings[firstPointer++]);
    } else if (
      sortedFirstNormalized[firstPointer] >
      sortedSecondNormalized[secondPointer]
    ) {
      secondPointer++;
    } else {
      firstPointer++;
      secondPointer++;
    }
  }

  return remainingStrings;
}
```

One important correction: the last implementation mixes normalized arrays with original arrays using the same indices, which can return the wrong original element after sorting. To preserve original values, sort records containing both the normalized key and original value:

```javascript
function getCaseInsensitiveStringDifference(firstStrings, secondStrings) {
  const sortedFirstEntries = firstStrings
    .map((currentString) => ({
      normalizedKey: currentString.toLowerCase(),
      originalValue: currentString,
    }))
    .sort((firstEntry, secondEntry) =>
      firstEntry.normalizedKey.localeCompare(secondEntry.normalizedKey),
    );

  const sortedSecondKeys = secondStrings
    .map((currentString) => currentString.toLowerCase())
    .sort((firstKey, secondKey) => firstKey.localeCompare(secondKey));

  const remainingStrings = [];

  let firstPointer = 0;
  let secondPointer = 0;

  while (firstPointer < sortedFirstEntries.length) {
    if (
      secondPointer >= sortedSecondKeys.length ||
      sortedFirstEntries[firstPointer].normalizedKey <
        sortedSecondKeys[secondPointer]
    ) {
      remainingStrings.push(sortedFirstEntries[firstPointer].originalValue);
      firstPointer++;
    } else if (
      sortedFirstEntries[firstPointer].normalizedKey >
      sortedSecondKeys[secondPointer]
    ) {
      secondPointer++;
    } else {
      firstPointer++;
      secondPointer++;
    }
  }

  return remainingStrings;
}
```

**Complexity:** O(n log n + m log m) time, plus O(n + m) space for copied records and keys.

## **5. How would you handle&#x20;**`NaN`**&#x20;consistently in the nested-loop implementation?**

JavaScript has an interesting behavior:

```javascript
console.log(NaN === NaN);
// false

console.log([NaN].includes(NaN));
// true
```

`includes()` uses SameValueZero equality, while `===` does not consider `NaN` equal to itself.

To match the behavior of Set and includes, use:

```javascript
function isSameValueZero(firstValue, secondValue) {
  return (
    firstValue === secondValue ||
    (firstValue !== firstValue && secondValue !== secondValue)
  );
}
```

Why does `firstValue !== firstValue` work?

Because `NaN` is the only JavaScript value that is not equal to itself.

### **Nested-loop difference**

```javascript
function getArrayDifference(firstArray, secondArray) {
  const nonCommonElements = [];

  for (const firstElement of firstArray) {
    let isMatchFound = false;

    for (const secondElement of secondArray) {
      if (isSameValueZero(firstElement, secondElement)) {
        isMatchFound = true;
        break;
      }
    }

    if (!isMatchFound) {
      nonCommonElements.push(firstElement);
    }
  }

  return nonCommonElements;
}

function isSameValueZero(firstValue, secondValue) {
  return (
    firstValue === secondValue ||
    (firstValue !== firstValue && secondValue !== secondValue)
  );
}

console.log(getArrayDifference([1, NaN, 2, NaN], [NaN]));

// [1, 2]
```

It also handles positive and negative zero consistently:

```javascript
console.log(isSameValueZero(+0, -0));
// true
```

**Interview takeaway:** Use SameValueZero when you want equality behavior consistent with `Set.has()` and `Array.includes()`.

## **6. How would you implement multiset union using maximum frequency?**

This is a useful extension.

**Problem statement:** Return each value with the maximum number of occurrences found in either array.

Mathematically:

\\[ count\_{A\cup B}(x)=\max(count_A(x),count_B(x)) \\]

Input:

```javascript
const firstArray = [1, 2, 2, 2, 3];
const secondArray = [2, 2, 4, 4];
```

Output:

```javascript
[1, 2, 2, 2, 3, 4, 4];
```

Why?

| Value | firstArray count | secondArray count | Union count |
| ----- | ---------------- | ----------------- | ----------- |
| 1     | 1                | 0                 | 1           |
| 2     | 3                | 2                 | 3           |
| 3     | 1                | 0                 | 1           |
| 4     | 0                | 2                 | 2           |

### **Implementation using Map**

```javascript
function getMultisetUnion(firstArray, secondArray) {
  const firstArrayCounts = new Map();
  const unionElements = [];

  // Count occurrences from firstArray.
  for (const currentValue of firstArray) {
    firstArrayCounts.set(
      currentValue,
      (firstArrayCounts.get(currentValue) || 0) + 1,
    );

    unionElements.push(currentValue);
  }

  // Add only occurrences that exceed firstArray's count.
  for (const currentValue of secondArray) {
    const remainingCount = firstArrayCounts.get(currentValue) || 0;

    if (remainingCount > 0) {
      firstArrayCounts.set(currentValue, remainingCount - 1);
    } else {
      unionElements.push(currentValue);
    }
  }

  return unionElements;
}

console.log(getMultisetUnion([1, 2, 2, 2, 3], [2, 2, 4, 4]));

// [1, 2, 2, 2, 3, 4, 4]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + n + m) including output.

Notice that this implementation preserves the order of `firstArray`, then appends only the extra occurrences from `secondArray`.

## **7. How would you implement these operations for objects using a composite key?**

Suppose we have users:

```javascript
const firstUsers = [
  { id: 1, department: "IT", name: "John" },
  { id: 2, department: "HR", name: "David" },
  { id: 3, department: "IT", name: "Mike" },
];

const secondUsers = [
  { id: 1, department: "IT", name: "John" },
  { id: 2, department: "Finance", name: "David" },
  { id: 3, department: "IT", name: "Mike" },
];
```

We want to compare using both:

- `id`
- `department`

For example, these two objects are different because their departments differ:

```javascript
{ id: 2, department: "HR" }
{ id: 2, department: "Finance" }
```

### **Approach 1 – Composite string key**

```javascript
function getCompositeKey(currentUser) {
  return JSON.stringify([currentUser.id, currentUser.department]);
}

function getIntersectionByCompositeKey(firstUsers, secondUsers) {
  const secondUserKeys = new Set(secondUsers.map(getCompositeKey));

  return firstUsers.filter((currentUser) =>
    secondUserKeys.has(getCompositeKey(currentUser)),
  );
}

console.log(getIntersectionByCompositeKey(firstUsers, secondUsers));
```

Output:

```javascript
[
  { id: 1, department: "IT", name: "John" },
  { id: 3, department: "IT", name: "Mike" },
];
```

Using a JSON array for the key avoids simple delimiter-collision problems that can happen with concatenated strings.

### **Approach 2 – Generic reusable function**

```javascript
function getIntersectionBy(firstArray, secondArray, getKey) {
  const secondArrayKeys = new Set(secondArray.map(getKey));

  return firstArray.filter((currentItem) =>
    secondArrayKeys.has(getKey(currentItem)),
  );
}

const matchingUsers = getIntersectionBy(
  firstUsers,
  secondUsers,
  (currentUser) => JSON.stringify([currentUser.id, currentUser.department]),
);

console.log(matchingUsers);
```

### **Approach 3 – Composite key with multiset intersection**

If duplicates matter, use a frequency Map:

```javascript
function getIntersectionByMultiset(firstArray, secondArray, getKey) {
  const secondArrayKeyCounts = new Map();
  const matchingItems = [];

  for (const currentItem of secondArray) {
    const itemKey = getKey(currentItem);

    secondArrayKeyCounts.set(
      itemKey,
      (secondArrayKeyCounts.get(itemKey) || 0) + 1,
    );
  }

  for (const currentItem of firstArray) {
    const itemKey = getKey(currentItem);
    const availableCount = secondArrayKeyCounts.get(itemKey) || 0;

    if (availableCount > 0) {
      matchingItems.push(currentItem);
      secondArrayKeyCounts.set(itemKey, availableCount - 1);
    }
  }

  return matchingItems;
}

const matchingUsers = getIntersectionByMultiset(
  firstUsers,
  secondUsers,
  (currentUser) => JSON.stringify([currentUser.id, currentUser.department]),
);
```

**Complexity:** O(n + m) expected time, O(u + k) space, assuming key generation is O(1).

### **Important object-key considerations**

| Key strategy                       | Consideration                            |
| ---------------------------------- | ---------------------------------------- |
| `user.id`                          | Works for one property                   |
| `JSON.stringify([id, department])` | Good for simple primitive composite keys |
| String concatenation               | Can have delimiter collisions            |
| Nested Maps                        | Useful for structured composite keys     |
| Object reference                   | Does not compare object contents         |

For example, a nested Map avoids constructing a composite string:

```javascript
function getIntersectionByNestedMap(firstUsers, secondUsers) {
  const departmentLookup = new Map();

  for (const currentUser of secondUsers) {
    let userDepartments = departmentLookup.get(currentUser.id);

    if (!userDepartments) {
      userDepartments = new Set();
      departmentLookup.set(currentUser.id, userDepartments);
    }

    userDepartments.add(currentUser.department);
  }

  return firstUsers.filter((currentUser) =>
    departmentLookup.get(currentUser.id)?.has(currentUser.department),
  );
}
```

This approach is useful when composite keys have multiple fields and you want to avoid serialization.

# **Final interview cheat sheet**

**Set vs Map vs Sorting + Two Pointers**

**Set**

Unique values

Membership, union, intersection, ordinary difference.

**Map**

Frequency counts

Multiset intersection, difference, union and symmetric difference.

**Two pointers**

Sorted data

Efficient comparison after sorting, without Set or Map.

## **Test your understanding**

**Mini interview quiz**

0/4 answered

**1. For firstArray = [1,1,1] and secondArray = [1,1], what is multiset intersection?**

[1]

[1,1]

[1,1,1]

**2. What is multiset union count for a value appearing 3 times in A and 5 times in B?**

3

5

8

**3. Which equality rule treats NaN as equal to NaN?**

Strict equality (===)

SameValueZero

Object identity

**4. What is the time complexity of sorting + two-pointer difference?**

O(n × m)

O(n + m)

O(n log n + m log m)

Check answers
