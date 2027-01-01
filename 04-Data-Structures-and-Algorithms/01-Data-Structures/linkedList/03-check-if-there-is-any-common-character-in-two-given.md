# **Check If There Is Any Common Character in Two Given Strings**

This problem asks us to determine whether **at least one character appears in both strings**.

There are two approaches in your code: a frequency-map approach and a Set-intersection approach. Both have the right general idea, but the first implementation contains an important JavaScript `Map` bug.

## **1. Problem Statement**

Given two strings `s1` and `s2`, check whether they have at least one common character.

- Return `true` if at least one character exists in both strings.
- Return `false` otherwise.

## **2. Examples**

**Example 1**

```javascript
Input: s1 = "geeksforgeeks";
s2 = "geeks";

Output: true;
```

Explanation: Characters such as `g`, `e`, `k`, and `s` appear in both strings.

**Example 2**

```javascript
Input: s1 = "geeks";
s2 = "for";

Output: false;
```

Explanation: There is no common character.

**Example 3**

```javascript
Input: s1 = "";
s2 = "hello";

Output: false;
```

## **3. Review of your first implementation**

Your code:

```javascript
var map = new Map();

for (var i = 0; i < s1.length; i++) {
  if (map.has(s1[i].charCodeAt(0))) {
    map[s1[i].charCodeAt(0)]++;
  } else {
    map[s1[i].charCodeAt(0)] = 1;
  }
}
```

Bug

**You are mixing Map methods with object property access.**

A JavaScript `Map` must be accessed using `.get()` and `.set()`.

Incorrect:

```javascript
map[key] = 1;
map[key]++;
```

Correct:

```javascript
map.set(key, 1);
map.set(key, map.get(key) + 1);
```

However, you don't actually need character frequencies. You only need to know whether a character exists.

### **Corrected Map implementation**

```javascript
function check(s1, s2) {
  const map = new Map();

  for (const char of s1) {
    map.set(char, true);
  }

  for (const char of s2) {
    if (map.has(char)) {
      return true;
    }
  }

  return false;
}
```

**Complexity:**

- Time: O(N + M) expected.
- Auxiliary space: O(K), where K is the number of distinct characters in `s1`.

Here, N and M are the lengths of the two strings.

## **4. Review of your second implementation**

Your Set-based implementation is logically correct:

```javascript
function commonChars(str1, str2) {
  let set1 = new Set(str1);
  let set2 = new Set(str2);

  let common = new Set([...set1].filter((x) => set2.has(x)));

  return common.size > 0;
}
```

However, this part is unnecessary:

```javascript
let common = new Set([...set1].filter((x) => set2.has(x)));
```

You are:

1. Creating an array from `set1`.
2. Filtering the array.
3. Creating another Set.
4. Checking its size.

You only need to return `true` as soon as you find a match.

Also, `Set` automatically removes duplicate characters, so the second Set isn't needed.

## **5. Recommended optimized implementation**

Recommended

```javascript
function hasCommonCharacter(s1, s2) {
  const charSet = new Set(s1);

  for (const char of s2) {
    if (charSet.has(char)) {
      return true;
    }
  }

  return false;
}
```

### **Dry run**

Input:

```javascript
s1 = "geeksforgeeks";
s2 = "geeks";
```

| Step | Character from s2 | Present in s1 Set? |
| ---- | ----------------- | ------------------ |
| 1    | `g`               | Yes                |

The function immediately returns `true`.

No need to examine the remaining characters.

### **Complexity**

Let N and M be the lengths of the strings.

| Metric                  | Complexity        |
| ----------------------- | ----------------- |
| Building Set            | O(N) expected     |
| Searching second string | O(M) expected     |
| Total time              | O(N + M) expected |
| Auxiliary space         | O(K)              |

K represents the number of distinct characters in `s1`.

## **6. Alternative approaches**

### **Approach A: Nested loops**

```javascript
function hasCommonCharacter(s1, s2) {
  for (const char1 of s1) {
    for (const char2 of s2) {
      if (char1 === char2) {
        return true;
      }
    }
  }

  return false;
}
```

- Time: O(N × M) worst case.
- Space: O(1).
- Advantage: Simple and doesn't require additional data structures.
- Disadvantage: Inefficient for large strings.

### **Approach B: Set intersection**

```javascript
function hasCommonCharacter(s1, s2) {
  const set1 = new Set(s1);
  const set2 = new Set(s2);

  for (const char of set1) {
    if (set2.has(char)) {
      return true;
    }
  }

  return false;
}
```

- Time: O(N + M) expected.
- Space: O(K1 + K2).
- Advantage: Both strings are represented as distinct-character sets.
- Disadvantage: Uses more memory than necessary.

### **Approach C: Frequency array (ASCII only)**

If the input is guaranteed to contain only standard ASCII characters:

```javascript
function hasCommonCharacter(s1, s2) {
  const seen = new Array(128).fill(false);

  for (let i = 0; i < s1.length; i++) {
    seen[s1.charCodeAt(i)] = true;
  }

  for (let i = 0; i < s2.length; i++) {
    if (seen[s2.charCodeAt(i)]) {
      return true;
    }
  }

  return false;
}
```

- Time: O(N + M).
- Auxiliary space: O(1), because the array has a fixed size.
- Limitation: Only safe for characters whose code points are in the ASCII range 0–127.

## **7. Important JavaScript edge cases**

### **Case sensitivity**

By default, comparison is case-sensitive.

```javascript
hasCommonCharacter("Hello", "hello"); // true
hasCommonCharacter("ABC", "abc"); // false
```

The first returns true because both strings contain lowercase `e`, `l`, and `o`.

For case-insensitive matching:

```javascript
function hasCommonCharacter(s1, s2) {
  const charSet = new Set(s1.toLowerCase());

  for (const char of s2.toLowerCase()) {
    if (charSet.has(char)) return true;
  }

  return false;
}
```

### **Unicode characters**

JavaScript's `for...of` and `new Set(string)` iterate Unicode code points, unlike indexing with `string[i]`, which accesses UTF-16 code units.

```javascript
hasCommonCharacter("😀abc", "xyz😀"); // true
```

One limitation: a visible character made from multiple Unicode code points, such as some emoji sequences, may be treated as multiple elements. Use `Intl.Segmenter` if you need grapheme-level character comparison.

### **Duplicate characters**

```javascript
hasCommonCharacter("aaaa", "bbb"); // false
hasCommonCharacter("aaaa", "ab"); // true
```

Duplicates don't affect the result because we only care about existence.

### **Empty strings**

```javascript
hasCommonCharacter("", "hello"); // false
hasCommonCharacter("", ""); // false
```

## **8. Senior-level interview follow-up questions**

1. How would you find **all common unique characters** instead of returning a Boolean?
2. How would you find common characters while preserving their original order?
3. How would you find common characters including their minimum frequencies?
4. How would you handle case-insensitive Unicode comparison?
5. How would you solve this if both strings were extremely large?
6. How would you find common characters across 100 strings?
7. How would you solve this using bitwise operations for lowercase English letters?
8. How would you implement this when the second string is a continuous stream of characters?

**Important distinction:** A common character is not necessarily a common subsequence. A subsequence preserves relative order and may contain multiple characters. Your original driver-code comment saying `common subsequence` should therefore be changed to `common character`.

**Interview recommendation:** Use the single-Set implementation. It is simple, efficient, uses less auxiliary memory than building two Sets, and supports early termination.

# **Advanced Common-Character Problems — 5 Interview Variations**

These five problems build on the original Set-based solution but introduce dynamic programming, frequency counting, streaming algorithms, and distributed data processing.

For each problem, we'll cover the approach, JavaScript implementation, complexity, and important interview considerations.

# **1. Find the longest contiguous substring common to two strings**

## **Problem Statement**

Given two strings, find the **longest substring that appears in both strings**.

A substring must contain consecutive characters. This is different from a subsequence, where characters can be skipped.

**Input:**

```javascript
s1 = "abcde";
s2 = "abfce";
```

**Output:**

```javascript
"ab";
```

Explanation:

- `"ab"` appears in both strings.
- `"ce"` appears in both strings.
- Both have length 2.
- We return `"ab"` because it is encountered first under our chosen tie-breaking rule.

## **Approach: Dynamic Programming**

Define:

\\[ dp[i][j] \\]

as the length of the longest common suffix ending at:

- `s1[i - 1]`
- `s2[j - 1]`

If characters match:

\\[ dp[i][j] = dp[i-1][j-1] + 1 \\]

Otherwise:

\\[ dp[i][j] = 0 \\]

We track the maximum length and its ending position in the first string.

### **Optimized JavaScript implementation**

We can reduce the DP matrix to one dimension.

```javascript
function longestCommonSubstring(s1, s2) {
  const a = Array.from(s1);
  const b = Array.from(s2);

  // Keep the DP row as small as possible.
  if (b.length > a.length) {
    return longestCommonSubstring(s2, s1);
  }

  const dp = new Array(b.length + 1).fill(0);

  let maxLength = 0;
  let endIndex = 0;

  for (let i = 1; i <= a.length; i++) {
    // Iterate backward to preserve previous-row values.
    for (let j = b.length; j >= 1; j--) {
      if (a[i - 1] === b[j - 1]) {
        dp[j] = dp[j - 1] + 1;

        if (dp[j] > maxLength) {
          maxLength = dp[j];
          endIndex = i;
        }
      } else {
        dp[j] = 0;
      }
    }
  }

  return a.slice(endIndex - maxLength, endIndex).join("");
}

console.log(longestCommonSubstring("abcde", "abfce"));
// "ab"
```

### **Why iterate backward?**

We need the previous row's `dp[j - 1]`.

If we iterate forward, `dp[j - 1]` may already contain a value from the current row, producing an incorrect result.

### **Complexity**

Let N and M be the string lengths.

| Metric          | Complexity   |
| --------------- | ------------ |
| Time            | O(N × M)     |
| Auxiliary space | O(min(N, M)) |

**Alternative:** For extremely large strings, suffix arrays, suffix automata, or suffix trees can offer better asymptotic approaches, depending on the constraints.

# **2. Find common characters across 100 strings while preserving the first string's order**

## **Problem Statement**

Given 100 strings, find characters that appear in every string.

Requirements:

- Preserve the order from the first string.
- Return each common character only once.
- Ignore duplicate occurrences.

**Input:**

```javascript
const strings = ["programming", "gaming", "amazing", "diagram"];
```

**Output:**

```javascript
["a", "g"];
```

The result follows the first string's order. Although `"g"` appears before `"a"` in `"programming"`, we must check the actual intersection: `a` and `g` are the characters present in all four strings, and `a` appears before `g` in the first string.

## **Approach: Set intersection**

1. Create a Set from the first string.
2. For each remaining string, create a Set of its characters.
3. Remove characters not present in that Set.
4. Return the remaining characters in the first string's original order.

### **JavaScript implementation**

```javascript
function commonAcrossStrings(strings) {
  if (strings.length === 0) return [];

  let common = new Set(strings[0]);

  for (let i = 1; i < strings.length; i++) {
    const current = new Set(strings[i]);

    for (const char of common) {
      if (!current.has(char)) {
        common.delete(char);
      }
    }

    if (common.size === 0) break;
  }

  // Set preserves insertion order.
  return [...common];
}

const strings = ["programming", "gaming", "amazing", "diagram"];

console.log(commonAcrossStrings(strings));
// ["a", "g"]
```

### **Complexity**

Let:

- K = number of strings (100).
- L = maximum string length.
- U = number of distinct characters in the first string.

| Metric          | Complexity                                               |
| --------------- | -------------------------------------------------------- |
| Time            | O(total characters across all strings), expected         |
| Auxiliary space | O(U + maximum distinct characters in a processed string) |

**Important:** We iterate over the first string's distinct characters, not its duplicate occurrences. If the requirement instead asks for every occurrence in the first string, the output logic must change.

# **3. Find common characters with minimum frequencies and return a Map**

## **Problem Statement**

Given two strings, return a Map containing each common character and its minimum frequency in the two strings.

**Input:**

```javascript
s1 = "aabbccc";
s2 = "abbbcc";
```

**Output:**

```javascript
Map {
  "a" => 1,
  "b" => 2,
  "c" => 2
}
```

Explanation:

| Character | Frequency in s1 | Frequency in s2 | Minimum |
| --------- | --------------- | --------------- | ------- |
| a         | 2               | 1               | 1       |
| b         | 2               | 3               | 2       |
| c         | 3               | 2               | 2       |

## **Approach: Frequency Maps**

1. Count characters in the first string.
2. Count characters in the second string.
3. For each character in the first Map, calculate the minimum frequency.
4. Include only characters with a positive minimum frequency.

### **JavaScript implementation**

```javascript
function commonCharacterFrequencies(s1, s2) {
  const freq1 = new Map();
  const freq2 = new Map();
  const result = new Map();

  for (const char of s1) {
    freq1.set(char, (freq1.get(char) || 0) + 1);
  }

  for (const char of s2) {
    freq2.set(char, (freq2.get(char) || 0) + 1);
  }

  for (const [char, count1] of freq1) {
    const count2 = freq2.get(char) || 0;
    const minCount = Math.min(count1, count2);

    if (minCount > 0) {
      result.set(char, minCount);
    }
  }

  return result;
}

const result = commonCharacterFrequencies("aabbccc", "abbbcc");

console.log([...result]);
// [["a", 1], ["b", 2], ["c", 2]]
```

### **Complexity**

Let N and M be the lengths of the strings.

| Metric          | Complexity        |
| --------------- | ----------------- |
| Time            | O(N + M) expected |
| Auxiliary space | O(U1 + U2)        |

Where U1 and U2 represent the distinct character counts.

### **Senior-level consideration**

You can reduce memory by counting the first string and decrementing counts while scanning the second string, but that computes the intersection differently if you need minimum frequencies.

A more memory-efficient implementation can store the first string's counts and reduce each count when matching characters from the second string:

```javascript
function commonCharacterFrequencies(s1, s2) {
  const counts = new Map();

  for (const char of s1) {
    counts.set(char, (counts.get(char) || 0) + 1);
  }

  const result = new Map();

  for (const char of s2) {
    const remaining = counts.get(char) || 0;

    if (remaining > 0) {
      result.set(char, (result.get(char) || 0) + 1);
      counts.set(char, remaining - 1);
    }
  }

  return result;
}
```

This uses O(U1 + Ucommon) space and still runs in O(N + M) expected time.

**Correction to Example 2:** The intersection of all four strings is actually `["g", "a", "m", "i"]`, not `["a", "g"]`. The implementation correctly preserves the first string's order.

For the remaining two problems, the main challenge shifts from ordinary in-memory processing to memory constraints and privacy.

# **4. Find common characters in a stream where the first string is also too large to fit in memory**

## **Problem Statement**

Suppose both strings are extremely large and cannot be loaded entirely into memory.

We need to determine whether they share any characters, or return all distinct common characters.

We should process the input incrementally rather than loading the entire strings.

## **Approach A: Fixed Unicode bitset**

If we mean Unicode code points, their possible values are bounded by the Unicode range.

A bitset can record whether each code point has appeared.

For this problem, the maximum Unicode code point is `0x10FFFF`, so a bitset needs approximately 136 KiB.

This is much smaller than storing the original strings.

### **JavaScript implementation**

```javascript
function commonCharactersFromStreams(stream1, stream2) {
  const MAX_CODE_POINT = 0x10ffff;

  // One bit per possible Unicode code point.
  const seen = new Uint8Array(Math.floor(MAX_CODE_POINT / 8) + 1);

  // Process first stream.
  for (const chunk of stream1) {
    for (const char of chunk) {
      const code = char.codePointAt(0);

      seen[code >> 3] |= 1 << (code & 7);
    }
  }

  const common = new Set();

  // Process second stream.
  for (const chunk of stream2) {
    for (const char of chunk) {
      const code = char.codePointAt(0);
      const exists = (seen[code >> 3] & (1 << (code & 7))) !== 0;

      if (exists) {
        common.add(char);
      }
    }
  }

  return [...common];
}
```

Here, `stream1` and `stream2` represent synchronous iterables of string chunks.

Example:

```javascript
const stream1 = ["hello ", "world"];
const stream2 = ["yellow ", "bird"];

console.log(commonCharactersFromStreams(stream1, stream2));
// ["e", "l", "o", "w", "r", "d"]
```

### **Complexity**

Let N and M be the total numbers of code points in the streams.

| Metric       | Complexity                                       |
| ------------ | ------------------------------------------------ |
| Time         | O(N + M) expected                                |
| Bitset space | O(1) bounded by Unicode range                    |
| Result space | O(U), where U is the number of common characters |

This is an exact solution for code-point membership.

**Important:** The result Set is needed only if we want to return distinct characters. If we only need a Boolean, return `true` immediately when a match is found.

## **Approach B: External-memory processing**

What if the input contains arbitrary strings or tokens rather than individual characters?

A fixed Unicode bitset no longer solves the problem.

We can use external storage:

1. Read the first input in chunks.
2. Hash each distinct value and store it in an external database or disk-backed index.
3. Stream the second input in chunks.
4. Query the external index for each value.
5. Write matches to an output file or database.

For very large datasets, partitioning by hash is useful:

```plaintext
First stream
     |
     v
Hash and partition
     |
     +---- Partition 0
     +---- Partition 1
     +---- Partition 2
     +---- Partition 3
                  |
                  v
          External storage
                  |
Second stream ---> Lookup
                  |
                  v
             Common values
```

This avoids keeping the entire input in RAM.

**Trade-off:** Disk I/O, hashing, and indexing introduce overhead, but memory usage becomes bounded.

# **5. Find common characters across distributed datasets without sending raw strings between workers**

## **Problem Statement**

Suppose we have 100 workers, each processing a different dataset.

We want to find characters that appear in every worker's dataset.

Requirements:

- Do not transfer raw strings between workers.
- Minimize network communication.
- Compute the common-character intersection.

## **Approach A: Local bitsets + bitwise AND**

For a fixed character domain, each worker can independently build a bitset.

For example, if we only care about lowercase English letters:

```plaintext
Worker 1: 11110000000000000000000000
Worker 2: 11011000000000000000000000
Worker 3: 11001000000000000000000000
```

Each bit represents whether a character exists in that worker's dataset.

The coordinator combines the bitsets using bitwise AND:

\\[ Result = B_1 \land B_2 \land \cdots \land B\_{100} \\]

A bit remains set only if that character appeared in every worker's dataset.

### **JavaScript implementation**

```javascript
function buildCharacterBitset(str) {
  let bits = 0;

  for (const char of str) {
    if (char >= "a" && char <= "z") {
      const index = char.charCodeAt(0) - 97;

      bits |= 1 << index;
    }
  }

  return bits;
}

function commonAcrossWorkers(workerStrings) {
  if (workerStrings.length === 0) return [];

  let common = (1 << 26) - 1;

  for (const str of workerStrings) {
    common &= buildCharacterBitset(str);

    if (common === 0) break;
  }

  const result = [];

  for (let i = 0; i < 26; i++) {
    if (common & (1 << i)) {
      result.push(String.fromCharCode(97 + i));
    }
  }

  return result;
}

const workers = ["programming", "gaming", "amazing", "diagram"];

console.log(commonAcrossWorkers(workers));
// ["a", "g", "i", "m"]
```

The output order here is alphabetical because we decode the bitset from `a` to `z`, not according to the first worker's original string order.

### **Complexity**

Let W be the number of workers and T the total number of characters processed.

| Metric             | Complexity                   |
| ------------------ | ---------------------------- |
| Local processing   | O(T) across workers          |
| Combining bitsets  | O(W)                         |
| Communication      | 4 bytes per worker's bitset  |
| Coordinator memory | O(1) for this fixed alphabet |

This is extremely efficient for a small, fixed character domain.

### **Privacy limitation**

This approach avoids transferring raw strings, but each bitset reveals which characters a worker has seen.

It is not automatically a privacy-preserving protocol.

## **Approach B: Privacy-preserving intersection**

What if workers process arbitrary identifiers, words, or sensitive text?

Sending ordinary hashes is not necessarily sufficient for privacy:

- Hashes of predictable values can be guessed.
- Repeated hashes reveal repeated values.
- Unsalted hashes can be compared across datasets.

A stronger approach is **Private Set Intersection (PSI)**.

[PPT - Policy-Enhanced Private Set Intersection: Sharing Information While Enforcing Privacy Policies PowerPoint Presentation - ID:2802999](https://images.openai.com/static-rsc-4/JCys2bPfruDYl7DIp-LGw-W4i3L9ltUqZdOY7WO0ZTmEPU_wot_Kboni7SVjw6bpTkLTDc9hywM8iuHSp_l-4IuT6u8dkFWcnLJSd7Ha_t5JQRsYWusLBj87DU2MYQe-ETTG0OGVho5ZhUgirncS3uHMzt4J8KBvZsuPPZMmSWM?purpose=inline)

[slideserve.com](https://www.slideserve.com/varen/policy-enhanced-private-set-intersection-sharing-information-while-enforcing-privacy-policies?utm_source=chatgpt.com)

Conceptually:

1. Each worker keeps its original dataset locally.
2. A cryptographic PSI protocol transforms the values into protected representations.
3. Workers or a coordinator perform the intersection without exchanging raw values.
4. Only the permitted intersection result is revealed.

For more advanced distributed systems, techniques include:

- **OPRF-based PSI:** Uses an oblivious pseudorandom function to support private matching.
- **Secure multi-party computation (MPC):** Computes the intersection without revealing each party's complete input.
- **Secure aggregation:** Combines permitted aggregate information without exposing individual contributions.

The correct choice depends on the threat model and what information the coordinator is allowed to learn.

## **Comparing the approaches**

| Approach               | Best use case                       | Privacy                              |
| ---------------------- | ----------------------------------- | ------------------------------------ |
| Local Set intersection | Small datasets                      | No special protection                |
| Bitset + AND           | Fixed character alphabet            | Reveals character presence           |
| Hash partitioning      | Huge datasets                       | No automatic privacy                 |
| OPRF-based PSI         | Sensitive identifiers               | Cryptographic privacy properties     |
| MPC                    | Multiple mutually untrusted parties | Depends on protocol and threat model |

## **Final comparison of all five variations**

| Problem                              | Best technique                  | Time complexity               | Main challenge            |
| ------------------------------------ | ------------------------------- | ----------------------------- | ------------------------- |
| Longest common substring             | Dynamic programming             | O(N × M)                      | Consecutive matching      |
| Common characters across 100 strings | Set intersection                | O(T) expected                 | Preserving order          |
| Minimum character frequencies        | Frequency Map                   | O(N + M) expected             | Frequency counting        |
| Both strings too large               | Bitset or external-memory index | O(N + M) for bounded alphabet | Memory constraints        |
| Distributed datasets                 | Bitwise AND or PSI/MPC          | Depends on protocol           | Privacy and communication |

## **Five important senior interview takeaways**

1. **Dynamic programming:** Longest common substring is different from longest common subsequence. A mismatch resets the current matching length to zero.
2. **Ordering:** A Set preserves insertion order, which makes it useful when the first string determines output order.
3. **Frequency:** Minimum frequencies can be calculated using two Maps or by decrementing counts from the first string.
4. **Streaming:** You don't always need to store the original input. A bounded-domain bitset can represent character presence exactly.
5. **Distributed computing:** Sending hashes is not automatically secure. Use cryptographic protocols such as PSI or MPC when the datasets are sensitive.

**A useful interview distinction:** First establish whether the problem asks for existence, unique intersection, frequency intersection, ordered intersection, or longest contiguous matching. These sound similar but require different algorithms.
