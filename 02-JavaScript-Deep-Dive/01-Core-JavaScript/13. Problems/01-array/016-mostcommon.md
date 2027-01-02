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
export const mostCommon = (elements) => {
  const frequencyMap = {};
  let highestFrequency = 0;
  let mostCommonElement = null;

  for (const element of elements) {
    if (frequencyMap[element]) {
      frequencyMap[element]++;
    } else {
      frequencyMap[element] = 1;
    }

    if (frequencyMap[element] > highestFrequency) {
      highestFrequency = frequencyMap[element];
      mostCommonElement = element;
    }
  }

  return mostCommonElement;
};
```

### **Step-by-step execution**

For the input:

```javascript
["apple", "banana", "apple", "cherry", "banana", "apple"];
```

| Element | Frequency map                  | highestFrequency | mostCommonElement |
| ------- | ------------------------------ | ---------------- | ----------------- |
| apple   | apple: 1                       | 1                | apple             |
| banana  | apple: 1, banana: 1            | 1                | apple             |
| apple   | apple: 2, banana: 1            | 2                | apple             |
| cherry  | apple: 2, banana: 1, cherry: 1 | 2                | apple             |
| banana  | apple: 2, banana: 2, cherry: 1 | 2                | apple             |
| apple   | apple: 3, banana: 2, cherry: 1 | 3                | apple             |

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
const frequencyMap = {};

frequencyMap[1] = 1;
frequencyMap["1"] = 2;

console.log(frequencyMap);
// { "1": 2 }
```

Numbers and strings can collide.

### **Issue 2: Special property names**

```javascript
const frequencyMap = {};

frequencyMap["constructor"];
frequencyMap["toString"];
frequencyMap["__proto__"];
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
export const mostCommon = (elements) => {
  const elementFrequencies = new Map();

  let highestFrequency = 0;
  let mostCommonElement = null;

  for (const element of elements) {
    const occurrenceCount = (elementFrequencies.get(element) ?? 0) + 1;

    elementFrequencies.set(element, occurrenceCount);

    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonElement = element;
    }
  }

  return mostCommonElement;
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
function mostCommon(elements) {
  const elementFrequencies = elements.reduce((frequencyMap, element) => {
    frequencyMap.set(element, (frequencyMap.get(element) ?? 0) + 1);
    return frequencyMap;
  }, new Map());

  let mostCommonElement = null;
  let highestFrequency = 0;

  for (const [element, occurrenceCount] of elementFrequencies) {
    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonElement = element;
    }
  }

  return mostCommonElement;
}
```

Time: O(n) expected.

Space: O(k).

### **Approach 2: Sorting**

```javascript
function mostCommon(elements) {
  if (elements.length === 0) return null;

  const sortedElements = [...elements].sort();

  let highestFrequency = 0;
  let mostCommonElement = null;

  let currentRunCount = 1;

  for (let index = 1; index <= sortedElements.length; index++) {
    if (
      index < sortedElements.length &&
      sortedElements[index] === sortedElements[index - 1]
    ) {
      currentRunCount++;
    } else {
      if (currentRunCount > highestFrequency) {
        highestFrequency = currentRunCount;
        mostCommonElement = sortedElements[index - 1];
      }

      currentRunCount = 1;
    }
  }

  return mostCommonElement;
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
const words = [
  "apple",
  "banana",
  "apple",
  "cherry",
  "banana",
  "apple",
  "orange",
  "banana",
];

const topCount = 2;
```

**Output:**

```javascript
["apple", "banana"];
```

### **Approach 1: Map + sorting (simple and readable)**

```javascript
function topKFrequent(elements, topCount) {
  const elementFrequencies = new Map();

  for (const element of elements) {
    elementFrequencies.set(element, (elementFrequencies.get(element) ?? 0) + 1);
  }

  return [...elementFrequencies.entries()]
    .sort((firstEntry, secondEntry) => secondEntry[1] - firstEntry[1])
    .slice(0, topCount)
    .map(([element]) => element);
}

console.log(topKFrequent(words, topCount));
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
const words = ["apple", "banana", "apple", "banana", "cherry"];
```

**Output:**

```javascript
["apple", "banana"];
```

### **Solution**

```javascript
function allMostCommon(elements) {
  const elementFrequencies = new Map();
  let highestFrequency = 0;

  for (const element of elements) {
    const occurrenceCount = (elementFrequencies.get(element) ?? 0) + 1;

    elementFrequencies.set(element, occurrenceCount);
    highestFrequency = Math.max(highestFrequency, occurrenceCount);
  }

  return [...elementFrequencies.entries()]
    .filter(([, occurrenceCount]) => occurrenceCount === highestFrequency)
    .map(([element]) => element);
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
const words = ["banana", "apple", "cherry", "banana", "apple"];
```

**Output:**

```javascript
["apple", "banana"];
```

### **Solution**

```javascript
function topKFrequentAlphabetically(elements, topCount) {
  const elementFrequencies = new Map();

  for (const element of elements) {
    elementFrequencies.set(element, (elementFrequencies.get(element) ?? 0) + 1);
  }

  return [...elementFrequencies.entries()]
    .sort((firstEntry, secondEntry) => {
      // Higher frequency first
      if (secondEntry[1] !== firstEntry[1]) {
        return secondEntry[1] - firstEntry[1];
      }

      // Alphabetical order for ties
      return firstEntry[0].localeCompare(secondEntry[0]);
    })
    .slice(0, topCount)
    .map(([element]) => element);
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
firstEntry[0].localeCompare(secondEntry[0], "en", {
  sensitivity: "base",
});
```

This treats uppercase and lowercase versions as equivalent for comparison. If they compare equal, add a secondary tie-breaker if deterministic ordering is required.

## **4. How would you find the most frequent character in a string?**

### **Problem Statement**

Find the character that appears most frequently in a string.

**Input:**

```javascript
const inputText = "javascript";
```

**Output:**

```javascript
"a";
```

### **Solution: Using Map**

```javascript
function mostFrequentCharacter(inputText) {
  const characterFrequencies = new Map();

  let highestFrequency = 0;
  let mostCommonCharacter = null;

  for (const character of inputText) {
    const occurrenceCount = (characterFrequencies.get(character) ?? 0) + 1;

    characterFrequencies.set(character, occurrenceCount);

    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonCharacter = character;
    }
  }

  return mostCommonCharacter;
}

console.log(mostFrequentCharacter("javascript"));
// "a"
```

### **Ignore spaces and case**

```javascript
function mostFrequentCharacter(inputText) {
  const characterFrequencies = new Map();

  let highestFrequency = 0;
  let mostCommonCharacter = null;

  for (const character of inputText.toLowerCase()) {
    if (/\s/.test(character)) continue;

    const occurrenceCount = (characterFrequencies.get(character) ?? 0) + 1;

    characterFrequencies.set(character, occurrenceCount);

    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonCharacter = character;
    }
  }

  return mostCommonCharacter;
}

console.log(mostFrequentCharacter("Java Script"));
// "a"
```

### **Important Unicode consideration**

JavaScript strings are UTF-16. `for...of` iterates Unicode code points, not individual UTF-16 code units, but some visible characters consist of multiple code points.

For user-perceived characters (grapheme clusters), use `Intl.Segmenter`:

```javascript
function mostFrequentGrapheme(inputText) {
  const graphemeSegmenter = new Intl.Segmenter("en", {
    granularity: "grapheme",
  });

  const graphemeFrequencies = new Map();

  let mostCommonGrapheme = null;
  let highestFrequency = 0;

  for (const { segment } of graphemeSegmenter.segment(inputText)) {
    const occurrenceCount = (graphemeFrequencies.get(segment) ?? 0) + 1;

    graphemeFrequencies.set(segment, occurrenceCount);

    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonGrapheme = segment;
    }
  }

  return mostCommonGrapheme;
}
```

**Complexity:** O(n) expected time and O(u) space, where `n` is the number of processed characters and `u` is the number of distinct characters.

## **5. How would you find the most frequent element without using Map or an object?**

One alternative is sorting.

### **Approach 1: Sort and count consecutive elements**

**Input:**

```javascript
const numbers = [3, 1, 2, 3, 2, 3, 1];
```

**Output:**

```javascript
3;
```

### **Solution**

```javascript
function mostCommonWithoutMap(numbers) {
  if (numbers.length === 0) return null;

  const sortedNumbers = [...numbers].sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber,
  );

  let highestFrequency = 0;
  let mostCommonNumber = sortedNumbers[0];
  let currentRunCount = 1;

  for (let index = 1; index <= sortedNumbers.length; index++) {
    if (
      index < sortedNumbers.length &&
      sortedNumbers[index] === sortedNumbers[index - 1]
    ) {
      currentRunCount++;
    } else {
      if (currentRunCount > highestFrequency) {
        highestFrequency = currentRunCount;
        mostCommonNumber = sortedNumbers[index - 1];
      }

      currentRunCount = 1;
    }
  }

  return mostCommonNumber;
}

console.log(mostCommonWithoutMap([3, 1, 2, 3, 2, 3, 1]));
// 3
```

**Complexity:**

- Time: O(n log n).
- Space: O(n) for the copied array, plus sorting implementation overhead.

### **Approach 2: Nested loops**

```javascript
function mostCommonWithoutMap(elements) {
  let mostCommonElement = null;
  let highestFrequency = 0;

  for (let outerIndex = 0; outerIndex < elements.length; outerIndex++) {
    let occurrenceCount = 0;

    for (let innerIndex = 0; innerIndex < elements.length; innerIndex++) {
      if (elements[outerIndex] === elements[innerIndex]) {
        occurrenceCount++;
      }
    }

    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonElement = elements[outerIndex];
    }
  }

  return mostCommonElement;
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
const sortedNumbers = [1, 1, 1, 2, 2, 3, 4, 4];
```

**Output:**

```javascript
1;
```

### **Solution: Single traversal**

```javascript
function mostCommonSorted(sortedElements) {
  if (sortedElements.length === 0) return null;

  let highestFrequency = 1;
  let currentRunCount = 1;
  let mostCommonElement = sortedElements[0];

  for (let index = 1; index < sortedElements.length; index++) {
    if (sortedElements[index] === sortedElements[index - 1]) {
      currentRunCount++;
    } else {
      currentRunCount = 1;
    }

    if (currentRunCount > highestFrequency) {
      highestFrequency = currentRunCount;
      mostCommonElement = sortedElements[index];
    }
  }

  return mostCommonElement;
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
function mostCommonById(records) {
  const idFrequencies = new Map();

  let highestFrequency = 0;
  let mostCommonId = null;

  for (const record of records) {
    const recordId = record.id;
    const occurrenceCount = (idFrequencies.get(recordId) ?? 0) + 1;

    idFrequencies.set(recordId, occurrenceCount);

    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonId = recordId;
    }
  }

  if (highestFrequency === 0) return null;

  return {
    id: mostCommonId,
    count: highestFrequency,
  };
}

console.log(mostCommonById(users));
// { id: 1, count: 3 }
```

### **Return all objects having the most common ID**

```javascript
function allMostCommonById(records) {
  const idFrequencies = new Map();
  let highestFrequency = 0;

  for (const record of records) {
    const occurrenceCount = (idFrequencies.get(record.id) ?? 0) + 1;

    idFrequencies.set(record.id, occurrenceCount);
    highestFrequency = Math.max(highestFrequency, occurrenceCount);
  }

  return [...idFrequencies.entries()]
    .filter(([, occurrenceCount]) => occurrenceCount === highestFrequency)
    .map(([recordId, occurrenceCount]) => ({
      id: recordId,
      count: occurrenceCount,
    }));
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
  const elementFrequencies = new Map();

  let highestFrequency = 0;
  let mostCommonElement = null;
  let totalElementCount = 0;

  return {
    add(element) {
      const occurrenceCount = (elementFrequencies.get(element) ?? 0) + 1;

      elementFrequencies.set(element, occurrenceCount);
      totalElementCount++;

      if (occurrenceCount > highestFrequency) {
        highestFrequency = occurrenceCount;
        mostCommonElement = element;
      }

      return {
        item: mostCommonElement,
        count: highestFrequency,
      };
    },

    getMostCommon() {
      return {
        item: mostCommonElement,
        count: highestFrequency,
      };
    },

    getTotalCount() {
      return totalElementCount;
    },
  };
}

const mostCommonTracker = createMostCommonTracker();

mostCommonTracker.add("apple");
mostCommonTracker.add("banana");
mostCommonTracker.add("apple");
mostCommonTracker.add("cherry");
mostCommonTracker.add("banana");

console.log(mostCommonTracker.add("apple"));
// { item: "apple", count: 3 }

console.log(mostCommonTracker.getMostCommon());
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
const words = ["apple", "banana", "apple", "cherry", "banana", "apple"];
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
function frequencyCounter(elements) {
  return elements.reduce((frequencyMap, element) => {
    frequencyMap.set(element, (frequencyMap.get(element) ?? 0) + 1);

    return frequencyMap;
  }, new Map());
}

const wordFrequencies = frequencyCounter([
  "apple",
  "banana",
  "apple",
  "cherry",
  "banana",
  "apple",
]);

console.log(wordFrequencies);
```

### **Find the most common element using the result**

```javascript
function mostCommon(elements) {
  const elementFrequencies = frequencyCounter(elements);

  let mostCommonElement = null;
  let highestFrequency = 0;

  for (const [element, occurrenceCount] of elementFrequencies) {
    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonElement = element;
    }
  }

  return mostCommonElement;
}
```

**Complexity:**

- Frequency counting: O(n) expected.
- Finding maximum: O(u).
- Total: O(n + u).
- Space: O(u).

### **Alternative: Using&#x20;**`reduce()`**&#x20;with a plain object**

```javascript
function frequencyCounter(elements) {
  return elements.reduce((frequencyObject, element) => {
    frequencyObject[element] = (frequencyObject[element] ?? 0) + 1;
    return frequencyObject;
  }, Object.create(null));
}
```

This avoids inherited property collisions, but object keys are still converted to strings. Use Map when arbitrary key types are possible.

## **10. How would you optimize this for a very large dataset?**

The best approach depends on where the data comes from, how many distinct values exist, and whether exact results are required.

### **Strategy 1: Use Map for in-memory counting**

```javascript
function mostCommon(elements) {
  const elementFrequencies = new Map();

  let mostCommonElement = null;
  let highestFrequency = 0;

  for (const element of elements) {
    const occurrenceCount = (elementFrequencies.get(element) ?? 0) + 1;

    elementFrequencies.set(element, occurrenceCount);

    if (occurrenceCount > highestFrequency) {
      highestFrequency = occurrenceCount;
      mostCommonElement = element;
    }
  }

  return mostCommonElement;
}
```

- One traversal.
- No sorting.
- Maintains only one frequency entry per unique value.

### **Strategy 2: Process data in chunks**

Useful when data arrives from a file, API, or database in batches.

```javascript
function createFrequencyCounter() {
  const elementFrequencies = new Map();

  function processChunk(chunkElements) {
    for (const element of chunkElements) {
      elementFrequencies.set(
        element,
        (elementFrequencies.get(element) ?? 0) + 1,
      );
    }
  }

  function getMostCommon() {
    let mostCommonElement = null;
    let highestFrequency = 0;

    for (const [element, occurrenceCount] of elementFrequencies) {
      if (occurrenceCount > highestFrequency) {
        highestFrequency = occurrenceCount;
        mostCommonElement = element;
      }
    }

    return { item: mostCommonElement, count: highestFrequency };
  }

  return { processChunk, getMostCommon };
}

const chunkedCounter = createFrequencyCounter();

chunkedCounter.processChunk(["apple", "banana"]);
chunkedCounter.processChunk(["apple", "cherry"]);
chunkedCounter.processChunk(["apple", "banana"]);

console.log(chunkedCounter.getMostCommon());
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
