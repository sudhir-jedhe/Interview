Your solution for separating duplicates and unique values from an array is effective and well-structured. Below is an explanation and slight comparison of the three approaches you've provided. Each one is valid, and the choice between them depends on the specific requirements and constraints of your use case.

### **1. Using `reduce` with an accumulator (Object-based counting)**

This approach uses `reduce` to count occurrences of each element and then separates them into duplicates and uniques based on their counts.

```javascript
function separateDuplicatesAndUnique(arr) {
    const counts = arr.reduce((acc, num) => {
        acc[num] = (acc[num] || 0) + 1; // Count occurrences of each number
        return acc;
    }, {});

    const duplicates = Object.keys(counts).filter(key => counts[key] > 1).map(Number);
    const uniques = Object.keys(counts).filter(key => counts[key] === 1).map(Number);

    return {
        duplicates,
        uniques
    };
}

// Example usage:
const input = [1, 2, 3, 4, 4, 5, 1, 6, 7, 2];
const result = separateDuplicatesAndUnique(input);
console.log(result);
// Output: { duplicates: [1, 2, 4], uniques: [3, 5, 6, 7] }
```

#### **Pros:**

- **Compact and elegant**: Uses `reduce` to accumulate counts and filters using `Object.keys`.
- **No external data structures**: Uses plain objects, which are simple and performant.
  
#### **Cons:**

- **Object keys are always strings**: This approach converts the numbers to strings (`Object.keys(counts)`), then maps them back to numbers, which could introduce minor inefficiency if the dataset is very large.

---

### **2. Using `Map` for counting occurrences**

In this approach, a `Map` is used to store the counts of each element. This has a more predictable behavior, especially when dealing with non-string keys.

```javascript
function separateDuplicatesAndUnique(arr) {
    const counts = new Map();

    // Count occurrences of each number
    arr.forEach(num => {
        counts.set(num, (counts.get(num) || 0) + 1);
    });

    const duplicates = [];
    const uniques = [];

    // Separate duplicates and unique values
    counts.forEach((count, num) => {
        if (count > 1) {
            duplicates.push(num);
        } else {
            uniques.push(num);
        }
    });

    return {
        duplicates,
        uniques
    };
}

// Example usage:
const input = [1, 2, 3, 4, 4, 5, 1, 6, 7, 2];
const result = separateDuplicatesAndUnique(input);
console.log(result);
// Output: { duplicates: [1, 2, 4], uniques: [3, 5, 6, 7] }
```

#### **Pros:**

- **More precise**: `Map` ensures that the keys maintain their types, avoiding unnecessary type coercion like in the object approach.
- **More flexible**: Can handle other types as keys (like objects) if needed.

#### **Cons:**

- **Slightly more verbose**: Requires initializing an array for duplicates and uniques, adding another step compared to the first approach.

---

### **3. Using `Set` to track seen elements**

This approach makes two passes: the first identifies duplicates using a `Set`, and the second collects unique values by filtering the original array.

```javascript
function separateDuplicatesAndUnique(arr) {
    const seen = new Set();
    const duplicates = new Set();
    
    // First pass: Identify duplicates
    arr.forEach(num => {
        if (seen.has(num)) {
            duplicates.add(num); // If it's already seen, it's a duplicate
        } else {
            seen.add(num); // Otherwise, add it to seen
        }
    });

    // Second pass: Separate unique values
    const uniques = arr.filter(num => !duplicates.has(num));

    // Convert duplicates back to an array
    return {
        duplicates: Array.from(duplicates),
        uniques
    };
}

// Example usage:
const input = [1, 2, 3, 4, 4, 5, 1, 6, 7, 2];
const result = separateDuplicatesAndUnique(input);
console.log(result);
// Output: { duplicates: [1, 2, 4], uniques: [3, 5, 6, 7] }
```

#### **Pros:**

- **Efficiency**: The `Set` operations (`has` and `add`) are generally O(1) on average, making this method potentially more efficient for very large arrays, as it only iterates through the array twice.
- **Clear separation of concerns**: The two passes (first for duplicates, second for unique values) are simple and easy to follow.

#### **Cons:**

- **Requires multiple passes**: First for tracking duplicates and then filtering, which means this is a bit more "manual" compared to the `reduce` or `Map` approaches.
- **Memory usage**: Uses extra space for both the `Set` of seen and duplicate values.

---

### **Comparison and Recommendations:**

1. **If you need simplicity and compactness**: Go with the **first approach** using `reduce`. It's concise and easy to read.
2. **If you're dealing with larger datasets** or want to maintain the **exact types of the elements**, use the **`Map` approach**. It's flexible and more predictable with types.
3. **If performance is critical**, particularly when working with large arrays, the **`Set` approach** might be the most efficient. However, it involves two passes through the array, which could be a concern if performance is extremely tight.

### **Final Thoughts:**

All three solutions are solid and would work well in most use cases. The main trade-off here comes down to **conciseness** vs **performance**, and **type safety** (for numbers vs objects). Each approach has its merits and can be chosen based on specific requirements.

Your three approaches are useful, but there are a few important correctness and performance points to fix—especially the meaning of **duplicate** versus **unique**.

For the input:

```javascript
const arr = [1, 2, 3, 4, 4, 5, 1, 6, 7, 2];
```

Expected output:

```javascript
{
  duplicates: [1, 2, 4],
  uniques: [3, 5, 6, 7]
}
```

Here:

- **Duplicates:** Values occurring more than once, returned once each.
- **Uniques:** Values occurring exactly once.

# **1. Recommended approach: Map**

This is my preferred implementation because it preserves the original value types and insertion order.

```javascript
function separateDuplicatesAndUnique(arr) {
  const counts = new Map();

  // First pass: count occurrences
  for (const value of arr) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  const duplicates = [];
  const uniques = [];

  // Second pass: classify values
  for (const [value, count] of counts) {
    if (count > 1) {
      duplicates.push(value);
    } else {
      uniques.push(value);
    }
  }

  return { duplicates, uniques };
}

console.log(
  separateDuplicatesAndUnique([1, 2, 3, 4, 4, 5, 1, 6, 7, 2])
);
```

<details><summary>Show Output</summary>


```javascript
{
  duplicates: [1, 2, 4],
  uniques: [3, 5, 6, 7]
}
```


</details>

### **Dry run**

| Value | Count |
| ----- | ----- |
| 1     | 2     |
| 2     | 2     |
| 3     | 1     |
| 4     | 2     |
| 5     | 1     |
| 6     | 1     |
| 7     | 1     |

After classification:

- Duplicates: `[1, 2, 4]`
- Uniques: `[3, 5, 6, 7]`

**Complexity:**

- Time: O(n) average.
- Space: O(k), where k is the number of distinct values.

# **2. Alternative approaches**

## **Approach A: Using reduce and Map**

You can also combine counting and classification using `reduce`.

```javascript
function separateUsingReduce(arr) {
  const counts = arr.reduce((map, value) => {
    map.set(value, (map.get(value) || 0) + 1);
    return map;
  }, new Map());

  return [...counts].reduce(
    (result, [value, count]) => {
      result[count > 1 ? "duplicates" : "uniques"].push(value);
      return result;
    },
    { duplicates: [], uniques: [] }
  );
}
```

**Advantages:**

- Functional programming style.
- Preserves value types.
- Maintains insertion order.

**Disadvantage:** Nested `reduce` calls can be harder to debug than ordinary loops.

## **Approach B: Using Set**

Your Set approach is correct for classifying values by occurrence.

```javascript
function separateUsingSet(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const value of arr) {
    if (seen.has(value)) {
      duplicates.add(value);
    } else {
      seen.add(value);
    }
  }

  const uniques = [];

  for (const value of seen) {
    if (!duplicates.has(value)) {
      uniques.push(value);
    }
  }

  return {
    duplicates: [...duplicates],
    uniques
  };
}
```

**Complexity:**

- Time: O(n) average.
- Space: O(k).

Notice that this version iterates over `seen` for the second pass rather than filtering the original array. This prevents repeated values from appearing multiple times in the `uniques` array.

## **Approach C: Using filter and indexOf**

A simpler approach for smaller arrays:

```javascript
function separateUsingIndexOf(arr) {
  const duplicates = arr.filter(
    (value, index) => arr.indexOf(value) !== index
  );

  const uniqueValues = [...new Set(arr)];

  const uniques = uniqueValues.filter(
    value => arr.indexOf(value) === arr.lastIndexOf(value)
  );

  return {
    duplicates: [...new Set(duplicates)],
    uniques
  };
}
```

**Complexity:**

- Time: O(n²), because `indexOf` and `lastIndexOf` scan the array.
- Space: O(k) for the result and Sets, excluding implementation-dependent temporary storage.

This is readable but not recommended for large datasets.

## **Approach D: Using plain object**

Your original object-based approach works for simple numeric inputs, but has limitations.

```javascript
function separateUsingObject(arr) {
  const counts = Object.create(null);

  for (const value of arr) {
    const key = String(value);
    counts[key] = (counts[key] || 0) + 1;
  }

  const duplicates = [];
  const uniques = [];

  for (const key of Object.keys(counts)) {
    const value = Number(key);

    if (counts[key] > 1) {
      duplicates.push(value);
    } else {
      uniques.push(value);
    }
  }

  return { duplicates, uniques };
}
```

**Important:** This version is suitable only for numeric values. Converting keys back using `Number()` would be incorrect for general strings, objects, symbols, and other types.

For example, numeric `1` and string `"1"` become the same object key after conversion to strings. A `Map` avoids this problem.

# **3. Important JavaScript behavior**

`Map` and `Set` use **SameValueZero** equality.

```javascript
const arr = [1, "1", NaN, NaN, 0, -0, 1];

console.log(separateDuplicatesAndUnique(arr));
```

Conceptually:

```javascript
{
  duplicates: [1, NaN, 0],
  uniques: ["1"]
}
```

Important details:

- `1` and `"1"` are different keys.
- `NaN` equals `NaN` for Map/Set key comparison.
- `0` and `-0` are treated as the same key.
- Objects are compared by reference, not by their properties.

For example:

```javascript
const a = { id: 1 };
const b = { id: 1 };

console.log(new Set([a, b]).size); // 2
```

Although the objects have identical properties, they are different references.

# **4. Different interpretations of the problem**

This is a common interview trap. The expected result changes depending on the requirement.

Given:

```javascript
const arr = [1, 2, 2, 2, 3, 4, 4, 5];
```

**A. Return duplicate values once**

```javascript
[2, 4]
```

**B. Return values occurring exactly once**

```javascript
[1, 3, 5]
```

**C. Return every occurrence of duplicated values**

```javascript
[2, 2, 2, 4, 4]
```

**D. Return values occurring more than once, preserving first occurrence**

```javascript
[2, 4]
```

**E. Return values occurring exactly twice**

```javascript
[4]
```

Here are implementations for the two additional variations.

**C. Every occurrence of duplicated values:**

```javascript
function getAllDuplicateOccurrences(arr) {
  const counts = new Map();

  for (const value of arr) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  return arr.filter(value => counts.get(value) > 1);
}
```

**E. Values occurring exactly twice:**

```javascript
function getValuesOccurringTwice(arr) {
  const counts = new Map();

  for (const value of arr) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  return [...counts]
    .filter(([, count]) => count === 2)
    .map(([value]) => value);
}
```

# **5. Edge cases**

| Input         | Duplicates | Uniques   |
| ------------- | ---------- | --------- |
| `[]`          | `[]`       | `[]`      |
| `[1]`         | `[]`       | `[1]`     |
| `[1,1,1]`     | `[1]`      | `[]`      |
| `[1,2,3]`     | `[]`       | `[1,2,3]` |
| `[1,2,2,3,3]` | `[2,3]`    | `[1]`     |
| `[NaN,NaN,1]` | `[NaN]`    | `[1]`     |

# **6. Real-world scenarios**

1. **Customer records:** Identify duplicate customer IDs in imported data.
2. **Transaction processing:** Find repeated transaction reference numbers.
3. **Product inventory:** Identify product IDs that appear multiple times.
4. **Data migration:** Separate records that occur once from repeated records.
5. **React applications:** Highlight duplicate entries in a table without modifying the original array.

For objects, use a key such as `id` rather than comparing entire objects by reference:

```javascript
function separateById(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item.id, (counts.get(item.id) || 0) + 1);
  }

  const duplicates = [];
  const uniques = [];

  for (const item of arr) {
    if (counts.get(item.id) > 1) {
      duplicates.push(item);
    } else {
      uniques.push(item);
    }
  }

  return { duplicates, uniques };
}
```

This version returns all duplicate records, not just one record per duplicated ID.

# **7. Senior JavaScript interview questions**

Try answering before revealing each answer.

**Interview practice**

13/13 revealed

1.What is the difference between duplicate values and duplicate occurrences?

Duplicate values are returned once per repeated value. Duplicate occurrences return every array element whose value occurs more than once.

2.Why is Map preferable to a plain object for counting?

Map preserves key types, supports arbitrary values as keys, and avoids object-property key coercion.

3.What is the time complexity of the Map approach?

O(n) average time: one pass to count and another over the distinct keys to classify. Space is O(k), where k is the number of distinct values.

4.How does Set determine whether two values are equal?

Set uses SameValueZero equality. NaN equals NaN, +0 and -0 are equivalent, and objects are compared by reference.

5.Why does indexOf fail to identify NaN correctly?

indexOf uses strict equality semantics, and NaN !== NaN. includes and Map/Set handle NaN differently.

6.How would you find duplicates in an array of objects using an id field?

Count each object's id in a Map, then classify the objects based on the count for their id.

7.How would you return only the first occurrence of each duplicate value?

Use a Set to track seen values and another Set to track duplicates. Add to the duplicate Set only on the first repeated occurrence.

8.How would you find values occurring exactly three times?

Count values in a Map and select entries whose count equals 3.

9.Can the problem be solved without extra space?

A sorting-based approach can reduce auxiliary space depending on the sorting algorithm, but it changes ordering and may mutate the input. A general hash-based solution requires extra storage.

10.What happens when an array contains objects with identical properties?

Map and Set consider different object references distinct, even if their properties are identical. Use a selected key such as id or an explicit deep-equality strategy.

11.How would you handle a very large data stream?

Maintain a Map of counts or a bounded external aggregation if the full set of distinct values cannot fit in memory. Exact duplicate classification may require retaining state.

12.Why is the original Set solution's uniques filter correct?

It filters out every value present in the duplicate Set, leaving values that appeared only once. Since filter processes the original array, it would preserve repeated entries only if they were not classified as duplicates; that cannot happen under this definition.

13.How would you preserve the original array without mutation?

All the recommended Map and Set implementations above only read the input and build new collections, so the original array remains unchanged.

Hide all answers

**Final recommendation:** Use `Map` for frequency counting when values may be numbers, strings, objects, or other types. It gives you predictable equality behavior, preserves insertion order, and provides a clean O(n) average-time solution.
