# **mostCommon – Find the Most Frequent Element in an Array**

## **1. Problem Statement**

Given an array of elements, find the element that appears most frequently.

If multiple elements have the same maximum frequency, the implementation below returns the element that reaches that frequency first during iteration.

**Input:**

```javascript
const words = ["apple", "banana", "apple", "cherry", "banana", "apple"];
```

**Output:**

```javascript
"apple";
```

## **2. Explanation of your code**

Your implementation uses an object as a frequency counter.

```javascript
export const mostCommon = (arr) => {
  const map = {};
  let maxCount = 0;
  let mostCommon = null;

  for (const element of arr) {
    if (map[element]) {
      map[element]++;
    } else {
      map[element] = 1;
    }

    if (map[element] > maxCount) {
      maxCount = map[element];
      mostCommon = element;
    }
  }

  return mostCommon;
};
```

### **Step-by-step execution**

For the input:

```javascript
["apple", "banana", "apple", "cherry", "banana", "apple"];
```

| Element | Frequency map                  | maxCount | mostCommon |
| ------- | ------------------------------ | -------- | ---------- |
| apple   | apple: 1                       | 1        | apple      |
| banana  | apple: 1, banana: 1            | 1        | apple      |
| apple   | apple: 2, banana: 1            | 2        | apple      |
| cherry  | apple: 2, banana: 1, cherry: 1 | 2        | apple      |
| banana  | apple: 2, banana: 2, cherry: 1 | 2        | apple      |
| apple   | apple: 3, banana: 2, cherry: 1 | 3        | apple      |

**Final frequency**

**apple**

3

**banana**

2

**cherry**

1

Most frequent: apple

## **3. Important issue in your implementation**

Your code works for ordinary strings, but there are some edge cases.

### **Issue 1: Object property keys**

JavaScript object keys are converted to strings.

```javascript
const map = {};

map[1] = 1;
map["1"] = 2;

console.log(map);
// { "1": 2 }
```

Numbers and strings can collide.

### **Issue 2: Special property names**

```javascript
const map = {};

map["constructor"];
map["toString"];
map["__proto__"];
```

These names can interact with the object's prototype, causing incorrect frequency calculations.

### **Issue 3: Empty array**

```javascript
console.log(mostCommon([]));
// null
```

Your implementation correctly returns `null` for an empty array.

## **4. Optimized solution using&#x20;**`Map`**&#x20;(Recommended)**

`Map` supports arbitrary keys, including objects, numbers, strings, and `undefined`.

```javascript
export const mostCommon = (arr) => {
  const frequency = new Map();

  let maxCount = 0;
  let result = null;

  for (const element of arr) {
    const count = (frequency.get(element) ?? 0) + 1;

    frequency.set(element, count);

    if (count > maxCount) {
      maxCount = count;
      result = element;
    }
  }

  return result;
};

const words = ["apple", "banana", "apple", "cherry", "banana", "apple"];

console.log(mostCommon(words));
// apple
```

### **Why use Map?**

- No object-key string conversion.
- Supports arbitrary key types.
- Avoids prototype property collisions.
- Preserves insertion order.
- Uses SameValueZero for key equality.

**Complexity:**

| Metric | Complexity    |
| ------ | ------------- |
| Time   | O(n) expected |
| Space  | O(k)          |

Here, `n` is the array length and `k` is the number of distinct elements.

## **5. Alternative approaches**

### **Approach 1: Using&#x20;**`reduce()`

```javascript
function mostCommon(arr) {
  const frequency = arr.reduce((map, item) => {
    map.set(item, (map.get(item) ?? 0) + 1);
    return map;
  }, new Map());

  let result = null;
  let maxCount = 0;

  for (const [item, count] of frequency) {
    if (count > maxCount) {
      maxCount = count;
      result = item;
    }
  }

  return result;
}
```

Time: O(n) expected.

Space: O(k).

### **Approach 2: Sorting**

```javascript
function mostCommon(arr) {
  if (arr.length === 0) return null;

  const sorted = [...arr].sort();

  let maxCount = 0;
  let result = null;

  let count = 1;

  for (let i = 1; i <= sorted.length; i++) {
    if (i < sorted.length && sorted[i] === sorted[i - 1]) {
      count++;
    } else {
      if (count > maxCount) {
        maxCount = count;
        result = sorted[i - 1];
      }

      count = 1;
    }
  }

  return result;
}
```

Time: O(n log n).

Space: O(n) for the copied array.

**Trade-off:** Sorting is generally less efficient than frequency counting, and default sorting converts values to strings. It is not a general replacement for Map-based counting.

## **6. Important edge cases**

| Input                       | Expected result             |
| --------------------------- | --------------------------- |
| `[]`                        | `null`                      |
| `[1]`                       | `1`                         |
| `[1, 1, 2]`                 | `1`                         |
| `[1, 2, 3]`                 | `1` (first encountered tie) |
| `["a", "b", "b"]`           | `"b"`                       |
| `[NaN, 1, NaN]`             | `NaN` with Map              |
| `[undefined, 1, undefined]` | `undefined` with Map        |

**One design consideration:** Returning `null` for an empty array is ambiguous if `null` is itself a valid element. A more explicit API could return `{ value, count }` or `null` for no result.

## **7. Interview follow-up questions**

1. How would you return the top K most frequent elements?
2. How would you return all elements having the maximum frequency?
3. How would you handle ties alphabetically?
4. How would you find the most frequent character in a string?
5. How would you find the most frequent element without using Map or an object?
6. How would you find the most frequent element in a sorted array?
7. How would you handle objects and compare them by `id`?
8. How would you find the most frequent element in a streaming dataset?
9. How would you implement a frequency counter using `reduce()`?
10. How would you optimize this for a very large dataset?

**Interview recommendation:** Your original approach demonstrates the correct frequency-counting algorithm. For production-quality JavaScript, prefer `Map` when input types are not guaranteed to be strings.

# `mostCommon()`**&#x20;– 10 Advanced Interview Follow-ups**

We'll use a frequency-counting approach and cover alternative algorithms, tie-breaking rules, complexity, and scalability.

## **1. How would you return the top K most frequent elements?**

### **Problem Statement**

Return the `k` elements with the highest frequencies.

**Input:**

```javascript
const arr = [
  "apple",
  "banana",
  "apple",
  "cherry",
  "banana",
  "apple",
  "orange",
  "banana",
];

const k = 2;
```

**Output:**

```javascript
["apple", "banana"];
```

### **Approach 1: Map + sorting (simple and readable)**

```javascript
function topKFrequent(arr, k) {
  const frequency = new Map();

  for (const item of arr) {
    frequency.set(item, (frequency.get(item) ?? 0) + 1);
  }

  return [...frequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([item]) => item);
}

console.log(topKFrequent(arr, 2));
// ["apple", "banana"]
```

**How it works:**

1. Count each element using a Map.
2. Convert Map entries into an array.
3. Sort by frequency descending.
4. Take the first `k` elements.

**Complexity:**

- Frequency counting: O(n) expected.
- Sorting: O(u log u).
- Total: O(n + u log u).
- Space: O(u).

Here, `u` is the number of unique elements.

### **Approach 2: Min-heap (better for small K)**

Maintain a min-heap containing only the best `k` elements.

- Insert each unique element with its frequency.
- If heap size exceeds `k`, remove the smallest frequency.
- The remaining elements are the top K.

Complexity: O(n + u log k), assuming an efficient heap implementation.

This is useful when `k` is much smaller than the number of unique elements.

## **2. How would you return all elements having the maximum frequency?**

### **Problem Statement**

Return every element tied for the highest frequency.

**Input:**

```javascript
const arr = ["apple", "banana", "apple", "banana", "cherry"];
```

**Output:**

```javascript
["apple", "banana"];
```

### **Solution**

```javascript
function allMostCommon(arr) {
  const frequency = new Map();
  let maxCount = 0;

  for (const item of arr) {
    const count = (frequency.get(item) ?? 0) + 1;

    frequency.set(item, count);
    maxCount = Math.max(maxCount, count);
  }

  return [...frequency.entries()]
    .filter(([item, count]) => count === maxCount)
    .map(([item]) => item);
}

console.log(allMostCommon(["apple", "banana", "apple", "banana", "cherry"]));
// ["apple", "banana"]
```

**Complexity:**

- Time: O(n + u).
- Space: O(u).

The returned elements follow their first insertion order in the input.

**Edge case:**

```javascript
allMostCommon([]); // []
```

## **3. How would you handle ties alphabetically?**

### **Problem Statement**

If multiple elements have the same frequency, sort those elements alphabetically.

**Input:**

```javascript
const arr = ["banana", "apple", "cherry", "banana", "apple"];
```

**Output:**

```javascript
["apple", "banana"];
```

### **Solution**

```javascript
function topKFrequentAlphabetically(arr, k) {
  const frequency = new Map();

  for (const item of arr) {
    frequency.set(item, (frequency.get(item) ?? 0) + 1);
  }

  return [...frequency.entries()]
    .sort((a, b) => {
      // Higher frequency first
      if (b[1] !== a[1]) {
        return b[1] - a[1];
      }

      // Alphabetical order for ties
      return a[0].localeCompare(b[0]);
    })
    .slice(0, k)
    .map(([item]) => item);
}

console.log(
  topKFrequentAlphabetically(
    ["banana", "apple", "cherry", "banana", "apple"],
    2,
  ),
);
// ["apple", "banana"]
```

**Complexity:**

- Time: O(n + u log u).
- Space: O(u).

**Interview consideration:**

`localeCompare()` follows locale-sensitive collation rules. For predictable alphabetical ordering across environments, specify a locale and options:

```javascript
a[0].localeCompare(b[0], "en", {
  sensitivity: "base",
});
```

This treats uppercase and lowercase versions as equivalent for comparison. If they compare equal, add a secondary tie-breaker if deterministic ordering is required.

## **4. How would you find the most frequent character in a string?**

### **Problem Statement**

Find the character that appears most frequently in a string.

**Input:**

```javascript
const str = "javascript";
```

**Output:**

```javascript
"a";
```

### **Solution: Using Map**

```javascript
function mostFrequentCharacter(str) {
  const frequency = new Map();

  let maxCount = 0;
  let result = null;

  for (const char of str) {
    const count = (frequency.get(char) ?? 0) + 1;

    frequency.set(char, count);

    if (count > maxCount) {
      maxCount = count;
      result = char;
    }
  }

  return result;
}

console.log(mostFrequentCharacter("javascript"));
// "a"
```

### **Ignore spaces and case**

```javascript
function mostFrequentCharacter(str) {
  const frequency = new Map();

  let maxCount = 0;
  let result = null;

  for (const char of str.toLowerCase()) {
    if (/\s/.test(char)) continue;

    const count = (frequency.get(char) ?? 0) + 1;

    frequency.set(char, count);

    if (count > maxCount) {
      maxCount = count;
      result = char;
    }
  }

  return result;
}

console.log(mostFrequentCharacter("Java Script"));
// "a"
```

### **Important Unicode consideration**

JavaScript strings are UTF-16. `for...of` iterates Unicode code points, not individual UTF-16 code units, but some visible characters consist of multiple code points.

For user-perceived characters (grapheme clusters), use `Intl.Segmenter`:

```javascript
function mostFrequentGrapheme(str) {
  const segmenter = new Intl.Segmenter("en", {
    granularity: "grapheme",
  });

  const frequency = new Map();

  let result = null;
  let maxCount = 0;

  for (const { segment } of segmenter.segment(str)) {
    const count = (frequency.get(segment) ?? 0) + 1;

    frequency.set(segment, count);

    if (count > maxCount) {
      maxCount = count;
      result = segment;
    }
  }

  return result;
}
```

**Complexity:** O(n) expected time and O(u) space, where `n` is the number of processed characters and `u` is the number of distinct characters.

## **5. How would you find the most frequent element without using Map or an object?**

One alternative is sorting.

### **Approach 1: Sort and count consecutive elements**

**Input:**

```javascript
const arr = [3, 1, 2, 3, 2, 3, 1];
```

**Output:**

```javascript
3;
```

### **Solution**

```javascript
function mostCommonWithoutMap(arr) {
  if (arr.length === 0) return null;

  const sorted = [...arr].sort((a, b) => a - b);

  let maxCount = 0;
  let result = sorted[0];
  let count = 1;

  for (let i = 1; i <= sorted.length; i++) {
    if (i < sorted.length && sorted[i] === sorted[i - 1]) {
      count++;
    } else {
      if (count > maxCount) {
        maxCount = count;
        result = sorted[i - 1];
      }

      count = 1;
    }
  }

  return result;
}

console.log(mostCommonWithoutMap([3, 1, 2, 3, 2, 3, 1]));
// 3
```

**Complexity:**

- Time: O(n log n).
- Space: O(n) for the copied array, plus sorting implementation overhead.

### **Approach 2: Nested loops**

```javascript
function mostCommonWithoutMap(arr) {
  let result = null;
  let maxCount = 0;

  for (let i = 0; i < arr.length; i++) {
    let count = 0;

    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }

    if (count > maxCount) {
      maxCount = count;
      result = arr[i];
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(n²).
- Auxiliary space: O(1).

| Approach     | Time          | Extra space |
| ------------ | ------------- | ----------- |
| Map          | O(n) expected | O(u)        |
| Sorting      | O(n log n)    | O(n)        |
| Nested loops | O(n²)         | O(1)        |

**Interview recommendation:** Map is generally the best solution. Sorting is useful when additional ordering is required or when Map is disallowed.

## **6. How would you find the most frequent element in a sorted array?**

### **Problem Statement**

Since the array is already sorted, identical elements are consecutive.

We can count consecutive occurrences instead of using a frequency Map.

**Input:**

```javascript
const arr = [1, 1, 1, 2, 2, 3, 4, 4];
```

**Output:**

```javascript
1;
```

### **Solution: Single traversal**

```javascript
function mostCommonSorted(arr) {
  if (arr.length === 0) return null;

  let maxCount = 1;
  let currentCount = 1;
  let result = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) {
      currentCount++;
    } else {
      currentCount = 1;
    }

    if (currentCount > maxCount) {
      maxCount = currentCount;
      result = arr[i];
    }
  }

  return result;
}

console.log(mostCommonSorted([1, 1, 1, 2, 2, 3, 4, 4]));
// 1
```

### **How does it work?**

| Element | Current count | Maximum count | Result |
| ------- | ------------- | ------------- | ------ |
| 1       | 1             | 1             | 1      |
| 1       | 2             | 2             | 1      |
| 1       | 3             | 3             | 1      |
| 2       | 1             | 3             | 1      |
| 2       | 2             | 3             | 1      |
| 3       | 1             | 3             | 1      |
| 4       | 1             | 3             | 1      |
| 4       | 2             | 3             | 1      |

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

This solution assumes the array is sorted according to the same equality rule used for counting.

## **7. How would you handle objects and compare them by&#x20;**`id`**?**

### **Problem Statement**

Find the most frequently occurring object ID.

**Input:**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 1, name: "Peter" },
  { id: 3, name: "Alex" },
  { id: 1, name: "Sam" },
  { id: 2, name: "Mike" },
];
```

**Output:**

```javascript
{
  id: 1,
  count: 3
}
```

### **Solution**

```javascript
function mostCommonById(arr) {
  const frequency = new Map();

  let maxCount = 0;
  let resultId = null;

  for (const item of arr) {
    const id = item.id;
    const count = (frequency.get(id) ?? 0) + 1;

    frequency.set(id, count);

    if (count > maxCount) {
      maxCount = count;
      resultId = id;
    }
  }

  if (maxCount === 0) return null;

  return {
    id: resultId,
    count: maxCount,
  };
}

console.log(mostCommonById(users));
// { id: 1, count: 3 }
```

### **Return all objects having the most common ID**

```javascript
function allMostCommonById(arr) {
  const frequency = new Map();
  let maxCount = 0;

  for (const item of arr) {
    const count = (frequency.get(item.id) ?? 0) + 1;

    frequency.set(item.id, count);
    maxCount = Math.max(maxCount, count);
  }

  return [...frequency.entries()]
    .filter(([, count]) => count === maxCount)
    .map(([id, count]) => ({ id, count }));
}
```

**Complexity:**

- Time: O(n + u).
- Space: O(u).

**Important interview considerations:**

1. Decide what happens when an object has no `id`.
2. Decide whether `null` IDs are valid.
3. Remember that `2` and `"2"` are different Map keys.
4. Object references are not compared because the Map key is the ID.

For a production implementation, validate the ID according to the application's data contract rather than silently counting missing IDs.

## **8. How would you find the most frequent element in a streaming dataset?**

### **Problem Statement**

Imagine data arrives continuously rather than being available in one array.

```javascript
apple;
banana;
apple;
cherry;
banana;
apple;
```

We want to maintain the most frequent element as each new item arrives.

### **Solution: Incremental frequency counter**

```javascript
function createMostCommonTracker() {
  const frequency = new Map();

  let maxCount = 0;
  let mostCommon = null;
  let totalCount = 0;

  return {
    add(item) {
      const count = (frequency.get(item) ?? 0) + 1;

      frequency.set(item, count);
      totalCount++;

      if (count > maxCount) {
        maxCount = count;
        mostCommon = item;
      }

      return {
        item: mostCommon,
        count: maxCount,
      };
    },

    getMostCommon() {
      return {
        item: mostCommon,
        count: maxCount,
      };
    },

    getTotalCount() {
      return totalCount;
    },
  };
}

const tracker = createMostCommonTracker();

tracker.add("apple");
tracker.add("banana");
tracker.add("apple");
tracker.add("cherry");
tracker.add("banana");

console.log(tracker.add("apple"));
// { item: "apple", count: 3 }

console.log(tracker.getMostCommon());
// { item: "apple", count: 3 }
```

**Complexity per incoming element:**

- Time: O(1) expected.
- Space: O(u), where `u` is the number of distinct elements.

### **What if the dataset is too large to store every distinct element?**

Exact frequency counting requires tracking enough information to distinguish the unique values and their counts. In the general case, memory can grow with the number of distinct values.

For memory-constrained streaming, consider approximate algorithms:

- **Misra-Gries:** Finds frequent candidates using a fixed number of counters.
- **Count-Min Sketch:** Estimates frequencies using a compact probabilistic data structure.
- **Space-Saving:** Tracks likely heavy hitters with limited counters.

These approaches trade exactness for lower memory usage. A second pass or separate verification may be needed to establish exact counts.

## **9. How would you implement a frequency counter using&#x20;**`reduce()`**?**

### **Problem Statement**

Count how many times each element appears in an array.

**Input:**

```javascript
const arr = ["apple", "banana", "apple", "cherry", "banana", "apple"];
```

**Output:**

```javascript
Map(3) {
  "apple" => 3,
  "banana" => 2,
  "cherry" => 1
}
```

### **Solution**

```javascript
function frequencyCounter(arr) {
  return arr.reduce((frequency, item) => {
    frequency.set(item, (frequency.get(item) ?? 0) + 1);

    return frequency;
  }, new Map());
}

const frequency = frequencyCounter([
  "apple",
  "banana",
  "apple",
  "cherry",
  "banana",
  "apple",
]);

console.log(frequency);
```

### **Find the most common element using the result**

```javascript
function mostCommon(arr) {
  const frequency = frequencyCounter(arr);

  let result = null;
  let maxCount = 0;

  for (const [item, count] of frequency) {
    if (count > maxCount) {
      maxCount = count;
      result = item;
    }
  }

  return result;
}
```

**Complexity:**

- Frequency counting: O(n) expected.
- Finding maximum: O(u).
- Total: O(n + u).
- Space: O(u).

### **Alternative: Using&#x20;**`reduce()`**&#x20;with a plain object**

```javascript
function frequencyCounter(arr) {
  return arr.reduce((frequency, item) => {
    frequency[item] = (frequency[item] ?? 0) + 1;
    return frequency;
  }, Object.create(null));
}
```

This avoids inherited property collisions, but object keys are still converted to strings. Use Map when arbitrary key types are possible.

## **10. How would you optimize this for a very large dataset?**

The best approach depends on where the data comes from, how many distinct values exist, and whether exact results are required.

### **Strategy 1: Use Map for in-memory counting**

```javascript
function mostCommon(arr) {
  const frequency = new Map();

  let result = null;
  let maxCount = 0;

  for (const item of arr) {
    const count = (frequency.get(item) ?? 0) + 1;

    frequency.set(item, count);

    if (count > maxCount) {
      maxCount = count;
      result = item;
    }
  }

  return result;
}
```

- One traversal.
- No sorting.
- Maintains only one frequency entry per unique value.

### **Strategy 2: Process data in chunks**

Useful when data arrives from a file, API, or database in batches.

```javascript
function createFrequencyCounter() {
  const frequency = new Map();

  function processChunk(chunk) {
    for (const item of chunk) {
      frequency.set(item, (frequency.get(item) ?? 0) + 1);
    }
  }

  function getMostCommon() {
    let result = null;
    let maxCount = 0;

    for (const [item, count] of frequency) {
      if (count > maxCount) {
        maxCount = count;
        result = item;
      }
    }

    return { item: result, count: maxCount };
  }

  return { processChunk, getMostCommon };
}

const counter = createFrequencyCounter();

counter.processChunk(["apple", "banana"]);
counter.processChunk(["apple", "cherry"]);
counter.processChunk(["apple", "banana"]);

console.log(counter.getMostCommon());
// { item: "apple", count: 3 }
```

The frequency Map is retained across chunks, so the count is exact.

### **Strategy 3: Database aggregation**

If data already lives in a database, let the database perform the aggregation.

For SQL:

```sql
SELECT item, COUNT(*) AS frequency
FROM products
GROUP BY item
ORDER BY frequency DESC
LIMIT 1;
```

This avoids loading the entire dataset into application memory.

### **Strategy 4: Distributed aggregation**

For extremely large datasets:

1. Split the data into partitions.
2. Count frequencies independently in each partition.
3. Send partial counts to a reducer.
4. Merge counts for matching keys.
5. Find the global maximum or top K.

Example:

**Distributed frequency counting**

**Input dataset**

Millions of records

**Partition 1**

Local counts

**Partition 2**

Local counts

**Partition 3**

Local counts

**Reducer**

Merge counts for matching keys

**Global most frequent element / Top K**

**Important:** Each partition must produce counts for all relevant keys if you need exact global frequencies. Keeping only each partition's local winner is not sufficient: an element can be moderately frequent in every partition but globally most frequent.

### **Comparison**

| Strategy                | Exact?                              | Memory characteristics   | Suitable for            |
| ----------------------- | ----------------------------------- | ------------------------ | ----------------------- |
| Map                     | Yes                                 | O(u)                     | In-memory arrays        |
| Chunk processing        | Yes                                 | O(u), plus current chunk | Large files / APIs      |
| Database aggregation    | Yes, subject to query semantics     | Managed by database      | Stored datasets         |
| Distributed aggregation | Yes, if counts are merged correctly | Distributed              | Very large datasets     |
| Count-Min Sketch        | Approximate                         | Fixed configured size    | High-volume streams     |
| Misra-Gries             | Candidate-based                     | Fixed number of counters | Frequent-item detection |

## **Final interview revision**

| Question                       | Best approach                                 |
| ------------------------------ | --------------------------------------------- |
| Top K frequent                 | Map + sort or min-heap                        |
| All maximum-frequency elements | Map + maximum count                           |
| Alphabetical tie-breaking      | Comparator with `localeCompare()`             |
| Most frequent character        | Map + string iteration                        |
| Without Map/object             | Sorting or nested loops                       |
| Sorted array                   | Consecutive counting                          |
| Objects by ID                  | Map keyed by ID                               |
| Streaming data                 | Incremental frequency Map                     |
| Using reduce                   | `reduce()` + Map                              |
| Very large datasets            | Chunking, database or distributed aggregation |

**Key senior-level takeaway:** The frequency-counting algorithm is simple. The important interview discussion is choosing the right data structure, defining equality and tie-breaking rules, and understanding the memory-versus-accuracy trade-off for large datasets.
