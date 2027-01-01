# **Elements of One Array Which Are Not Present in Another Array**

## **1. Problem Statement**

Given two arrays, `arr1` and `arr2`, return the elements of `arr1` that are not present in `arr2`.

The original arrays should remain unchanged.

## **2. Input**

```javascript
const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4];
```

## **3. Output**

```javascript
[1, 3];
```

## **4. Explanation**

- `1` is not present in `arr2`, so keep it.
- `2` is present in `arr2`, so remove it.
- `3` is not present in `arr2`, so keep it.
- `4` is present in `arr2`, so remove it.

Result: `[1, 3]`.

## **5. Approach 1: Using&#x20;**`filter()`**&#x20;and&#x20;**`indexOf()`

Your first implementation:

```javascript
function elementsNotPresent(arr1, arr2) {
  return arr1.filter(function (value) {
    return this.indexOf(value) < 0;
  }, arr2);
}

const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4];

console.log(elementsNotPresent(arr1, arr2));
// [1, 3]
```

### **Explanation**

```javascript
arr1.filter(function (value) {
  return this.indexOf(value) < 0;
}, arr2);
```

The second argument of `filter()` is `thisArg`.

Here:

```javascript
this === arr2;
```

Therefore:

```javascript
this.indexOf(value);
```

searches for the current `arr1` element inside `arr2`.

| Current value | `arr2.indexOf(value)` | Condition | Result |
| ------------- | --------------------- | --------- | ------ |
| 1             | -1                    | true      | Keep   |
| 2             | 0                     | false     | Remove |
| 3             | -1                    | true      | Keep   |
| 4             | 1                     | false     | Remove |

**Complexity:**

- Time: O(n × m).
- Space: O(n) for the resulting array.

## **6. Approach 2: Using&#x20;**`filter()`**&#x20;and&#x20;**`includes()`

Your second implementation:

```javascript
function elementsNotPresent(arr1, arr2) {
  return arr1.filter((value) => !arr2.includes(value));
}

const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4];

console.log(elementsNotPresent(arr1, arr2));
// [1, 3]
```

### **Explanation**

1. `filter()` iterates through `arr1`.
2. `includes()` checks whether each value exists in `arr2`.
3. `!` reverses the result.
4. Only values not found in `arr2` are retained.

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
function elementsNotPresent(arr1, arr2) {
  const lookup = new Set(arr2);

  return arr1.filter((value) => !lookup.has(value));
}

const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4];

console.log(elementsNotPresent(arr1, arr2));
// [1, 3]
```

### **Explanation**

1. Convert `arr2` into a Set.
2. Iterate through `arr1`.
3. Check membership using `Set.has()`.
4. Keep values that are not present.

**Complexity:**

| Operation   | Complexity                 |
| ----------- | -------------------------- |
| Create Set  | O(m) expected              |
| Filter arr1 | O(n) expected              |
| Total       | O(n + m) expected          |
| Extra space | O(n + m), including result |

## **8. Important Edge Cases**

### **Case 1: Empty second array**

```javascript
elementsNotPresent([1, 2, 3], []);
// [1, 2, 3]
```

### **Case 2: Empty first array**

```javascript
elementsNotPresent([], [1, 2]);
// []
```

### **Case 3: Duplicate values**

```javascript
elementsNotPresent([1, 2, 2, 3], [2]);
// [1, 3]
```

All occurrences of `2` are removed.

### **Case 4:&#x20;**`NaN`

```javascript
elementsNotPresent([1, NaN, 2], [NaN]);
// [1, 2]
```

The Set and `includes()` approaches handle this correctly. The `indexOf()` approach does not find `NaN`.

### **Case 5: Objects**

```javascript
const arr1 = [{ id: 1 }, { id: 2 }];
const arr2 = [{ id: 1 }];

console.log(elementsNotPresent(arr1, arr2));
```

A normal Set compares objects by reference, so the `{ id: 1 }` object in `arr1` is not considered equal to the different `{ id: 1 }` object in `arr2`.

To compare by ID:

```javascript
function elementsNotPresent(arr1, arr2) {
  const ids = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => !ids.has(item.id));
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
const arr1 = [1, 2, 3, 4, 5, 2];
const arr2 = [2, 4, 6];
```

Before implementing the solutions, understand these three operations:

| Operation            | Meaning                         | Example        |
| -------------------- | ------------------------------- | -------------- |
| Difference           | In first array, not second      | `[1, 3, 5]`    |
| Intersection         | Present in both                 | `[2, 4]`       |
| Symmetric difference | Present in either, but not both | `[1, 3, 5, 6]` |

## **1. Return elements present in both arrays (intersection)**

**Problem statement:** Return elements from `arr1` that also exist in `arr2`.

### **Approach A:&#x20;**`filter()`**&#x20;+&#x20;**`includes()`

```javascript
function intersection(arr1, arr2) {
  return arr1.filter((value) => arr2.includes(value));
}

console.log(intersection([1, 2, 3, 4, 5], [2, 4, 6]));

// [2, 4]
```

- Time: O(n × m).
- Space: O(n) for the result.

### **Approach B:&#x20;**`filter()`**&#x20;+&#x20;**`Set`

```javascript
function intersection(arr1, arr2) {
  const lookup = new Set(arr2);

  return arr1.filter((value) => lookup.has(value));
}

console.log(intersection([1, 2, 3, 4, 5], [2, 4, 6]));

// [2, 4]
```

- Expected time: O(n + m).
- Space: O(n + m), including the Set and result.

**Important:** If `arr1` contains duplicates, this approach preserves them.

```javascript
intersection([1, 2, 2, 3], [2]);
// [2, 2]
```

## **2. Return unique elements from both arrays (symmetric difference)**

**Problem statement:** Return values that appear in exactly one of the arrays.

Input:

```javascript
const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4, 5, 6];
```

Output:

```javascript
[1, 3, 5, 6];
```

### **Approach: Two Sets**

```javascript
function symmetricDifference(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);

  const result = [];

  for (const value of set1) {
    if (!set2.has(value)) {
      result.push(value);
    }
  }

  for (const value of set2) {
    if (!set1.has(value)) {
      result.push(value);
    }
  }

  return result;
}

console.log(symmetricDifference([1, 2, 3, 4], [2, 4, 5, 6]));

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
function uniqueDifference(arr1, arr2) {
  const removeSet = new Set(arr2);

  const result = arr1.filter((value) => !removeSet.has(value));

  return [...new Set(result)];
}

console.log(uniqueDifference([1, 2, 2, 3, 3, 4], [2]));

// [1, 3, 4]
```

### **Alternative: Use Set directly**

```javascript
function uniqueDifference(arr1, arr2) {
  const removeSet = new Set(arr2);
  const result = new Set();

  for (const value of arr1) {
    if (!removeSet.has(value)) {
      result.add(value);
    }
  }

  return [...result];
}
```

**Important:** Set removes duplicate primitive values, but objects are compared by reference.

```javascript
const result = new Set([{ id: 1 }, { id: 1 }]);

console.log(result.size); // 2
```

These are two different object references.

## **4. Compare objects by&#x20;**`id`

When objects have different references but the same ID, compare their IDs instead.

**Input:**

```javascript
const arr1 = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sam" },
  { id: 3, name: "John" },
];

const arr2 = [{ id: 2, name: "Sam" }];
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
function differenceById(arr1, arr2) {
  const ids = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => !ids.has(item.id));
}

console.log(differenceById(arr1, arr2));
```

### **Intersection by ID**

```javascript
function intersectionById(arr1, arr2) {
  const ids = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => ids.has(item.id));
}
```

### **Symmetric difference by ID**

```javascript
function symmetricDifferenceById(arr1, arr2) {
  const ids1 = new Set(arr1.map((item) => item.id));
  const ids2 = new Set(arr2.map((item) => item.id));

  return [
    ...arr1.filter((item) => !ids2.has(item.id)),
    ...arr2.filter((item) => !ids1.has(item.id)),
  ];
}
```

**Complexity:** Expected O(n + m) time and O(n + m) space.

Note that symmetric difference by ID treats objects with the same ID as equal, even if their other properties differ.

## **5. Implement without modifying either original array**

The `filter()` approach naturally creates a new result array.

```javascript
function difference(arr1, arr2) {
  const lookup = new Set(arr2);

  return arr1.filter((value) => !lookup.has(value));
}

const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4];

const result = difference(arr1, arr2);

console.log(result); // [1, 3]
console.log(arr1); // [1, 2, 3, 4]
console.log(arr2); // [2, 4]
```

### **Verify that the inputs are unchanged**

```javascript
const arr1 = [1, 2, 3];
const arr2 = [2];

const copy1 = [...arr1];
const copy2 = [...arr2];

difference(arr1, arr2);

console.log(JSON.stringify(arr1) === JSON.stringify(copy1)); // true

console.log(JSON.stringify(arr2) === JSON.stringify(copy2)); // true
```

For nested objects, spreading an array creates only a shallow copy. However, this implementation does not mutate the objects themselves.

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m), including lookup and result.

## **6. Implement in-place using two pointers**

**Problem statement:** Remove every value from `arr1` that exists in `arr2`, modifying `arr1` while preserving the order of retained values.

### **Solution**

```javascript
function differenceInPlace(arr1, arr2) {
  const lookup = new Set(arr2);

  let write = 0;

  for (let read = 0; read < arr1.length; read++) {
    if (!lookup.has(arr1[read])) {
      arr1[write] = arr1[read];
      write++;
    }
  }

  arr1.length = write;

  return arr1;
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [2, 4];

console.log(differenceInPlace(arr1, arr2));
// [1, 3, 5]
```

### **How the pointers work**

- `read`: examines each original element.
- `write`: tracks the next position for a retained element.
- When a value should be kept, copy it to `arr1[write]`.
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
function setDifference(arr1, arr2) {
  const lookup = new Set(arr2);

  return arr1.filter((value) => !lookup.has(value));
}

console.log(setDifference([1, 2, 2, 2, 3], [2]));

// [1, 3]
```

All occurrences of `2` are removed.

### **Multiset difference**

Multiset difference considers duplicate counts.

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

console.log(multisetDifference([1, 2, 2, 2, 3], [2]));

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
const arr = [1, , 3];

console.log(arr.length); // 3
console.log(1 in arr); // false
```

An empty slot is not the same as an explicit `undefined`.

### **Compare the methods**

```javascript
const arr = [1, , 3];

console.log(arr.filter(() => true));
// [1, 3]

console.log(arr.includes(undefined));
// true

console.log(arr.indexOf(undefined));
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
const arr1 = [1, , 3];
const arr2 = [undefined];

console.log(arr1.filter((value) => !arr2.includes(value)));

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
function differenceIgnoreCase(arr1, arr2) {
  const lookup = new Set(arr2.map((value) => value.toLowerCase()));

  return arr1.filter((value) => !lookup.has(value.toLowerCase()));
}

const arr1 = ["Apple", "Banana", "Orange"];
const arr2 = ["apple", "ORANGE"];

console.log(differenceIgnoreCase(arr1, arr2));

// ["Banana"]
```

This preserves the original casing of retained values.

### **Approach B:&#x20;**`localeCompare()`

```javascript
function differenceIgnoreCase(arr1, arr2) {
  return arr1.filter(
    (value) =>
      !arr2.some(
        (other) =>
          value.localeCompare(other, undefined, { sensitivity: "accent" }) ===
          0,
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
function* differenceGenerator(arr1, arr2) {
  const lookup = new Set(arr2);

  for (const value of arr1) {
    if (!lookup.has(value)) {
      yield value;
    }
  }
}
```

### **Usage**

```javascript
const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [2, 4];

const result = differenceGenerator(arr1, arr2);

console.log([...result]);
// [1, 3, 5, 6]
```

### **Process values one at a time**

```javascript
const result = differenceGenerator([1, 2, 3, 4, 5, 6], [2, 4]);

for (const value of result) {
  console.log(value);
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
const result = differenceGenerator([1, 2, 3, 4, 5, 6], [2, 4]);

for (const value of result) {
  console.log(value);

  if (value === 3) {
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
function* differenceGenerator(source, exclusions) {
  const lookup = new Set(exclusions);

  for (const value of source) {
    if (!lookup.has(value)) {
      yield value;
    }
  }
}
```

Example:

```javascript
const source = new Set([1, 2, 3, 4, 5]);
const exclusions = new Set([2, 4]);

console.log([...differenceGenerator(source, exclusions)]);

// [1, 3, 5]
```

### **Complexity**

| Resource            | Complexity        |
| ------------------- | ----------------- |
| Time                | O(n + m) expected |
| Lookup memory       | O(m)              |
| Result array memory | O(1) additional   |
| Output              | Lazy              |

The generator avoids allocating a complete result array, but it still stores `arr2` in a Set.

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
