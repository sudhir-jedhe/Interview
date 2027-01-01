# **Find Non-Common Elements Between Two Arrays (Array Difference)**

Your code finds elements from `ar1` that are **not present in&#x20;**`ar2`.

This operation is called **Array Difference** or **Relative Complement**, not intersection.

## **1. Problem Statement**

Given two arrays, return elements from the first array that do not exist in the second array.

### **Input**

```javascript
const ar1 = [1, 2, 3, 4];
const ar2 = [2, 4];
```

### **Output**

```javascript
[1, 3];
```

### **Explanation**

- `1` is not present in `ar2`.
- `2` is present, so exclude it.
- `3` is not present, so include it.
- `4` is present, so exclude it.

## **2. Approach 1 – Using&#x20;**`filter()`**&#x20;and&#x20;**`indexOf()`

Your first implementation:

```javascript
const unCommon = ar1.filter(function (i) {
  return this.indexOf(i) < 0;
}, ar2);

console.log(unCommon); // [1, 3]
```

### **How does the second argument work?**

The second argument of `filter()` is called `thisArg`.

```javascript
array.filter(callback, thisArg);
```

Inside a regular callback function, `this` refers to the supplied `thisArg`.

Therefore:

```javascript
this.indexOf(i);
```

is equivalent to:

```javascript
ar2.indexOf(i);
```

For every element in `ar1`, we check whether it exists in `ar2`.

**Complexity:**

- Time: O(n × m)
- Space: O(k), where `k` is the number of matching output elements.

Here, `n` and `m` are the lengths of the two arrays.

## **3. Approach 2 – Using&#x20;**`filter()`**&#x20;and&#x20;**`includes()`

Your second implementation is simpler:

```javascript
const unCommon = ar1.filter((value) => {
  return !ar2.includes(value);
});

console.log(unCommon); // [1, 3]
```

Or:

```javascript
const unCommon = ar1.filter((value) => !ar2.includes(value));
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
function difference(arr1, arr2) {
  const set = new Set(arr2);

  return arr1.filter((value) => !set.has(value));
}

const ar1 = [1, 2, 3, 4];
const ar2 = [2, 4];

console.log(difference(ar1, ar2)); // [1, 3]
```

### **How does it work?**

1. Convert `ar2` into a Set.
2. Iterate over `ar1`.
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
const ar1 = [1, 2, 3, 4];
const ar2 = [2, 4, 5, 6];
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
function difference(arr1, arr2) {
  const set2 = new Set(arr2);

  return arr1.filter((value) => !set2.has(value));
}

function intersection(arr1, arr2) {
  const set2 = new Set(arr2);

  return arr1.filter((value) => set2.has(value));
}

function symmetricDifference(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);

  return [
    ...arr1.filter((value) => !set2.has(value)),
    ...arr2.filter((value) => !set1.has(value)),
  ];
}

const ar1 = [1, 2, 3, 4];
const ar2 = [2, 4, 5, 6];

console.log(difference(ar1, ar2));
// [1, 3]

console.log(intersection(ar1, ar2));
// [2, 4]

console.log(symmetricDifference(ar1, ar2));
// [1, 3, 5, 6]
```

## **6. Important interview edge cases**

### **A. Duplicate elements**

```javascript
const ar1 = [1, 2, 2, 3, 4];
const ar2 = [2, 4];

console.log(difference(ar1, ar2));
// [1, 3]
```

Notice that duplicates of excluded values are removed because those values exist in `ar2`.

However:

```javascript
const ar1 = [1, 1, 2, 3];
const ar2 = [2];

console.log(difference(ar1, ar2));
// [1, 1, 3]
```

Duplicates in the first array are preserved.

### **B. Empty arrays**

```javascript
difference([], [1, 2]); // []
difference([1, 2], []); // [1, 2]
```

### **C. Objects**

```javascript
const a = [{ id: 1 }, { id: 2 }];
const b = [{ id: 1 }];

console.log(difference(a, b).length); // 2
```

Why?

JavaScript compares objects by reference, not by their contents. The two `{ id: 1 }` objects are different references.

For object comparison by `id`:

```javascript
function differenceById(arr1, arr2) {
  const ids = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => !ids.has(item.id));
}

const a = [{ id: 1 }, { id: 2 }];
const b = [{ id: 1 }];

console.log(differenceById(a, b));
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

**Important distinction:** Your original implementation computes `ar1 − ar2`, not a symmetric difference. It checks only whether elements of the first array exist in the second array. `<MemoryCite />`

# **JavaScript Array Intersection, Difference & Set – 8 Interview Questions**

Let's solve all eight questions with JavaScript implementations, examples, edge cases, and complexity analysis.

We'll use these arrays:

```javascript
const arr1 = [1, 2, 2, 3, 4];
const arr2 = [2, 2, 4, 5, 6];
```

## **1. How would you implement array intersection without using&#x20;**`includes()`**?**

**Intersection** means finding elements that exist in both arrays.

### **Approach 1 – Using&#x20;**`Set.has()`

```javascript
function intersection(arr1, arr2) {
  const set = new Set(arr2);

  return arr1.filter((value) => set.has(value));
}

console.log(intersection([1, 2, 3, 4], [2, 4, 5, 6]));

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
function intersection(arr1, arr2) {
  const result = [];

  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        result.push(arr1[i]);
        break;
      }
    }
  }

  return result;
}

console.log(intersection([1, 2, 3, 4], [2, 4, 5, 6]));

// [2, 4]
```

**Complexity:**

- Time: O(n × m).
- Space: O(k).

Note: This nested-loop implementation preserves duplicates from `arr1`. It is not a mathematical set intersection when duplicate values exist.

## **2. How would you find symmetric difference between two arrays?**

Symmetric difference means elements that exist in either array, but not in both.

Mathematically:

\\[ (A-B)\cup(B-A) \\]

Example:

```javascript
const arr1 = [1, 2, 3, 4];
const arr2 = [2, 4, 5, 6];

// Output: [1, 3, 5, 6]
```

### **Approach 1 – Using Set**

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

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m).

### **Approach 2 – Reusable difference function**

```javascript
function difference(arr1, arr2) {
  const set = new Set(arr2);

  return arr1.filter((value) => !set.has(value));
}

function symmetricDifference(arr1, arr2) {
  return [...difference(arr1, arr2), ...difference(arr2, arr1)];
}
```

This is easier to maintain because we reuse the difference implementation.

## **3. How would you remove duplicates from the result?**

The simplest approach is using `Set`.

```javascript
function uniqueIntersection(arr1, arr2) {
  const set2 = new Set(arr2);

  return [...new Set(arr1.filter((value) => set2.has(value)))];
}

console.log(uniqueIntersection([1, 2, 2, 3, 4, 4], [2, 2, 4, 5]));

// [2, 4]
```

Another approach is to use a Set while iterating:

```javascript
function uniqueIntersection(arr1, arr2) {
  const set2 = new Set(arr2);
  const result = new Set();

  for (const value of arr1) {
    if (set2.has(value)) {
      result.add(value);
    }
  }

  return [...result];
}
```

### **Difference between the two implementations**

| Implementation     | Duplicate handling                   |
| ------------------ | ------------------------------------ |
| `filter()` + `Set` | Removes duplicates after filtering   |
| Result `Set`       | Prevents duplicates during insertion |

**Complexity:**

- Time: O(n + m) expected.
- Space: O(m + k).

## **4. How would you compare objects by a specific property?**

JavaScript compares objects by reference, not by their contents.

```javascript
const a = { id: 1 };
const b = { id: 1 };

console.log(a === b); // false
```

Although both objects have the same `id`, they are different objects.

### **Approach – Compare using object ID**

```javascript
function intersectionById(arr1, arr2) {
  const ids = new Set(arr2.map((item) => item.id));

  return arr1.filter((item) => ids.has(item.id));
}

const users1 = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];

const users2 = [
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];

console.log(intersectionById(users1, users2));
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
function intersectionBy(arr1, arr2, getKey) {
  const keys = new Set(arr2.map(getKey));

  return arr1.filter((item) => keys.has(getKey(item)));
}

const result = intersectionBy(users1, users2, (user) => user.id);

console.log(result);
```

Now we can compare by different properties:

```javascript
// Compare by name.
intersectionBy(users1, users2, (user) => user.name);

// Compare by id.
intersectionBy(users1, users2, (user) => user.id);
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
const arr = [10, 20, 30];
const set = new Set(arr);

console.log(arr.includes(20)); // true
console.log(set.has(20)); // true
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
const set = new Set();

set.add(10);
set.add(20);
set.add(30);

console.log([...set]);
// [10, 20, 30]
```

Adding an existing value does not create another entry:

```javascript
const set = new Set([10, 20, 10, 30, 20]);

console.log([...set]);
// [10, 20, 30]
```

Deleting and adding a value again places it at the end:

```javascript
const set = new Set([10, 20, 30]);

set.delete(20);
set.add(20);

console.log([...set]);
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
const set = new Set();

set.add(NaN);
set.add(NaN);

console.log(set.size); // 1
console.log(set.has(NaN)); // true
```

Interestingly:

```javascript
console.log(NaN === NaN); // false
```

But Set considers them equivalent.

### **Example 2 – Duplicate primitive values**

```javascript
const set = new Set([1, 1, 2, 2, 3]);

console.log([...set]);
// [1, 2, 3]
```

### **Example 3 – Objects**

```javascript
const obj1 = { id: 1 };
const obj2 = { id: 1 };

const set = new Set([obj1, obj2]);

console.log(set.size); // 2
```

Although the objects have identical properties, they are different references.

## **8. How would you implement difference while preserving duplicate counts (multiset difference)?**

This is a particularly interesting interview question.

Normal array difference checks only whether a value exists.

But **multiset difference** considers how many times each value appears.

Consider:

```javascript
const arr1 = [1, 2, 2, 2, 3, 4];
const arr2 = [2, 2, 4];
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

| Value | Count in arr1 | Count in arr2 | Remaining |
| ----- | ------------- | ------------- | --------- |
| 1     | 1             | 0             | 1         |
| 2     | 3             | 2             | 1         |
| 3     | 1             | 0             | 1         |
| 4     | 1             | 1             | 0         |

### **Approach – Using Map frequency counting**

```javascript
function multisetDifference(arr1, arr2) {
  const frequency = new Map();

  // Count occurrences in arr2.
  for (const value of arr2) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  const result = [];

  for (const value of arr1) {
    const count = frequency.get(value) || 0;

    if (count > 0) {
      // Consume one matching occurrence.
      frequency.set(value, count - 1);
    } else {
      result.push(value);
    }
  }

  return result;
}

console.log(multisetDifference([1, 2, 2, 2, 3, 4], [2, 2, 4]));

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

Then we iterate through `arr1`.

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
- Space: O(u), where `u` is the number of unique values in `arr2`, plus output space.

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
5. Implement `intersectionBy()` that accepts a custom comparison key.
6. Implement array difference without using `Set`, `Map`, `includes()`, or `indexOf()`.

**Important senior-level distinction:** Set-based operations implement mathematical set semantics (unique values). Map frequency counting implements multiset semantics (duplicate counts matter). Choosing the correct one depends on the actual requirement.&#x20;

# **JavaScript Array Operations – 6 Interview Problems**

These six problems cover both **Set-based operations** and **multiset operations** (where duplicate counts matter).

We'll use these arrays for examples:

```javascript
const arr1 = [1, 2, 2, 2, 3, 4];
const arr2 = [2, 2, 4, 5, 5];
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
function union(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}

console.log(union([1, 2, 2, 3], [2, 3, 4]));
// [1, 2, 3, 4]
```

### **Approach 2 – Without Set**

```javascript
function union(arr1, arr2) {
  const result = [];

  for (const value of [...arr1, ...arr2]) {
    let exists = false;

    for (const item of result) {
      if (Object.is(item, value) || (item === 0 && value === 0)) {
        exists = true;
        break;
      }
    }

    if (!exists) {
      result.push(value);
    }
  }

  return result;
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

| Value | arr1 count | arr2 count | Result count |
| ----- | ---------- | ---------- | ------------ |
| 1     | 1          | 0          | 0            |
| 2     | 3          | 2          | 2            |
| 3     | 1          | 0          | 0            |
| 4     | 1          | 1          | 1            |

### **Optimized approach – Map frequency counter**

```javascript
function intersectionMultiSet(arr1, arr2) {
  const frequency = new Map();
  const result = [];

  // Count values in arr2.
  for (const value of arr2) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  // Consume matching occurrences.
  for (const value of arr1) {
    const count = frequency.get(value) || 0;

    if (count > 0) {
      result.push(value);
      frequency.set(value, count - 1);
    }
  }

  return result;
}

console.log(intersectionMultiSet([1, 2, 2, 2, 3, 4], [2, 2, 4, 5]));

// [2, 2, 4]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + k), where `u` is the number of unique values in `arr2` and `k` is output size.

**Interview point:** Why do we decrement the frequency?

Because every matching element can be consumed only once. This ensures that the result contains no more copies than either input array.

## **3. Find difference while preserving duplicate counts**

**Problem statement:** Remove matching occurrences from `arr1` according to their frequency in `arr2`.

This is multiset subtraction:

\\[ count\_{result}(x)=\max(0,count\_{arr1}(x)-count\_{arr2}(x)) \\]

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
function differenceMultiSet(arr1, arr2) {
  const frequency = new Map();
  const result = [];

  // Count occurrences in arr2.
  for (const value of arr2) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  for (const value of arr1) {
    const count = frequency.get(value) || 0;

    if (count > 0) {
      // Remove one occurrence.
      frequency.set(value, count - 1);
    } else {
      // No matching occurrence remains.
      result.push(value);
    }
  }

  return result;
}

console.log(differenceMultiSet([1, 2, 2, 2, 3, 4], [2, 2, 4]));

// [1, 2, 3]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + k).

**Important:** This operation is directional. `differenceMultiSet(arr1, arr2)` is not necessarily equal to `differenceMultiSet(arr2, arr1)`.

## **4. Find symmetric difference while preserving duplicate counts**

**Problem statement:** Return all values that remain after removing the common occurrences from both arrays.

For each value:

\\[ count\_{result}(x)=|count\_{arr1}(x)-count\_{arr2}(x)| \\]

**Input:**

```javascript
[1, 2, 2, 2, 3, 4][(2, 2, 4, 5, 5)];
```

**Output:**

```javascript
[1, 2, 3, 5, 5];
```

Why?

| Value | arr1 count | arr2 count | Result count |
| ----- | ---------- | ---------- | ------------ |
| 1     | 1          | 0          | 1            |
| 2     | 3          | 2          | 1            |
| 3     | 1          | 0          | 1            |
| 4     | 1          | 1          | 0            |
| 5     | 0          | 2          | 2            |

### **Solution – Map frequency counter**

```javascript
function symmetricDifferenceMultiSet(arr1, arr2) {
  const frequency = new Map();
  const result = [];

  // Count arr2 occurrences.
  for (const value of arr2) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  // Consume matching values from arr1.
  for (const value of arr1) {
    const count = frequency.get(value) || 0;

    if (count > 0) {
      frequency.set(value, count - 1);
    } else {
      result.push(value);
    }
  }

  // Remaining values belong to arr2.
  for (const [value, count] of frequency) {
    for (let i = 0; i < count; i++) {
      result.push(value);
    }
  }

  return result;
}

console.log(symmetricDifferenceMultiSet([1, 2, 2, 2, 3, 4], [2, 2, 4, 5, 5]));

// [1, 2, 3, 5, 5]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + k).

Notice that this implementation preserves the order of unmatched elements from `arr1`, followed by the remaining values from `arr2`.

## **5. Implement&#x20;**`intersectionBy()`**&#x20;with a custom comparison key**

**Problem statement:** Find common objects based on a selected property instead of object reference.

**Input:**

```javascript
const users1 = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
];

const users2 = [
  { id: 2, name: "David" },
  { id: 3, name: "Mike" },
  { id: 4, name: "Alex" },
];
```

**Output:** Objects from `users1` whose IDs appear in `users2`.

### **Solution**

```javascript
function intersectionBy(arr1, arr2, getKey) {
  const keys = new Set(arr2.map(getKey));

  return arr1.filter((item) => keys.has(getKey(item)));
}

const result = intersectionBy(users1, users2, (user) => user.id);

console.log(result);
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
intersectionBy(users1, users2, (user) => user.id);

// Compare by name.
intersectionBy(users1, users2, (user) => user.name);

// Compare by department.
intersectionBy(employees1, employees2, (employee) => employee.department);
```

### **Advanced: Preserve duplicate counts**

If you want object intersection by key while preserving minimum duplicate counts, use a frequency Map:

```javascript
function intersectionByMultiSet(arr1, arr2, getKey) {
  const frequency = new Map();
  const result = [];

  for (const item of arr2) {
    const key = getKey(item);

    frequency.set(key, (frequency.get(key) || 0) + 1);
  }

  for (const item of arr1) {
    const key = getKey(item);
    const count = frequency.get(key) || 0;

    if (count > 0) {
      result.push(item);
      frequency.set(key, count - 1);
    }
  }

  return result;
}
```

**Complexity:** O(n + m) expected time and O(u + k) space.

## **6. Implement array difference without&#x20;**`Set`**,&#x20;**`Map`**,&#x20;**`includes()`**, or&#x20;**`indexOf()`

**Problem statement:** Find values in `arr1` that do not exist in `arr2`, without using built-in membership lookup methods or collection types.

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
function difference(arr1, arr2) {
  const result = [];

  for (let i = 0; i < arr1.length; i++) {
    let found = false;

    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        found = true;
        break;
      }
    }

    if (!found) {
      result.push(arr1[i]);
    }
  }

  return result;
}

console.log(difference([1, 2, 2, 3, 4], [2, 4]));

// [1, 3]
```

**Complexity:**

- Time: O(n × m).
- Space: O(k).

### **Approach 2 – Sorting + two pointers**

This approach avoids all the prohibited methods and improves the time complexity.

```javascript
function differenceSorted(arr1, arr2) {
  const a = [...arr1].sort((x, y) => x - y);
  const b = [...arr2].sort((x, y) => x - y);

  const result = [];

  let i = 0;
  let j = 0;

  while (i < a.length) {
    // arr2 is exhausted.
    if (j >= b.length) {
      result.push(a[i]);
      i++;
      continue;
    }

    if (a[i] < b[j]) {
      result.push(a[i]);
      i++;
    } else if (a[i] > b[j]) {
      j++;
    } else {
      // Matching occurrence.
      i++;
      j++;
    }
  }

  return result;
}

console.log(differenceSorted([1, 2, 2, 2, 3, 4], [2, 2, 4]));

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
const arr1 = [1, 2, 2, 2, 3];
const arr2 = [2, 2, 4];

const set1 = new Set(arr1);
const set2 = new Set(arr2);

console.log([...set1]);
// [1, 2, 3]

console.log([...set2]);
// [2, 4]
```

Now perform intersection:

```javascript
function intersection(arr1, arr2) {
  const set2 = new Set(arr2);

  return [...new Set(arr1)].filter((value) => set2.has(value));
}

console.log(intersection(arr1, arr2));
// [2]
```

But the expected multiset intersection is:

```javascript
[2, 2];
```

Why?

| Array | Original count of 2 | Set count of 2 |
| ----- | ------------------- | -------------- |
| arr1  | 3                   | 1              |
| arr2  | 2                   | 1              |

Set discards frequency information.

**Interview takeaway:**

- Set → uniqueness.
- Map → frequency counting.
- Use Map when duplicate counts matter.

## **2. Why do we decrement the frequency in multiset intersection?**

Because every occurrence in the second array can match only one occurrence in the first array.

Consider:

```javascript
const arr1 = [2, 2, 2, 3];
const arr2 = [2, 2];
```

Initially:

```javascript
Map {
  2 => 2
}
```

When iterating through `arr1`:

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
function intersectionMultiSet(arr1, arr2) {
  const frequency = new Map();
  const result = [];

  for (const value of arr2) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  for (const value of arr1) {
    const count = frequency.get(value) || 0;

    if (count > 0) {
      result.push(value);
      frequency.set(value, count - 1);
    }
  }

  return result;
}
```

Without decrementing, the same occurrence from `arr2` could incorrectly match multiple occurrences from `arr1`.

**Complexity:** O(n + m) expected time, O(u + k) space.

## **3. What is the difference between set difference and multiset difference?**

Let's consider:

```javascript
const arr1 = [1, 2, 2, 2, 3];
const arr2 = [2, 2];
```

### **Set difference**

Set difference checks whether a value exists in the other array.

```javascript
function setDifference(arr1, arr2) {
  const set2 = new Set(arr2);

  return [...new Set(arr1)].filter((value) => !set2.has(value));
}

console.log(setDifference(arr1, arr2));
// [1, 3]
```

All copies of `2` are excluded because `2` exists in the second array.

### **Multiset difference**

Multiset difference subtracts occurrence counts.

```javascript
function multiSetDifference(arr1, arr2) {
  const frequency = new Map();
  const result = [];

  for (const value of arr2) {
    frequency.set(value, (frequency.get(value) || 0) + 1);
  }

  for (const value of arr1) {
    const count = frequency.get(value) || 0;

    if (count > 0) {
      frequency.set(value, count - 1);
    } else {
      result.push(value);
    }
  }

  return result;
}

console.log(multiSetDifference(arr1, arr2));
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
const arr1 = ["apple", "banana", "banana", "orange"];
const arr2 = ["banana", "orange"];
```

We can calculate multiset difference.

### **Implementation**

```javascript
function stringDifference(arr1, arr2) {
  const a = [...arr1].sort();
  const b = [...arr2].sort();

  const result = [];

  let i = 0;
  let j = 0;

  while (i < a.length) {
    if (j >= b.length) {
      result.push(a[i++]);
    } else if (a[i] < b[j]) {
      result.push(a[i++]);
    } else if (a[i] > b[j]) {
      j++;
    } else {
      i++;
      j++;
    }
  }

  return result;
}

console.log(
  stringDifference(
    ["apple", "banana", "banana", "orange"],
    ["banana", "orange"],
  ),
);

// ["apple", "banana"]
```

### **Case-insensitive comparison**

If you want `"Apple"` and `"apple"` treated as equivalent, normalize the values before comparing.

```javascript
function normalizeStringDifference(arr1, arr2) {
  const a = arr1.map((x) => x.toLowerCase()).sort();
  const b = arr2.map((x) => x.toLowerCase()).sort();

  const result = [];

  let i = 0;
  let j = 0;

  while (i < a.length) {
    if (j >= b.length) {
      result.push(arr1[i++]);
    } else if (a[i] < b[j]) {
      result.push(arr1[i++]);
    } else if (a[i] > b[j]) {
      j++;
    } else {
      i++;
      j++;
    }
  }

  return result;
}
```

One important correction: the last implementation mixes normalized arrays with original arrays using the same indices, which can return the wrong original element after sorting. To preserve original values, sort records containing both the normalized key and original value:

```javascript
function stringDifference(arr1, arr2) {
  const a = arr1
    .map((value) => ({ key: value.toLowerCase(), value }))
    .sort((x, y) => x.key.localeCompare(y.key));

  const b = arr2
    .map((value) => value.toLowerCase())
    .sort((x, y) => x.localeCompare(y));

  const result = [];

  let i = 0;
  let j = 0;

  while (i < a.length) {
    if (j >= b.length || a[i].key < b[j]) {
      result.push(a[i].value);
      i++;
    } else if (a[i].key > b[j]) {
      j++;
    } else {
      i++;
      j++;
    }
  }

  return result;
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
function sameValueZero(a, b) {
  return a === b || (a !== a && b !== b);
}
```

Why does `a !== a` work?

Because `NaN` is the only JavaScript value that is not equal to itself.

### **Nested-loop difference**

```javascript
function difference(arr1, arr2) {
  const result = [];

  for (const value of arr1) {
    let found = false;

    for (const item of arr2) {
      if (sameValueZero(value, item)) {
        found = true;
        break;
      }
    }

    if (!found) {
      result.push(value);
    }
  }

  return result;
}

function sameValueZero(a, b) {
  return a === b || (a !== a && b !== b);
}

console.log(difference([1, NaN, 2, NaN], [NaN]));

// [1, 2]
```

It also handles positive and negative zero consistently:

```javascript
console.log(sameValueZero(+0, -0));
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
const arr1 = [1, 2, 2, 2, 3];
const arr2 = [2, 2, 4, 4];
```

Output:

```javascript
[1, 2, 2, 2, 3, 4, 4];
```

Why?

| Value | arr1 count | arr2 count | Union count |
| ----- | ---------- | ---------- | ----------- |
| 1     | 1          | 0          | 1           |
| 2     | 3          | 2          | 3           |
| 3     | 1          | 0          | 1           |
| 4     | 0          | 2          | 2           |

### **Implementation using Map**

```javascript
function multiSetUnion(arr1, arr2) {
  const frequency = new Map();
  const result = [];

  // Count occurrences from arr1.
  for (const value of arr1) {
    frequency.set(value, (frequency.get(value) || 0) + 1);

    result.push(value);
  }

  // Add only occurrences that exceed arr1's count.
  for (const value of arr2) {
    const count = frequency.get(value) || 0;

    if (count > 0) {
      frequency.set(value, count - 1);
    } else {
      result.push(value);
    }
  }

  return result;
}

console.log(multiSetUnion([1, 2, 2, 2, 3], [2, 2, 4, 4]));

// [1, 2, 2, 2, 3, 4, 4]
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(u + n + m) including output.

Notice that this implementation preserves the order of `arr1`, then appends only the extra occurrences from `arr2`.

## **7. How would you implement these operations for objects using a composite key?**

Suppose we have users:

```javascript
const users1 = [
  { id: 1, department: "IT", name: "John" },
  { id: 2, department: "HR", name: "David" },
  { id: 3, department: "IT", name: "Mike" },
];

const users2 = [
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
function getCompositeKey(user) {
  return JSON.stringify([user.id, user.department]);
}

function intersectionByCompositeKey(arr1, arr2) {
  const keys = new Set(arr2.map(getCompositeKey));

  return arr1.filter((user) => keys.has(getCompositeKey(user)));
}

console.log(intersectionByCompositeKey(users1, users2));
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
function intersectionBy(arr1, arr2, getKey) {
  const keys = new Set(arr2.map(getKey));

  return arr1.filter((item) => keys.has(getKey(item)));
}

const result = intersectionBy(users1, users2, (user) =>
  JSON.stringify([user.id, user.department]),
);

console.log(result);
```

### **Approach 3 – Composite key with multiset intersection**

If duplicates matter, use a frequency Map:

```javascript
function intersectionByMultiSet(arr1, arr2, getKey) {
  const frequency = new Map();
  const result = [];

  for (const item of arr2) {
    const key = getKey(item);

    frequency.set(key, (frequency.get(key) || 0) + 1);
  }

  for (const item of arr1) {
    const key = getKey(item);
    const count = frequency.get(key) || 0;

    if (count > 0) {
      result.push(item);
      frequency.set(key, count - 1);
    }
  }

  return result;
}

const result = intersectionByMultiSet(users1, users2, (user) =>
  JSON.stringify([user.id, user.department]),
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
function intersectionByNestedMap(arr1, arr2) {
  const index = new Map();

  for (const user of arr2) {
    let departments = index.get(user.id);

    if (!departments) {
      departments = new Set();
      index.set(user.id, departments);
    }

    departments.add(user.department);
  }

  return arr1.filter((user) => index.get(user.id)?.has(user.department));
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

**1. For arr1 = [1,1,1] and arr2 = [1,1], what is multiset intersection?**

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
