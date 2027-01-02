# Problem Statement

```js
const findLeastFrequentNumber = (numbers) => {
  //Store the number counts in object
  const numberCounts = numbers.reduce((frequencyMap, currentNumber) => {
    if (!frequencyMap[currentNumber]) {
      frequencyMap[currentNumber] = 1;
    } else {
      frequencyMap[currentNumber]++;
    }

    return frequencyMap;
  }, {});

  let minimumCount = Number.MAX_SAFE_INTEGER;
  let leastFrequentNumber = 0;

  //Find the number with least count
  for (const [numberKey, occurrenceCount] of Object.entries(numberCounts)) {
    if (occurrenceCount < minimumCount) {
      minimumCount = occurrenceCount;
      leastFrequentNumber = numberKey;
    }
  }

  return leastFrequentNumber;
};

Input: console.log(findLeastFrequentNumber([1, 1, 1, 2, 2, 2, 3, 3, 4]));
console.log(findLeastFrequentNumber([2, 2, 2, 3, 3, 3, 4, 4, 4, 2, 5, 5, 5, 6, 6]));

Output: 4;
6;
```

The **Least Frequent Element** problem asks you to find the element that appears the **minimum number of times** in an array or string.

---

### Core Intuition: Frequency Counter Pattern

We solve this using a two-step approach:

1. **Count Frequencies**: Build a hash map (or JavaScript `Map`) to tally the occurrences of each element.
2. **Find Minimum**: Iterate through the frequency map to find the element with the lowest count.

---

### 1. Single Least Frequent Element ($\mathcal{O}(n)$ Time, $\mathcal{O}(n)$ Space)

Returns the first element with the minimum frequency:

```javascript
/**
 * Find the least frequent element in an array
 * @param {Array} elements
 * @return {any}
 */
function findLeastFrequentElement(elements) {
  if (elements.length === 0) return null;

  // Step 1: Build frequency map
  const elementFrequencies = new Map();
  for (const currentElement of elements) {
    elementFrequencies.set(currentElement, (elementFrequencies.get(currentElement) || 0) + 1);
  }

  // Step 2: Find element with minimum frequency
  let minimumFrequency = Infinity;
  let leastFrequentElement = null;

  for (const [currentElement, frequencyCount] of elementFrequencies.entries()) {
    if (frequencyCount < minimumFrequency) {
      minimumFrequency = frequencyCount;
      leastFrequentElement = currentElement;
    }
  }

  return leastFrequentElement;
}

// Example:
console.log(findLeastFrequentElement([1, 3, 2, 1, 4, 1, 3, 2, 2]));
// Output: 4 (appears only 1 time)
```

---

### 2. All Least Frequent Elements (Handling Ties)

If multiple elements share the same lowest frequency, you can collect all of them:

```javascript
/**
 * Find all elements that share the lowest frequency
 * @param {Array} elements
 * @return {Array}
 */
function findAllLeastFrequentElements(elements) {
  if (elements.length === 0) return [];

  const elementFrequencies = new Map();
  for (const currentElement of elements) {
    elementFrequencies.set(currentElement, (elementFrequencies.get(currentElement) || 0) + 1);
  }

  // Find minimum frequency value
  const minimumFrequency = Math.min(...elementFrequencies.values());

  // Filter elements with minimum frequency
  const leastFrequentElements = [];
  for (const [currentElement, frequencyCount] of elementFrequencies.entries()) {
    if (frequencyCount === minimumFrequency) {
      leastFrequentElements.push(currentElement);
    }
  }

  return leastFrequentElements;
}

// Example:
console.log(findAllLeastFrequentElements([1, 1, 2, 2, 3, 4, 4]));
// Output: [3] (appears 1 time)

console.log(findAllLeastFrequentElements(["a", "b", "a", "b", "c", "d"]));
// Output: ['c', 'd'] (both appear 1 time)
```

---

### 3. Least Frequent Character in a String

```javascript
/**
 * Find least frequent character in a string
 * @param {string} inputText
 * @return {string}
 */
function findLeastFrequentCharacter(inputText) {
  if (!inputText) return "";

  const characterFrequencies = {};
  for (const currentChar of inputText) {
    characterFrequencies[currentChar] = (characterFrequencies[currentChar] || 0) + 1;
  }

  let minimumFrequency = Infinity;
  let leastFrequentCharacter = "";

  for (const currentChar in characterFrequencies) {
    if (characterFrequencies[currentChar] < minimumFrequency) {
      minimumFrequency = characterFrequencies[currentChar];
      leastFrequentCharacter = currentChar;
    }
  }

  return leastFrequentCharacter;
}

// Example:
console.log(findLeastFrequentCharacter("swiss"));
// Output: 'w' or 'i' (both appear 1 time)
```

---

### Complexity Analysis

- **Time Complexity:** $\mathcal{O}(n)$ — One pass to count frequencies, and one pass over unique elements ($k \le n$).
- **Space Complexity:** $\mathcal{O}(k)$ — Space required for the hash map, where $k$ is the number of distinct elements.

To solve **Top K Frequent Elements** (LeetCode #347) in guaranteed $\mathcal{O}(n)$ time, standard sorting ($\mathcal{O}(n \log n)$) or Min-Heap approaches ($\mathcal{O}(n \log k)$) won't suffice. Instead, we use a modified **Bucket Sort**.

---

### The Key Trick: Frequency as the Array Index

Instead of sorting elements by their counts, we create an array of buckets where the **array index represents the frequency count**.

Since an element in an array of size $n$ can appear at most $n$ times, the maximum possible frequency is $n$. By creating an array of size $n + 1$, we can group numbers into buckets based on how often they occur.

---

### Step-by-Step Algorithm

1. **Build a Frequency Map**: Count occurrences of each number in $\mathcal{O}(n)$ time.
2. **Populate Frequency Buckets**: Create an array of empty lists `frequencyBuckets` of length $n + 1$. Place each element into `frequencyBuckets[frequency]`.
3. **Gather Top K Elements**: Iterate through `frequencyBuckets` backwards (from index $n$ down to $1$). Collect elements until we have `targetCount` numbers.

---

### JavaScript / TypeScript Implementation

```javascript
/**
 * @param {number[]} numbers
 * @param {number} targetCount
 * @return {number[]}
 */
function findTopKFrequentNumbers(numbers, targetCount) {
  // Step 1: Count element frequencies
  const numberFrequencies = new Map();
  for (const currentNumber of numbers) {
    numberFrequencies.set(currentNumber, (numberFrequencies.get(currentNumber) || 0) + 1);
  }

  // Step 2: Initialize bucket array (indices represent frequencies 0 to n)
  const frequencyBuckets = Array.from({ length: numbers.length + 1 }, () => []);

  // Place numbers into their corresponding frequency bucket
  for (const [currentNumber, frequencyCount] of numberFrequencies.entries()) {
    frequencyBuckets[frequencyCount].push(currentNumber);
  }

  // Step 3: Iterate backwards from highest frequency bucket to collect top K
  const topFrequentNumbers = [];
  for (
    let frequencyIndex = frequencyBuckets.length - 1;
    frequencyIndex >= 0 && topFrequentNumbers.length < targetCount;
    frequencyIndex--
  ) {
    if (frequencyBuckets[frequencyIndex].length > 0) {
      for (const currentNumber of frequencyBuckets[frequencyIndex]) {
        topFrequentNumbers.push(currentNumber);
        if (topFrequentNumbers.length === targetCount) break;
      }
    }
  }

  return topFrequentNumbers;
}

// Example usage:
console.log(findTopKFrequentNumbers([1, 1, 1, 2, 2, 3], 2));
// Output: [1, 2] (1 appears 3 times, 2 appears 2 times)
```

---

### Dry Run Trace (`numbers = [1, 1, 1, 2, 2, 3]`, `targetCount = 2`)

1. **Frequency Map**: `{ 1 => 3, 2 => 2, 3 => 1 }`
2. **Buckets Array** (length = 7):

- `frequencyBuckets[0] = []`
- `frequencyBuckets[1] = [3]` _(3 appears 1 time)_
- `frequencyBuckets[2] = [2]` _(2 appears 2 times)_
- `frequencyBuckets[3] = [1]` _(1 appears 3 times)_
- `frequencyBuckets[4..6] = []`

1. **Collect from Right**:

- Inspect `frequencyBuckets[3]`: Add `1` $\rightarrow$ `topFrequentNumbers = [1]`
- Inspect `frequencyBuckets[2]`: Add `2` $\rightarrow$ `topFrequentNumbers = [1, 2]`
- `topFrequentNumbers.length === targetCount` ($2$), return `[1, 2]`.

---

### Complexity Analysis

- **Time Complexity:** $\mathcal{O}(n)$
- Building frequency map: $\mathcal{O}(n)$
- Populating buckets: $\mathcal{O}(n)$
- Scanning buckets backwards: $\mathcal{O}(n)$

- **Space Complexity:** $\mathcal{O}(n)$ — Space needed for the frequency map and bucket array.

---

### Comparison of Approaches for Top K Frequent

| Approach                      | Time Complexity          | Space Complexity     | Notes                                                              |
| ----------------------------- | ------------------------ | -------------------- | ------------------------------------------------------------------ |
| **Sort by Frequency**         | $\mathcal{O}(n \log n)$  | $\mathcal{O}(n)$     | Straightforward, but fails $\mathcal{O}(n)$ constraint.            |
| **Min-Heap (Priority Queue)** | $\mathcal{O}(n \log k)$  | $\mathcal{O}(n + k)$ | Optimal when $k \ll n$ and streaming data.                         |
| **Bucket Sort (Optimal)**     | $\mathcal{O}(n)$         | $\mathcal{O}(n)$     | Best theoretical time, relies on bounded frequencies ($1$ to $n$). |
| **Quickselect**               | $\mathcal{O}(n)$ average | $\mathcal{O}(n)$     | Average $\mathcal{O}(n)$, but worst-case $\mathcal{O}(n^2)$.       |

How do you find the first non-repeating character in a string in O(n) time?

To find the **first non-repeating character** in a string in $\mathcal{O}(n)$ time (LeetCode #387), use a **two-pass frequency hash map or array**.

---

### Key Intuition

1. **Pass 1:** Iterate through the string to count the frequencies of every character in a map or a fixed-size array.
2. **Pass 2:** Iterate through the string a second time. The first character whose frequency count equals $1$ is your answer.

---
