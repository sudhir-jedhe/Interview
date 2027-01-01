# **Returns a Passed String with Letters in Alphabetical Order**

Your code takes a string, sorts its characters alphabetically, and returns the sorted string.

You have provided two implementations. Both use `split()`, `sort()`, and `join()`.

## **1. Problem Statement**

Given a string, rearrange its characters in alphabetical order and return the resulting string.

In the first implementation, whitespace is also removed.

## **2. Input**

Example 1:

```javascript
"geeksforgeeks portal";
```

Example 2:

```javascript
"geeksforgeeks";
```

## **3. Output**

```plaintext
"aceeefggkkloooprrss"
```

For the second input:

```plaintext
"eeeefggkkorss"
```

## **4. Explanation of Your Code**

Let's understand each operation.

```javascript
function alpha(str) {
  var arr = str.split("");
  res = arr.sort().join("");
  rws = res.replace(/\s+/g, "");
  return rws;
}
```

**Step 1:&#x20;**`split("")`

Converts the string into an array of characters.

```javascript
const arr = "geeksforgeeks portal".split("");

console.log(arr);
```

Output:

```javascript
[
  "g",
  "e",
  "e",
  "k",
  "s",
  "f",
  "o",
  "r",
  "g",
  "e",
  "e",
  "k",
  "s",
  " ",
  "p",
  "o",
  "r",
  "t",
  "a",
  "l",
];
```

**Step 2:&#x20;**`sort()`

Sorts the array using JavaScript's default UTF-16 string ordering.

```javascript
arr.sort();
```

**Step 3:&#x20;**`join("")`

Combines array elements into a single string.

```javascript
arr.sort().join("");
```

**Step 4:&#x20;**`replace(/\s+/g, "")`

Removes all whitespace characters.

```javascript
"  a b  c ".replace(/\s+/g, "");
```

Output:

```plaintext
abc
```

- `\s` matches whitespace.
- `+` matches one or more occurrences.
- `g` replaces all matches.

## **5. Improved Implementation**

Your code has two issues:

- `res` and `rws` are undeclared variables, which can accidentally create global variables in non-strict mode.
- `var` can be replaced with `const` because the variables are not reassigned.

```javascript
function alpha(str) {
  return str.replace(/\s+/g, "").split("").sort().join("");
}

console.log(alpha("geeksforgeeks portal"));
console.log(alpha("geeksforgeeks"));
```

This implementation does not modify the original string.

## **6. Alternative Approaches**

### **Approach 1: Using spread operator**

```javascript
function alpha(str) {
  return [...str]
    .filter((char) => !/\s/.test(char))
    .sort()
    .join("");
}
```

Unlike `split("")`, spreading a string iterates Unicode code points rather than UTF-16 code units.

### **Approach 2: Using&#x20;**`Array.from()`

```javascript
function alpha(str) {
  return Array.from(str)
    .filter((char) => !/\s/.test(char))
    .sort()
    .join("");
}
```

### **Approach 3: Using&#x20;**`localeCompare()`

If you want locale-aware alphabetical sorting:

```javascript
function alpha(str) {
  return [...str]
    .filter((char) => !/\s/.test(char))
    .sort((a, b) => a.localeCompare(b))
    .join("");
}
```

This is useful when handling different languages and accented characters.

## **7. Important Difference:&#x20;**`sort()`**&#x20;vs&#x20;**`localeCompare()`

| Feature             | Default `sort()`                 | `localeCompare()` |
| ------------------- | -------------------------------- | ----------------- |
| Sorting             | UTF-16 string order              | Locale-aware      |
| Case handling       | Uppercase often before lowercase | Configurable      |
| Accented characters | Code-unit based                  | Language-aware    |
| Custom comparison   | Yes                              | Yes               |

For example:

```javascript
const chars = ["b", "A", "a", "B"];

console.log([...chars].sort());
console.log([...chars].sort((a, b) => a.localeCompare(b)));
```

The results can differ depending on the locale and comparison options.

## **8. Complexity Analysis**

Let `n` be the length of the string.

| Operation   | Complexity |
| ----------- | ---------- |
| `replace()` | O(n)       |
| `split()`   | O(n)       |
| `sort()`    | O(n log n) |
| `join()`    | O(n)       |

**Overall:**

- Time complexity: O(n log n).
- Space complexity: O(n).

## **9. Important Edge Cases**

| Input           | Expected output              |
| --------------- | ---------------------------- |
| `""`            | `""`                         |
| `"hello"`       | `"ehllo"`                    |
| `"banana"`      | `"aaabnn"`                   |
| `"hello world"` | `"dehllloorw"`               |
| `"123abc"`      | `"123abc"`                   |
| `"a b c"`       | `"abc"`                      |
| `"Aba"`         | `"Aab"` with default sorting |

Note that default sorting is case-sensitive and does not necessarily follow dictionary order.

## **10. Senior JavaScript Interview Follow-up Questions**

1. How would you sort characters without using the built-in `sort()` method?
2. How would you sort a string in descending alphabetical order?
3. How would you sort characters without removing whitespace?
4. How would you sort characters while preserving their original case?
5. How would you sort characters case-insensitively?
6. How would you find the frequency of each character?
7. How would you sort characters based on their frequency?
8. How would you remove duplicate characters after sorting?
9. How would you handle Unicode characters and emojis correctly?
10. How would you optimize character sorting for a string containing millions of lowercase English letters?

**Interview takeaway:** Your original solution is correct for basic ASCII-style examples. The main improvements are declaring variables properly, explicitly deciding how whitespace and case should be handled, and understanding the difference between default sorting and locale-aware sorting.

# **String Alphabetical Sorting – 10 JavaScript Interview Follow-up Questions**

We'll use this string for examples:

```javascript
const str = "geeksforgeeks portal";
```

## **1. How would you sort characters without using the built-in&#x20;**`sort()`**&#x20;method?**

### **Problem Statement**

Sort all characters alphabetically without using `Array.prototype.sort()`.

### **Approach: Bubble Sort**

Compare adjacent characters and swap them when they are in the wrong order.

```javascript
function alpha(str) {
  const arr = [...str];

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }

  return arr.join("");
}

console.log(alpha("geeksforgeeks"));
```

**Output:**

```plaintext
eeeefggkkorss
```

### **Alternative: Counting Sort**

For lowercase English letters, counting sort is more efficient.

```javascript
function alpha(str) {
  const frequency = Array(26).fill(0);

  for (const char of str) {
    frequency[char.charCodeAt(0) - 97]++;
  }

  let result = "";

  for (let i = 0; i < 26; i++) {
    result += String.fromCharCode(i + 97).repeat(frequency[i]);
  }

  return result;
}

console.log(alpha("geeksforgeeks"));
```

This version assumes the input contains only lowercase English letters.

**Complexity:**

| Approach      | Time      | Space            |
| ------------- | --------- | ---------------- |
| Bubble sort   | O(n²)     | O(n)             |
| Counting sort | O(n + 26) | O(26 + n output) |

## **2. How would you sort a string in descending alphabetical order?**

### **Approach**

Sort characters in reverse order.

```javascript
function descendingAlpha(str) {
  return [...str].sort((a, b) => b.localeCompare(a)).join("");
}

console.log(descendingAlpha("geeksforgeeks"));
```

**Output:**

```plaintext
ssr okggfeeee
```

The exact locale-aware ordering depends on the locale.

For basic lowercase English letters, use:

```javascript
function descendingAlpha(str) {
  return [...str]
    .sort((a, b) => {
      if (a < b) return 1;
      if (a > b) return -1;
      return 0;
    })
    .join("");
}
```

**Complexity:** O(n log n) time, O(n) space.

## **3. How would you sort characters without removing whitespace?**

### **Approach**

Keep spaces as normal characters during sorting.

```javascript
function alphaWithSpaces(str) {
  return [...str].sort().join("");
}

console.log(alphaWithSpaces("geeksforgeeks portal"));
```

**Output:**

```plaintext
     aeeefggkkloorprsst
```

Whitespace is retained and sorted according to its character ordering.

### **Alternative: Preserve whitespace positions**

If the requirement is to sort letters but keep spaces at their original positions:

```javascript
function sortLettersPreserveSpaces(str) {
  const letters = [...str].filter((char) => char !== " ").sort();

  let index = 0;

  return [...str]
    .map((char) => {
      return char === " " ? " " : letters[index++];
    })
    .join("");
}

console.log(sortLettersPreserveSpaces("geeks forgeeks"));
```

**Output:**

```plaintext
eeef ggkkor s s
```

The positions of spaces remain unchanged.

**Complexity:** O(n log n) time, O(n) space.

## **4. How would you sort characters while preserving their original case?**

### **Problem Statement**

Sort characters alphabetically while keeping uppercase and lowercase characters as separate characters.

For example:

```javascript
"bAcD";
```

Expected output under case-insensitive grouping:

```plaintext
"AbcD"
```

### **Solution: Case-insensitive sorting with stable ties**

```javascript
function sortPreserveCase(str) {
  return [...str]
    .sort((a, b) => {
      const comparison = a.toLowerCase().localeCompare(b.toLowerCase());

      if (comparison !== 0) return comparison;

      // Keep uppercase before lowercase for equal letters.
      if (a === b) return 0;

      return a === a.toUpperCase() ? -1 : 1;
    })
    .join("");
}

console.log(sortPreserveCase("bAcD"));
```

**Output:**

```plaintext
AbcD
```

Here, the original case of each character is preserved; only positions change.

**Complexity:** O(n log n) time, O(n) space.

## **5. How would you sort characters case-insensitively?**

### **Problem Statement**

Treat uppercase and lowercase versions of the same letter as equivalent for sorting.

```javascript
const str = "bAcDaB";
```

### **Solution**

```javascript
function caseInsensitiveSort(str) {
  return [...str]
    .sort((a, b) =>
      a.localeCompare(b, undefined, {
        sensitivity: "base",
      }),
    )
    .join("");
}

console.log(caseInsensitiveSort(str));
```

**Explanation:**

- `sensitivity: "base"` ignores case and accent differences.
- The original character case is retained.
- Equal characters may retain their input order because modern JavaScript sorting is stable.

**Complexity:** O(n log n) time, O(n) space.

## **6. How would you find the frequency of each character?**

### **Problem Statement**

Count how many times each character occurs in a string.

Input:

```javascript
"geeksforgeeks";
```

### **Solution: Using Map**

```javascript
function characterFrequency(str) {
  const frequency = new Map();

  for (const char of str) {
    frequency.set(char, (frequency.get(char) ?? 0) + 1);
  }

  return frequency;
}

console.log([...characterFrequency("geeksforgeeks")]);
```

**Output:**

```javascript
[
  ["g", 2],
  ["e", 4],
  ["k", 2],
  ["s", 2],
  ["f", 1],
  ["o", 1],
  ["r", 1],
];
```

### **Why use Map?**

- Preserves insertion order.
- Supports arbitrary keys.
- Avoids object prototype-key issues.
- Works with Unicode code points when iterating using `for...of`.

**Complexity:**

- Time: O(n) expected.
- Space: O(k), where k is the number of distinct characters.

## **7. How would you sort characters based on their frequency?**

### **Problem Statement**

Sort characters by frequency in descending order.

Input:

```javascript
"banana";
```

Frequency:

```plaintext
a → 3
n → 2
b → 1
```

Expected output:

```plaintext
aaannb
```

### **Solution**

```javascript
function sortByFrequency(str) {
  const frequency = new Map();

  for (const char of str) {
    frequency.set(char, (frequency.get(char) ?? 0) + 1);
  }

  return [...frequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([char, count]) => char.repeat(count))
    .join("");
}

console.log(sortByFrequency("banana"));
```

**Output:**

```plaintext
aaannb
```

### **Alternative: Add alphabetical tie-breaking**

```javascript
function sortByFrequency(str) {
  const frequency = new Map();

  for (const char of str) {
    frequency.set(char, (frequency.get(char) ?? 0) + 1);
  }

  return [...frequency.entries()]
    .sort((a, b) => {
      return b[1] - a[1] || a[0].localeCompare(b[0]);
    })
    .map(([char, count]) => char.repeat(count))
    .join("");
}
```

Now characters with equal frequency are sorted alphabetically.

**Complexity:** O(n + k log k) time, O(k + n output) space.

## **8. How would you remove duplicate characters after sorting?**

### **Problem Statement**

Sort the string and keep only one occurrence of each character.

Input:

```javascript
"geeksforgeeks";
```

Output:

```plaintext
efgkors
```

### **Solution: Using Set**

```javascript
function uniqueSorted(str) {
  return [...new Set([...str].sort())].join("");
}

console.log(uniqueSorted("geeksforgeeks"));
```

### **Alternative: Without Set**

```javascript
function uniqueSorted(str) {
  const sorted = [...str].sort();
  const result = [];

  for (const char of sorted) {
    if (result.length === 0 || result[result.length - 1] !== char) {
      result.push(char);
    }
  }

  return result.join("");
}
```

Because the characters are sorted, duplicates are adjacent.

**Complexity:**

- Time: O(n log n).
- Space: O(n).

## **9. How would you handle Unicode characters and emojis correctly?**

### **Problem Statement**

JavaScript strings use UTF-16 encoding.

This means:

```javascript
const str = "A😊B";

console.log(str.split(""));
```

The emoji is split into two UTF-16 code units.

### **Approach 1: Use spread syntax**

```javascript
function sortUnicode(str) {
  return [...str].sort((a, b) => a.localeCompare(b)).join("");
}

console.log(sortUnicode("B😊A"));
```

Spread syntax handles Unicode code points correctly, unlike `split("")`.

However, some visible characters consist of multiple code points.

For example, a family emoji can contain several code points joined together.

### **Approach 2: Use Intl.Segmenter**

For sorting user-perceived characters (grapheme clusters), use `Intl.Segmenter`.

```javascript
function sortGraphemes(str) {
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

  const characters = [...segmenter.segment(str)].map((item) => item.segment);

  return characters.sort((a, b) => a.localeCompare(b)).join("");
}

console.log(sortGraphemes("B😊A"));
```

### **Important differences**

| Method            | What it handles                  |
| ----------------- | -------------------------------- |
| `split("")`       | UTF-16 code units                |
| `[...str]`        | Unicode code points              |
| `Array.from(str)` | Unicode code points              |
| `Intl.Segmenter`  | User-perceived grapheme clusters |

**Interview takeaway:** Unicode code points and visible characters are not always the same thing.

## **10. How would you optimize character sorting for a string containing millions of lowercase English letters?**

### **Problem Statement**

Suppose a string contains millions of characters, but every character belongs to:

```plaintext
a to z
```

Using comparison sorting takes O(n log n) time.

We can use counting sort.

### **Optimized solution**

```javascript
function optimizedAlpha(str) {
  const frequency = new Uint32Array(26);

  for (let i = 0; i < str.length; i++) {
    const index = str.charCodeAt(i) - 97;

    if (index < 0 || index >= 26) {
      throw new Error("Only lowercase English letters allowed");
    }

    frequency[index]++;
  }

  const result = [];

  for (let i = 0; i < 26; i++) {
    if (frequency[i] > 0) {
      result.push(String.fromCharCode(97 + i).repeat(frequency[i]));
    }
  }

  return result.join("");
}

console.log(optimizedAlpha("geeksforgeeks"));
```

### **Why is this faster?**

Instead of comparing characters repeatedly, we count occurrences.

Example:

```plaintext
Input:  "banana"

Counts:
a = 3
b = 1
n = 2

Output: "aaabnn"
```

### **Complexity**

Let `n` be the string length and `k = 26`.

| Operation                  | Complexity |
| -------------------------- | ---------- |
| Initialize frequency array | O(26)      |
| Count characters           | O(n)       |
| Generate sorted output     | O(n + 26)  |
| Total                      | O(n + 26)  |

Space:

- Frequency array: O(26).
- Output: O(n).

Best for lowercase English letters

For a fixed 26-character alphabet, this is effectively O(n).

## **Final comparison**

| Question                | Technique                 | Time complexity |
| ----------------------- | ------------------------- | --------------- |
| 1. Without `sort()`     | Bubble / Counting sort    | O(n²) / O(n)    |
| 2. Descending order     | Reverse comparator        | O(n log n)      |
| 3. Preserve whitespace  | Sort / positional mapping | O(n log n)      |
| 4. Preserve case        | Case-aware comparator     | O(n log n)      |
| 5. Case-insensitive     | `localeCompare()`         | O(n log n)      |
| 6. Character frequency  | Map                       | O(n)            |
| 7. Frequency sorting    | Map + sort                | O(n + k log k)  |
| 8. Remove duplicates    | Set / adjacent comparison | O(n log n)      |
| 9. Unicode handling     | Spread / Segmenter        | O(n log n)      |
| 10. Millions of letters | Counting sort             | O(n + 26)       |

## **Additional senior interview questions**

1. How would you sort characters using a heap?
2. How would you find the K most frequent characters?
3. How would you sort characters in a streaming input without storing the complete string?
4. How would you handle Unicode normalization (`NFC` vs `NFD`) before sorting?
5. How would you sort characters while preserving their original positions for equal characters?
6. How would you implement an external sorting strategy for strings larger than available memory?

**Key interview takeaway:** Choose the algorithm based on the character set. For general strings, comparison sorting is appropriate. For a fixed, small alphabet, counting sort can reduce the time complexity to linear.

# **Advanced String Sorting – 6 JavaScript Interview Questions**

These questions cover heap-based sorting, top-K frequency, streaming algorithms, Unicode normalization, stable sorting, and external sorting.

We'll use these concepts:

- **Heap:** A tree-based data structure used to efficiently retrieve the minimum or maximum element.
- **Frequency Map:** Stores how many times each character occurs.
- **Streaming:** Processes input incrementally without keeping the entire input in memory.
- **Stable sorting:** Preserves the original order of elements that compare as equal.

## **1. How would you sort characters using a heap?**

### **Problem Statement**

Sort characters alphabetically using a Min Heap instead of JavaScript's built-in `sort()`.

**Input:**

```javascript
"geeksforgeeks";
```

**Output:**

```plaintext
eeeefggkkorss
```

### **Solution: Min Heap**

A Min Heap always keeps the smallest character at its root.

1. Insert every character into the heap.
2. Extract the minimum character repeatedly.
3. Append extracted characters to the result.

```javascript
class MinHeap {
  constructor() {
    this.heap = [];
  }

  getParent(i) {
    return Math.floor((i - 1) / 2);
  }

  getLeft(i) {
    return 2 * i + 1;
  }

  getRight(i) {
    return 2 * i + 2;
  }

  insert(value) {
    this.heap.push(value);
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(index) {
    while (index > 0) {
      const parent = this.getParent(index);

      if (this.heap[parent] <= this.heap[index]) break;

      [this.heap[parent], this.heap[index]] = [
        this.heap[index],
        this.heap[parent],
      ];

      index = parent;
    }
  }

  extractMin() {
    if (this.heap.length === 0) return null;

    const min = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.heapifyDown(0);
    }

    return min;
  }

  heapifyDown(index) {
    const n = this.heap.length;

    while (true) {
      let smallest = index;
      const left = this.getLeft(index);
      const right = this.getRight(index);

      if (left < n && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }

      if (right < n && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }

      if (smallest === index) break;

      [this.heap[index], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[index],
      ];

      index = smallest;
    }
  }
}

function heapSortCharacters(str) {
  const heap = new MinHeap();

  for (const char of str) {
    heap.insert(char);
  }

  const result = [];

  while (heap.heap.length > 0) {
    result.push(heap.extractMin());
  }

  return result.join("");
}

console.log(heapSortCharacters("geeksforgeeks"));
```

### **Complexity**

| Operation            | Complexity |
| -------------------- | ---------- |
| Insert n characters  | O(n log n) |
| Extract n characters | O(n log n) |
| Total                | O(n log n) |
| Heap space           | O(n)       |

**Interview note:** If all characters are already available, heap construction can be optimized to O(n) using bottom-up heapification. A heap is particularly useful when you need only the smallest K elements rather than the entire sorted result.

## **2. How would you find the K most frequent characters?**

### **Problem Statement**

Find the K characters that occur most frequently.

**Input:**

```javascript
const str = "banana";
const k = 2;
```

**Output:**

```javascript
[
  ["a", 3],
  ["n", 2],
];
```

### **Approach: Frequency Map + Min Heap**

Instead of sorting all distinct characters, maintain a Min Heap containing only K elements.

```javascript
class MinHeap {
  constructor() {
    this.heap = [];
  }

  insert(item) {
    this.heap.push(item);
    this.up(this.heap.length - 1);
  }

  up(i) {
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);

      if (this.heap[p].count <= this.heap[i].count) break;

      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];

      i = p;
    }
  }

  extractMin() {
    if (!this.heap.length) return null;

    const min = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length) {
      this.heap[0] = last;
      this.down(0);
    }

    return min;
  }

  down(i) {
    const n = this.heap.length;

    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n && this.heap[left].count < this.heap[smallest].count) {
        smallest = left;
      }

      if (right < n && this.heap[right].count < this.heap[smallest].count) {
        smallest = right;
      }

      if (smallest === i) break;

      [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];

      i = smallest;
    }
  }

  peek() {
    return this.heap[0];
  }

  get size() {
    return this.heap.length;
  }
}

function topKFrequent(str, k) {
  if (k <= 0) return [];

  const frequency = new Map();

  for (const char of str) {
    frequency.set(char, (frequency.get(char) ?? 0) + 1);
  }

  const heap = new MinHeap();

  for (const [char, count] of frequency) {
    const item = { char, count };

    if (heap.size < k) {
      heap.insert(item);
    } else if (count > heap.peek().count) {
      heap.extractMin();
      heap.insert(item);
    }
  }

  const result = [];

  while (heap.size) {
    const { char, count } = heap.extractMin();
    result.push([char, count]);
  }

  return result.reverse();
}

console.log(topKFrequent("banana", 2));
```

**Output:**

```javascript
[
  ["a", 3],
  ["n", 2],
];
```

This implementation returns any valid K characters when frequencies are tied at the cutoff. It does not define a deterministic tie-breaking rule.

### **Complexity**

Let:

- `n` = total characters.
- `u` = distinct characters.
- `k` = requested number of characters.

| Operation                   | Complexity     |
| --------------------------- | -------------- |
| Build frequency map         | O(n)           |
| Process distinct characters | O(u log k)     |
| Total                       | O(n + u log k) |
| Space                       | O(u + k)       |

### **Alternative approaches**

| Approach        | Time           | When useful                  |
| --------------- | -------------- | ---------------------------- |
| Map + full sort | O(n + u log u) | Simple implementation        |
| Map + Min Heap  | O(n + u log k) | Small K                      |
| Bucket sort     | O(n + u)       | Frequencies are bounded by n |

## **3. How would you sort characters in a streaming input without storing the complete string?**

### **Problem Statement**

Suppose characters arrive in chunks from a file or network stream.

We want to sort all characters without storing the original complete string.

**Input chunks:**

```javascript
["gee", "ksf", "orge", "eks"];
```

**Output:**

```plaintext
eeeefggkkorss
```

### **Approach: Frequency Map**

Instead of storing every character, maintain a frequency count.

```javascript
function createCharacterSorter() {
  const frequency = new Map();

  function addChunk(chunk) {
    for (const char of chunk) {
      frequency.set(char, (frequency.get(char) ?? 0) + 1);
    }
  }

  function getSortedResult() {
    return [...frequency.keys()]
      .sort((a, b) => a.localeCompare(b))
      .map((char) => char.repeat(frequency.get(char)))
      .join("");
  }

  return { addChunk, getSortedResult };
}

const sorter = createCharacterSorter();

sorter.addChunk("gee");
sorter.addChunk("ksf");
sorter.addChunk("orge");
sorter.addChunk("eks");

console.log(sorter.getSortedResult());
```

**Output:**

```plaintext
eeeefggkkorss
```

### **Why does this work?**

1. Read each chunk.
2. Count each character.
3. Discard the processed chunk.
4. After receiving all chunks, sort the distinct characters.
5. Generate the sorted output using their frequencies.

### **Complexity**

Let `n` be the total number of characters and `u` the number of distinct characters.

- Counting: O(n) expected.
- Sorting distinct characters: O(u log u).
- Space: O(u), excluding the final output.

**Important interview point:** Exact global sorting generally cannot produce its final output before the input ends. A character received later might need to appear before characters already processed.

For a fixed alphabet such as lowercase English letters, use a frequency array of size 26 instead of a Map. This gives O(1) auxiliary counting space.

## **4. How would you handle Unicode normalization (**`NFC`**&#x20;vs&#x20;**`NFD`**) before sorting?**

### **Problem Statement**

Unicode allows visually identical characters to have different internal representations.

For example, `é` can be represented as:

- A single precomposed character: `é`
- The letter `e` followed by a combining acute accent.

These strings can look identical but have different underlying code points.

### **NFC vs NFD**

**NFC – Canonical Composition**

Combines characters into a composed form when possible.

```javascript
const value = "e\u0301";

console.log(value.normalize("NFC"));
// é
```

**NFD – Canonical Decomposition**

Decomposes composed characters into their canonical components.

```javascript
const value = "\u00E9";

console.log(value.normalize("NFD"));
// e + combining acute accent
```

### **Solution: Normalize before sorting**

```javascript
function sortUnicode(str) {
  const normalized = str.normalize("NFC");

  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

  const characters = [...segmenter.segment(normalized)].map(
    (item) => item.segment,
  );

  return characters.sort((a, b) => a.localeCompare(b)).join("");
}

console.log(sortUnicode("cafe\u0301"));
```

**Why normalize first?**

Without normalization, visually identical characters may be treated as different sequences.

Normalization makes canonically equivalent text consistent before sorting.

### **Important differences**

| Feature               | NFC                               | NFD                           |
| --------------------- | --------------------------------- | ----------------------------- |
| Representation        | Composed where possible           | Decomposed                    |
| Canonical equivalence | Yes                               | Yes                           |
| Typical use           | Storage and display normalization | Text processing               |
| Information loss      | No canonical information loss     | No canonical information loss |

**Interview note:** Normalization does not automatically make sorting accent-insensitive. If you want accents ignored, use an appropriate `Intl.Collator` configuration:

```javascript
const collator = new Intl.Collator("en", {
  sensitivity: "base",
});

const sorted = ["é", "a", "e", "b"].sort(collator.compare);

console.log(sorted);
```

This comparison treats case and accent differences as insignificant for the selected locale.

## **5. How would you sort characters while preserving their original positions for equal characters?**

### **Problem Statement**

Sort characters by a key while preserving the original relative order of characters whose keys are equal.

This is called **stable sorting**.

**Input:**

```javascript
"bAaB";
```

Suppose we sort case-insensitively.

Original positions:

| Character | Position | Sort key |
| --------- | -------- | -------- |
| b         | 0        | b        |
| A         | 1        | a        |
| a         | 2        | a        |
| B         | 3        | b        |

**Expected output:**

```plaintext
AabB
```

The original order of `A` and `a` is preserved, as is the original order of `b` and `B`.

### **Approach 1: Decorate, Sort, Undecorate**

Attach each character's original index.

```javascript
function stableCharacterSort(str) {
  return [...str]
    .map((char, index) => ({
      char,
      index,
      key: char.toLowerCase(),
    }))
    .sort((a, b) => {
      const comparison = a.key.localeCompare(b.key);

      return comparison || a.index - b.index;
    })
    .map((item) => item.char)
    .join("");
}

console.log(stableCharacterSort("bAaB"));
```

**Output:**

```plaintext
AabB
```

### **Approach 2: Rely on native stable sorting**

Modern JavaScript guarantees stable `Array.prototype.sort()`.

```javascript
function stableCharacterSort(str) {
  return [...str]
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))
    .join("");
}
```

When the comparator returns `0`, equal elements retain their original relative order.

### **Complexity**

| Approach           | Time       | Space |
| ------------------ | ---------- | ----- |
| Decorate + sort    | O(n log n) | O(n)  |
| Native stable sort | O(n log n) | O(n)  |

**Interview takeaway:** JavaScript sorting has been guaranteed stable since ECMAScript 2019. Explicit indexes are still useful when implementing custom sorting or when you want the tie-breaking rule to be visible.

## **6. How would you implement an external sorting strategy for strings larger than available memory?**

### **Problem Statement**

Suppose a text file contains several billion characters and cannot fit into memory.

We need to sort all characters alphabetically without loading the entire file into memory.

### **Approach: External Merge Sort**

External sorting uses temporary files to divide the problem into manageable pieces.

## **External sorting workflow**

**Large input file**

Read a limited amount into memory

**1. Divide into chunks**

Chunk 1

Chunk 2

Chunk 3

**2. Sort each chunk independently**

Write each sorted chunk to a temporary file.

Sorted 1

Sorted 2

Sorted 3

**3. K-way merge using Min Heap**

Read the smallest available character from each sorted chunk.

**Final sorted output**

### **Step 1: Divide input into chunks**

Suppose the input is:

```plaintext
geeksforgeeksportal
```

Split into chunks:

```plaintext
Chunk 1: geeks
Chunk 2: forge
Chunk 3: eksportal
```

### **Step 2: Sort each chunk**

```plaintext
Chunk 1: eegks
Chunk 2: efgor
Chunk 3: aekloprst
```

Write each sorted chunk to a temporary file.

### **Step 3: Merge sorted chunks using a Min Heap**

The heap stores the current smallest available character from each chunk.

For example:

```plaintext
Chunk 1 → e e g k s
Chunk 2 → e f g o r
Chunk 3 → a e k l o p r s t
```

The merge algorithm:

1. Read the first character from each chunk.
2. Insert each character into the Min Heap, along with its chunk ID.
3. Extract the smallest character.
4. Write it to the output.
5. Read the next character from the same chunk.
6. Insert that character into the heap.
7. Repeat until all chunks are exhausted.

### **Simplified JavaScript implementation of the merge logic**

This example demonstrates the algorithm in memory. A real external sorter would replace the arrays with file or stream readers and a streaming output writer.

```javascript
function mergeSortedChunks(chunks) {
  const positions = Array(chunks.length).fill(0);
  const result = [];

  while (true) {
    let smallest = null;
    let smallestChunk = -1;

    for (let i = 0; i < chunks.length; i++) {
      const position = positions[i];

      if (position >= chunks[i].length) continue;

      const char = chunks[i][position];

      if (smallest === null || char < smallest) {
        smallest = char;
        smallestChunk = i;
      }
    }

    if (smallestChunk === -1) break;

    result.push(smallest);
    positions[smallestChunk]++;
  }

  return result.join("");
}

const chunks = ["eegks", "efgor", "aekloprst"];

console.log(mergeSortedChunks(chunks));
```

**Output:**

```plaintext
aeefegkklooprrsst
```

This simplified implementation uses a linear scan to find the smallest current character. Its merge complexity is O(N × R), where N is the total number of characters and R is the number of chunks.

A real K-way merge uses a Min Heap to reduce this to:

- Time: O(N log R).
- Heap space: O(R).

### **Complexity of external sorting**

Let:

- N = total number of characters.
- M = maximum characters that fit in memory.
- R = number of sorted chunks, approximately `ceil(N / M)`.

| Phase                  | Complexity |
| ---------------------- | ---------- |
| Generate sorted chunks | O(N log M) |
| Merge using Min Heap   | O(N log R) |
| Heap memory            | O(R)       |
| Chunk memory           | O(M)       |
| Temporary storage      | O(N)       |

### **Production considerations**

For a real-world implementation:

- Use Node.js streams instead of reading the entire file.
- Respect stream backpressure.
- Limit the number of open files.
- Use multiple merge passes if there are too many chunks.
- Clean up temporary files after successful completion or failure.
- Handle interrupted jobs using checkpoints.
- Use the same character normalization and comparison rules in every chunk and merge pass.

**Important:** If the task is only to sort individual characters from a small fixed alphabet, external merge sort is unnecessary. A frequency-counting approach can be much more efficient. External sorting is useful when the sorting domain is large or when complete records must be sorted.

## **Final complexity comparison**

| Problem                      | Best-fit technique               | Time complexity          |
| ---------------------------- | -------------------------------- | ------------------------ |
| Heap-based character sorting | Min Heap                         | O(n log n)               |
| K most frequent characters   | Map + Min Heap                   | O(n + u log k)           |
| Streaming sorting            | Frequency Map                    | O(n + u log u)           |
| Unicode normalization        | Normalize + Segmenter + Collator | O(n log n) approximately |
| Stable sorting               | Decorate + Sort                  | O(n log n)               |
| External sorting             | External Merge Sort              | O(N log M + N log R)     |

## **Senior interview takeaways**

1. Use a Min Heap when you need the smallest elements efficiently.
2. Use a size-K Min Heap for top-K frequency problems.
3. For streaming, distinguish between counting incrementally and producing globally sorted output.
4. Normalize Unicode before comparing canonically equivalent strings.
5. JavaScript's native sort is stable.
6. External merge sort is useful when the input exceeds available memory.

**Most important distinction:** An algorithm that processes input in chunks is not necessarily memory-efficient. You must also consider how much state it retains, how output is generated, and whether the input can be processed without buffering everything.
