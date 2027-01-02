# **Remove Specific Elements from the Left of a Given Array**

## **1. Problem Statement**

Given an array and a target element `targetElement`, remove the **first occurrence of that element**, searching from left to right.

For example:

```javascript
Input: numbers = [2, 4, 5, 3, 6];
targetElement = 5;

Output: [2, 4, 3, 6];
```

## **2. Explanation of the Given Code**

```javascript
function removeFirstFromArray(targetElement) {
  var numbers = [2, 4, 5, 3, 6];

  var targetIndex = numbers.indexOf(targetElement);

  numbers.splice(targetIndex, 1);

  console.log(numbers);
}

removeFirstFromArray(5);

// [2, 4, 3, 6]
```

**Step-by-step execution:**

| Step | Operation              | Result            |
| ---- | ---------------------- | ----------------- |
| 1    | Original array         | `[2, 4, 5, 3, 6]` |
| 2    | `numbers.indexOf(5)`   | `2`               |
| 3    | `numbers.splice(2, 1)` | Removes `5`       |
| 4    | Final array            | `[2, 4, 3, 6]`    |

### **Important methods**

`indexOf()`

Returns the first matching element's index.

```javascript
[2, 4, 5, 3, 6].indexOf(5);
// 2
```

`splice()`

Modifies the original array by removing elements.

```javascript
const numbers = [2, 4, 5, 3, 6];

numbers.splice(2, 1);

console.log(numbers);
// [2, 4, 3, 6]
```

## **3. Important Bug in the Given Code**

What happens if the element does not exist?

```javascript
const numbers = [2, 4, 5, 3, 6];

const targetIndex = numbers.indexOf(10);

console.log(targetIndex);
// -1

numbers.splice(targetIndex, 1);

console.log(numbers);
// [2, 4, 5, 3]
```

**Problem:** `indexOf()` returns `-1` when the element is not found. But `splice(-1, 1)` removes the last element!

### **Correct implementation**

```javascript
function removeFirstOccurrence(numbers, targetElement) {
  const targetIndex = numbers.indexOf(targetElement);

  if (targetIndex !== -1) {
    numbers.splice(targetIndex, 1);
  }

  return numbers;
}

console.log(removeFirstOccurrence([2, 4, 5, 3, 6], 5));
// [2, 4, 3, 6]

console.log(removeFirstOccurrence([2, 4, 5, 3, 6], 10));
// [2, 4, 5, 3, 6]
```

## **4. Alternative Approaches**

### **Approach 1: Using&#x20;**`filter()`**&#x20;– Non-mutating**

```javascript
function removeFirstOccurrence(numbers, targetElement) {
  let isRemoved = false;

  return numbers.filter((currentNumber) => {
    if (!isRemoved && currentNumber === targetElement) {
      isRemoved = true;
      return false;
    }

    return true;
  });
}

console.log(removeFirstOccurrence([2, 4, 5, 3, 6], 5));
// [2, 4, 3, 6]
```

This removes only the first occurrence and returns a new array.

### **Approach 2: Using a loop – Without array methods**

```javascript
function removeFirstOccurrence(numbers, targetElement) {
  const filteredNumbers = [];
  let isRemoved = false;

  for (let index = 0; index < numbers.length; index++) {
    if (!isRemoved && numbers[index] === targetElement) {
      isRemoved = true;
      continue;
    }

    filteredNumbers.push(numbers[index]);
  }

  return filteredNumbers;
}

console.log(removeFirstOccurrence([2, 4, 5, 3, 6], 5));
// [2, 4, 3, 6]
```

### **Approach 3: Using&#x20;**`findIndex()`**&#x20;and&#x20;**`splice()`

```javascript
function removeFirstOccurrence(numbers, targetElement) {
  const targetIndex = numbers.findIndex(
    (currentNumber) => currentNumber === targetElement,
  );

  if (targetIndex !== -1) {
    numbers.splice(targetIndex, 1);
  }

  return numbers;
}
```

This is similar to `indexOf()` but allows a custom condition.

## **5. Remove All Occurrences vs First Occurrence**

Consider:

```javascript
const numbers = [2, 4, 5, 3, 5, 6, 5];
```

**Remove first occurrence**

Target: 5

`[2, 4, 3, 5, 6, 5]`

**Remove all occurrences**

Target: 5

`[2, 4, 3, 6]`

Remove all occurrences:

```javascript
const remainingNumbers = numbers.filter((currentNumber) => currentNumber !== 5);

console.log(remainingNumbers);
// [2, 4, 3, 6]
```

## **6. Complexity Analysis**

Let `n` be the array length.

| Approach                   | Time | Extra space    | Mutates original? |
| -------------------------- | ---- | -------------- | ----------------- |
| `indexOf()` + `splice()`   | O(n) | O(1) auxiliary | Yes               |
| `filter()`                 | O(n) | O(n)           | No                |
| Loop + result array        | O(n) | O(n)           | No                |
| `findIndex()` + `splice()` | O(n) | O(1) auxiliary | Yes               |

`splice()` may shift the remaining elements, so its removal operation can take O(n) time.

## **7. Interview Follow-up Questions**

1. How would you remove all occurrences of an element?
2. How would you remove the last occurrence instead of the first?
3. How would you remove an element without mutating the original array?
4. How would you remove an element by its index?
5. How would you remove multiple specified elements?
6. What happens when the target element is `NaN`?
7. What is the difference between `splice()` and `slice()`?
8. How would you remove an object based on its `id`?
9. How would you remove an element without using `indexOf()`, `findIndex()`, or `filter()`?
10. How would you preserve sparse-array behavior?

**Interview recommendation:** The simplest correct solution is `indexOf()` followed by a `-1` check and `splice()`. Use `filter()` when you need an immutable solution.

# **Remove Specific Elements from an Array – 10 Interview Follow-ups**

## **1. How would you remove all occurrences of an element?**

### **Problem Statement**

Remove every occurrence of a target element from an array.

**Input:**

```javascript
const numbers = [2, 4, 5, 3, 5, 6, 5];
const targetElement = 5;
```

**Output:**

```javascript
[2, 4, 3, 6];
```

### **Approach 1: Using&#x20;**`filter()`**&#x20;(Recommended)**

```javascript
function removeAllOccurrences(numbers, targetElement) {
  return numbers.filter((currentNumber) => currentNumber !== targetElement);
}

console.log(removeAllOccurrences([2, 4, 5, 3, 5, 6, 5], 5));
// [2, 4, 3, 6]
```

### **Approach 2: Using a loop**

```javascript
function removeAllOccurrences(numbers, targetElement) {
  const filteredNumbers = [];

  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] !== targetElement) {
      filteredNumbers.push(numbers[index]);
    }
  }

  return filteredNumbers;
}
```

**Complexity:** O(n) time, O(n) extra space.

## **2. How would you remove the last occurrence instead of the first?**

### **Problem Statement**

Remove only the last occurrence of the target, searching from right to left.

**Input:**

```javascript
const numbers = [2, 5, 3, 5, 6, 5];
const targetElement = 5;
```

**Output:**

```javascript
[2, 5, 3, 5, 6];
```

### **Approach 1: Using&#x20;**`lastIndexOf()`

```javascript
function removeLastOccurrence(numbers, targetElement) {
  const targetIndex = numbers.lastIndexOf(targetElement);

  if (targetIndex !== -1) {
    numbers.splice(targetIndex, 1);
  }

  return numbers;
}

console.log(removeLastOccurrence([2, 5, 3, 5, 6, 5], 5));
// [2, 5, 3, 5, 6]
```

### **Approach 2: Using a backward loop**

```javascript
function removeLastOccurrence(numbers, targetElement) {
  for (let index = numbers.length - 1; index >= 0; index--) {
    if (numbers[index] === targetElement) {
      numbers.splice(index, 1);
      break;
    }
  }

  return numbers;
}
```

**Complexity:** O(n) time, O(1) auxiliary space.

## **3. How would you remove an element without mutating the original array?**

### **Problem Statement**

Remove the first occurrence of a target while keeping the original array unchanged.

**Approach:**

```javascript
function removeFirstOccurrenceImmutable(numbers, targetElement) {
  const targetIndex = numbers.indexOf(targetElement);

  if (targetIndex === -1) {
    return [...numbers];
  }

  return [
    ...numbers.slice(0, targetIndex),
    ...numbers.slice(targetIndex + 1),
  ];
}

const originalNumbers = [2, 4, 5, 3, 6];

const updatedNumbers = removeFirstOccurrenceImmutable(originalNumbers, 5);

console.log(updatedNumbers); // [2, 4, 3, 6]
console.log(originalNumbers); // [2, 4, 5, 3, 6]
```

Another simpler solution:

```javascript
function removeFirstOccurrenceImmutable(numbers, targetElement) {
  let isRemoved = false;

  return numbers.filter((currentNumber) => {
    if (!isRemoved && currentNumber === targetElement) {
      isRemoved = true;
      return false;
    }

    return true;
  });
}
```

**Complexity:** O(n) time, O(n) space.

## **4. How would you remove an element by its index?**

### **Problem Statement**

Remove the element at a specified index.

**Input:**

```javascript
const numbers = [10, 20, 30, 40, 50];
const removalIndex = 2;
```

**Output:**

```javascript
[10, 20, 40, 50];
```

### **Approach 1: Using&#x20;**`splice()`

```javascript
function removeElementAtIndex(numbers, removalIndex) {
  if (removalIndex < 0 || removalIndex >= numbers.length) {
    return numbers;
  }

  numbers.splice(removalIndex, 1);

  return numbers;
}
```

### **Approach 2: Immutable approach**

```javascript
function removeElementAtIndex(numbers, removalIndex) {
  if (
    !Number.isInteger(removalIndex) ||
    removalIndex < 0 ||
    removalIndex >= numbers.length
  ) {
    return [...numbers];
  }

  return [
    ...numbers.slice(0, removalIndex),
    ...numbers.slice(removalIndex + 1),
  ];
}

console.log(removeElementAtIndex([10, 20, 30, 40, 50], 2));
// [10, 20, 40, 50]
```

**Complexity:** O(n) time.

## **5. How would you remove multiple specified elements?**

### **Problem Statement**

Remove all occurrences of values listed in another array.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 3, 4];
const valuesToRemove = [3, 4];
```

**Output:**

```javascript
[1, 2, 5, 6];
```

### **Approach 1: Using&#x20;**`Set`**&#x20;(Recommended)**

```javascript
function removeMultipleElements(numbers, valuesToRemove) {
  const excludedValues = new Set(valuesToRemove);

  return numbers.filter(
    (currentNumber) => !excludedValues.has(currentNumber),
  );
}

console.log(removeMultipleElements([1, 2, 3, 4, 5, 6, 3, 4], [3, 4]));

// [1, 2, 5, 6]
```

### **Approach 2: Using&#x20;**`includes()`

```javascript
function removeMultipleElements(numbers, valuesToRemove) {
  return numbers.filter(
    (currentNumber) => !valuesToRemove.includes(currentNumber),
  );
}
```

**Complexity:**

| Approach                  | Time              | Extra space |
| ------------------------- | ----------------- | ----------- |
| `filter()` + `includes()` | O(n × m)          | O(n) output |
| `filter()` + `Set`        | Expected O(n + m) | O(n + m)    |

Here, `n` is the original array length and `m` is the removal array length.

## **6. What happens when the target element is&#x20;**`NaN`**?**

This is an important JavaScript interview question.

Consider:

```javascript
const values = [1, 2, NaN, 3];

console.log(values.indexOf(NaN));
// -1

console.log(values.includes(NaN));
// true

console.log(values.lastIndexOf(NaN));
// -1
```

### **Why?**

- `indexOf()` uses strict equality semantics.
- `lastIndexOf()` also uses strict equality semantics.
- `includes()` uses SameValueZero equality.

Since:

```javascript
NaN === NaN; // false
```

`indexOf()` cannot find NaN.

### **Correct solution using&#x20;**`includes()`**&#x20;or&#x20;**`findIndex()`

For first-occurrence removal:

```javascript
function removeFirstOccurrenceWithNaN(values, targetValue) {
  const targetIndex = values.findIndex(
    (currentValue) =>
      Object.is(currentValue, targetValue) || currentValue === targetValue,
  );

  if (targetIndex === -1) return values;

  return [...values.slice(0, targetIndex), ...values.slice(targetIndex + 1)];
}

console.log(removeFirstOccurrenceWithNaN([1, 2, NaN, 3], NaN));
// [1, 2, 3]
```

The comparison `Object.is(currentValue, targetValue) || currentValue === targetValue` implements SameValueZero for these primitive values, including treating `+0` and `-0` as equal.

## **7. What is the difference between&#x20;**`splice()`**&#x20;and&#x20;**`slice()`**?**

| Feature          | `splice()`                 | `slice()`             |
| ---------------- | -------------------------- | --------------------- |
| Purpose          | Add/remove elements        | Extract elements      |
| Mutates original | Yes                        | No                    |
| Parameters       | Start, delete count, items | Start, end            |
| Return value     | Removed elements           | Extracted array       |
| Common use       | Remove an element          | Create a portion/copy |

### `splice()`**&#x20;example**

```javascript
const numbers = [10, 20, 30, 40];

const removedElements = numbers.splice(1, 2);

console.log(removedElements);
// [20, 30]

console.log(numbers);
// [10, 40]
```

### `slice()`**&#x20;example**

```javascript
const numbers = [10, 20, 30, 40];

const extractedSlice = numbers.slice(1, 3);

console.log(extractedSlice);
// [20, 30]

console.log(numbers);
// [10, 20, 30, 40]
```

**Remember:**

- `splice()` changes the original array.
- `slice()` creates a shallow copy of the selected portion.

## **8. How would you remove an object based on its&#x20;**`id`**?**

### **Problem Statement**

Remove the first object with a matching ID.

**Input:**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Alex" },
];

const targetId = 2;
```

**Output:**

```javascript
[
  { id: 1, name: "John" },
  { id: 3, name: "Alex" },
];
```

### **Approach 1: Using&#x20;**`filter()`

```javascript
function removeUserById(users, targetId) {
  let isRemoved = false;

  return users.filter((currentUser) => {
    if (!isRemoved && currentUser.id === targetId) {
      isRemoved = true;
      return false;
    }

    return true;
  });
}

console.log(removeUserById(users, 2));
```

### **Approach 2: Using&#x20;**`findIndex()`**&#x20;and&#x20;**`splice()`

```javascript
function removeUserById(users, targetId) {
  const targetIndex = users.findIndex(
    (currentUser) => currentUser.id === targetId,
  );

  if (targetIndex !== -1) {
    users.splice(targetIndex, 1);
  }

  return users;
}
```

**Interview consideration:** Decide whether the requirement is to remove the first matching object or every object with that ID.

## **9. How would you remove an element without using&#x20;**`indexOf()`**,&#x20;**`findIndex()`**, or&#x20;**`filter()`**?**

### **Problem Statement**

Remove the first occurrence of a target using only a loop.

### **Solution: Using a two-pointer approach**

```javascript
function removeFirstOccurrenceInPlace(numbers, targetElement) {
  let writeIndex = 0;
  let isRemoved = false;

  for (let readIndex = 0; readIndex < numbers.length; readIndex++) {
    if (!isRemoved && numbers[readIndex] === targetElement) {
      isRemoved = true;
      continue;
    }

    numbers[writeIndex] = numbers[readIndex];
    writeIndex++;
  }

  numbers.length = writeIndex;

  return numbers;
}

const numbers = [2, 4, 5, 3, 6];

console.log(removeFirstOccurrenceInPlace(numbers, 5));
// [2, 4, 3, 6]
```

### **How does it work?**

- `readIndex` scans the original array.
- `writeIndex` tracks where the next retained element belongs.
- When the first target is found, skip it.
- Copy all other elements forward.
- Reduce the array length.

**Example:**

Original array

**2**

0

**4**

1

**5**

2

**3**

3

**6**

4

Skip the first occurrence of 5.

Result after compaction

**2**

0

**4**

1

**3**

2

**6**

3

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)
- Mutates original array.

## **10. How would you preserve sparse-array behavior?**

### **Problem Statement**

A sparse array contains empty slots (holes).

```javascript
const sparseNumbers = [10, , 30, 40];

console.log(sparseNumbers.length);
// 4

console.log(1 in sparseNumbers);
// false
```

A hole is different from an explicit `undefined`.

```javascript
const arrayWithHole = [,];
const arrayWithUndefined = [undefined];

console.log(0 in arrayWithHole); // false
console.log(0 in arrayWithUndefined); // true
```

### **Approach: Remove first occurrence while preserving holes**

```javascript
function removeFirstSparseOccurrence(sparseArray, targetValue) {
  const compactedResult = [];
  let isRemoved = false;

  for (let index = 0; index < sparseArray.length; index++) {
    if (!(index in sparseArray)) {
      if (isRemoved) {
        compactedResult.length++;
      }
      continue;
    }

    if (!isRemoved && Object.is(sparseArray[index], targetValue)) {
      isRemoved = true;
      continue;
    }

    compactedResult.push(sparseArray[index]);
  }

  return compactedResult;
}

const sparseNumbers = [10, , 30, 40];

const updatedSparseNumbers = removeFirstSparseOccurrence(sparseNumbers, 30);

console.log(updatedSparseNumbers);
// [10, <empty>, 40]

console.log(1 in updatedSparseNumbers);
// false
```

### **Important sparse-array behaviors**

| Method       | How it handles holes                         |
| ------------ | -------------------------------------------- |
| `indexOf()`  | Skips holes                                  |
| `includes()` | Treats holes as `undefined`                  |
| `filter()`   | Skips holes                                  |
| `find()`     | Visits holes as `undefined`                  |
| `splice()`   | Shifts elements and preserves relevant holes |
| `slice()`    | Preserves holes in the copied range          |

**Important correction:** The two-pointer implementation in question 9 is designed for dense arrays. It can turn holes into explicit `undefined` values or otherwise change sparse-array structure. Use property-presence checks (`index in sparseArray`) when hole preservation matters.

## **Final interview revision**

| Requirement             | Best approach                |
| ----------------------- | ---------------------------- |
| Remove first occurrence | `indexOf()` + `splice()`     |
| Remove all occurrences  | `filter()`                   |
| Remove last occurrence  | `lastIndexOf()` + `splice()` |
| Immutable removal       | `filter()` or `slice()`      |
| Remove by index         | `splice()`                   |
| Remove multiple values  | `Set` + `filter()`           |
| Handle NaN              | `includes()` / SameValueZero |
| Remove object by ID     | `findIndex()` or `filter()`  |
| No array helper methods | Two pointers                 |
| Preserve sparse holes   | Explicit `in` checks         |

## **Additional senior-level follow-ups**

1. How would you implement `removeOccurrences(numbers, targetValue, maxRemovals)`?
2. How would you remove elements based on a custom comparator?
3. How would you remove duplicates while preserving the original order?
4. How would you implement an immutable array update utility?
5. How would you remove multiple object IDs efficiently using a Set?
6. How would you handle array mutation while iterating?
7. How would you implement a generic `difference()` function supporting primitives and objects?
8. How would you remove elements from a very large array without allocating another array?

# **Advanced JavaScript Array Removal – 8 Senior-Level Follow-ups**

## **1. How would you implement&#x20;**`removeOccurrences(numbers, targetValue, maxRemovals)`**?**

### **Problem Statement**

Remove a maximum of `maxRemovals` occurrences of a target element from an array, starting from the left.

**Input:**

```javascript
const numbers = [2, 5, 3, 5, 4, 5, 6];
const targetValue = 5;
const maxRemovals = 2;
```

**Output:**

```javascript
[2, 3, 4, 5, 6];
```

### **Solution: Using a loop**

```javascript
function removeOccurrences(numbers, targetValue, maxRemovals) {
  if (!Number.isInteger(maxRemovals) || maxRemovals <= 0) {
    return [...numbers];
  }

  let removedCount = 0;

  return numbers.filter((currentNumber) => {
    if (removedCount < maxRemovals && currentNumber === targetValue) {
      removedCount++;
      return false;
    }

    return true;
  });
}

console.log(removeOccurrences([2, 5, 3, 5, 4, 5, 6], 5, 2));

// [2, 3, 4, 5, 6]
```

### **Alternative: In-place approach**

```javascript
function removeOccurrencesInPlace(numbers, targetValue, maxRemovals) {
  if (!Number.isInteger(maxRemovals) || maxRemovals <= 0) {
    return numbers;
  }

  let writeIndex = 0;
  let removedCount = 0;

  for (let readIndex = 0; readIndex < numbers.length; readIndex++) {
    if (removedCount < maxRemovals && numbers[readIndex] === targetValue) {
      removedCount++;
      continue;
    }

    numbers[writeIndex++] = numbers[readIndex];
  }

  numbers.length = writeIndex;
  return numbers;
}
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1) for in-place approach.
- The first approach allocates O(n) output space.

**Interview edge cases:**

- `maxRemovals = 0`: remove nothing.
- `maxRemovals > occurrences`: remove all matching elements.
- Negative `maxRemovals`: reject or treat as zero, depending on the API contract.
- `maxRemovals` greater than array length: safely remove available matches only.

## **2. How would you remove elements based on a custom comparator?**

### **Problem Statement**

Remove elements that match a target according to a custom comparison function.

For example, compare objects by their `id` instead of object reference.

**Input:**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Alex" },
  { id: 2, name: "Peter" },
];

const targetUser = { id: 2 };
```

**Output:**

```javascript
[
  { id: 1, name: "John" },
  { id: 3, name: "Alex" },
];
```

### **Solution**

```javascript
function removeByComparator(items, targetItem, isMatch) {
  return items.filter((currentItem) => !isMatch(currentItem, targetItem));
}

const remainingUsers = removeByComparator(
  users,
  { id: 2 },
  (currentUser, candidateTarget) => currentUser.id === candidateTarget.id,
);

console.log(remainingUsers);
```

### **More examples**

**Case-insensitive string comparison:**

```javascript
const names = ["John", "DAVID", "Alex", "david"];

const filteredNames = removeByComparator(
  names,
  "David",
  (firstName, secondName) =>
    firstName.toLowerCase() === secondName.toLowerCase(),
);

console.log(filteredNames);
// ["John", "Alex"]
```

**Compare objects by multiple properties:**

```javascript
const filteredUsers = removeByComparator(
  users,
  { id: 2, name: "David" },
  (firstUser, secondUser) =>
    firstUser.id === secondUser.id && firstUser.name === secondUser.name,
);
```

**Complexity:** O(n × c), where `c` is the cost of one comparator call.

**Interview consideration:** Define whether the comparator returns `true` for matching elements, and whether matching removes the first occurrence or all occurrences.

## **3. How would you remove duplicates while preserving the original order?**

### **Problem Statement**

Remove duplicate values while retaining the first occurrence of each value.

**Input:**

```javascript
const numbers = [1, 2, 3, 2, 4, 1, 5];
```

**Output:**

```javascript
[1, 2, 3, 4, 5];
```

### **Approach 1: Using&#x20;**`Set`**&#x20;(Recommended)**

```javascript
function removeDuplicates(numbers) {
  return [...new Set(numbers)];
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));
// [1, 2, 3, 4, 5]
```

A Set preserves insertion order and uses SameValueZero equality.

### **Approach 2: Using&#x20;**`filter()`**&#x20;and&#x20;**`indexOf()`

```javascript
function removeDuplicates(numbers) {
  return numbers.filter(
    (currentNumber, currentIndex) =>
      numbers.indexOf(currentNumber) === currentIndex,
  );
}
```

### **Approach 3: Using a loop and Set**

```javascript
function removeDuplicates(numbers) {
  const seenNumbers = new Set();
  const uniqueNumbers = [];

  for (const currentNumber of numbers) {
    if (!seenNumbers.has(currentNumber)) {
      seenNumbers.add(currentNumber);
      uniqueNumbers.push(currentNumber);
    }
  }

  return uniqueNumbers;
}
```

**Complexity:**

| Approach         | Expected time | Extra space |
| ---------------- | ------------- | ----------- |
| Set              | O(n)          | O(n)        |
| filter + indexOf | O(n²)         | O(n)        |
| Loop + Set       | O(n)          | O(n)        |

**Important:** Objects are compared by reference.

```javascript
const records = [{ id: 1 }, { id: 1 }];

console.log([...new Set(records)].length);
// 2
```

To remove duplicate objects by ID:

```javascript
function getUniqueRecordsById(records) {
  const seenIds = new Set();

  return records.filter((currentRecord) => {
    if (seenIds.has(currentRecord.id)) return false;

    seenIds.add(currentRecord.id);
    return true;
  });
}
```

## **4. How would you implement an immutable array update utility?**

### **Problem Statement**

Create a reusable function that updates an array element without modifying the original array.

For example, update a user's name based on their ID.

**Input:**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
];
```

**Expected output:**

```javascript
[
  { id: 1, name: "John" },
  { id: 2, name: "Alex" },
];
```

### **Solution**

```javascript
function updateArrayItem(items, shouldUpdate, transformItem) {
  return items.map((currentItem, currentIndex) => {
    if (shouldUpdate(currentItem, currentIndex)) {
      return transformItem(currentItem, currentIndex);
    }

    return currentItem;
  });
}

const updatedUsers = updateArrayItem(
  users,
  (currentUser) => currentUser.id === 2,
  (currentUser) => ({ ...currentUser, name: "Alex" }),
);

console.log(updatedUsers);
```

### **Other reusable operations**

**Insert at index:**

```javascript
function insertAtIndex(items, targetIndex, newValue) {
  return [
    ...items.slice(0, targetIndex),
    newValue,
    ...items.slice(targetIndex),
  ];
}
```

**Remove at index:**

```javascript
function removeAtIndex(items, targetIndex) {
  return [...items.slice(0, targetIndex), ...items.slice(targetIndex + 1)];
}
```

**Replace at index:**

```javascript
function replaceAtIndex(items, targetIndex, replacementValue) {
  return items.map((currentItem, currentIndex) =>
    currentIndex === targetIndex ? replacementValue : currentItem,
  );
}
```

**Important React interview point:**

React state should be updated immutably so that reference changes can help React detect updates.

```javascript
setUsers((previousUsers) =>
  previousUsers.map((currentUser) =>
    currentUser.id === 2 ? { ...currentUser, name: "Alex" } : currentUser,
  ),
);
```

**Complexity:** O(n) time and O(n) output space for these operations.

These are shallow immutable updates: nested objects must also be copied along the modified path.

## **5. How would you remove multiple object IDs efficiently using a Set?**

### **Problem Statement**

Remove all users whose IDs appear in a separate ID list.

**Input:**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Alex" },
  { id: 4, name: "Peter" },
];

const idsToRemove = [2, 4];
```

**Output:**

```javascript
[
  { id: 1, name: "John" },
  { id: 3, name: "Alex" },
];
```

### **Solution**

```javascript
function removeUsersByIds(users, idsToRemove) {
  const excludedIds = new Set(idsToRemove);

  return users.filter((currentUser) => !excludedIds.has(currentUser.id));
}

console.log(removeUsersByIds(users, [2, 4]));
```

### **Why use Set?**

Without Set:

```javascript
users.filter((currentUser) => !idsToRemove.includes(currentUser.id));
```

For every user, `includes()` potentially scans the entire ID list.

With Set:

```javascript
const excludedIds = new Set(idsToRemove);

users.filter((currentUser) => !excludedIds.has(currentUser.id));
```

Membership lookup is expected O(1).

**Complexity:**

- Build Set: O(m) expected.
- Filter users: O(n) expected.
- Total: O(n + m) expected.
- Extra space: O(m + n) including the output.

**Senior-level consideration:** If IDs can be strings or numbers, define whether `2` and `"2"` should represent the same ID. Set treats them as different values.

## **6. How would you handle array mutation while iterating?**

Mutating an array while iterating can cause elements to be skipped.

### **Problem Statement**

Remove all even numbers from an array.

### **Incorrect approach**

```javascript
const numbers = [2, 4, 6, 8, 10];

for (let index = 0; index < numbers.length; index++) {
  if (numbers[index] % 2 === 0) {
    numbers.splice(index, 1);
  }
}

console.log(numbers);
```

Why can this fail?

When `splice()` removes an element, the remaining elements shift left. But the loop increments `index`, so the next element can be skipped.

For example:

| Step      | Array          | Index |
| --------- | -------------- | ----- |
| Initial   | `[2, 4, 6, 8]` | 0     |
| Remove 2  | `[4, 6, 8]`    | 0     |
| Increment | `[4, 6, 8]`    | 1     |
| Remove 6  | `[4, 8]`       | 1     |

The value `4` was skipped.

### **Approach 1: Iterate backward**

```javascript
function removeEvenNumbers(numbers) {
  for (let index = numbers.length - 1; index >= 0; index--) {
    if (numbers[index] % 2 === 0) {
      numbers.splice(index, 1);
    }
  }

  return numbers;
}

console.log(removeEvenNumbers([2, 4, 6, 8, 10]));
// []
```

Why does this work?

Removing an element at a higher index doesn't change the indexes of elements before it.

### **Approach 2: Use&#x20;**`filter()`**&#x20;(Recommended)**

```javascript
function removeEvenNumbers(numbers) {
  return numbers.filter((currentNumber) => currentNumber % 2 !== 0);
}
```

### **Approach 3: Two pointers**

```javascript
function removeEvenNumbers(numbers) {
  let writeIndex = 0;

  for (let readIndex = 0; readIndex < numbers.length; readIndex++) {
    if (numbers[readIndex] % 2 !== 0) {
      numbers[writeIndex++] = numbers[readIndex];
    }
  }

  numbers.length = writeIndex;

  return numbers;
}
```

**Complexity:**

| Approach        | Time             | Extra space |
| --------------- | ---------------- | ----------- |
| Backward splice | O(n²) worst case | O(1)        |
| Filter          | O(n)             | O(n)        |
| Two pointers    | O(n)             | O(1)        |

## **7. How would you implement a generic&#x20;**`difference()`**&#x20;function supporting primitives and objects?**

### **Problem Statement**

Return elements from the first array that do not match any element in the second array.

**Input:**

```javascript
const firstArray = [1, 2, 3, 4];
const secondArray = [2, 4];
```

**Output:**

```javascript
[1, 3];
```

### **Approach 1: Generic comparator**

```javascript
function difference(firstArray, secondArray, isEqual = Object.is) {
  return firstArray.filter(
    (firstItem) =>
      !secondArray.some((secondItem) => isEqual(firstItem, secondItem)),
  );
}
```

Primitive example:

```javascript
console.log(
  difference(
    [1, 2, 3, 4],
    [2, 4],
    (firstNumber, secondNumber) => firstNumber === secondNumber,
  ),
);
// [1, 3]
```

Object example:

```javascript
const primaryUsers = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Alex" },
];

const excludedUsers = [{ id: 2 }, { id: 3 }];

const remainingUsers = difference(
  primaryUsers,
  excludedUsers,
  (firstUser, secondUser) => firstUser.id === secondUser.id,
);

console.log(remainingUsers);
// [{ id: 1, name: "John" }]
```

### **Approach 2: Optimized primitive difference using Set**

```javascript
function difference(firstArray, secondArray) {
  const excludedValues = new Set(secondArray);

  return firstArray.filter((currentItem) => !excludedValues.has(currentItem));
}
```

**Complexity:**

| Approach          | Expected time | Extra space |
| ----------------- | ------------- | ----------- |
| Comparator + some | O(n × m × c)  | O(n) output |
| Set               | O(n + m)      | O(n + m)    |

### **Important interview distinction**

These approaches use different equality rules:

- `Object.is`: considers `NaN` equal to itself, but distinguishes `+0` and `-0`.
- `Set`: uses SameValueZero, which considers `NaN` equal to itself and treats `+0` and `-0` as equal.
- Custom comparator: lets you define equality for objects, strings, and other values.

For object comparisons, use a comparator based on a stable identifier whenever possible rather than expensive deep equality.

## **8. How would you remove elements from a very large array without allocating another array?**

### **Problem Statement**

Remove all occurrences of a target from an existing array without creating another output array.

### **Solution: In-place two-pointer technique**

```javascript
function removeAllInPlace(numbers, targetValue) {
  let writeIndex = 0;

  for (let readIndex = 0; readIndex < numbers.length; readIndex++) {
    if (numbers[readIndex] !== targetValue) {
      numbers[writeIndex] = numbers[readIndex];
      writeIndex++;
    }
  }

  numbers.length = writeIndex;

  return numbers;
}

const numbers = [1, 2, 3, 2, 4, 2, 5];

console.log(removeAllInPlace(numbers, 2));
// [1, 3, 4, 5]
```

### **How does it work?**

- `readIndex` scans every element.
- `writeIndex` points to the next available position for a retained element.
- Matching elements are skipped.
- Nonmatching elements are copied to the front.
- Finally, `numbers.length = writeIndex` removes the leftover tail.

**Two-pointer visualization**

Original array

**1**

0

**2**

1

**3**

2

**2**

3

**4**

4

**2**

5

**5**

6

After compaction

**1**

0

**3**

1

**4**

2

**5**

3

Red cells are removed. Retained values keep their relative order.

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)
- Output allocation: none; the input array is modified.

### **What if the array is extremely large?**

For large datasets, consider:

1. Process in chunks if the data arrives incrementally.
2. Use a streaming filter if the result does not need to be stored as an array.
3. Use typed arrays for suitable numeric workloads.
4. Use database-side filtering when the dataset is stored in a database.
5. Use in-place compaction when the array must remain in memory and mutation is allowed.

**Important:** In-place compaction is not automatically safe for sparse arrays. The implementation above assumes a dense array. For sparse arrays, use `index in sparseArray` and preserve holes deliberately.

## **Final complexity revision**

| Problem                        | Recommended approach         | Time                          | Extra space      |
| ------------------------------ | ---------------------------- | ----------------------------- | ---------------- |
| Remove limited occurrences     | Filter with counter          | O(n)                          | O(n)             |
| Custom comparator removal      | Filter + comparator          | O(n × m)                      | O(n)             |
| Remove duplicates              | Set                          | O(n) expected                 | O(n)             |
| Immutable update               | Map / slice                  | O(n)                          | O(n)             |
| Remove multiple IDs            | Set + filter                 | O(n + m) expected             | O(n + m)         |
| Safe mutation during iteration | Backward loop / two pointers | O(n) to O(n²)                 | O(1)             |
| Generic difference             | Comparator or Set            | O(n × m) or O(n + m) expected | O(n) or O(n + m) |
| Large-array removal            | Two pointers                 | O(n)                          | O(1)             |

## **Key senior interview concepts**

Make sure you can explain these distinctions:

- **Set vs Map:** Set stores unique values; Map stores key-value pairs.
- **Immutable vs mutable:** Immutable operations return new arrays; mutable operations modify the existing array.
- **Two pointers:** Useful for in-place compaction and preserving order.
- **Comparator:** Defines custom equality instead of relying on reference equality.
- **Sparse arrays:** Holes are not the same as explicit `undefined`.
- **Set equality:** Uses SameValueZero, not deep object equality.
