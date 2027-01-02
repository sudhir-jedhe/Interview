# Solution 2: Single-Pass Optimization (For Long / Streaming Inputs)

### Solution 2: Single-Pass Optimization (For Long / Streaming Inputs)

If the string is extremely long and you want to avoid iterating over the whole string twice, store the **first index** of each character instead of just its frequency:

- If character hasn't been seen: record its index.
- If character has been seen before: mark its index as `-2` (repeating).
- Finally, scan the fixed 26-element array to find the smallest index $> -1$.

```javascript
function findFirstUniqueCharSinglePass(inputString) {
  // Store indices: -1 = unseen, -2 = duplicate, >= 0 = first seen index
  const charIndices = new Array(26).fill(-1);
  const lowercaseACode = "a".charCodeAt(0);

  for (let charIndex = 0; charIndex < inputString.length; charIndex++) {
    const alphabetOffset = inputString.charCodeAt(charIndex) - lowercaseACode;
    if (charIndices[alphabetOffset] === -1) {
      charIndices[alphabetOffset] = charIndex; // First time seeing character
    } else {
      charIndices[alphabetOffset] = -2; // Duplicate found
    }
  }

  let earliestUniqueIndex = Infinity;
  for (let alphabetIndex = 0; alphabetIndex < 26; alphabetIndex++) {
    if (charIndices[alphabetIndex] >= 0) {
      earliestUniqueIndex = Math.min(earliestUniqueIndex, charIndices[alphabetIndex]);
    }
  }

  return earliestUniqueIndex === Infinity ? -1 : earliestUniqueIndex;
}
```

---

### Complexity Analysis

- **Time Complexity:** $\mathcal{O}(n)$ — We iterate through the string at most twice. The final check across the 26-element array takes constant time $\mathcal{O}(26) = \mathcal{O}(1)$.
- **Space Complexity:** $\mathcal{O}(1)$ or $\mathcal{O}(\Sigma)$ — We use a fixed-size array of 26 integers (or $\Sigma$ for general character sets like ASCII/Unicode), which consumes constant memory space independent of string length $n$.

How do you solve Longest Substring with At Most K Distinct Characters using Sliding Window?
To solve **Longest Substring with At Most K Distinct Characters** (LeetCode #340) in $\mathcal{O}(n)$ time, we use the **Sliding Window** pattern paired with a **Frequency Map**.

---

### Key Intuition

We expand a sliding window `[windowStart...windowEnd]` across the string to incorporate characters one by one while keeping track of character counts:

1. **Expand**: Incrementally move `windowEnd` and add `inputString[windowEnd]` to a frequency map.
2. **Contract**: If the number of unique characters in the map exceeds $k$, increment `windowStart` to shrink the window until `characterFrequency.size <= maxDistinctCount`. When a character's frequency drops to $0$, remove it from the map.
3. **Track Max**: At each step, update `maxLength = max(maxLength, windowEnd - windowStart + 1)`.

---

### JavaScript Implementation ($\mathcal{O}(n)$ Time, $\mathcal{O}(k)$ Space)

```javascript
/**
 * @param {string} inputString
 * @param {number} maxDistinctCount
 * @return {number}
 */
function lengthOfLongestSubstringKDistinct(inputString, maxDistinctCount) {
  if (!inputString || maxDistinctCount === 0) return 0;

  const characterFrequency = new Map();
  let maxLength = 0;
  let windowStart = 0;

  for (let windowEnd = 0; windowEnd < inputString.length; windowEnd++) {
    const currentChar = inputString[windowEnd];
    characterFrequency.set(currentChar, (characterFrequency.get(currentChar) || 0) + 1);

    // Shrink window until we have at most maxDistinctCount distinct characters
    while (characterFrequency.size > maxDistinctCount) {
      const leftmostChar = inputString[windowStart];
      characterFrequency.set(leftmostChar, characterFrequency.get(leftmostChar) - 1);

      if (characterFrequency.get(leftmostChar) === 0) {
        characterFrequency.delete(leftmostChar);
      }
      windowStart++;
    }

    // Record maximum valid window size
    maxLength = Math.max(maxLength, windowEnd - windowStart + 1);
  }

  return maxLength;
}

// Example 1:
console.log(lengthOfLongestSubstringKDistinct("eceba", 2));
// Output: 3 (Substring: "ece")

// Example 2:
console.log(lengthOfLongestSubstringKDistinct("aa", 1));
// Output: 2 (Substring: "aa")
```

---

### Step-by-Step Trace: `inputString = "eceba"`, `maxDistinctCount = 2`

| `windowEnd` | Char  | `characterFrequency` State   | `characterFrequency.size` | `windowStart` | Window  | `maxLength` |
| ----------- | ----- | ---------------------------- | ------------------------- | ------------- | ------- | ----------- |
| `0`         | `'e'` | `{ 'e': 1 }`                 | $1 \le 2$                 | `0`           | `"e"`   | `1`         |
| `1`         | `'c'` | `{ 'e': 1, 'c': 1 }`         | $2 \le 2$                 | `0`           | `"ec"`  | `2`         |
| `2`         | `'e'` | `{ 'e': 2, 'c': 1 }`         | $2 \le 2$                 | `0`           | `"ece"` | **`3`**     |
| `3`         | `'b'` | `{ 'e': 2, 'c': 1, 'b': 1 }` | $3 > 2$ _(Shrink!)_       | `2`           | `"eb"`  | `3`         |
| `4`         | `'a'` | `{ 'e': 1, 'b': 1, 'a': 1 }` | $3 > 2$ _(Shrink!)_       | `3`           | `"ba"`  | `3`         |

---

### Complexity Analysis

- **Time Complexity:** $\mathcal{O}(n)$ — Both `windowEnd` and `windowStart` pointers move from left to right at most once, and Map operations take $\mathcal{O}(1)$ time.
- **Space Complexity:** $\mathcal{O}(k)$ — The frequency map stores at most $k + 1$ unique character entries at any point.

How do you find the first non-repeating character in a continuous data stream using a Queue?
To find the **first non-repeating character in a continuous data stream**, static two-pass string algorithms won't work because you cannot restart from index 0 every time a new character arrives.

Instead, we use a **Queue (FIFO)** paired with a **Frequency Map / Visited Array**.

---

### Key Intuition

1. **Queue**: Holds the sequence of characters in the order they arrived, serving as candidates for the first non-repeating character.
2. **Frequency Map**: Tracks how many times each character has appeared across the entire stream so far.

When a new character arrives:

- Increment its frequency count in the map.
- Push it to the back of the queue.
- **Lazy Clean-up**: Inspect the front of the queue (`queue[0]`). While the character at the front has a count greater than 1 (meaning it's repeated), pop it off.
- The character remaining at the front of the queue is your current first non-repeating character.

---

### JavaScript Class Implementation

```javascript
class FirstUniqueStream {
  constructor() {
    this.queue = []; // Queue storing candidate non-repeating characters
    this.charFrequency = new Array(26).fill(0); // Frequency count for 'a' - 'z'
  }

  /**
   * Process a new character arriving in the stream
   * @param {string} character
   * @return {string} Current first non-repeating character, or '#' if none exists
   */
  add(character) {
    const alphabetIndex = character.charCodeAt(0) - 97; // Map 'a' -> 0, 'b' -> 1, etc.

    // 1. Update frequency and push candidate to queue
    this.charFrequency[alphabetIndex]++;
    this.queue.push(character);

    // 2. Remove invalid (repeating) characters from the front of the queue
    while (this.queue.length > 0) {
      const frontAlphabetIndex = this.queue[0].charCodeAt(0) - 97;
      if (this.charFrequency[frontAlphabetIndex] > 1) {
        this.queue.shift(); // Remove repeating character from front
      } else {
        break; // Valid non-repeating character found at the front!
      }
    }

    // 3. Return front element or '#' if queue is empty
    return this.queue.length > 0 ? this.queue[0] : "#";
  }
}

// -------------------------------------------------------------
// Stream Simulation
// -------------------------------------------------------------
const uniqueStream = new FirstUniqueStream();
const streamCharacters = ["a", "a", "b", "c"];
const firstUniqueResults = [];

for (const currentChar of streamCharacters) {
  firstUniqueResults.push(uniqueStream.add(currentChar));
}

console.log("Stream Input:", streamCharacters.join(" -> "));
console.log("First Unique:", firstUniqueResults.join(" -> "));
// Output: a -> # -> b -> b
```

---

### Step-by-Step Execution Trace

Let's trace the stream processing for input characters: `'a' -> 'a' -> 'b' -> 'c'`

| Incoming Char | Frequency Map State        | Queue State (Before Clean-up) | Queue State (After Clean-up)    | Output (`getFirstUnique`) |
| ------------- | -------------------------- | ----------------------------- | ------------------------------- | ------------------------- |
| `'a'`         | `{'a': 1}`                 | `['a']`                       | `['a']`                         | **`'a'`**                 |
| `'a'`         | `{'a': 2}`                 | `['a', 'a']`                  | `[]` _(pushed off both `'a'`s)_ | **`'#'`**                 |
| `'b'`         | `{'a': 2, 'b': 1}`         | `['b']`                       | `['b']`                         | **`'b'`**                 |
| `'c'`         | `{'a': 2, 'b': 1, 'c': 1}` | `['b', 'c']`                  | `['b', 'c']`                    | **`'b'`**                 |

---

### Complexity Analysis

- **Time Complexity per `add()` call:** **Amortized $\mathcal{O}(1)$**
- Each distinct character is pushed onto the queue at most once and shifted out at most once throughout the entire lifecycle.

- **Space Complexity:** **$\mathcal{O}(\Sigma)$** where $\Sigma$ is the alphabet size (e.g., 26 for lowercase English letters). The queue never holds more elements than the total number of unique characters in the alphabet.

```js
function findLeastFrequentItem(items) {
    if (items.length === 0) return null;

    const itemFrequency = {};
    for (const currentItem of items) {
        itemFrequency[currentItem] = (itemFrequency[currentItem] || 0) + 1;
    }

    let minFrequency = Infinity;
    let leastFrequentItem = null;

    for (const candidateItem in itemFrequency) {
        if (itemFrequency[candidateItem] < minFrequency) {
            minFrequency = itemFrequency[candidateItem];
            leastFrequentItem = candidateItem;
        }
    }

    return leastFrequentItem;
}

// Example usage:
console.log(findLeastFrequentItem([1, 3, 2, 1, 2, 2, 3, 1]));

```
