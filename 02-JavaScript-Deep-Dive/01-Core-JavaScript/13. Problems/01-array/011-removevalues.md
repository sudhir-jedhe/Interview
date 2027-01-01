# **JavaScript&#x20;**`removeValues()`**&#x20;– Remove Elements From One Array Using Another**

## **1. Problem statement**

Given two arrays, remove every occurrence of values from `arr2` in `arr1`.

Return the remaining elements.

### **Input**

```javascript
const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 6];
```

### **Output**

```javascript
[1, 2, 5];
```

### **Explanation**

- `3` exists in `arr2`, so remove it from `arr1`.
- `4` exists in `arr2`, so remove it from `arr1`.
- `6` does not exist in `arr1`.
- Remaining elements are `[1, 2, 5]`.

## **2. Explanation of your implementation**

```javascript
export const removeValues = (arr1, arr2) => {
  for (let i = 0; i < arr2.length; i++) {
    let index = arr1.indexOf(arr2[i]);

    while (index !== -1) {
      arr1.splice(index, 1);
      index = arr1.indexOf(arr2[i]);
    }
  }

  return arr1;
};
```

**How it works:**

1. Loop through every element of `arr2`.
2. Use `indexOf()` to find that element in `arr1`.
3. If found, remove it using `splice()`.
4. Search again because duplicate values may exist.
5. Continue until no occurrence remains.
6. Return the modified `arr1`.

### **Step-by-step execution**

Initial arrays:

```javascript
arr1 = [1, 2, 3, 4, 5];
arr2 = [3, 4, 6];
```

| Iteration | Value | Operation      | Updated `arr1` |
| --------- | ----- | -------------- | -------------- |
| 1         | 3     | Remove index 2 | `[1, 2, 4, 5]` |
| 2         | 4     | Remove index 2 | `[1, 2, 5]`    |
| 3         | 6     | Not found      | `[1, 2, 5]`    |

Final result:

```javascript
[1, 2, 5];
```

**Important:** Your implementation modifies the original `arr1` array.

## **3. Alternative approaches**

### **Approach 1: Using&#x20;**`filter()`**&#x20;and&#x20;**`includes()`**&#x20;– Simple solution**

```javascript
function removeValues(arr1, arr2) {
  return arr1.filter((value) => !arr2.includes(value));
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 6];

console.log(removeValues(arr1, arr2));
// [1, 2, 5]
```

Advantages:

- Simple and readable.
- Does not mutate the original array.
- Removes all occurrences of matching values.

Complexity:

- Time: O(n × m)
- Space: O(n), for the returned array.

Here, `n` is `arr1.length` and `m` is `arr2.length`.

### **Approach 2: Using&#x20;**`Set`**&#x20;– Optimized solution**

```javascript
function removeValues(arr1, arr2) {
  const valuesToRemove = new Set(arr2);

  return arr1.filter((value) => !valuesToRemove.has(value));
}
```

Example:

```javascript
const arr1 = [1, 2, 3, 4, 5, 3, 3];
const arr2 = [3, 4, 6];

console.log(removeValues(arr1, arr2));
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
function removeValues(arr1, arr2) {
  const result = [];

  for (let i = 0; i < arr1.length; i++) {
    let shouldRemove = false;

    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        shouldRemove = true;
        break;
      }
    }

    if (!shouldRemove) {
      result.push(arr1[i]);
    }
  }

  return result;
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
const arr1 = [1, 2, 2, 2, 3];
const arr2 = [2];

console.log(removeValues(arr1, arr2));
// [1, 3]
```

All occurrences of `2` are removed, not just the first occurrence.

### **Important: Object comparison**

```javascript
const arr1 = [{ id: 1 }, { id: 2 }, { id: 3 }];

const arr2 = [{ id: 2 }];

console.log(arr1.filter((item) => !arr2.includes(item)));
```

This does not remove `{ id: 2 }` because objects are compared by reference.

To remove objects based on their IDs:

```javascript
function removeObjectsById(arr1, arr2) {
  const idsToRemove = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => !idsToRemove.has(item.id));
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
9. What happens when `arr1` contains sparse array holes?
10. How would you implement multiset difference, where duplicate counts matter?

**Key distinction:** Your original implementation mutates `arr1` and repeatedly searches it. The Set-based solution avoids repeated linear searches and preserves the original input.

# `removeValues()`**&#x20;– 10 Advanced JavaScript Interview Follow-ups**

## **1. Implement&#x20;**`removeValues()`**&#x20;without modifying the original array**

**Approach:&#x20;**`filter()`**&#x20;+&#x20;**`includes()`

```javascript
function removeValues(arr1, arr2) {
  return arr1.filter((value) => !arr2.includes(value));
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 6];

const result = removeValues(arr1, arr2);

console.log(result); // [1, 2, 5]
console.log(arr1); // [1, 2, 3, 4, 5]
```

**Explanation:**

- `filter()` creates a new array.
- `includes()` checks whether each value exists in `arr2`.
- `!` keeps only values that should not be removed.

**Complexity:**

- Time: O(n × m)
- Space: O(n) for the result.

## **2. Implement using&#x20;**`Set`**&#x20;with O(n + m) expected time**

**Optimized approach:**

```javascript
function removeValues(arr1, arr2) {
  const removeSet = new Set(arr2);

  return arr1.filter((value) => !removeSet.has(value));
}

console.log(removeValues([1, 2, 3, 4, 5, 3], [3, 4]));

// [1, 2, 5]
```

**Explanation:**

1. Create a Set from `arr2`.
2. Set membership checking is expected O(1).
3. Iterate through `arr1` once.
4. Keep values that are not in the Set.

**Complexity:**

| Operation   | Complexity        |
| ----------- | ----------------- |
| Create Set  | O(m) expected     |
| Filter arr1 | O(n) expected     |
| Total       | O(n + m) expected |
| Extra space | O(n + m)          |

`Set` uses SameValueZero equality, so it correctly recognizes `NaN` as equal to `NaN`.

## **3. Remove only one occurrence instead of all duplicates**

Suppose:

```javascript
const arr1 = [1, 2, 2, 2, 3];
const arr2 = [2];
```

Expected output:

```javascript
[1, 2, 2, 3];
```

Only the first matching occurrence is removed.

**Solution:**

```javascript
function removeOneOccurrence(arr1, arr2) {
  const result = [...arr1];

  for (const value of arr2) {
    const index = result.indexOf(value);

    if (index !== -1) {
      result.splice(index, 1);
    }
  }

  return result;
}

console.log(removeOneOccurrence([1, 2, 2, 2, 3], [2]));

// [1, 2, 2, 3]
```

**Important:** This removes at most one occurrence for each element in `arr2`.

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
const arr1 = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Orange" },
];

const arr2 = [{ id: 2, name: "Banana" }];
```

**Solution:**

```javascript
function removeObjectsById(arr1, arr2) {
  const idsToRemove = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => !idsToRemove.has(item.id));
}

console.log(removeObjectsById(arr1, arr2));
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

**Interview consideration:** Decide how to handle `null`, missing IDs, and duplicate IDs. The implementation above treats a missing `id` as `undefined`, so objects without IDs can also be removed if `arr2` contains an object without an ID.

## **5. What happens when arrays contain&#x20;**`NaN`**?**

Consider:

```javascript
const arr1 = [1, NaN, 2, NaN, 3];
const arr2 = [NaN];
```

Using `indexOf()`:

```javascript
console.log(arr1.indexOf(NaN));
// -1
```

Using `includes()`:

```javascript
console.log(arr1.includes(NaN));
// true
```

Using `Set`:

```javascript
const removeSet = new Set(arr2);

console.log(removeSet.has(NaN));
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
function removeValues(arr1, arr2) {
  const removeSet = new Set(arr2);

  return arr1.filter((value) => !removeSet.has(value));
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
const arr = [1, NaN, 3];

console.log(arr.indexOf(NaN)); // -1
console.log(arr.includes(NaN)); // true
```

Sparse-array example:

```javascript
const arr = [1, , 3];

console.log(arr.indexOf(undefined)); // -1
console.log(arr.includes(undefined)); // true
```

`includes()` reads the missing index as `undefined`, whereas `indexOf()` checks whether the index exists before comparing.

## **7. Use&#x20;**`Map`**&#x20;to preserve duplicate counts**

This approach is useful when you want to remove only as many occurrences as appear in `arr2`.

**Input:**

```javascript
const arr1 = [1, 2, 2, 2, 3, 4];
const arr2 = [2, 2, 4];
```

**Expected output:**

```javascript
[1, 2, 3];
```

There are three occurrences of `2` in `arr1`, but only two in `arr2`. Therefore, one `2` remains.

**Solution:**

```javascript
function removeValuesWithCounts(arr1, arr2) {
  const counts = new Map();

  // Count occurrences in arr2
  for (const value of arr2) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  const result = [];

  for (const value of arr1) {
    const count = counts.get(value) ?? 0;

    if (count > 0) {
      counts.set(value, count - 1);
    } else {
      result.push(value);
    }
  }

  return result;
}

console.log(removeValuesWithCounts([1, 2, 2, 2, 3, 4], [2, 2, 4]));

// [1, 2, 3]
```

**Step-by-step execution:**

Initial counts:

**Map created from&#x20;**`arr2`

| Key | Count |
| --- | ----- |
| 2   | 2     |
| 4   | 1     |

**Processing&#x20;**`arr1`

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

This is called a **multiset difference**: each occurrence in `arr2` removes at most one matching occurrence from `arr1`.

## **8. Remove values in-place using a two-pointer technique**

The two-pointer technique avoids repeatedly calling `splice()`.

**Idea:**

- `read` traverses the original array.
- `write` tracks where the next retained value should go.
- Copy retained values toward the beginning.
- Update the array length after traversal.

```javascript
function removeValuesInPlace(arr1, arr2) {
  const removeSet = new Set(arr2);

  let write = 0;

  for (let read = 0; read < arr1.length; read++) {
    if (!removeSet.has(arr1[read])) {
      arr1[write] = arr1[read];
      write++;
    }
  }

  arr1.length = write;

  return arr1;
}

const arr1 = [1, 2, 3, 4, 5, 3];

console.log(removeValuesInPlace(arr1, [3, 4]));
// [1, 2, 5]

console.log(arr1);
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

## **9. What happens when&#x20;**`arr1`**&#x20;contains sparse array holes?**

A sparse array contains empty slots.

```javascript
const arr1 = [1, , 3, undefined, 5];

console.log(arr1.length); // 5
console.log(1 in arr1); // false
console.log(3 in arr1); // true
```

There is a difference between an empty slot and an explicit `undefined`.

### **Behavior of different methods**

```javascript
const arr = [1, , 3];

console.log(arr.filter(() => true));
// [1, 3]

console.log(arr.includes(undefined));
// true

console.log(arr.indexOf(undefined));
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
function removeValues(arr1, arr2) {
  const removeSet = new Set(arr2);

  return arr1.filter((value) => !removeSet.has(value));
}

const arr1 = [1, , 3, undefined, 5];

console.log(removeValues(arr1, [undefined]));
// [1, 3, 5]
```

The hole is skipped by `filter()`, and the explicit `undefined` is removed.

### **Interview consideration**

If the requirement is to preserve sparse-array holes, you must explicitly decide how holes should behave.

For example, the two-pointer implementation can be adjusted to skip holes:

```javascript
function removeValuesInPlace(arr1, arr2) {
  const removeSet = new Set(arr2);
  let write = 0;

  for (let read = 0; read < arr1.length; read++) {
    if (!(read in arr1)) {
      continue;
    }

    const value = arr1[read];

    if (!removeSet.has(value)) {
      arr1[write++] = value;
    }
  }

  arr1.length = write;

  return arr1;
}
```

This produces a compact, dense array of retained elements, similar to `filter()`.

## **10. Implement multiset difference, where duplicate counts matter**

This is closely related to Question 7, but let's define the mathematical behavior clearly.

**Problem statement:**

Remove occurrences from `arr1` according to their frequency in `arr2`.

For each value:

\\[ \text{remainingCount}(x) = \max(0,\text{count}\_{arr1}(x)-\text{count}\_{arr2}(x)) \\]

### **Input**

```javascript
const arr1 = [1, 2, 2, 2, 3, 3, 4];
const arr2 = [2, 2, 3, 5];
```

### **Output**

```javascript
[1, 2, 3, 4];
```

### **Explanation**

| Value | Count in arr1 | Count in arr2 | Remaining |
| ----- | ------------- | ------------- | --------- |
| 1     | 1             | 0             | 1         |
| 2     | 3             | 2             | 1         |
| 3     | 2             | 1             | 1         |
| 4     | 1             | 0             | 1         |
| 5     | 0             | 1             | 0         |

### **Implementation**

```javascript
function multisetDifference(arr1, arr2) {
  const counts = new Map();

  for (const value of arr2) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  const result = [];

  for (const value of arr1) {
    const count = counts.get(value) ?? 0;

    if (count > 0) {
      counts.set(value, count - 1);
    } else {
      result.push(value);
    }
  }

  return result;
}

const arr1 = [1, 2, 2, 2, 3, 3, 4];
const arr2 = [2, 2, 3, 5];

console.log(multisetDifference(arr1, arr2));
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
3. How would you implement a generic `difference(arr1, arr2, comparator)` function?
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
const arr1 = [
  { id: 1, user: { name: "Alex" } },
  { id: 2, user: { name: "Sam" } },
];

const arr2 = [{ id: 1, user: { name: "Alex" } }];

console.log(arr1.includes(arr2[0])); // false
```

Even though the objects have identical properties, they are different object references.

### **Approach A: Compare nested objects using a comparator**

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;

  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  return keysA.every(
    (key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]),
  );
}

function removeValues(arr1, arr2) {
  return arr1.filter((item) => !arr2.some((value) => deepEqual(item, value)));
}
```

Example:

```javascript
const arr1 = [
  { id: 1, user: { name: "Alex" } },
  { id: 2, user: { name: "Sam" } },
];

const arr2 = [{ id: 1, user: { name: "Alex" } }];

console.log(removeValues(arr1, arr2));

// [{ id: 2, user: { name: "Sam" } }]
```

**Complexity:**

- Time: O(n × m × k), approximately, where `k` is the cost of comparing an object.
- Extra space: O(n) for the result, plus recursion stack.

**Important limitations:** This is a basic deep comparison for arrays and ordinary objects. It does not fully handle circular references, `Date`, `Map`, `Set`, getters, or special object types. Production deep equality needs an explicitly defined comparison policy.

### **Approach B: Compare using a unique identifier**

If objects have a unique `id`, this is generally preferable:

```javascript
function removeValues(arr1, arr2) {
  const ids = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => !ids.has(item.id));
}
```

Expected time: O(n + m).

This avoids expensive recursive comparisons.

## **2. Compare objects using multiple properties, such as&#x20;**`id`**&#x20;and&#x20;**`type`

Suppose two objects should match only when both `id` and `type` are equal.

**Input:**

```javascript
const arr1 = [
  { id: 1, type: "user", name: "Alex" },
  { id: 1, type: "admin", name: "Sam" },
  { id: 2, type: "user", name: "John" },
];

const arr2 = [{ id: 1, type: "user" }];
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
function removeByIdAndType(arr1, arr2) {
  const keys = new Set(
    arr2.map((item) => JSON.stringify([item.id, item.type])),
  );

  return arr1.filter((item) => {
    const key = JSON.stringify([item.id, item.type]);
    return !keys.has(key);
  });
}
```

Using an array as the serialized key avoids simple delimiter collisions such as `"1:user"` versus `"1:admin"`.

**Complexity:** O(n + m) expected, assuming bounded key serialization costs.

**Alternative:** Use nested Maps:

```javascript
function removeByIdAndType(arr1, arr2) {
  const lookup = new Map();

  for (const item of arr2) {
    if (!lookup.has(item.id)) {
      lookup.set(item.id, new Set());
    }

    lookup.get(item.id).add(item.type);
  }

  return arr1.filter((item) => !lookup.get(item.id)?.has(item.type));
}
```

This avoids string serialization and preserves the distinction between different JavaScript key types.

**Interview tip:** Prefer nested Maps when keys can be numbers, strings, objects, or other types. `Map` uses SameValueZero for key comparison.

## **3. Implement a generic&#x20;**`difference(arr1, arr2, comparator)`**&#x20;function**

A comparator allows callers to decide when two values are considered equal.

### **Problem statement**

Remove every element from `arr1` that matches at least one element in `arr2`, according to the supplied comparator.

### **Implementation**

```javascript
function difference(arr1, arr2, comparator = Object.is) {
  return arr1.filter((item) => !arr2.some((value) => comparator(item, value)));
}
```

### **Example 1: Primitive values**

```javascript
console.log(difference([1, 2, 3, 4], [2, 4]));

// [1, 3]
```

### **Example 2: Objects by ID**

```javascript
const arr1 = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sam" },
  { id: 3, name: "John" },
];

const arr2 = [{ id: 2 }, { id: 3 }];

const result = difference(arr1, arr2, (a, b) => a.id === b.id);

console.log(result);
// [{ id: 1, name: "Alex" }]
```

### **Example 3: Multiple properties**

```javascript
const result = difference(
  [
    { id: 1, type: "user" },
    { id: 1, type: "admin" },
  ],
  [{ id: 1, type: "user" }],
  (a, b) => a.id === b.id && a.type === b.type,
);

console.log(result);
// [{ id: 1, type: "admin" }]
```

**Complexity:**

- Time: O(n × m × c), where `c` is the comparator cost.
- Result space: O(n).

The comparator approach is flexible, but it can be slow for large arrays because it repeatedly scans `arr2`.

For primitive values or simple keys, prefer a `Set` or `Map` lookup.

## **4. Handle arrays containing&#x20;**`NaN`**,&#x20;**`undefined`**,&#x20;**`null`**, and objects**

First, decide the equality rules.

Consider these values:

```javascript
const arr1 = [NaN, undefined, null, { id: 1 }, { id: 2 }];

const arr2 = [NaN, undefined, null, { id: 1 }];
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
function removeValues(arr1, arr2) {
  const primitiveSet = new Set();
  const objectIds = new Set();

  for (const value of arr2) {
    if (value !== null && typeof value === "object") {
      objectIds.add(value.id);
    } else {
      primitiveSet.add(value);
    }
  }

  return arr1.filter((value) => {
    if (value !== null && typeof value === "object") {
      return !objectIds.has(value.id);
    }

    return !primitiveSet.has(value);
  });
}
```

Example:

```javascript
const arr1 = [NaN, undefined, null, { id: 1 }, { id: 2 }];

const arr2 = [NaN, undefined, null, { id: 1 }];

console.log(removeValues(arr1, arr2));

// [{ id: 2 }]
```

**Important:** This implementation assumes that every object has a meaningful `id`. If an object has no ID, it may unintentionally match another object with a missing ID. Validate IDs or define a separate policy for objects without IDs.

Also, objects with the same ID are considered equal even if their other properties differ. That is a deliberate comparison rule, not deep equality.

## **5. Implement the solution without allocating a new array**

If modifying the original array is allowed, use a read pointer and a write pointer.

### **Problem statement**

Remove all values in `arr2` from `arr1`, while reusing the original array.

### **Implementation**

```javascript
function removeValuesInPlace(arr1, arr2) {
  const removeSet = new Set(arr2);

  let write = 0;

  for (let read = 0; read < arr1.length; read++) {
    const value = arr1[read];

    if (!removeSet.has(value)) {
      arr1[write] = value;
      write++;
    }
  }

  arr1.length = write;

  return arr1;
}
```

Example:

```javascript
const arr1 = [1, 2, 3, 4, 5, 3];

removeValuesInPlace(arr1, [3, 4]);

console.log(arr1);
// [1, 2, 5]
```

### **Why does this work?**

- `read` examines every original position.
- `write` points to the next position for a retained value.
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
const arr1 = [5, 2, 8, 1, 4, 2, 9];
const arr2 = [2, 4];
```

**Expected output:**

```javascript
[5, 8, 1, 9];
```

### **Non-mutating solution**

```javascript
function removeValues(arr1, arr2) {
  const removeSet = new Set(arr2);

  return arr1.filter((value) => !removeSet.has(value));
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
function removeWithIncludes(arr1, arr2) {
  return arr1.filter((value) => !arr2.includes(value));
}
```

Expected time complexity: O(n × m).

### **Approach B:&#x20;**`filter()`**&#x20;+&#x20;**`Set`

```javascript
function removeWithSet(arr1, arr2) {
  const removeSet = new Set(arr2);

  return arr1.filter((value) => !removeSet.has(value));
}
```

Expected time complexity: O(n + m).

### **Benchmark code**

```javascript
function benchmark(fn, arr1, arr2, iterations = 5) {
  // Warm-up
  fn(arr1, arr2);

  const start = performance.now();

  for (let i = 0; i < iterations; i++) {
    fn(arr1, arr2);
  }

  const end = performance.now();

  return (end - start) / iterations;
}

const arr1 = Array.from({ length: 100_000 }, (_, i) => i);

const arr2 = Array.from({ length: 10_000 }, (_, i) => i * 2);

console.log("includes:", benchmark(removeWithIncludes, arr1, arr2), "ms");

console.log("Set:", benchmark(removeWithSet, arr1, arr2), "ms");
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

- `arr1` contains 100 million records.
- `arr2` contains 20 million records.
- Creating a complete result array could consume substantial additional memory.

There are several strategies.

### **Approach A: Process data in chunks**

Instead of processing the entire dataset at once, process smaller batches.

```javascript
function* removeValuesInChunks(arr1, removeSet, chunkSize = 10_000) {
  for (let start = 0; start < arr1.length; start += chunkSize) {
    const end = Math.min(start + chunkSize, arr1.length);

    for (let i = start; i < end; i++) {
      const value = arr1[i];

      if (!removeSet.has(value)) {
        yield value;
      }
    }
  }
}
```

Usage:

```javascript
const arr1 = [1, 2, 3, 4, 5, 6];
const removeSet = new Set([2, 4]);

for (const value of removeValuesInChunks(arr1, removeSet, 2)) {
  console.log(value);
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

**Limitation:** `arr1` and `removeSet` are still in memory. Chunking reduces result-memory requirements, but does not solve the problem if the input arrays themselves cannot fit in memory.

### **Approach B: Use a database**

If the data already lives in a database, perform the difference there instead of loading everything into JavaScript.

For example, SQL:

```sql
SELECT a.*
FROM arr1 AS a
WHERE NOT EXISTS (
  SELECT 1
  FROM arr2 AS b
  WHERE b.id = a.id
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
