# **JavaScript&#x20;**`removeValues()`**&#x20;– Remove Elements From One Array Using Another**

## **1. Problem statement**

Given two arrays, remove every occurrence of values from `excludedValues` in `sourceArray`.

Return the remaining elements.

### **Input**

```javascript
const sourceArray = [1, 2, 3, 4, 5];
const excludedValues = [3, 4, 6];
```

### **Output**

```javascript
[1, 2, 5];
```

### **Explanation**

- `3` exists in `excludedValues`, so remove it from `sourceArray`.
- `4` exists in `excludedValues`, so remove it from `sourceArray`.
- `6` does not exist in `sourceArray`.
- Remaining elements are `[1, 2, 5]`.

## **2. Explanation of your implementation**

```javascript
export const removeValues = (sourceArray, excludedValues) => {
  for (let excludedIndex = 0; excludedIndex < excludedValues.length; excludedIndex++) {
    let matchIndex = sourceArray.indexOf(excludedValues[excludedIndex]);

    while (matchIndex !== -1) {
      sourceArray.splice(matchIndex, 1);
      matchIndex = sourceArray.indexOf(excludedValues[excludedIndex]);
    }
  }

  return sourceArray;
};
```

**How it works:**

1. Loop through every element of `excludedValues`.
2. Use `indexOf()` to find that element in `sourceArray`.
3. If found, remove it using `splice()`.
4. Search again because duplicate values may exist.
5. Continue until no occurrence remains.
6. Return the modified `sourceArray`.

### **Step-by-step execution**

Initial arrays:

```javascript
sourceArray = [1, 2, 3, 4, 5];
excludedValues = [3, 4, 6];
```

| Iteration | Value | Operation      | Updated `sourceArray` |
| --------- | ----- | -------------- | --------------------- |
| 1         | 3     | Remove index 2 | `[1, 2, 4, 5]`        |
| 2         | 4     | Remove index 2 | `[1, 2, 5]`           |
| 3         | 6     | Not found      | `[1, 2, 5]`           |

Final result:

```javascript
[1, 2, 5];
```

**Important:** Your implementation modifies the original `sourceArray` array.

## **3. Alternative approaches**

### **Approach 1: Using&#x20;**`filter()`**&#x20;and&#x20;**`includes()`**&#x20;– Simple solution**

```javascript
function removeValues(sourceArray, excludedValues) {
  return sourceArray.filter((currentValue) => !excludedValues.includes(currentValue));
}

const sourceArray = [1, 2, 3, 4, 5];
const excludedValues = [3, 4, 6];

console.log(removeValues(sourceArray, excludedValues));
// [1, 2, 5]
```

Advantages:

- Simple and readable.
- Does not mutate the original array.
- Removes all occurrences of matching values.

Complexity:

- Time: O(n × m)
- Space: O(n), for the returned array.

Here, `n` is `sourceArray.length` and `m` is `excludedValues.length`.

### **Approach 2: Using&#x20;**`Set`**&#x20;– Optimized solution**

```javascript
function removeValues(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  return sourceArray.filter((currentValue) => !excludedValueSet.has(currentValue));
}
```

Example:

```javascript
const sourceArray = [1, 2, 3, 4, 5, 3, 3];
const excludedValues = [3, 4, 6];

console.log(removeValues(sourceArray, excludedValues));
// [1, 2, 5]
```

Advantages:

- Fast membership checking.
- Removes all occurrences.
- Does not mutate the original array.
- Handles `NaN` correctly.

Complexity:

- Set construction: O(m) expected.
- Filtering: O(n) expected.
- Total: **O(n + m)** expected.
- Space: O(n + m), including the Set and output.

Recommended

&#x20;Use this approach for large arrays when you need efficient membership checks.

### **Approach 3: Using nested loops without built-in membership methods**

```javascript
function removeValues(sourceArray, excludedValues) {
  const remainingValues = [];

  for (let sourceIndex = 0; sourceIndex < sourceArray.length; sourceIndex++) {
    let shouldRemove = false;

    for (let excludedIndex = 0; excludedIndex < excludedValues.length; excludedIndex++) {
      if (sourceArray[sourceIndex] === excludedValues[excludedIndex]) {
        shouldRemove = true;
        break;
      }
    }

    if (!shouldRemove) {
      remainingValues.push(sourceArray[sourceIndex]);
    }
  }

  return remainingValues;
}
```

Complexity:

- Time: O(n × m)
- Space: O(n)

This is useful when an interviewer asks you to solve the problem without `filter()`, `includes()`, `indexOf()`, or `Set`.

## **4. Important edge cases**

| Input                | Output                    |
| -------------------- | ------------------------- |
| `[1,2,3]`, `[2]`     | `[1,3]`                   |
| `[1,2,2,3]`, `[2]`   | `[1,3]`                   |
| `[1,2,3]`, `[]`      | `[1,2,3]`                 |
| `[]`, `[1,2]`        | `[]`                      |
| `[1,2,3]`, `[4,5]`   | `[1,2,3]`                 |
| `[NaN,1,2]`, `[NaN]` | `[1,2]` with Set approach |

### **Important: Duplicate behavior**

Consider:

```javascript
const sourceArray = [1, 2, 2, 2, 3];
const excludedValues = [2];

console.log(removeValues(sourceArray, excludedValues));
// [1, 3]
```

All occurrences of `2` are removed, not just the first occurrence.

### **Important: Object comparison**

```javascript
const sourceObjects = [{ id: 1 }, { id: 2 }, { id: 3 }];

const excludedObjects = [{ id: 2 }];

console.log(sourceObjects.filter((currentObject) => !excludedObjects.includes(currentObject)));
```

This does not remove `{ id: 2 }` because objects are compared by reference.

To remove objects based on their IDs:

```javascript
function removeObjectsById(sourceObjects, excludedObjects) {
  const excludedIds = new Set(excludedObjects.map((excludedObject) => excludedObject.id));

  return sourceObjects.filter((currentObject) => !excludedIds.has(currentObject.id));
}
```

## **5. Interview follow-up questions**

1. How would you implement `removeValues()` without modifying the original array?
2. How would you implement it using `Set` with O(n + m) expected time?
3. How would you remove only one occurrence instead of all duplicates?
4. How would you remove objects based on their `id`?
5. What happens when the arrays contain `NaN`?
6. What is the difference between `indexOf()` and `includes()` when comparing `NaN`?
7. How would you implement this using a `Map` to preserve duplicate counts?
8. How would you remove values in-place using a two-pointer technique?
9. What happens when `sourceArray` contains sparse array holes?
10. How would you implement multiset difference, where duplicate counts matter?

**Key distinction:** Your original implementation mutates `sourceArray` and repeatedly searches it. The Set-based solution avoids repeated linear searches and preserves the original input.

# `removeValues()`**&#x20;– 10 Advanced JavaScript Interview Follow-ups**

## **1. Implement&#x20;**`removeValues()`**&#x20;without modifying the original array**

**Approach:&#x20;**`filter()`**&#x20;+&#x20;**`includes()`

```javascript
function removeValues(sourceArray, excludedValues) {
  return sourceArray.filter((currentValue) => !excludedValues.includes(currentValue));
}

const sourceArray = [1, 2, 3, 4, 5];
const excludedValues = [3, 4, 6];

const remainingValues = removeValues(sourceArray, excludedValues);

console.log(remainingValues); // [1, 2, 5]
console.log(sourceArray); // [1, 2, 3, 4, 5]
```

**Explanation:**

- `filter()` creates a new array.
- `includes()` checks whether each value exists in `excludedValues`.
- `!` keeps only values that should not be removed.

**Complexity:**

- Time: O(n × m)
- Space: O(n) for the result.

## **2. Implement using&#x20;**`Set`**&#x20;with O(n + m) expected time**

**Optimized approach:**

```javascript
function removeValues(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  return sourceArray.filter((currentValue) => !excludedValueSet.has(currentValue));
}

console.log(removeValues([1, 2, 3, 4, 5, 3], [3, 4]));

// [1, 2, 5]
```

**Explanation:**

1. Create a Set from `excludedValues`.
2. Set membership checking is expected O(1).
3. Iterate through `sourceArray` once.
4. Keep values that are not in the Set.

**Complexity:**

| Operation          | Complexity        |
| ------------------ | ----------------- |
| Create Set         | O(m) expected     |
| Filter sourceArray | O(n) expected     |
| Total              | O(n + m) expected |
| Extra space        | O(n + m)          |

`Set` uses SameValueZero equality, so it correctly recognizes `NaN` as equal to `NaN`.

## **3. Remove only one occurrence instead of all duplicates**

Suppose:

```javascript
const sourceArray = [1, 2, 2, 2, 3];
const excludedValues = [2];
```

Expected output:

```javascript
[1, 2, 2, 3];
```

Only the first matching occurrence is removed.

**Solution:**

```javascript
function removeOneOccurrence(sourceArray, excludedValues) {
  const remainingValues = [...sourceArray];

  for (const targetValue of excludedValues) {
    const matchIndex = remainingValues.indexOf(targetValue);

    if (matchIndex !== -1) {
      remainingValues.splice(matchIndex, 1);
    }
  }

  return remainingValues;
}

console.log(removeOneOccurrence([1, 2, 2, 2, 3], [2]));

// [1, 2, 2, 3]
```

**Important:** This removes at most one occurrence for each element in `excludedValues`.

For example:

```javascript
removeOneOccurrence([2, 2, 2], [2, 2]);
// [2]
```

**Complexity:** O(n × m) in the worst case because searching and splicing can both take linear time.

## **4. Remove objects based on their&#x20;**`id`

Suppose objects should be compared by `id`, not by reference.

**Input:**

```javascript
const sourceItems = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Orange" },
];

const excludedItems = [{ id: 2, name: "Banana" }];
```

**Solution:**

```javascript
function removeObjectsById(sourceItems, excludedItems) {
  const excludedIds = new Set(excludedItems.map((excludedItem) => excludedItem.id));

  return sourceItems.filter((currentItem) => !excludedIds.has(currentItem.id));
}

console.log(removeObjectsById(sourceItems, excludedItems));
```

**Output:**

```javascript
[
  { id: 1, name: "Apple" },
  { id: 3, name: "Orange" },
];
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m), including the result and Set.

**Interview consideration:** Decide how to handle `null`, missing IDs, and duplicate IDs. The implementation above treats a missing `id` as `undefined`, so objects without IDs can also be removed if `excludedItems` contains an object without an ID.

## **5. What happens when arrays contain&#x20;**`NaN`**?**

Consider:

```javascript
const sourceArray = [1, NaN, 2, NaN, 3];
const excludedValues = [NaN];
```

Using `indexOf()`:

```javascript
console.log(sourceArray.indexOf(NaN));
// -1
```

Using `includes()`:

```javascript
console.log(sourceArray.includes(NaN));
// true
```

Using `Set`:

```javascript
const excludedValueSet = new Set(excludedValues);

console.log(excludedValueSet.has(NaN));
// true
```

**Why?**

JavaScript uses different equality algorithms:

- `indexOf()` uses strict equality (`===`).
- `includes()` uses SameValueZero.
- `Set` also uses SameValueZero.

Therefore, `NaN` matches itself with `includes()` and `Set`, but not with `indexOf()`.

A Set-based implementation correctly removes all `NaN` values:

```javascript
function removeValues(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  return sourceArray.filter((currentValue) => !excludedValueSet.has(currentValue));
}

console.log(removeValues([1, NaN, 2, NaN, 3], [NaN]));

// [1, 2, 3]
```

## **6. Difference between&#x20;**`indexOf()`**&#x20;and&#x20;**`includes()`**&#x20;when comparing&#x20;**`NaN`

| Feature              | `indexOf()`     | `includes()`                |
| -------------------- | --------------- | --------------------------- |
| Equality algorithm   | Strict equality | SameValueZero               |
| Finds `NaN`          | No              | Yes                         |
| Returns              | Index or `-1`   | Boolean                     |
| Supports `fromIndex` | Yes             | Yes                         |
| Sparse holes         | Skips holes     | Treats holes as `undefined` |

Example:

```javascript
const numbersWithNaN = [1, NaN, 3];

console.log(numbersWithNaN.indexOf(NaN)); // -1
console.log(numbersWithNaN.includes(NaN)); // true
```

Sparse-array example:

```javascript
const sparseNumbers = [1, , 3];

console.log(sparseNumbers.indexOf(undefined)); // -1
console.log(sparseNumbers.includes(undefined)); // true
```

`includes()` reads the missing index as `undefined`, whereas `indexOf()` checks whether the index exists before comparing.

## **7. Use&#x20;**`Map`**&#x20;to preserve duplicate counts**

This approach is useful when you want to remove only as many occurrences as appear in `excludedValues`.

**Input:**

```javascript
const sourceArray = [1, 2, 2, 2, 3, 4];
const excludedValues = [2, 2, 4];
```

**Expected output:**

```javascript
[1, 2, 3];
```

There are three occurrences of `2` in `sourceArray`, but only two in `excludedValues`. Therefore, one `2` remains.

**Solution:**

```javascript
function removeValuesWithCounts(sourceArray, excludedValues) {
  const excludedValueCounts = new Map();

  // Count occurrences in excludedValues
  for (const excludedValue of excludedValues) {
    excludedValueCounts.set(excludedValue, (excludedValueCounts.get(excludedValue) ?? 0) + 1);
  }

  const remainingValues = [];

  for (const currentValue of sourceArray) {
    const remainingRemovalCount = excludedValueCounts.get(currentValue) ?? 0;

    if (remainingRemovalCount > 0) {
      excludedValueCounts.set(currentValue, remainingRemovalCount - 1);
    } else {
      remainingValues.push(currentValue);
    }
  }

  return remainingValues;
}

console.log(removeValuesWithCounts([1, 2, 2, 2, 3, 4], [2, 2, 4]));

// [1, 2, 3]
```

**Step-by-step execution:**

Initial counts:

**Map created from&#x20;**`excludedValues`

| Key | Count |
| --- | ----- |
| 2   | 2     |
| 4   | 1     |

**Processing&#x20;**`sourceArray`

| Value | Action | Remaining count |
| ----- | ------ | --------------- |
| 1     | Keep   | —               |
| 2     | Remove | 1               |
| 2     | Remove | 0               |
| 2     | Keep   | 0               |
| 3     | Keep   | —               |
| 4     | Remove | 0               |

**Final result**

`[1, 2, 3]`

**Complexity:**

- Time: O(n + m) expected.
- Space: O(m + n), including the count Map and result.

This is called a **multiset difference**: each occurrence in `excludedValues` removes at most one matching occurrence from `sourceArray`.

## **8. Remove values in-place using a two-pointer technique**

The two-pointer technique avoids repeatedly calling `splice()`.

**Idea:**

- `readIndex` traverses the original array.
- `writeIndex` tracks where the next retained value should go.
- Copy retained values toward the beginning.
- Update the array length after traversal.

```javascript
function removeValuesInPlace(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  let writeIndex = 0;

  for (let readIndex = 0; readIndex < sourceArray.length; readIndex++) {
    if (!excludedValueSet.has(sourceArray[readIndex])) {
      sourceArray[writeIndex] = sourceArray[readIndex];
      writeIndex++;
    }
  }

  sourceArray.length = writeIndex;

  return sourceArray;
}

const sourceArray = [1, 2, 3, 4, 5, 3];

console.log(removeValuesInPlace(sourceArray, [3, 4]));
// [1, 2, 5]

console.log(sourceArray);
// [1, 2, 5]
```

**Why two pointers?**

**Initial array**

**1**

&#x20;0&#x20;

**2**

&#x20;1&#x20;

**3**

&#x20;2&#x20;

**4**

&#x20;3&#x20;

**5**

&#x20;4&#x20;

**3**

&#x20;5&#x20;

Remove 3 and 4.

**After compaction**

**1**

&#x20;0&#x20;

**2**

&#x20;1&#x20;

**5**

&#x20;2&#x20;

The array length is reduced to 3.

**Complexity:**

- Time: O(n + m) expected.
- Auxiliary space: O(m) for the Set.
- The original array is modified.

**Important:** This simple implementation assumes a dense array. It reads sparse holes as `undefined` and can turn them into actual elements during compaction. See the next section for sparse-array behavior.

## **9. What happens when&#x20;**`sourceArray`**&#x20;contains sparse array holes?**

A sparse array contains empty slots.

```javascript
const sparseArray = [1, , 3, undefined, 5];

console.log(sparseArray.length); // 5
console.log(1 in sparseArray); // false
console.log(3 in sparseArray); // true
```

There is a difference between an empty slot and an explicit `undefined`.

### **Behavior of different methods**

```javascript
const sparseNumbers = [1, , 3];

console.log(sparseNumbers.filter(() => true));
// [1, 3]

console.log(sparseNumbers.includes(undefined));
// true

console.log(sparseNumbers.indexOf(undefined));
// -1
```

| Method       | How it handles holes                         |
| ------------ | -------------------------------------------- |
| `filter()`   | Skips holes                                  |
| `forEach()`  | Skips holes                                  |
| `map()`      | Skips holes and preserves them in the result |
| `includes()` | Treats holes as `undefined`                  |
| `indexOf()`  | Skips holes                                  |
| `for...of`   | Reads holes as `undefined`                   |

### **What about our Set implementation?**

```javascript
function removeValues(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  return sourceArray.filter((currentValue) => !excludedValueSet.has(currentValue));
}

const sparseArray = [1, , 3, undefined, 5];

console.log(removeValues(sparseArray, [undefined]));
// [1, 3, 5]
```

The hole is skipped by `filter()`, and the explicit `undefined` is removed.

### **Interview consideration**

If the requirement is to preserve sparse-array holes, you must explicitly decide how holes should behave.

For example, the two-pointer implementation can be adjusted to skip holes:

```javascript
function removeValuesInPlace(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);
  let writeIndex = 0;

  for (let readIndex = 0; readIndex < sourceArray.length; readIndex++) {
    if (!(readIndex in sourceArray)) {
      continue;
    }

    const currentValue = sourceArray[readIndex];

    if (!excludedValueSet.has(currentValue)) {
      sourceArray[writeIndex++] = currentValue;
    }
  }

  sourceArray.length = writeIndex;

  return sourceArray;
}
```

This produces a compact, dense array of retained elements, similar to `filter()`.

## **10. Implement multiset difference, where duplicate counts matter**

This is closely related to Question 7, but let's define the mathematical behavior clearly.

**Problem statement:**

Remove occurrences from `sourceArray` according to their frequency in `excludedValues`.

For each value:

\\[ \text{remainingCount}(x) = \max(0,\text{count}\_{\text{sourceArray}}(x)-\text{count}\_{\text{excludedValues}}(x)) \\]

### **Input**

```javascript
const sourceArray = [1, 2, 2, 2, 3, 3, 4];
const excludedValues = [2, 2, 3, 5];
```

### **Output**

```javascript
[1, 2, 3, 4];
```

### **Explanation**

| Value | Count in sourceArray | Count in excludedValues | Remaining |
| ----- | -------------------- | ----------------------- | --------- |
| 1     | 1                    | 0                       | 1         |
| 2     | 3                    | 2                       | 1         |
| 3     | 2                    | 1                       | 1         |
| 4     | 1                    | 0                       | 1         |
| 5     | 0                    | 1                       | 0         |

### **Implementation**

```javascript
function multisetDifference(sourceArray, excludedValues) {
  const excludedValueCounts = new Map();

  for (const excludedValue of excludedValues) {
    excludedValueCounts.set(excludedValue, (excludedValueCounts.get(excludedValue) ?? 0) + 1);
  }

  const remainingValues = [];

  for (const currentValue of sourceArray) {
    const remainingRemovalCount = excludedValueCounts.get(currentValue) ?? 0;

    if (remainingRemovalCount > 0) {
      excludedValueCounts.set(currentValue, remainingRemovalCount - 1);
    } else {
      remainingValues.push(currentValue);
    }
  }

  return remainingValues;
}

const sourceArray = [1, 2, 2, 2, 3, 3, 4];
const excludedValues = [2, 2, 3, 5];

console.log(multisetDifference(sourceArray, excludedValues));
// [1, 2, 3, 4]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m), including the result and Map.

## **11. Interview comparison: Which approach should you choose?**

| Requirement                             | Recommended approach      |
| --------------------------------------- | ------------------------- |
| Simple removal                          | `filter()` + `includes()` |
| Fast removal of all matching values     | `Set` + `filter()`        |
| Remove one occurrence per removal value | `indexOf()` + `splice()`  |
| Compare objects by ID                   | `Set` + `filter()`        |
| Preserve duplicate counts               | `Map` frequency counter   |
| Modify original array                   | Two pointers + `Set`      |
| Handle `NaN` correctly                  | `Set` or `includes()`     |
| Multiset difference                     | `Map` frequency counter   |

## **12. Additional senior-level interview questions**

1. How would you implement `removeValues()` for arrays containing nested objects?
2. How would you compare objects using multiple properties, such as `id` and `type`?
3. How would you implement a generic `difference(sourceArray, excludedValues, comparator)` function?
4. How would you handle arrays containing `NaN`, `undefined`, `null`, and objects?
5. How would you implement the solution without allocating a new array?
6. How would you preserve the original order of remaining elements?
7. How would you benchmark `filter + includes` versus `filter + Set`?
8. How would you handle a very large array that cannot fit comfortably in memory?

**Key interview takeaway:** Understand the difference between ordinary set difference and multiset difference. Set difference removes every matching value, whereas multiset difference removes only the number of occurrences specified by the second array.

# **Advanced&#x20;**`removeValues()`**&#x20;– 8 Senior JavaScript Interview Questions**

These questions explore equality, object comparison, memory usage, performance, and large datasets.

## **1. Implement&#x20;**`removeValues()`**&#x20;for arrays containing nested objects**

JavaScript compares objects by reference, not by their contents.

For example:

```javascript
const sourceItems = [
  { id: 1, user: { name: "Alex" } },
  { id: 2, user: { name: "Sam" } },
];

const excludedItems = [{ id: 1, user: { name: "Alex" } }];

console.log(sourceItems.includes(excludedItems[0])); // false
```

Even though the objects have identical properties, they are different object references.

### **Approach A: Compare nested objects using a comparator**

```javascript
function deepEqual(firstValue, secondValue) {
  if (Object.is(firstValue, secondValue)) return true;

  if (
    firstValue === null ||
    secondValue === null ||
    typeof firstValue !== "object" ||
    typeof secondValue !== "object"
  ) {
    return false;
  }

  if (Array.isArray(firstValue) !== Array.isArray(secondValue)) {
    return false;
  }

  const firstKeys = Reflect.ownKeys(firstValue);
  const secondKeys = Reflect.ownKeys(secondValue);

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  return firstKeys.every(
    (propertyKey) =>
      Object.hasOwn(secondValue, propertyKey) &&
      deepEqual(firstValue[propertyKey], secondValue[propertyKey]),
  );
}

function removeValues(sourceItems, excludedItems) {
  return sourceItems.filter(
    (sourceItem) =>
      !excludedItems.some((excludedItem) => deepEqual(sourceItem, excludedItem)),
  );
}
```

Example:

```javascript
const sourceItems = [
  { id: 1, user: { name: "Alex" } },
  { id: 2, user: { name: "Sam" } },
];

const excludedItems = [{ id: 1, user: { name: "Alex" } }];

console.log(removeValues(sourceItems, excludedItems));

// [{ id: 2, user: { name: "Sam" } }]
```

**Complexity:**

- Time: O(n × m × k), approximately, where `k` is the cost of comparing an object.
- Extra space: O(n) for the result, plus recursion stack.

**Important limitations:** This is a basic deep comparison for arrays and ordinary objects. It does not fully handle circular references, `Date`, `Map`, `Set`, getters, or special object types. Production deep equality needs an explicitly defined comparison policy.

### **Approach B: Compare using a unique identifier**

If objects have a unique `id`, this is generally preferable:

```javascript
function removeValues(sourceItems, excludedItems) {
  const excludedIds = new Set(excludedItems.map((excludedItem) => excludedItem.id));

  return sourceItems.filter((sourceItem) => !excludedIds.has(sourceItem.id));
}
```

Expected time: O(n + m).

This avoids expensive recursive comparisons.

## **2. Compare objects using multiple properties, such as&#x20;**`id`**&#x20;and&#x20;**`type`

Suppose two objects should match only when both `id` and `type` are equal.

**Input:**

```javascript
const sourceItems = [
  { id: 1, type: "user", name: "Alex" },
  { id: 1, type: "admin", name: "Sam" },
  { id: 2, type: "user", name: "John" },
];

const excludedItems = [{ id: 1, type: "user" }];
```

**Expected output:**

```javascript
[
  { id: 1, type: "admin", name: "Sam" },
  { id: 2, type: "user", name: "John" },
];
```

### **Solution: Composite key**

```javascript
function removeByIdAndType(sourceItems, excludedItems) {
  const excludedCompositeKeys = new Set(
    excludedItems.map((excludedItem) => JSON.stringify([excludedItem.id, excludedItem.type])),
  );

  return sourceItems.filter((sourceItem) => {
    const compositeKey = JSON.stringify([sourceItem.id, sourceItem.type]);
    return !excludedCompositeKeys.has(compositeKey);
  });
}
```

Using an array as the serialized key avoids simple delimiter collisions such as `"1:user"` versus `"1:admin"`.

**Complexity:** O(n + m) expected, assuming bounded key serialization costs.

**Alternative:** Use nested Maps:

```javascript
function removeByIdAndType(sourceItems, excludedItems) {
  const excludedTypesById = new Map();

  for (const excludedItem of excludedItems) {
    if (!excludedTypesById.has(excludedItem.id)) {
      excludedTypesById.set(excludedItem.id, new Set());
    }

    excludedTypesById.get(excludedItem.id).add(excludedItem.type);
  }

  return sourceItems.filter(
    (sourceItem) => !excludedTypesById.get(sourceItem.id)?.has(sourceItem.type),
  );
}
```

This avoids string serialization and preserves the distinction between different JavaScript key types.

**Interview tip:** Prefer nested Maps when keys can be numbers, strings, objects, or other types. `Map` uses SameValueZero for key comparison.

## **3. Implement a generic&#x20;**`difference(sourceArray, excludedValues, comparator)`**&#x20;function**

A comparator allows callers to decide when two values are considered equal.

### **Problem statement**

Remove every element from `sourceArray` that matches at least one element in `excludedValues`, according to the supplied comparator.

### **Implementation**

```javascript
function difference(sourceArray, excludedValues, comparator = Object.is) {
  return sourceArray.filter(
    (sourceItem) =>
      !excludedValues.some((excludedItem) => comparator(sourceItem, excludedItem)),
  );
}
```

### **Example 1: Primitive values**

```javascript
console.log(difference([1, 2, 3, 4], [2, 4]));

// [1, 3]
```

### **Example 2: Objects by ID**

```javascript
const sourceItems = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sam" },
  { id: 3, name: "John" },
];

const excludedItems = [{ id: 2 }, { id: 3 }];

const remainingItems = difference(
  sourceItems,
  excludedItems,
  (sourceItem, excludedItem) => sourceItem.id === excludedItem.id,
);

console.log(remainingItems);
// [{ id: 1, name: "Alex" }]
```

### **Example 3: Multiple properties**

```javascript
const remainingItems = difference(
  [
    { id: 1, type: "user" },
    { id: 1, type: "admin" },
  ],
  [{ id: 1, type: "user" }],
  (sourceItem, excludedItem) =>
    sourceItem.id === excludedItem.id && sourceItem.type === excludedItem.type,
);

console.log(remainingItems);
// [{ id: 1, type: "admin" }]
```

**Complexity:**

- Time: O(n × m × c), where `c` is the comparator cost.
- Result space: O(n).

The comparator approach is flexible, but it can be slow for large arrays because it repeatedly scans `excludedValues`.

For primitive values or simple keys, prefer a `Set` or `Map` lookup.

## **4. Handle arrays containing&#x20;**`NaN`**,&#x20;**`undefined`**,&#x20;**`null`**, and objects**

First, decide the equality rules.

Consider these values:

```javascript
const sourceItems = [NaN, undefined, null, { id: 1 }, { id: 2 }];

const excludedItems = [NaN, undefined, null, { id: 1 }];
```

### **Recommended equality behavior**

| Value       | Comparison rule                              |
| ----------- | -------------------------------------------- |
| `NaN`       | SameValueZero                                |
| `undefined` | Equal to `undefined`                         |
| `null`      | Equal to `null`                              |
| Objects     | Compare by reference or by chosen properties |

### **Implementation: Remove primitives and objects by ID**

```javascript
function removeValues(sourceItems, excludedItems) {
  const excludedPrimitives = new Set();
  const excludedObjectIds = new Set();

  for (const excludedItem of excludedItems) {
    if (excludedItem !== null && typeof excludedItem === "object") {
      excludedObjectIds.add(excludedItem.id);
    } else {
      excludedPrimitives.add(excludedItem);
    }
  }

  return sourceItems.filter((sourceItem) => {
    if (sourceItem !== null && typeof sourceItem === "object") {
      return !excludedObjectIds.has(sourceItem.id);
    }

    return !excludedPrimitives.has(sourceItem);
  });
}
```

Example:

```javascript
const sourceItems = [NaN, undefined, null, { id: 1 }, { id: 2 }];

const excludedItems = [NaN, undefined, null, { id: 1 }];

console.log(removeValues(sourceItems, excludedItems));

// [{ id: 2 }]
```

**Important:** This implementation assumes that every object has a meaningful `id`. If an object has no ID, it may unintentionally match another object with a missing ID. Validate IDs or define a separate policy for objects without IDs.

Also, objects with the same ID are considered equal even if their other properties differ. That is a deliberate comparison rule, not deep equality.

## **5. Implement the solution without allocating a new array**

If modifying the original array is allowed, use a read pointer and a write pointer.

### **Problem statement**

Remove all values in `excludedValues` from `sourceArray`, while reusing the original array.

### **Implementation**

```javascript
function removeValuesInPlace(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  let writeIndex = 0;

  for (let readIndex = 0; readIndex < sourceArray.length; readIndex++) {
    const currentValue = sourceArray[readIndex];

    if (!excludedValueSet.has(currentValue)) {
      sourceArray[writeIndex] = currentValue;
      writeIndex++;
    }
  }

  sourceArray.length = writeIndex;

  return sourceArray;
}
```

Example:

```javascript
const sourceArray = [1, 2, 3, 4, 5, 3];

removeValuesInPlace(sourceArray, [3, 4]);

console.log(sourceArray);
// [1, 2, 5]
```

### **Why does this work?**

- `readIndex` examines every original position.
- `writeIndex` points to the next position for a retained value.
- Removed values are ignored.
- Retained values are copied toward the beginning.
- Setting `length` removes the unused tail.

**Complexity:**

| Resource                | Complexity        |
| ----------------------- | ----------------- |
| Time                    | O(n + m) expected |
| Set space               | O(m)              |
| Additional result array | None              |

Strictly speaking, this does not allocate a new result array, but it does allocate a Set. If absolutely no additional data structure is allowed, use nested loops with O(n × m) time.

## **6. Preserve the original order of remaining elements**

Both `filter()` and the two-pointer approach preserve the relative order of retained elements.

**Input:**

```javascript
const sourceArray = [5, 2, 8, 1, 4, 2, 9];
const excludedValues = [2, 4];
```

**Expected output:**

```javascript
[5, 8, 1, 9];
```

### **Non-mutating solution**

```javascript
function removeValues(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  return sourceArray.filter((currentValue) => !excludedValueSet.has(currentValue));
}
```

### **Why is order preserved?**

`filter()` traverses the original array from left to right and appends retained elements in that same order.

The two-pointer implementation also processes values from left to right and writes each retained value to the next available position.

**Interview distinction:**

- Preserving order means retained elements maintain their relative order.
- Sorting the result is not necessary.
- An unstable removal algorithm may change the order of retained elements.

## **7. Benchmark&#x20;**`filter() + includes()`**&#x20;versus&#x20;**`filter() + Set`

Let's compare the two approaches.

### **Approach A:&#x20;**`filter()`**&#x20;+&#x20;**`includes()`

```javascript
function removeWithIncludes(sourceArray, excludedValues) {
  return sourceArray.filter((currentValue) => !excludedValues.includes(currentValue));
}
```

Expected time complexity: O(n × m).

### **Approach B:&#x20;**`filter()`**&#x20;+&#x20;**`Set`

```javascript
function removeWithSet(sourceArray, excludedValues) {
  const excludedValueSet = new Set(excludedValues);

  return sourceArray.filter((currentValue) => !excludedValueSet.has(currentValue));
}
```

Expected time complexity: O(n + m).

### **Benchmark code**

```javascript
function benchmark(removeFunction, sourceArray, excludedValues, iterations = 5) {
  // Warm-up
  removeFunction(sourceArray, excludedValues);

  const startTime = performance.now();

  for (let iterationIndex = 0; iterationIndex < iterations; iterationIndex++) {
    removeFunction(sourceArray, excludedValues);
  }

  const endTime = performance.now();

  return (endTime - startTime) / iterations;
}

const sourceArray = Array.from({ length: 100_000 }, (_unusedItem, index) => index);

const excludedValues = Array.from({ length: 10_000 }, (_unusedItem, index) => index * 2);

console.log("includes:", benchmark(removeWithIncludes, sourceArray, excludedValues), "ms");

console.log("Set:", benchmark(removeWithSet, sourceArray, excludedValues), "ms");
```

### **Expected performance characteristics**

| Factor              | Includes         | Set                            |
| ------------------- | ---------------- | ------------------------------ |
| Lookup              | Linear           | Expected constant time         |
| Total expected time | O(n × m)         | O(n + m)                       |
| Extra lookup space  | O(1)             | O(m)                           |
| Small arrays        | Often sufficient | May have construction overhead |
| Large arrays        | Can become slow  | Usually scales better          |

Actual timings depend on the JavaScript engine, hardware, data distribution, and array sizes. Run the benchmark in your target environment rather than assuming fixed timings.

### **Benchmarking best practices**

1. Warm up the functions before measuring.
2. Run multiple iterations.
3. Test small, medium, and large arrays.
4. Test different match rates.
5. Avoid logging inside the timed section.
6. Compare identical input data.
7. Measure memory usage separately if memory is important.

One more detail: the Set approach has expected O(1) membership checks, not a guaranteed worst-case O(1) guarantee for every possible input and engine implementation.

## **8. Handle a very large array that cannot fit comfortably in memory**

For very large datasets, the main concern is no longer just time complexity. It is also memory consumption.

Consider:

- `sourceArray` contains 100 million records.
- `excludedValues` contains 20 million records.
- Creating a complete result array could consume substantial additional memory.

There are several strategies.

### **Approach A: Process data in chunks**

Instead of processing the entire dataset at once, process smaller batches.

```javascript
function* removeValuesInChunks(sourceArray, excludedValueSet, chunkSize = 10_000) {
  for (let chunkStartIndex = 0; chunkStartIndex < sourceArray.length; chunkStartIndex += chunkSize) {
    const chunkEndIndex = Math.min(chunkStartIndex + chunkSize, sourceArray.length);

    for (let itemIndex = chunkStartIndex; itemIndex < chunkEndIndex; itemIndex++) {
      const currentValue = sourceArray[itemIndex];

      if (!excludedValueSet.has(currentValue)) {
        yield currentValue;
      }
    }
  }
}
```

Usage:

```javascript
const sourceArray = [1, 2, 3, 4, 5, 6];
const excludedValueSet = new Set([2, 4]);

for (const retainedValue of removeValuesInChunks(sourceArray, excludedValueSet, 2)) {
  console.log(retainedValue);
}

// 1
// 3
// 5
// 6
```

**Advantages:**

- Does not allocate the complete result array.
- Produces results incrementally.
- Preserves original order.
- Useful when results can be consumed or written elsewhere.

**Limitation:** `sourceArray` and `excludedValueSet` are still in memory. Chunking reduces result-memory requirements, but does not solve the problem if the input arrays themselves cannot fit in memory.

### **Approach B: Use a database**

If the data already lives in a database, perform the difference there instead of loading everything into JavaScript.

For example, SQL:

```sql
SELECT sourceRow.*
FROM sourceArray AS sourceRow
WHERE NOT EXISTS (
  SELECT 1
  FROM excludedValues AS excludedRow
  WHERE excludedRow.id = sourceRow.id
);
```

An index on the comparison key can make this operation much more efficient.

**Advantages:**

- Database can optimize the lookup.
- Data does not need to be loaded entirely into application memory.
- Can process datasets larger than available application memory.

### **Approach C: External sorting and merge**

If both datasets are too large for memory:

1. Read chunks from each dataset.
2. Sort each chunk by the comparison key.
3. Write sorted chunks to external storage.
4. Merge the sorted data while comparing keys.
5. Write unmatched records to the output.

This is useful for very large files and batch-processing systems.

### **Approach D: Bloom filter for approximate membership**

A Bloom filter can answer whether a value is _possibly_ present in a large removal dataset.

- If it says definitely absent, keep the value.
- If it says possibly present, verify against an exact data source.

A Bloom filter can produce false positives, so using it alone could incorrectly remove values. It is not a replacement for exact membership checking.

### **Strategy comparison**

| Approach           | Memory usage                  | Exact result? | Best use case             |
| ------------------ | ----------------------------- | ------------- | ------------------------- |
| Set + filter       | O(n + m)                      | Yes           | Normal application arrays |
| Generator + Set    | O(m) extra                    | Yes           | Incremental output        |
| Database           | Depends on database execution | Yes           | Large stored datasets     |
| External merge     | Limited working memory        | Yes           | Very large files          |
| Bloom filter alone | Low                           | No            | Approximate membership    |

## **Final interview summary**

**Which technique should you use?**

1. **Nested objects:** Use deep equality only when structural comparison is actually required; otherwise compare stable identifiers.
2. **Multiple properties:** Use composite keys or nested Maps.
3. **Generic comparison:** Use a comparator function.
4. **Mixed values:** Define equality semantics explicitly; Set uses SameValueZero.
5. **In-place removal:** Use two pointers.
6. **Preserve order:** Traverse from left to right.
7. **Performance:** Benchmark realistic data, not just theoretical complexity.
8. **Very large datasets:** Use streaming, database operations, or external processing.

**Senior-level takeaway:** Before implementing an array difference function, establish three requirements: what makes two values equal, whether duplicate counts matter, and whether the original array may be modified. Those decisions determine the correct algorithm.
