# **Common Elements in Two Arrays – JavaScript**

Your two solutions are correct. Both find the elements that exist in both arrays.

## **1. Problem Statement**

Given two arrays, find all elements that are present in both arrays.

## **2. Input**

```javascript
const arr1 = [1, 2, 3, 4, 5, 77, 876, 453];

const arr2 = [1, 2, 45, 4, 231, 453];
```

## **3. Output**

```javascript
[1, 2, 4, 453];
```

## **4. Explanation of your approaches**

### **Approach 1: forEach() + includes()**

```javascript
function commonElements(arr1, arr2) {
  const result = [];

  arr1.forEach((val) => {
    if (arr2.includes(val)) {
      result.push(val);
    }
  });

  return result;
}
```

- `forEach()` iterates over the first array.
- `includes()` checks whether the second array contains the current element.
- Matching elements are pushed into the result.

### **Approach 2: filter() + includes()**

```javascript
function commonElements(arr1, arr2) {
  return arr1.filter((val) => arr2.includes(val));
}
```

This is shorter and more readable.

**Complexity of both approaches:**

- Time: O(n × m)
- Space: O(n) for the result in the worst case.

Here, `n` and `m` are the lengths of the two arrays.

One important difference: both approaches preserve duplicates from `arr1`.

```javascript
commonElements([1, 1, 2, 3], [1, 2]);
// [1, 1, 2]
```

## **5. Optimized approach: Set**

For larger arrays, use a Set to improve lookup performance.

```javascript
function commonElements(arr1, arr2) {
  const set = new Set(arr2);

  return arr1.filter((val) => set.has(val));
}

console.log(
  commonElements([1, 2, 3, 4, 5, 77, 876, 453], [1, 2, 45, 4, 231, 453]),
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
function commonElements(arr1, arr2) {
  const set = new Set(arr2);

  return [...new Set(arr1.filter((val) => set.has(val)))];
}

console.log(commonElements([1, 1, 2, 3, 3], [1, 2, 2, 3]));

// [1, 2, 3]
```

## **7. Alternative: Using Map to handle frequency**

If you want to consider how many times each element occurs in both arrays, use a frequency Map.

```javascript
function commonElementsWithFrequency(arr1, arr2) {
  const frequency = new Map();

  for (const num of arr1) {
    frequency.set(num, (frequency.get(num) || 0) + 1);
  }

  const result = [];

  for (const num of arr2) {
    const count = frequency.get(num) || 0;

    if (count > 0) {
      result.push(num);
      frequency.set(num, count - 1);
    }
  }

  return result;
}

console.log(commonElementsWithFrequency([1, 1, 2, 3], [1, 1, 1, 2, 4]));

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
- Multiset intersection: each common value appears `min(countInA, countInB)` times.

`Set` is generally the best choice for unique common elements, while `Map` is useful when duplicate frequencies matter.

# **Common Elements in Arrays – 10 JavaScript Interview Solutions**

We will use these two arrays for the first examples:

```javascript
const arr1 = [1, 2, 3, 4, 5, 2, 453];
const arr2 = [1, 2, 45, 4, 231, 453, 2];
```

Expected common elements:

```javascript
[1, 2, 4, 2, 453];
```

**Important distinction:** Some questions ask for every matching occurrence; others ask for unique values only. The implementation changes depending on that requirement.

## **1. Find common elements without using&#x20;**`includes()`

Use nested loops to compare every element.

```javascript
function commonElements(arr1, arr2) {
  const result = [];

  for (const a of arr1) {
    for (const b of arr2) {
      if (a === b) {
        result.push(a);
        break;
      }
    }
  }

  return result;
}

console.log(commonElements(arr1, arr2));
// [1, 2, 4, 2, 453]
```

The `break` prevents adding the same `arr1` occurrence more than once, even if the value appears multiple times in `arr2`.

**Complexity:**

- Time: O(n × m)
- Auxiliary space: O(1), excluding the result.

## **2. Find common elements without using&#x20;**`Set`

Use an object as a lookup table.

```javascript
function commonElements(arr1, arr2) {
  const lookup = Object.create(null);
  const result = [];

  for (const num of arr2) {
    lookup[num] = true;
  }

  for (const num of arr1) {
    if (lookup[num]) {
      result.push(num);
    }
  }

  return result;
}

console.log(commonElements(arr1, arr2));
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
function uniqueCommonElements(arr1, arr2) {
  const lookup = new Set(arr2);
  const added = new Set();
  const result = [];

  for (const num of arr1) {
    if (lookup.has(num) && !added.has(num)) {
      result.push(num);
      added.add(num);
    }
  }

  return result;
}

console.log(uniqueCommonElements([1, 2, 2, 3, 4, 4], [2, 3, 3, 4, 5]));

// [2, 3, 4]
```

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(n + m), including the result.

## **4. Find common elements in three arrays**

Use two Sets to check membership in the other arrays.

```javascript
function commonInThreeArrays(arr1, arr2, arr3) {
  const set2 = new Set(arr2);
  const set3 = new Set(arr3);

  const result = [];
  const added = new Set();

  for (const num of arr1) {
    if (set2.has(num) && set3.has(num) && !added.has(num)) {
      result.push(num);
      added.add(num);
    }
  }

  return result;
}

console.log(commonInThreeArrays([1, 2, 3, 4, 5], [2, 3, 4, 6], [2, 4, 7, 8]));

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
function commonInMultipleArrays(arrays) {
  if (arrays.length === 0) return [];

  let result = [...new Set(arrays[0])];

  for (let i = 1; i < arrays.length; i++) {
    const currentSet = new Set(arrays[i]);

    result = result.filter((num) => currentSet.has(num));

    if (result.length === 0) break;
  }

  return result;
}

console.log(
  commonInMultipleArrays([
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
function commonPreservingSecondOrder(arr1, arr2) {
  const set1 = new Set(arr1);

  return arr2.filter((num) => set1.has(num));
}

console.log(commonPreservingSecondOrder([1, 2, 3, 4, 5], [4, 2, 45, 1, 2]));

// [4, 2, 1, 2]
```

Notice that the result follows the order of `arr2`, not `arr1`.

**If unique values are required:**

```javascript
function uniqueCommonPreservingSecondOrder(arr1, arr2) {
  const set1 = new Set(arr1);
  const added = new Set();

  return arr2.filter((num) => {
    if (!set1.has(num) || added.has(num)) {
      return false;
    }

    added.add(num);
    return true;
  });
}

console.log(
  uniqueCommonPreservingSecondOrder([1, 2, 3, 4, 5], [4, 2, 45, 1, 2]),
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
const a = [1, 2, 2, 3, 4, 6];
const b = [2, 2, 4, 5, 6];
```

**Implementation:**

```javascript
function commonSortedArrays(a, b) {
  let i = 0;
  let j = 0;

  const result = [];

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      result.push(a[i]);
      i++;
      j++;
    } else if (a[i] < b[j]) {
      i++;
    } else {
      j++;
    }
  }

  return result;
}

console.log(commonSortedArrays([1, 2, 2, 3, 4, 6], [2, 2, 4, 5, 6]));

// [2, 2, 4, 6]
```

**How it works:**

**Two-pointer walkthrough**

A = [1, 2, 2, 3, 4, 6] · B = [2, 2, 4, 5, 6]

| **A[i]** | **B[j]** | **Action**   |
| -------- | -------- | ------------ |
| 1        | 2        | Move i       |
| 2        | 2        | Match: add 2 |
| 2        | 2        | Match: add 2 |
| 3        | 4        | Move i       |
| 4        | 4        | Match: add 4 |
| 6        | 5        | Move j       |
| 6        | 6        | Match: add 6 |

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
function commonUnsortedArrays(arr1, arr2) {
  const set1 = new Set(arr1);
  const result = [];

  for (const num of new Set(arr2)) {
    if (set1.has(num)) {
      result.push(num);
    }
  }

  return result;
}

console.log(commonUnsortedArrays([1, 2, 2, 3, 4], [2, 2, 3, 5, 4]));

// [2, 3, 4]
```

This version returns unique common elements in the order of their first occurrence in `arr2`.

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
function commonObjects(arr1, arr2) {
  const ids = new Set(arr1.map((obj) => obj.id));

  return arr2.filter((obj) => ids.has(obj.id));
}

const users1 = [
  { id: 1, name: "Amit" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Priya" },
];

const users2 = [
  { id: 2, name: "Rahul Updated" },
  { id: 3, name: "Priya" },
  { id: 4, name: "John" },
];

console.log(commonObjects(users1, users2));
```

**Output:**

```javascript
[
  { id: 2, name: "Rahul Updated" },
  { id: 3, name: "Priya" },
];
```

Notice that the returned objects come from `arr2`.

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(n), excluding the result.

**Important edge case:** This assumes every object has a valid `id`. If missing IDs should not match each other, explicitly validate them:

```javascript
function commonObjects(arr1, arr2) {
  const ids = new Set(
    arr1.filter((obj) => obj.id != null).map((obj) => obj.id),
  );

  return arr2.filter((obj) => obj.id != null && ids.has(obj.id));
}
```

## **10. Find common elements with frequency, considering duplicate counts**

This is called **multiset intersection**.

For every value, the result contains the minimum frequency from both arrays.

**Input:**

```javascript
const a = [1, 1, 1, 2, 2, 3, 4];
const b = [1, 1, 2, 2, 2, 3, 5];
```

**Output:**

```javascript
[1, 1, 2, 2, 3];
```

### **Implementation using Map**

```javascript
function commonWithFrequency(arr1, arr2) {
  const frequency = new Map();
  const result = [];

  // Count elements in the first array
  for (const num of arr1) {
    frequency.set(num, (frequency.get(num) || 0) + 1);
  }

  // Match elements from the second array
  for (const num of arr2) {
    const count = frequency.get(num) || 0;

    if (count > 0) {
      result.push(num);
      frequency.set(num, count - 1);
    }
  }

  return result;
}

console.log(commonWithFrequency([1, 1, 1, 2, 2, 3, 4], [1, 1, 2, 2, 2, 3, 5]));

// [1, 1, 2, 2, 3]
```

### **Explanation**

| Element | Frequency in A | Frequency in B | Result frequency |
| ------- | -------------- | -------------- | ---------------- |
| 1       | 3              | 2              | 2                |
| 2       | 2              | 3              | 2                |
| 3       | 1              | 1              | 1                |
| 4       | 1              | 0              | 0                |
| 5       | 0              | 1              | 0                |

The result frequency is the minimum of the two frequencies.

**Complexity:**

- Time: O(n + m) average.
- Auxiliary space: O(k), where k is the number of distinct values in `arr1`, excluding the result.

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
