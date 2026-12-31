# Option 2: Sorting Approach ($O(N \log N)$)

### Option 2: Sorting Approach ($O(N \log N)$)

If you prefer keeping the shorter syntax:

```js
export const areAnagrams = (strOne, strTwo) => {
  const cleanStrOne = strOne.toLowerCase().replace(/[^a-z0-9]/g, "");
  const cleanStrTwo = strTwo.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (cleanStrOne.length !== cleanStrTwo.length) return false;

  const sortedOne = cleanStrOne.split("").sort().join("");
  const sortedTwo = cleanStrTwo.split("").sort().join("");

  return sortedOne === sortedTwo;
};

```

### Regex Breakdown

* `/[^a-z0-9]/g`
* `^` inside square brackets means **NOT**.
* `a-z0-9` matches any lowercase letter or digit.
* `/g` flag ensures **all** non-alphanumeric characters are replaced, not just the first one.

To group an array of strings into anagrams (e.g., `["eat", "tea", "tan", "ate", "nat", "bat"]` $\rightarrow$ `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]`), use a **Map or Hash Object** where the key is a normalized "signature" representing the sorted characters of each word.

---

### Implementation: Frequency/Sorted Key Map ($O(N \cdot K \log K)$)

This is the standard, cleanest solution. Each word is sorted alphabetically to generate a unique key. Words with identical sorted characters map to the same array bucket.

```javascript
const groupAnagrams = (words) => {
  const map = new Map();

  for (const word of words) {
    // Standardize: option to strip non-alphanumeric/lowercase if needed
    const sortedKey = word.toLowerCase().replace(/[^a-z0-9]/g, "").split("").sort().join("");

    if (!map.has(sortedKey)) {
      map.set(sortedKey, []);
    }
    map.get(sortedKey).push(word);
  }

  return Array.from(map.values());
};

// Example Usage
const words = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(groupAnagrams(words));
// Output:
// [
//   ["eat", "tea", "ate"],
//   ["tan", "nat"],
//   ["bat"]
// ]

```

---

### Optimal Implementation: Character Count Key ($O(N \cdot K)$)

If performance is critical or word lengths ($K$) are extremely large, avoid sorting altogether by building a fixed-size character frequency array (e.g., `#1#0#0...`) as the Map key:

```javascript
const groupAnagramsOptimal = (words) => {
  const map = new Map();

  for (const word of words) {
    // Create a frequency counter array for 26 lowercase English letters
    const count = new Array(26).fill(0);
    const cleanWord = word.toLowerCase().replace(/[^a-z]/g, "");

    for (const char of cleanWord) {
      count[char.charCodeAt(0) - 97]++; // 97 is 'a'
    }

    // Convert frequency array into a unique key string, e.g., "#1#0#0#0#1..."
    const key = count.join("#");

    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key).push(word);
  }

  return Array.from(map.values());
};

```

### Complexity Comparison

* **Sorting Approach:** $O(N \cdot K \log K)$ time, where $N$ is the number of words and $K$ is the maximum word length.
* **Frequency Count Approach:** $O(N \cdot K)$ time, linear time optimal.
