# Problem Statement

```js
const leastFrequent = (arr) => {
  //Store the number counts in object
  const count = arr.reduce((a, b) => {
    if (!a[b]) {
      a[b] = 1;
    } else {
      a[b]++;
    }

    return a;
  }, {});

  let minCount = Number.MAX_SAFE_INTEGER;
  let numberWithLeastCount = 0;

  //Find the number with least count
  for (const [key, value] of Object.entries(count)) {
    if (value < minCount) {
      minCount = value;
      numberWithLeastCount = key;
    }
  }

  return numberWithLeastCount;
};

Input: console.log(leastFrequent([1, 1, 1, 2, 2, 2, 3, 3, 4]));
console.log(leastFrequent([2, 2, 2, 3, 3, 3, 4, 4, 4, 2, 5, 5, 5, 6, 6]));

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
 * @param {Array} arr
 * @return {any}
 */
function leastFrequent(arr) {
  if (arr.length === 0) return null;

  // Step 1: Build frequency map
  const freqMap = new Map();
  for (const item of arr) {
    freqMap.set(item, (freqMap.get(item) || 0) + 1);
  }

  // Step 2: Find element with minimum frequency
  let minFreq = Infinity;
  let leastFrequentItem = null;

  for (const [item, count] of freqMap.entries()) {
    if (count < minFreq) {
      minFreq = count;
      leastFrequentItem = item;
    }
  }

  return leastFrequentItem;
}

// Example:
console.log(leastFrequent([1, 3, 2, 1, 4, 1, 3, 2, 2]));
// Output: 4 (appears only 1 time)
```

---

### 2. All Least Frequent Elements (Handling Ties)

If multiple elements share the same lowest frequency, you can collect all of them:

```javascript
/**
 * Find all elements that share the lowest frequency
 * @param {Array} arr
 * @return {Array}
 */
function allLeastFrequent(arr) {
  if (arr.length === 0) return [];

  const freqMap = new Map();
  for (const item of arr) {
    freqMap.set(item, (freqMap.get(item) || 0) + 1);
  }

  // Find minimum frequency value
  const minFreq = Math.min(...freqMap.values());

  // Filter elements with minimum frequency
  const result = [];
  for (const [item, count] of freqMap.entries()) {
    if (count === minFreq) {
      result.push(item);
    }
  }

  return result;
}

// Example:
console.log(allLeastFrequent([1, 1, 2, 2, 3, 4, 4]));
// Output: [3] (appears 1 time)

console.log(allLeastFrequent(["a", "b", "a", "b", "c", "d"]));
// Output: ['c', 'd'] (both appear 1 time)
```

---

### 3. Least Frequent Character in a String

```javascript
/**
 * Find least frequent character in a string
 * @param {string} str
 * @return {string}
 */
function leastFrequentChar(str) {
  if (!str) return "";

  const freqMap = {};
  for (const char of str) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }

  let minCount = Infinity;
  let result = "";

  for (const char in freqMap) {
    if (freqMap[char] < minCount) {
      minCount = freqMap[char];
      result = char;
    }
  }

  return result;
}

// Example:
console.log(leastFrequentChar("swiss"));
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
2. **Populate Frequency Buckets**: Create an array of empty lists `buckets` of length $n + 1$. Place each element into `buckets[frequency]`.
3. **Gather Top K Elements**: Iterate through `buckets` backwards (from index $n$ down to $1$). Collect elements until we have $k$ numbers.

---

### JavaScript / TypeScript Implementation

```javascript
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function topKFrequent(nums, k) {
  // Step 1: Count element frequencies
  const freqMap = new Map();
  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  // Step 2: Initialize bucket array (indices represent frequencies 0 to n)
  const buckets = Array.from({ length: nums.length + 1 }, () => []);

  // Place numbers into their corresponding frequency bucket
  for (const [num, count] of freqMap.entries()) {
    buckets[count].push(num);
  }

  // Step 3: Iterate backwards from highest frequency bucket to collect top K
  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    if (buckets[i].length > 0) {
      for (const num of buckets[i]) {
        result.push(num);
        if (result.length === k) break;
      }
    }
  }

  return result;
}

// Example usage:
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
// Output: [1, 2] (1 appears 3 times, 2 appears 2 times)
```

---

### Dry Run Trace (`nums = [1, 1, 1, 2, 2, 3]`, `k = 2`)

1. **Frequency Map**: `{ 1 => 3, 2 => 2, 3 => 1 }`
2. **Buckets Array** (length = 7):

- `buckets[0] = []`
- `buckets[1] = [3]` _(3 appears 1 time)_
- `buckets[2] = [2]` _(2 appears 2 times)_
- `buckets[3] = [1]` _(1 appears 3 times)_
- `buckets[4..6] = []`

1. **Collect from Right**:

- Inspect `buckets[3]`: Add `1` $\rightarrow$ `result = [1]`
- Inspect `buckets[2]`: Add `2` $\rightarrow$ `result = [1, 2]`
- `result.length === k` ($2$), return `[1, 2]`.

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

