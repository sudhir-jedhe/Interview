***occurence.md***

The `countOccurrences` function is a great way to count how many times each element appears in an array. There are a few variations of this function, which differ in their implementation approach, but all essentially do the same thing: count the frequency of each element.

### 1. **Using a `Map`**

The `Map` approach provides a more efficient and flexible way of handling key-value pairs (because `Map` can store any type of key). This can be useful if the elements you are counting are not strings or numbers, or if you need to preserve the insertion order.

```javascript
function countOccurrences(arr) {
    const counts = new Map();

    // Count occurrences of each number
    arr.forEach(num => {
        counts.set(num, (counts.get(num) || 0) + 1);
    });

    return counts;
}

// Example usage:
const input = [1, 2, 2, 3, 1, 4, 5, 1, 3];
const result = countOccurrences(input);
console.log(result);
// Output: Map(5) { 1 => 3, 2 => 2, 3 => 2, 4 => 1, 5 => 1 }
```

#### Explanation

- **Map**: This stores key-value pairs where keys are the elements of the array, and values are their respective counts.
- `counts.get(num) || 0`: This ensures that if a key is not found in the `Map`, it defaults to `0` before adding 1.

### 2. **Using an Object**

The object-based approach is more straightforward and works well for counting numbers or strings, but it may not be ideal for non-string/numeric keys because JavaScript objects convert non-string keys to strings.

```javascript
function countOccurrences(arr) {
    const counts = {};

    // Count occurrences of each number
    arr.forEach(num => {
        counts[num] = (counts[num] || 0) + 1;
    });

    return counts;
}

// Example usage:
const input = [1, 2, 2, 3, 1, 4, 5, 1, 3];
const result = countOccurrences(input);
console.log(result);
// Output: { '1': 3, '2': 2, '3': 2, '4': 1, '5': 1 }
```

#### Explanation

- **Object**: The object is used to store the counts, where the keys are the elements and the values are the counts.
- The `num` is used as the key, and `counts[num] = (counts[num] || 0) + 1` ensures that the count is incremented correctly.

### 3. **Using `reduce()`**

The `reduce()` approach is often seen as more functional and elegant because it allows you to iterate through the array and accumulate the result in one step.

```javascript
function countOccurrences(arr) {
    return arr.reduce((acc, num) => {
        acc[num] = (acc[num] || 0) + 1; // Increment the count for each number
        return acc; // Return the accumulator for the next iteration
    }, {});
}

// Example usage:
const input = [1, 2, 2, 3, 1, 4, 5, 1, 3];
const result = countOccurrences(input);
console.log(result);
// Output: { '1': 3, '2': 2, '3': 2, '4': 1, '5': 1 }
```

#### Explanation

- **`reduce()`**: This method iterates through each element of the array and accumulates the count of occurrences in the `acc` (accumulator), which starts as an empty object.
- `acc[num] = (acc[num] || 0) + 1`: This increments the count of each number. If the number doesn't exist yet, it is initialized to `0` before incrementing.

---

### **Choosing the Best Approach**

1. **Use `Map`** if:
   - You want to preserve the insertion order of keys.
   - You are dealing with non-string keys (e.g., objects, arrays, or other types).
   - You need to avoid key collisions that can occur with objects, especially for numeric keys.

2. **Use Object** if:
   - You're working with strings or numbers and prefer simplicity.
   - Performance is not a major concern (for smaller datasets, the performance difference between `Map` and object is negligible).

3. **Use `reduce()`** if:
   - You prefer a more functional approach or want a concise one-liner.
   - You need to accumulate values in a clean, readable, and declarative manner.

---

### **Edge Cases to Consider**

- **Empty Array**: If the input array is empty, all the methods should return an empty object or map.
- **Non-Numeric or Complex Data**: If you use complex objects or arrays as the elements, make sure your approach handles them correctly, especially with the object-based method, which can coerce complex objects into strings.

Let me know if you need more clarification or examples!

# `occurence.md`**&#x20;– Count Occurrences in a JavaScript Array**

Your three approaches are valid for counting frequencies, but there are some important differences between `Map` and plain objects that are worth understanding for a senior JavaScript interview.

**My recommendation: Use&#x20;**`Map`**&#x20;as the default frequency-counter implementation.** It handles different JavaScript data types correctly and preserves key insertion order.

## **1. Approach 1: Using&#x20;**`Map`**&#x20;(Recommended)**

```javascript
function countOccurrences(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  return counts;
}

const input = [1, 2, 2, 3, 1, 4, 5, 1, 3];

console.log([...countOccurrences(input)]);
// [[1, 3], [2, 2], [3, 2], [4, 1], [5, 1]]
```

### **Explanation**

- `Map` stores elements as keys and their occurrence counts as values.
- `get(item)` retrieves the existing count.
- `?? 0` provides zero when the key is missing.
- `set()` updates the count.

You can also retrieve a specific frequency:

```javascript
const counts = countOccurrences([1, 2, 2, 3, 1]);

console.log(counts.get(1)); // 2
console.log(counts.get(2)); // 2
console.log(counts.get(3)); // 1
console.log(counts.get(4)); // undefined
```

## **2. Approach 2: Using an Object**

For simple string and numeric keys, an object is convenient.

```javascript
function countOccurrences(arr) {
  const counts = Object.create(null);

  for (const item of arr) {
    counts[item] = (counts[item] ?? 0) + 1;
  }

  return counts;
}

const input = [1, 2, 2, 3, 1, 4, 5, 1, 3];

console.log(countOccurrences(input));
// { '1': 3, '2': 2, '3': 2, '4': 1, '5': 1 }
```

**Why use&#x20;**`Object.create(null)`**?**

A normal object inherits properties such as `constructor` and `toString`. A null-prototype object avoids inherited property collisions.

For example:

```javascript
const counts = {};

console.log(counts["toString"]); // Inherited function
```

With:

```javascript
const counts = Object.create(null);

console.log(counts["toString"]); // undefined
```

This makes it safer for arbitrary string keys.

## **3. Approach 3: Using&#x20;**`reduce()`

This is another way to implement the object-based frequency counter.

```javascript
function countOccurrences(arr) {
  return arr.reduce((acc, item) => {
    acc[item] = (acc[item] ?? 0) + 1;
    return acc;
  }, Object.create(null));
}

console.log(countOccurrences([1, 2, 2, 3, 1]));
```

Remember: `reduce()` is an iteration method, not a different frequency-counting algorithm. It still uses an object as the accumulator.

## **4. Important differences: Map vs Object**

Consider this input:

```javascript
const arr = [1, "1", 2, "2", 1];
```

**Using Map:**

```javascript
function countWithMap(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  return counts;
}

console.log([...countWithMap(arr)]);
// [[1, 2], ["1", 1], [2, 1], ["2", 1]]
```

**Using Object:**

```javascript
function countWithObject(arr) {
  const counts = Object.create(null);

  for (const item of arr) {
    counts[item] = (counts[item] ?? 0) + 1;
  }

  return counts;
}

console.log(countWithObject(arr));
// { "1": 3, "2": 2 }
```

The object converts numeric keys into strings, so `1` and `"1"` become the same key.

Other important differences:

| Feature                    | Map                          | Object                            |
| -------------------------- | ---------------------------- | --------------------------------- |
| Key types                  | Any value                    | Strings and Symbols               |
| Insertion order            | Yes                          | Special ordering rules            |
| Numeric/string distinction | Preserved                    | Not preserved                     |
| Object keys                | Reference identity           | Converted to property keys        |
| Size                       | `.size`                      | `Object.keys().length`            |
| Iteration                  | Directly iterable            | Use `Object.entries()`            |
| Inherited properties       | No inherited keys by default | Normal objects inherit properties |

**Important:** Map uses SameValueZero equality. For example, `NaN` is treated as equal to `NaN`, and objects are compared by reference.

## **5. Additional approach: Using&#x20;**`forEach()`

Your original implementation uses `forEach()`. Here is a slightly cleaner version:

```javascript
function countOccurrences(arr) {
  const counts = new Map();

  arr.forEach(item => {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  });

  return counts;
}
```

One subtle difference: `forEach()` skips empty slots in sparse arrays, while `for...of` visits those positions as `undefined`.

## **6. Real-world scenario: Count employees by department**

```javascript
const employees = [
  { id: 1, name: "John", department: "IT" },
  { id: 2, name: "Mike", department: "HR" },
  { id: 3, name: "Sara", department: "IT" },
  { id: 4, name: "Alex", department: "Finance" },
  { id: 5, name: "David", department: "IT" }
];

function countByDepartment(employees) {
  const counts = new Map();

  for (const employee of employees) {
    const department = employee.department;

    counts.set(
      department,
      (counts.get(department) ?? 0) + 1
    );
  }

  return counts;
}

console.log([...countByDepartment(employees)]);
// [["IT", 3], ["HR", 1], ["Finance", 1]]
```

This pattern is useful for:

- Dashboard analytics.
- Counting API response categories.
- Product inventory.
- Transaction summaries.
- Grouping records by status.

## **7. Complexity analysis**

Let `n` be the array length and `k` be the number of distinct elements.

| Approach        | Average time | Space |
| --------------- | ------------ | ----- |
| Map             | O(n)         | O(k)  |
| Object          | O(n)         | O(k)  |
| Reduce + Map    | O(n)         | O(k)  |
| Reduce + Object | O(n)         | O(k)  |

Map and object operations are generally average O(1) per lookup or update, although this is not a strict worst-case guarantee.

## **8. Important variations for interviews**

**A. Find the most frequent element**

```javascript
function mostFrequent(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  let maxCount = 0;
  let result;

  for (const [item, count] of counts) {
    if (count > maxCount) {
      maxCount = count;
      result = item;
    }
  }

  return result;
}

console.log(mostFrequent([1, 2, 2, 3, 3, 3, 4]));
// 3
```

**B. Find elements occurring exactly once**

```javascript
function findUniqueElements(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  return [...counts]
    .filter(([item, count]) => count === 1)
    .map(([item]) => item);
}

console.log(findUniqueElements([1, 2, 2, 3, 4, 4]));
// [1, 3]
```

**C. Count occurrences of objects by ID**

```javascript
function countById(items) {
  const counts = new Map();

  for (const item of items) {
    counts.set(item.id, (counts.get(item.id) ?? 0) + 1);
  }

  return counts;
}

const items = [
  { id: 101, name: "A" },
  { id: 102, name: "B" },
  { id: 101, name: "C" }
];

console.log([...countById(items)]);
// [[101, 2], [102, 1]]
```

## **9. Senior JavaScript interview questions**

**Interview practice**

14/14 revealed

1.Why use Map instead of an object for frequency counting?

Map supports arbitrary key types, preserves insertion order, and distinguishes values such as 1 and '1'.

2.What does SameValueZero mean in Map?

It is the equality algorithm used by Map keys. NaN equals NaN, positive and negative zero are considered equal, and objects are compared by reference.

3.What is the difference between Map and WeakMap?

Map accepts any value as a key and is iterable. WeakMap only accepts objects or non-registered symbols as keys and does not expose iteration or size.

4.Why use Object.create(null)?

It creates an object without a prototype, avoiding inherited property-name collisions.

5.What is the difference between reduce and forEach?

reduce returns an accumulated value. forEach executes a callback for each present array element and returns undefined.

6.How do you find the most frequent element?

Count frequencies first, then iterate over the frequency entries to find the maximum count.

7.How do you find all elements occurring more than once?

Build a frequency Map and filter entries whose count is greater than one.

8.How do you count objects by a specific property?

Use that property as the Map key, such as item.id or item.department.

9.How do you count occurrences without using Map or Object?

You can use nested loops, but this takes O(n²) time in the general case.

10.Does Map preserve insertion order?

Yes. Iteration follows the order in which keys were first inserted. Updating an existing key does not move it.

11.Does Object preserve insertion order?

Property enumeration follows defined ordering rules. Integer-index keys are enumerated first in ascending order, followed by other string keys in insertion order, then symbols.

12.What happens when the array is empty?

The frequency counter returns an empty Map or empty object.

13.How do you handle duplicate objects with identical properties?

Map treats separately created objects as different keys because objects are compared by reference. Use a stable identifier such as id if logical equality is required.

14.What is the space complexity?

O(k), where k is the number of distinct keys, because each distinct value needs one frequency entry.

Hide all answers

## **Final interview takeaway**

For senior JavaScript interviews, remember this reusable pattern:

```javascript
const counts = new Map();

for (const item of arr) {
  counts.set(item, (counts.get(item) ?? 0) + 1);
}
```

Once you have a frequency Map, you can solve several problems efficiently:

- Find duplicates.
- Find unique elements.
- Find the most frequent element.
- Find the least frequent element.
- Group data by category.
- Solve Two Sum and other frequency-based problems.

**Key concept:** Frequency counting with `Map` is one of the most reusable patterns in JavaScript array and algorithm problems.

# **JavaScript Frequency Map – 6 Important Interview Problems**

All six problems use the same core concept: **store each element as a key and its frequency as a value using&#x20;**`Map`**.**

Let's understand each with real-world examples, implementations, dry runs, and time complexity.

## **1. Find duplicate elements**

**Problem:** Given an array, return all elements that appear more than once.

```javascript
function findDuplicates(arr) {
  const counts = new Map();
  const duplicates = [];

  for (const item of arr) {
    const count = (counts.get(item) ?? 0) + 1;
    counts.set(item, count);

    if (count === 2) {
      duplicates.push(item);
    }
  }

  return duplicates;
}

console.log(findDuplicates([1, 2, 3, 2, 4, 1, 5, 2]));
// [2, 1]
```

**Dry run:**

| Element | Frequency | Duplicate?    |
| ------- | --------- | ------------- |
| 1       | 1         | No            |
| 2       | 1         | No            |
| 3       | 1         | No            |
| 2       | 2         | Yes           |
| 4       | 1         | No            |
| 1       | 2         | Yes           |
| 5       | 1         | No            |
| 2       | 3         | Already added |

**Real-world use cases:**

- Detect duplicate transaction IDs.
- Find repeated email addresses.
- Identify duplicate product IDs.

Complexity: O(n) average time, O(n) space.

## **2. Find unique elements**

**Problem:** Return elements that appear exactly once.

```javascript
function findUniqueElements(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  return [...counts]
    .filter(([item, count]) => count === 1)
    .map(([item]) => item);
}

console.log(findUniqueElements([1, 2, 3, 2, 4, 1, 5]));
// [3, 4, 5]
```

**Dry run:**

Input:

```javascript
[1, 2, 3, 2, 4, 1, 5]
```

Frequency Map:

```javascript
Map {
  1 => 2,
  2 => 2,
  3 => 1,
  4 => 1,
  5 => 1
}
```

Result:

```javascript
[3, 4, 5]
```

**Real-world use cases:**

- Find customers with only one purchase.
- Find products appearing in exactly one order.
- Identify unique event types.

Complexity: O(n) average time, O(n) space.

## **3. Find the most frequent element**

**Problem:** Return the element with the highest occurrence count.

```javascript
function mostFrequent(arr) {
  if (arr.length === 0) return undefined;

  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  let maxCount = 0;
  let result;

  for (const [item, count] of counts) {
    if (count > maxCount) {
      maxCount = count;
      result = item;
    }
  }

  return result;
}

console.log(mostFrequent([1, 2, 2, 3, 3, 3, 4]));
// 3
```

**Dry run:**

| Element | Frequency |
| ------- | --------- |
| 1       | 1         |
| 2       | 2         |
| 3       | 3         |
| 4       | 1         |

Maximum frequency = 3.

Result = `3`.

**Important:** If multiple elements share the maximum frequency, this implementation returns the first one encountered in the input.

To return all most frequent elements:

```javascript
function allMostFrequent(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  if (counts.size === 0) return [];

  const maxCount = Math.max(...counts.values());

  return [...counts]
    .filter(([item, count]) => count === maxCount)
    .map(([item]) => item);
}

console.log(allMostFrequent([1, 2, 2, 3, 3, 4]));
// [2, 3]
```

Complexity: O(n) average time, O(n) space.

## **4. Find the least frequent element**

**Problem:** Return the element with the lowest occurrence count.

```javascript
function leastFrequent(arr) {
  if (arr.length === 0) return undefined;

  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  let minCount = Infinity;
  let result;

  for (const [item, count] of counts) {
    if (count < minCount) {
      minCount = count;
      result = item;
    }
  }

  return result;
}

console.log(leastFrequent([1, 2, 2, 3, 3, 3, 4]));
// 1
```

Frequency:

```javascript
Map {
  1 => 1,
  2 => 2,
  3 => 3,
  4 => 1
}
```

The least frequency is 1.

Result = `1`, because it appears first among the tied elements.

To return all least frequent elements:

```javascript
function allLeastFrequent(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  if (counts.size === 0) return [];

  const minCount = Math.min(...counts.values());

  return [...counts]
    .filter(([item, count]) => count === minCount)
    .map(([item]) => item);
}

console.log(allLeastFrequent([1, 2, 2, 3, 3, 3, 4]));
// [1, 4]
```

Complexity: O(n) average time, O(n) space.

## **5. Group data by category**

**Problem:** Given a list of products, group them based on their category.

Real-world React / API scenario

```javascript
const products = [
  { id: 1, name: "iPhone", category: "Electronics" },
  { id: 2, name: "Samsung", category: "Electronics" },
  { id: 3, name: "Shirt", category: "Fashion" },
  { id: 4, name: "Jeans", category: "Fashion" },
  { id: 5, name: "Laptop", category: "Electronics" },
  { id: 6, name: "Shoes", category: "Fashion" }
];

function groupByCategory(products) {
  const groups = new Map();

  for (const product of products) {
    const category = product.category;

    if (!groups.has(category)) {
      groups.set(category, []);
    }

    groups.get(category).push(product);
  }

  return groups;
}

const result = groupByCategory(products);

console.log([...result.entries()]);
```

Output structure:

```javascript
Map {
  "Electronics" => [
    { id: 1, name: "iPhone", category: "Electronics" },
    { id: 2, name: "Samsung", category: "Electronics" },
    { id: 5, name: "Laptop", category: "Electronics" }
  ],
  "Fashion" => [
    { id: 3, name: "Shirt", category: "Fashion" },
    { id: 4, name: "Jeans", category: "Fashion" },
    { id: 6, name: "Shoes", category: "Fashion" }
  ]
}
```

**Dry run:**

1. Read iPhone → create Electronics group.
2. Read Samsung → add to Electronics.
3. Read Shirt → create Fashion group.
4. Read Jeans → add to Fashion.
5. Read Laptop → add to Electronics.
6. Read Shoes → add to Fashion.

**Real-world use cases:**

- Group transactions by month.
- Group employees by department.
- Group API records by status.
- Group products by category.
- Build dashboard charts.

Complexity: O(n) average time, O(n) space, including grouped output.

### **Alternative: Generic reusable&#x20;**`groupBy()`

```javascript
function groupBy(arr, key) {
  const groups = new Map();

  for (const item of arr) {
    const groupKey = item[key];

    if (!groups.has(groupKey)) {
      groups.set(groupKey, []);
    }

    groups.get(groupKey).push(item);
  }

  return groups;
}

console.log([...groupBy(products, "category")]);
```

This can be reused for different properties.

## **6. Two Sum – Frequency Map / Hash Map pattern**

**Problem:** Given an array of numbers and a target, return the indices of two numbers whose sum equals the target.

Example:

```javascript
const nums = [2, 7, 11, 15];
const target = 9;
```

Expected output:

```javascript
[0, 1]
```

### **Recommended solution: One-pass Map**

```javascript
function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(nums[i], i);
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// [0, 1]
```

### **How does it work?**

For each number:

1. Calculate the required complement.
2. Check whether that complement was already encountered.
3. If yes, return both indices.
4. Otherwise, store the current number and its index.

**Dry run:**

| Index | Number | Complement | Map before lookup | Action               |
| ----- | ------ | ---------- | ----------------- | -------------------- |
| 0     | 2      | 7          | Empty             | Store 2 → 0          |
| 1     | 7      | 2          | 2 → 0             | Found! Return [0, 1] |

### **Important duplicate-number case**

```javascript
console.log(twoSum([3, 3], 6));
// [0, 1]
```

This works because the first `3` is stored before the second `3` is checked.

Complexity: O(n) average time, O(n) space.

## **10 additional frequency-based interview problems**

These are useful extensions of the same pattern.

| #   | Problem                                    | Core concept                |
| --- | ------------------------------------------ | --------------------------- |
| 1   | First non-repeating character              | Frequency Map               |
| 2   | First repeating character                  | Set / Map                   |
| 3   | Find common elements in two arrays         | Set / Map                   |
| 4   | Check if two arrays are equal by frequency | Frequency Map               |
| 5   | Check whether two strings are anagrams     | Character frequency         |
| 6   | Top K frequent elements                    | Map + heap/sorting          |
| 7   | Find majority element                      | Frequency Map / Boyer-Moore |
| 8   | Find pairs with a given sum                | Set / Map                   |
| 9   | Subarray sum equals K                      | Prefix sum + Map            |
| 10  | Longest consecutive sequence               | Set                         |

## **Complexity summary**

| Problem              | Time         | Space |
| -------------------- | ------------ | ----- |
| Find duplicates      | O(n)         | O(n)  |
| Find unique elements | O(n)         | O(n)  |
| Most frequent        | O(n)         | O(n)  |
| Least frequent       | O(n)         | O(n)  |
| Group by category    | O(n)         | O(n)  |
| Two Sum              | O(n) average | O(n)  |

## **Senior interview practice**

Try answering these without looking at the solutions.

**Test your understanding**

10/10 answers

1.Find duplicates without using filter().

Use a Map to count frequencies and collect an item when its count becomes 2.

2.Find the first non-repeating character in a string.

Count each character in a Map, then scan the string again and return the first character with count 1.

3.How would you find common elements between two arrays while preserving duplicates from the first array?

Count frequencies in the second array. Iterate the first array, emit a value when its remaining frequency is positive, and decrement that frequency.

4.How would you solve Two Sum if the input array is sorted?

Use two pointers, one at each end. Move the left pointer when the sum is too small and the right pointer when it is too large. This takes O(n) time and O(1) extra space.

5.How do you find the top K frequent elements?

Build a frequency Map, then use a min-heap of size K for O(n log K) average time, or sort distinct entries for O(n + k log k) time.

6.How do you solve subarray sum equals K?

Use a running prefix sum and a Map of prefix-sum frequencies. For each prefix sum, add the count of prefixSum - K to the answer.

7.How do you compare two arrays regardless of order?

Compare their lengths, then count frequencies in one array and consume matching counts while scanning the other.

8.What if the array contains objects?

Choose a stable property such as id as the Map key. Map compares object keys by reference, not by their property contents.

9.Can you solve majority element in O(1) extra space?

Yes. Boyer-Moore Voting Algorithm finds a candidate in O(n) time and O(1) space. Verify the candidate if a majority is not guaranteed.

10.How would you optimize frequency counting for a very large stream of events?

Maintain incremental counts instead of storing all events. For distributed streams, partition or aggregate counts and merge the partial results; account for memory and key cardinality.

Hide all answers

**Key senior-developer takeaway:** Master `Map`, `Set`, frequency counting, and prefix sums. These patterns form the foundation for many medium- and hard-level JavaScript coding interview problems.
