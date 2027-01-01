# **Check If Frequency of All Characters Can Become Same by One Removal**

## **1. Problem Statement**

Given a string, determine whether removing **at most one character** can make the frequency of every distinct character equal.

We can:

- Remove exactly one occurrence of a character.
- Remove a character completely if its frequency becomes zero.
- Remove nothing if all frequencies are already equal.

Return `true` if possible; otherwise, return `false`.

## **2. Examples**

**Example 1**

```plaintext
Input:  "xyyz"
Output: true
```

Frequencies:

```plaintext
x = 1
y = 2
z = 1
```

Remove one `y`:

```plaintext
x = 1
y = 1
z = 1
```

**Example 2**

```plaintext
Input:  "xyyzz"
Output: true
```

Frequencies:

```plaintext
x = 1
y = 2
z = 2
```

Remove `x` completely:

```plaintext
y = 2
z = 2
```

**Example 3**

```plaintext
Input:  "xxxxyyzz"
Output: false
```

Frequencies:

```plaintext
x = 4
y = 2
z = 2
```

Removing one occurrence cannot make all frequencies equal.

## **3. Optimal Approach – Frequency Map**

Instead of trying to remove every character and checking the entire frequency array again, we can use a frequency map.

**Step 1:** Count each character's frequency.

**Step 2:** Count how many characters have each frequency.

**Step 3:** Check the possible frequency patterns.

There are only three valid cases.

### **Case 1: All frequencies are already equal**

```plaintext
Input: "aabbcc"

a = 2
b = 2
c = 2
```

Return `true`.

### **Case 2: One character occurs only once**

```plaintext
Input: "aabbc"

a = 2
b = 2
c = 1
```

Remove `c`.

Return `true`.

### **Case 3: One character has a frequency exactly one greater**

```plaintext
Input: "aaabbc"

a = 3
b = 2
c = 1
```

This example has three distinct frequencies, so return `false`.

A valid example is:

```plaintext
Input: "aaabbc" // Not valid
Input: "aaabb"  // Valid

a = 3
b = 2
```

Remove one `a`:

```plaintext
a = 2
b = 2
```

Return `true`.

## **4. Optimized JavaScript Implementation**

```javascript
function sameFreq(str) {
  if (str.length === 0) return true;

  // Step 1: Count character frequencies
  const charFreq = new Map();

  for (const char of str) {
    charFreq.set(char, (charFreq.get(char) || 0) + 1);
  }

  // Step 2: Count frequency occurrences
  const freqCount = new Map();

  for (const freq of charFreq.values()) {
    freqCount.set(freq, (freqCount.get(freq) || 0) + 1);
  }

  // Step 3: Already equal
  if (freqCount.size === 1) {
    return true;
  }

  // More than two distinct frequencies
  if (freqCount.size !== 2) {
    return false;
  }

  const [[freq1, count1], [freq2, count2]] = [...freqCount.entries()];

  // Normalize smaller and larger frequencies
  const minFreq = Math.min(freq1, freq2);
  const maxFreq = Math.max(freq1, freq2);

  const minCount = freq1 < freq2 ? count1 : count2;

  const maxCount = freq1 > freq2 ? count1 : count2;

  // Case 1: Remove the only character with frequency 1
  if (minFreq === 1 && minCount === 1) {
    return true;
  }

  // Case 2: Reduce the only character
  // with the larger frequency by one
  if (maxFreq === minFreq + 1 && maxCount === 1) {
    return true;
  }

  return false;
}
```

## **5. Dry Run**

Input:

```javascript
const str = "xyyzz";
```

**Step 1: Character frequency**

```javascript
{
  x: 1,
  y: 2,
  z: 2
}
```

**Step 2: Frequency count**

```javascript
{
  1: 1,
  2: 2
}
```

**Step 3: Extract values**

```javascript
minFreq = 1;
minCount = 1;

maxFreq = 2;
maxCount = 2;
```

Check:

```javascript
minFreq === 1 && minCount === 1;
```

Result:

```plaintext
true
```

We can remove `x`, leaving `y` and `z` with frequency 2.

## **6. Important Edge Cases**

| Input        | Frequencies | Output | Reason                           |
| ------------ | ----------- | ------ | -------------------------------- |
| `""`         | Empty       | true   | No characters to equalize        |
| `"a"`        | 1           | true   | Already equal                    |
| `"abc"`      | 1,1,1       | true   | Already equal                    |
| `"aabbcc"`   | 2,2,2       | true   | Already equal                    |
| `"aabbc"`    | 2,2,1       | true   | Remove `c`                       |
| `"aaabb"`    | 3,2         | true   | Reduce `a`                       |
| `"aabbcd"`   | 2,2,1,1     | false  | Two frequencies each occur twice |
| `"xxxxyyzz"` | 4,2,2       | false  | Cannot equalize                  |
| `"aabbccc"`  | 2,2,3       | true   | Reduce `c`                       |
| `"aabbcccc"` | 2,2,4       | false  | Difference is greater than one   |

## **7. Alternative Approach – Brute Force**

Your first implementation tries removing each character occurrence and checking whether the remaining frequencies are equal.

We can implement the same idea more cleanly.

```javascript
function sameFreqBruteForce(str) {
  if (str.length === 0) return true;

  function allSameFrequency(s) {
    const map = new Map();

    for (const char of s) {
      map.set(char, (map.get(char) || 0) + 1);
    }

    const frequencies = [...map.values()];

    return frequencies.every((freq) => freq === frequencies[0]);
  }

  if (allSameFrequency(str)) {
    return true;
  }

  for (let i = 0; i < str.length; i++) {
    const modified = str.slice(0, i) + str.slice(i + 1);

    if (allSameFrequency(modified)) {
      return true;
    }
  }

  return false;
}
```

**Complexity**

- Time: O(N²)
- Auxiliary space: O(N)

The optimized frequency-map approach is better for large strings.

## **8. Why the Second Supplied Implementation Has a Bug**

Your second implementation checks:

```javascript
else if (Math.abs(list[1] - list[0]) === 1) {
  return true;
}
```

This condition is incomplete.

For example:

```plaintext
Input: "aabbbcc"

a = 2
b = 3
c = 2
```

Frequency map:

```javascript
{
  2: 2,
  3: 1
}
```

The difference is one, but the larger frequency occurs only once. This case is valid.

However, consider:

```plaintext
Input: "aabbcccddd"

a = 2
b = 2
c = 3
d = 3
```

Frequency map:

```javascript
{
  2: 2,
  3: 2
}
```

The difference is also one, but neither frequency occurs only once. Removing one character cannot make the frequencies equal.

Therefore, we must check both the frequency difference and the number of characters having the larger frequency.

## **9. Complexity Comparison**

| Approach             | Time     | Auxiliary space |
| -------------------- | -------- | --------------- |
| Brute force          | O(N²)    | O(N)            |
| Fixed alphabet array | O(N + K) | O(K)            |
| Frequency Map        | O(N + K) | O(K)            |

Here:

- N = string length.
- K = number of distinct characters.

For a general Unicode string, use `Map` rather than a fixed 26-element array.

**Unicode note:** JavaScript's `for...of` iterates Unicode code points, but visually combined characters such as a letter plus a combining accent may need normalization using `normalize()` and grapheme segmentation using `Intl.Segmenter` if the problem defines characters as user-perceived symbols.

## **10. Senior-Level Interview Follow-up Questions**

1. How would you solve this using a fixed-size frequency array?
2. How would you handle uppercase and lowercase characters separately?
3. How would you make the comparison case-insensitive?
4. How would you support Unicode characters and emojis?
5. How would you solve this without using a Map?
6. How would you return the actual character to remove?
7. How would you return the index of the character to remove?
8. How would you solve this if you could remove at most two characters?
9. How would you solve this for a very large streaming input?
10. How would you solve this without modifying the original string?

**Interview tip:** The most important insight is that there are only two valid unequal-frequency patterns:

- One character has frequency `1`, and all others share the same frequency.
- One character has frequency exactly one greater than all the others.

Checking these patterns gives an O(N) solution.

# **Character Frequency Equalization – 10 Advanced Interview Follow-ups**

We will use the same problem:

Given a string, determine whether removing at most a specified number of characters can make the frequencies of all remaining distinct characters equal.

For questions 1–7 and 9–10, assume **at most one character occurrence can be removed**, unless stated otherwise.

## **1. Solve using a fixed-size frequency array**

If the input contains only lowercase English letters (`a-z`), we can use an array of size 26.

**Implementation**

```javascript
function sameFreqArray(str) {
  const freq = new Array(26).fill(0);

  // Count frequencies
  for (const char of str) {
    const index = char.charCodeAt(0) - 97;

    if (index < 0 || index >= 26) {
      throw new Error("Only lowercase a-z characters are supported");
    }

    freq[index]++;
  }

  // Build frequency-count array
  const count = new Array(str.length + 1).fill(0);

  for (const value of freq) {
    if (value > 0) {
      count[value]++;
    }
  }

  const frequencies = [];

  for (let i = 1; i < count.length; i++) {
    if (count[i] > 0) {
      frequencies.push([i, count[i]]);
    }
  }

  if (frequencies.length === 0) return true;
  if (frequencies.length === 1) return true;
  if (frequencies.length > 2) return false;

  const [a, b] = frequencies;

  const [minFreq, minCount] = a[0] < b[0] ? a : b;

  const [maxFreq, maxCount] = a[0] > b[0] ? a : b;

  return (
    (minFreq === 1 && minCount === 1) ||
    (maxFreq === minFreq + 1 && maxCount === 1)
  );
}

console.log(sameFreqArray("xyyz")); // true
console.log(sameFreqArray("xyyzz")); // true
console.log(sameFreqArray("xxxxyyzz")); // false
```

**Complexity**

- Time: O(N + 26) = O(N)
- Auxiliary space: O(N) for the frequency-count array in this implementation.

We can reduce auxiliary space to O(26) by sorting or checking the nonzero frequencies directly.

## **2. Handle uppercase and lowercase separately**

Here, `A` and `a` are different characters.

Use an array of size 52:

- Indices 0–25: lowercase.
- Indices 26–51: uppercase.

```javascript
function sameFreqCaseSensitive(str) {
  const freq = new Array(52).fill(0);

  for (const char of str) {
    const code = char.charCodeAt(0);

    let index;

    if (code >= 97 && code <= 122) {
      index = code - 97;
    } else if (code >= 65 && code <= 90) {
      index = code - 65 + 26;
    } else {
      throw new Error("Only English letters are supported");
    }

    freq[index]++;
  }

  const values = freq.filter((value) => value > 0);

  return canEqualize(values);
}

function canEqualize(freqs) {
  if (freqs.length <= 1) return true;

  const count = new Map();

  for (const freq of freqs) {
    count.set(freq, (count.get(freq) || 0) + 1);
  }

  if (count.size === 1) return true;
  if (count.size !== 2) return false;

  const entries = [...count.entries()].sort((a, b) => a[0] - b[0]);

  const [[minFreq, minCount], [maxFreq, maxCount]] = entries;

  return (
    (minFreq === 1 && minCount === 1) ||
    (maxFreq === minFreq + 1 && maxCount === 1)
  );
}

console.log(sameFreqCaseSensitive("aAbB")); // true
```

Example:

```plaintext
Input: "aAbB"

a = 1
A = 1
b = 1
B = 1
```

All frequencies are equal.

**Complexity:** O(N) time, O(1) auxiliary space for the fixed-size alphabet, excluding the temporary frequency values and Map.

## **3. Make comparison case-insensitive**

If uppercase and lowercase should be treated as the same character, normalize the input.

```javascript
function sameFreqCaseInsensitive(str) {
  const normalized = str.toLowerCase();

  const freq = new Map();

  for (const char of normalized) {
    freq.set(char, (freq.get(char) || 0) + 1);
  }

  return canEqualize([...freq.values()]);
}
```

Example:

```javascript
console.log(sameFreqCaseInsensitive("AaBb")); // true
console.log(sameFreqCaseInsensitive("AAbbC")); // true
```

The input is not modified because `toLowerCase()` returns a new string.

**Important:** Unicode case conversion can change the number of code points in some languages and is not necessarily equivalent to full Unicode case folding.

## **4. Support Unicode characters and emojis**

JavaScript string indexing uses UTF-16 code units.

For example:

```javascript
console.log("😀".length); // 2
```

Using `str[i]` would count the emoji as two separate code units.

Use `for...of` to iterate Unicode code points:

```javascript
function sameFreqUnicode(str) {
  const freq = new Map();

  for (const char of str) {
    freq.set(char, (freq.get(char) || 0) + 1);
  }

  return canEqualize([...freq.values()]);
}

console.log(sameFreqUnicode("😀😀😁")); // true
console.log(sameFreqUnicode("😀😁😂")); // true
```

For user-perceived characters, use `Intl.Segmenter` because some visible characters consist of multiple code points.

```javascript
function sameFreqGraphemes(str) {
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

  const freq = new Map();

  for (const item of segmenter.segment(str)) {
    const char = item.segment;

    freq.set(char, (freq.get(char) || 0) + 1);
  }

  return canEqualize([...freq.values()]);
}
```

Example:

```javascript
console.log(sameFreqGraphemes("👨‍👩‍👧‍👦👨‍👩‍👧‍👦😀")); // true
```

**Complexity:** O(N) expected time and O(K) auxiliary space, where K is the number of distinct graphemes.

## **5. Solve without using Map**

We can use arrays to store character frequencies and frequency counts.

For arbitrary Unicode, a fixed-size array is not practical. But we can use a plain object.

```javascript
function sameFreqObject(str) {
  const freq = Object.create(null);

  for (const char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }

  const frequencyCount = Object.create(null);

  for (const char of Object.keys(freq)) {
    const value = freq[char];

    frequencyCount[value] = (frequencyCount[value] || 0) + 1;
  }

  const entries = Object.keys(frequencyCount)
    .map(Number)
    .sort((a, b) => a - b);

  if (entries.length <= 1) return true;
  if (entries.length !== 2) return false;

  const minFreq = entries[0];
  const maxFreq = entries[1];

  const minCount = frequencyCount[minFreq];
  const maxCount = frequencyCount[maxFreq];

  return (
    (minFreq === 1 && minCount === 1) ||
    (maxFreq === minFreq + 1 && maxCount === 1)
  );
}
```

`Object.create(null)` creates an object without an inherited prototype, making it suitable as a dictionary.

**Complexity:** O(N + K log K) time because we sort the distinct frequencies, and O(K) auxiliary space.

## **6. Return the actual character to remove**

Instead of returning only `true` or `false`, return the character whose one occurrence can be removed.

```javascript
function findCharacterToRemove(str) {
  const freq = new Map();

  for (const char of str) {
    freq.set(char, (freq.get(char) || 0) + 1);
  }

  const entries = [...freq.entries()];

  if (entries.length === 0) {
    return { possible: true, character: null };
  }

  const frequencyCount = new Map();

  for (const [, count] of entries) {
    frequencyCount.set(count, (frequencyCount.get(count) || 0) + 1);
  }

  if (frequencyCount.size === 1) {
    return { possible: true, character: null };
  }

  if (frequencyCount.size !== 2) {
    return { possible: false, character: null };
  }

  const sorted = [...frequencyCount.entries()].sort((a, b) => a[0] - b[0]);

  const [[minFreq, minCount], [maxFreq, maxCount]] = sorted;

  // Remove a character whose frequency is 1
  if (minFreq === 1 && minCount === 1) {
    const character = entries.find(([, count]) => count === 1)[0];

    return { possible: true, character };
  }

  // Decrease the unique larger frequency
  if (maxFreq === minFreq + 1 && maxCount === 1) {
    const character = entries.find(([, count]) => count === maxFreq)[0];

    return { possible: true, character };
  }

  return { possible: false, character: null };
}
```

Example:

```javascript
console.log(findCharacterToRemove("xyyz"));
```

Output:

```javascript
{
  possible: true,
  character: "y"
}
```

## **7. Return the index of the character to remove**

We need to remember the first occurrence index of every character.

```javascript
function findIndexToRemove(str) {
  const freq = new Map();

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (!freq.has(char)) {
      freq.set(char, {
        count: 0,
        index: i,
      });
    }

    freq.get(char).count++;
  }

  const entries = [...freq.entries()];

  const frequencyCount = new Map();

  for (const [, data] of entries) {
    const count = data.count;

    frequencyCount.set(count, (frequencyCount.get(count) || 0) + 1);
  }

  if (frequencyCount.size === 1) {
    return { possible: true, index: -1 };
  }

  if (frequencyCount.size !== 2) {
    return { possible: false, index: -1 };
  }

  const sorted = [...frequencyCount.entries()].sort((a, b) => a[0] - b[0]);

  const [[minFreq, minCount], [maxFreq, maxCount]] = sorted;

  let targetFreq = null;

  if (minFreq === 1 && minCount === 1) {
    targetFreq = 1;
  } else if (maxFreq === minFreq + 1 && maxCount === 1) {
    targetFreq = maxFreq;
  } else {
    return { possible: false, index: -1 };
  }

  const target = entries.find(([, data]) => data.count === targetFreq);

  return {
    possible: true,
    index: target[1].index,
    character: target[0],
  };
}

console.log(findIndexToRemove("xyyz"));
```

Output:

```javascript
{
  possible: true,
  index: 1,
  character: "y"
}
```

**Important:** This uses UTF-16 indices, consistent with JavaScript string indexing. For Unicode graphemes, return the segment's original index from `Intl.Segmenter`.

## **8. Allow removal of at most two characters**

This is more interesting.

We cannot simply reuse the one-removal conditions. We need to consider all possible frequency reductions.

A useful mathematical observation:

If the original frequency of a character is \\(f_i\\), and we remove \\(r_i\\) occurrences, then the remaining frequency must equal some common positive value \\(t\\), or become zero.

For each distinct character:

\\[ r_i = \max(0, f_i-t) \\]

But if a frequency is already below \\(t\\), we cannot increase it. Therefore, for a chosen target frequency \\(t\\), the total required removals are:

\\[ R(t)=\sum_i \max(0,f_i-t) \\]

We also need to ensure that every character with frequency below \\(t\\) does not remain in the string. So the complete cost is:

\\[ R(t)=\sum_i \begin{cases} f_i & f_i\<t\\\ f_i-t & f_i\geq t \end{cases} \\]

Here, the first case removes the entire character.

Try every possible target frequency from 1 to the maximum frequency.

```javascript
function sameFreqAtMostTwoRemovals(str) {
  const freq = new Map();

  for (const char of str) {
    freq.set(char, (freq.get(char) || 0) + 1);
  }

  const frequencies = [...freq.values()];

  if (frequencies.length <= 1) {
    return true;
  }

  const maxFreq = Math.max(...frequencies);

  for (let target = 1; target <= maxFreq; target++) {
    let removals = 0;

    for (const count of frequencies) {
      if (count < target) {
        // Remove this character completely
        removals += count;
      } else {
        // Reduce its frequency to target
        removals += count - target;
      }

      if (removals > 2) break;
    }

    if (removals <= 2) {
      return true;
    }
  }

  return false;
}
```

Examples:

```javascript
console.log(sameFreqAtMostTwoRemovals("aabbccc")); // true
console.log(sameFreqAtMostTwoRemovals("aaabbbccc")); // true
console.log(sameFreqAtMostTwoRemovals("aaaabbbbcc")); // true
```

**Complexity**

- Time: O(K × F), where K is the number of distinct characters and F is the maximum frequency.
- Auxiliary space: O(K).

For large F, we can optimize by considering only candidate target frequencies and using frequency counts.

## **9. Solve for a very large streaming input**

Suppose the input arrives in chunks:

```plaintext
Chunk 1: "xy"
Chunk 2: "yz"
Chunk 3: "zz"
```

We should maintain character frequencies as chunks arrive instead of storing the complete string.

```javascript
class StreamingFrequencyChecker {
  constructor() {
    this.freq = new Map();
  }

  addChunk(chunk) {
    for (const char of chunk) {
      this.freq.set(char, (this.freq.get(char) || 0) + 1);
    }
  }

  check() {
    return canEqualize([...this.freq.values()]);
  }
}

const checker = new StreamingFrequencyChecker();

checker.addChunk("xy");
checker.addChunk("yz");
checker.addChunk("zz");

console.log(checker.check());
```

**Complexity**

- Processing: O(N) expected time.
- Storage: O(K).
- Final validation: O(K).

For Unicode graphemes that can span chunk boundaries, a streaming implementation must retain an unfinished trailing grapheme between chunks before counting it.

## **10. Solve without modifying the original string**

JavaScript strings are immutable, so the original string is already preserved by these algorithms.

If we need to return the modified string after removing one character, use slicing:

```javascript
function removeCharacterAtIndex(str, index) {
  if (index < 0 || index >= str.length) {
    return str;
  }

  return str.slice(0, index) + str.slice(index + 1);
}
```

Complete example:

```javascript
function equalizeString(str) {
  const result = findIndexToRemove(str);

  if (!result.possible) {
    return {
      possible: false,
      original: str,
      modified: null,
    };
  }

  const modified =
    result.index === -1 ? str : removeCharacterAtIndex(str, result.index);

  return {
    possible: true,
    original: str,
    modified,
    removedCharacter: result.character ?? null,
  };
}

console.log(equalizeString("xyyz"));
```

Output:

```javascript
{
  possible: true,
  original: "xyyz",
  modified: "xyz",
  removedCharacter: "y"
}
```

The original string remains unchanged.

## **Final complexity comparison**

| Question | Approach                    | Time           | Space                    |
| -------- | --------------------------- | -------------- | ------------------------ |
| 1        | Fixed-size array            | O(N)           | O(1)                     |
| 2        | 52-element array            | O(N)           | O(1)                     |
| 3        | Case normalization + Map    | O(N) expected  | O(K)                     |
| 4        | Unicode Map / Segmenter     | O(N) expected  | O(K)                     |
| 5        | Plain object                | O(N + K log K) | O(K)                     |
| 6        | Return character            | O(N) expected  | O(K)                     |
| 7        | Return index                | O(N) expected  | O(K)                     |
| 8        | At most two removals        | O(K × F)       | O(K)                     |
| 9        | Streaming Map               | O(N) expected  | O(K)                     |
| 10       | Immutable string operations | O(N)           | O(N) for modified output |

## **Important senior-level interview insights**

1. Distinguish **removing one occurrence** from removing an entire character.
2. Use a frequency-of-frequencies structure to avoid repeated validation.
3. Handle the two valid unequal-frequency patterns explicitly.
4. For Unicode, distinguish UTF-16 code units, code points, and grapheme clusters.
5. For streaming input, retain counts rather than the complete input.
6. For two removals, formulate the problem as minimizing the number of deletions for a target frequency.

**Most important:** The O(N) frequency-map solution is the best default for the original one-removal problem. The generalized two-removal problem requires a different strategy; do not assume the one-removal frequency conditions still apply.
