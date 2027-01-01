# **Remove Specific Elements from the Left of a Given Array**

## **1. Problem Statement**

Given an array and a target element `n`, remove the **first occurrence of that element**, searching from left to right.

For example:

```javascript
Input: arr = [2, 4, 5, 3, 6];
n = 5;

Output: [2, 4, 3, 6];
```

## **2. Explanation of the Given Code**

```javascript
function fun(n) {
  var arr = [2, 4, 5, 3, 6];

  var ind = arr.indexOf(n);

  arr.splice(ind, 1);

  console.log(arr);
}

fun(5);

// [2, 4, 3, 6]
```

**Step-by-step execution:**

| Step | Operation          | Result            |
| ---- | ------------------ | ----------------- |
| 1    | Original array     | `[2, 4, 5, 3, 6]` |
| 2    | `arr.indexOf(5)`   | `2`               |
| 3    | `arr.splice(2, 1)` | Removes `5`       |
| 4    | Final array        | `[2, 4, 3, 6]`    |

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
const arr = [2, 4, 5, 3, 6];

arr.splice(2, 1);

console.log(arr);
// [2, 4, 3, 6]
```

## **3. Important Bug in the Given Code**

What happens if the element does not exist?

```javascript
const arr = [2, 4, 5, 3, 6];

const ind = arr.indexOf(10);

console.log(ind);
// -1

arr.splice(ind, 1);

console.log(arr);
// [2, 4, 5, 3]
```

**Problem:** `indexOf()` returns `-1` when the element is not found. But `splice(-1, 1)` removes the last element!

### **Correct implementation**

```javascript
function removeElement(arr, n) {
  const index = arr.indexOf(n);

  if (index !== -1) {
    arr.splice(index, 1);
  }

  return arr;
}

console.log(removeElement([2, 4, 5, 3, 6], 5));
// [2, 4, 3, 6]

console.log(removeElement([2, 4, 5, 3, 6], 10));
// [2, 4, 5, 3, 6]
```

## **4. Alternative Approaches**

### **Approach 1: Using&#x20;**`filter()`**&#x20;– Non-mutating**

```javascript
function removeElement(arr, n) {
  let removed = false;

  return arr.filter((item) => {
    if (!removed && item === n) {
      removed = true;
      return false;
    }

    return true;
  });
}

console.log(removeElement([2, 4, 5, 3, 6], 5));
// [2, 4, 3, 6]
```

This removes only the first occurrence and returns a new array.

### **Approach 2: Using a loop – Without array methods**

```javascript
function removeElement(arr, n) {
  const result = [];
  let removed = false;

  for (let i = 0; i < arr.length; i++) {
    if (!removed && arr[i] === n) {
      removed = true;
      continue;
    }

    result.push(arr[i]);
  }

  return result;
}

console.log(removeElement([2, 4, 5, 3, 6], 5));
// [2, 4, 3, 6]
```

### **Approach 3: Using&#x20;**`findIndex()`**&#x20;and&#x20;**`splice()`

```javascript
function removeElement(arr, n) {
  const index = arr.findIndex((item) => item === n);

  if (index !== -1) {
    arr.splice(index, 1);
  }

  return arr;
}
```

This is similar to `indexOf()` but allows a custom condition.

## **5. Remove All Occurrences vs First Occurrence**

Consider:

```javascript
const arr = [2, 4, 5, 3, 5, 6, 5];
```

**Remove first occurrence**

Target: 5

`[2, 4, 3, 5, 6, 5]`

**Remove all occurrences**

Target: 5

`[2, 4, 3, 6]`

Remove all occurrences:

```javascript
const result = arr.filter((item) => item !== 5);

console.log(result);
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
const arr = [2, 4, 5, 3, 5, 6, 5];
const target = 5;
```

**Output:**

```javascript
[2, 4, 3, 6];
```

### **Approach 1: Using&#x20;**`filter()`**&#x20;(Recommended)**

```javascript
function removeAll(arr, target) {
  return arr.filter((item) => item !== target);
}

console.log(removeAll([2, 4, 5, 3, 5, 6, 5], 5));
// [2, 4, 3, 6]
```

### **Approach 2: Using a loop**

```javascript
function removeAll(arr, target) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== target) {
      result.push(arr[i]);
    }
  }

  return result;
}
```

**Complexity:** O(n) time, O(n) extra space.

## **2. How would you remove the last occurrence instead of the first?**

### **Problem Statement**

Remove only the last occurrence of the target, searching from right to left.

**Input:**

```javascript
const arr = [2, 5, 3, 5, 6, 5];
const target = 5;
```

**Output:**

```javascript
[2, 5, 3, 5, 6];
```

### **Approach 1: Using&#x20;**`lastIndexOf()`

```javascript
function removeLast(arr, target) {
  const index = arr.lastIndexOf(target);

  if (index !== -1) {
    arr.splice(index, 1);
  }

  return arr;
}

console.log(removeLast([2, 5, 3, 5, 6, 5], 5));
// [2, 5, 3, 5, 6]
```

### **Approach 2: Using a backward loop**

```javascript
function removeLast(arr, target) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === target) {
      arr.splice(i, 1);
      break;
    }
  }

  return arr;
}
```

**Complexity:** O(n) time, O(1) auxiliary space.

## **3. How would you remove an element without mutating the original array?**

### **Problem Statement**

Remove the first occurrence of a target while keeping the original array unchanged.

**Approach:**

```javascript
function removeElement(arr, target) {
  const index = arr.indexOf(target);

  if (index === -1) {
    return [...arr];
  }

  return [...arr.slice(0, index), ...arr.slice(index + 1)];
}

const original = [2, 4, 5, 3, 6];

const result = removeElement(original, 5);

console.log(result); // [2, 4, 3, 6]
console.log(original); // [2, 4, 5, 3, 6]
```

Another simpler solution:

```javascript
function removeElement(arr, target) {
  let removed = false;

  return arr.filter((item) => {
    if (!removed && item === target) {
      removed = true;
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
const arr = [10, 20, 30, 40, 50];
const index = 2;
```

**Output:**

```javascript
[10, 20, 40, 50];
```

### **Approach 1: Using&#x20;**`splice()`

```javascript
function removeAtIndex(arr, index) {
  if (index < 0 || index >= arr.length) {
    return arr;
  }

  arr.splice(index, 1);

  return arr;
}
```

### **Approach 2: Immutable approach**

```javascript
function removeAtIndex(arr, index) {
  if (!Number.isInteger(index) || index < 0 || index >= arr.length) {
    return [...arr];
  }

  return [...arr.slice(0, index), ...arr.slice(index + 1)];
}

console.log(removeAtIndex([10, 20, 30, 40, 50], 2));
// [10, 20, 40, 50]
```

**Complexity:** O(n) time.

## **5. How would you remove multiple specified elements?**

### **Problem Statement**

Remove all occurrences of values listed in another array.

**Input:**

```javascript
const arr = [1, 2, 3, 4, 5, 6, 3, 4];
const remove = [3, 4];
```

**Output:**

```javascript
[1, 2, 5, 6];
```

### **Approach 1: Using&#x20;**`Set`**&#x20;(Recommended)**

```javascript
function removeMultiple(arr, valuesToRemove) {
  const removeSet = new Set(valuesToRemove);

  return arr.filter((item) => !removeSet.has(item));
}

console.log(removeMultiple([1, 2, 3, 4, 5, 6, 3, 4], [3, 4]));

// [1, 2, 5, 6]
```

### **Approach 2: Using&#x20;**`includes()`

```javascript
function removeMultiple(arr, valuesToRemove) {
  return arr.filter((item) => !valuesToRemove.includes(item));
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
const arr = [1, 2, NaN, 3];

console.log(arr.indexOf(NaN));
// -1

console.log(arr.includes(NaN));
// true

console.log(arr.lastIndexOf(NaN));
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
function removeElement(arr, target) {
  const index = arr.findIndex(
    (item) => Object.is(item, target) || item === target,
  );

  if (index === -1) return arr;

  return [...arr.slice(0, index), ...arr.slice(index + 1)];
}

console.log(removeElement([1, 2, NaN, 3], NaN));
// [1, 2, 3]
```

The comparison `Object.is(item, target) || item === target` implements SameValueZero for these primitive values, including treating `+0` and `-0` as equal.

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
const arr = [10, 20, 30, 40];

const removed = arr.splice(1, 2);

console.log(removed);
// [20, 30]

console.log(arr);
// [10, 40]
```

### `slice()`**&#x20;example**

```javascript
const arr = [10, 20, 30, 40];

const result = arr.slice(1, 3);

console.log(result);
// [20, 30]

console.log(arr);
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
function removeById(users, targetId) {
  let removed = false;

  return users.filter((user) => {
    if (!removed && user.id === targetId) {
      removed = true;
      return false;
    }

    return true;
  });
}

console.log(removeById(users, 2));
```

### **Approach 2: Using&#x20;**`findIndex()`**&#x20;and&#x20;**`splice()`

```javascript
function removeById(users, targetId) {
  const index = users.findIndex((user) => user.id === targetId);

  if (index !== -1) {
    users.splice(index, 1);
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
function removeElement(arr, target) {
  let write = 0;
  let removed = false;

  for (let read = 0; read < arr.length; read++) {
    if (!removed && arr[read] === target) {
      removed = true;
      continue;
    }

    arr[write] = arr[read];
    write++;
  }

  arr.length = write;

  return arr;
}

const arr = [2, 4, 5, 3, 6];

console.log(removeElement(arr, 5));
// [2, 4, 3, 6]
```

### **How does it work?**

- `read` scans the original array.
- `write` tracks where the next retained element belongs.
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
const arr = [10, , 30, 40];

console.log(arr.length);
// 4

console.log(1 in arr);
// false
```

A hole is different from an explicit `undefined`.

```javascript
const a = [,];
const b = [undefined];

console.log(0 in a); // false
console.log(0 in b); // true
```

### **Approach: Remove first occurrence while preserving holes**

```javascript
function removeFirstSparse(arr, target) {
  const result = [];
  let removed = false;

  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) {
      if (removed) {
        result.length++;
      }
      continue;
    }

    if (!removed && Object.is(arr[i], target)) {
      removed = true;
      continue;
    }

    result.push(arr[i]);
  }

  return result;
}

const arr = [10, , 30, 40];

const result = removeFirstSparse(arr, 30);

console.log(result);
// [10, <empty>, 40]

console.log(1 in result);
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

**Important correction:** The two-pointer implementation in question 9 is designed for dense arrays. It can turn holes into explicit `undefined` values or otherwise change sparse-array structure. Use property-presence checks (`i in arr`) when hole preservation matters.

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

1. How would you implement `removeOccurrences(arr, target, count)`?
2. How would you remove elements based on a custom comparator?
3. How would you remove duplicates while preserving the original order?
4. How would you implement an immutable array update utility?
5. How would you remove multiple object IDs efficiently using a Set?
6. How would you handle array mutation while iterating?
7. How would you implement a generic `difference()` function supporting primitives and objects?
8. How would you remove elements from a very large array without allocating another array?

# **Advanced JavaScript Array Removal – 8 Senior-Level Follow-ups**

## **1. How would you implement&#x20;**`removeOccurrences(arr, target, count)`**?**

### **Problem Statement**

Remove a maximum of `count` occurrences of a target element from an array, starting from the left.

**Input:**

```javascript
const arr = [2, 5, 3, 5, 4, 5, 6];
const target = 5;
const count = 2;
```

**Output:**

```javascript
[2, 3, 4, 5, 6];
```

### **Solution: Using a loop**

```javascript
function removeOccurrences(arr, target, count) {
  if (!Number.isInteger(count) || count <= 0) {
    return [...arr];
  }

  let removed = 0;

  return arr.filter((item) => {
    if (removed < count && item === target) {
      removed++;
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
function removeOccurrencesInPlace(arr, target, count) {
  if (!Number.isInteger(count) || count <= 0) {
    return arr;
  }

  let write = 0;
  let removed = 0;

  for (let read = 0; read < arr.length; read++) {
    if (removed < count && arr[read] === target) {
      removed++;
      continue;
    }

    arr[write++] = arr[read];
  }

  arr.length = write;
  return arr;
}
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1) for in-place approach.
- The first approach allocates O(n) output space.

**Interview edge cases:**

- `count = 0`: remove nothing.
- `count > occurrences`: remove all matching elements.
- Negative count: reject or treat as zero, depending on the API contract.
- `count` greater than array length: safely remove available matches only.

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

const target = { id: 2 };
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
function removeByComparator(arr, target, comparator) {
  return arr.filter((item) => !comparator(item, target));
}

const result = removeByComparator(
  users,
  { id: 2 },
  (item, target) => item.id === target.id,
);

console.log(result);
```

### **More examples**

**Case-insensitive string comparison:**

```javascript
const names = ["John", "DAVID", "Alex", "david"];

const result = removeByComparator(
  names,
  "David",
  (a, b) => a.toLowerCase() === b.toLowerCase(),
);

console.log(result);
// ["John", "Alex"]
```

**Compare objects by multiple properties:**

```javascript
const result = removeByComparator(
  users,
  { id: 2, name: "David" },
  (a, b) => a.id === b.id && a.name === b.name,
);
```

**Complexity:** O(n × c), where `c` is the cost of one comparator call.

**Interview consideration:** Define whether the comparator returns `true` for matching elements, and whether matching removes the first occurrence or all occurrences.

## **3. How would you remove duplicates while preserving the original order?**

### **Problem Statement**

Remove duplicate values while retaining the first occurrence of each value.

**Input:**

```javascript
const arr = [1, 2, 3, 2, 4, 1, 5];
```

**Output:**

```javascript
[1, 2, 3, 4, 5];
```

### **Approach 1: Using&#x20;**`Set`**&#x20;(Recommended)**

```javascript
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));
// [1, 2, 3, 4, 5]
```

A Set preserves insertion order and uses SameValueZero equality.

### **Approach 2: Using&#x20;**`filter()`**&#x20;and&#x20;**`indexOf()`

```javascript
function removeDuplicates(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}
```

### **Approach 3: Using a loop and Set**

```javascript
function removeDuplicates(arr) {
  const seen = new Set();
  const result = [];

  for (const item of arr) {
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }

  return result;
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
const arr = [{ id: 1 }, { id: 1 }];

console.log([...new Set(arr)].length);
// 2
```

To remove duplicate objects by ID:

```javascript
function uniqueById(arr) {
  const seen = new Set();

  return arr.filter((item) => {
    if (seen.has(item.id)) return false;

    seen.add(item.id);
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
function updateArrayItem(arr, predicate, updater) {
  return arr.map((item, index) => {
    if (predicate(item, index)) {
      return updater(item, index);
    }

    return item;
  });
}

const updatedUsers = updateArrayItem(
  users,
  (user) => user.id === 2,
  (user) => ({ ...user, name: "Alex" }),
);

console.log(updatedUsers);
```

### **Other reusable operations**

**Insert at index:**

```javascript
function insertAt(arr, index, value) {
  return [...arr.slice(0, index), value, ...arr.slice(index)];
}
```

**Remove at index:**

```javascript
function removeAt(arr, index) {
  return [...arr.slice(0, index), ...arr.slice(index + 1)];
}
```

**Replace at index:**

```javascript
function replaceAt(arr, index, value) {
  return arr.map((item, i) => (i === index ? value : item));
}
```

**Important React interview point:**

React state should be updated immutably so that reference changes can help React detect updates.

```javascript
setUsers((previous) =>
  previous.map((user) => (user.id === 2 ? { ...user, name: "Alex" } : user)),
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
  const idSet = new Set(idsToRemove);

  return users.filter((user) => !idSet.has(user.id));
}

console.log(removeUsersByIds(users, [2, 4]));
```

### **Why use Set?**

Without Set:

```javascript
users.filter((user) => !idsToRemove.includes(user.id));
```

For every user, `includes()` potentially scans the entire ID list.

With Set:

```javascript
const idSet = new Set(idsToRemove);

users.filter((user) => !idSet.has(user.id));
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
const arr = [2, 4, 6, 8, 10];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    arr.splice(i, 1);
  }
}

console.log(arr);
```

Why can this fail?

When `splice()` removes an element, the remaining elements shift left. But the loop increments `i`, so the next element can be skipped.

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
function removeEven(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] % 2 === 0) {
      arr.splice(i, 1);
    }
  }

  return arr;
}

console.log(removeEven([2, 4, 6, 8, 10]));
// []
```

Why does this work?

Removing an element at a higher index doesn't change the indexes of elements before it.

### **Approach 2: Use&#x20;**`filter()`**&#x20;(Recommended)**

```javascript
function removeEven(arr) {
  return arr.filter((item) => item % 2 !== 0);
}
```

### **Approach 3: Two pointers**

```javascript
function removeEven(arr) {
  let write = 0;

  for (let read = 0; read < arr.length; read++) {
    if (arr[read] % 2 !== 0) {
      arr[write++] = arr[read];
    }
  }

  arr.length = write;

  return arr;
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
const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4];
```

**Output:**

```javascript
[1, 3];
```

### **Approach 1: Generic comparator**

```javascript
function difference(arr1, arr2, comparator = Object.is) {
  return arr1.filter((item) => !arr2.some((other) => comparator(item, other)));
}
```

Primitive example:

```javascript
console.log(difference([1, 2, 3, 4], [2, 4], (a, b) => a === b));
// [1, 3]
```

Object example:

```javascript
const users1 = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Alex" },
];

const users2 = [{ id: 2 }, { id: 3 }];

const result = difference(users1, users2, (a, b) => a.id === b.id);

console.log(result);
// [{ id: 1, name: "John" }]
```

### **Approach 2: Optimized primitive difference using Set**

```javascript
function difference(arr1, arr2) {
  const set = new Set(arr2);

  return arr1.filter((item) => !set.has(item));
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
function removeAllInPlace(arr, target) {
  let write = 0;

  for (let read = 0; read < arr.length; read++) {
    if (arr[read] !== target) {
      arr[write] = arr[read];
      write++;
    }
  }

  arr.length = write;

  return arr;
}

const arr = [1, 2, 3, 2, 4, 2, 5];

console.log(removeAllInPlace(arr, 2));
// [1, 3, 4, 5]
```

### **How does it work?**

- `read` scans every element.
- `write` points to the next available position for a retained element.
- Matching elements are skipped.
- Nonmatching elements are copied to the front.
- Finally, `arr.length = write` removes the leftover tail.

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

**Important:** In-place compaction is not automatically safe for sparse arrays. The implementation above assumes a dense array. For sparse arrays, use `i in arr` and preserve holes deliberately.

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
