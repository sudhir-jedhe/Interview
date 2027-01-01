# **LeetCode 387 – First Unique Character in a String**

Your implementation is correct and optimal for the LeetCode constraints (`s` contains lowercase English letters).

Let's review it from a senior JavaScript interview perspective.

## **1. Problem Statement**

Given a string `s`, find the first character that appears exactly once and return its index.

If no such character exists, return `-1`.

**Input:**

```javascript
s = "loveleetcode";
```

**Output:**

```javascript
2;
```

**Explanation:**

- `l` appears twice.
- `o` appears twice.
- `v` appears once.
- The first unique character is `v`, at index `2`.

## **2. Your Approach: Frequency Array**

```javascript
var firstUniqChar = function (s) {
  const cnt = new Array(26).fill(0);
  const base = "a".charCodeAt(0);

  // First pass: Count character frequencies
  for (let i = 0; i < s.length; i++) {
    cnt[s.charCodeAt(i) - base]++;
  }

  // Second pass: Find first unique character
  for (let i = 0; i < s.length; i++) {
    if (cnt[s.charCodeAt(i) - base] === 1) {
      return i;
    }
  }

  return -1;
};
```

### **Dry Run**

Input: `s = "loveleetcode"`

CHARACTER FREQUENCIES

| Character | Frequency |
| --------- | --------- |
| l         | 2         |
| o         | 2         |
| v         | 1         |
| e         | 4         |
| t         | 1         |
| c         | 1         |
| d         | 1         |

Second pass:

| Index | Character | Frequency | Result   |
| ----- | --------- | --------- | -------- |
| 0     | l         | 2         | Skip     |
| 1     | o         | 2         | Skip     |
| 2     | v         | 1         | Return 2 |

Answer: 2

## **3. Complexity Analysis**

Let:

- `N` = string length.
- `K` = character-set size (26).

| Metric | Complexity | Explanation            |
| ------ | ---------- | ---------------------- |
| Time   | O(N)       | Two traversals         |
| Space  | O(1)       | Fixed-size array of 26 |

This is asymptotically optimal because we may need to inspect every character.

## **4. Alternative Approaches**

### **Approach 1: Map**

Useful when the character set is not restricted to lowercase English letters.

```javascript
function firstUniqChar(s) {
  const map = new Map();

  for (const char of s) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  for (let i = 0; i < s.length; i++) {
    if (map.get(s[i]) === 1) {
      return i;
    }
  }

  return -1;
}
```

- Time: O(N) expected.
- Space: O(K).

**Important Unicode consideration:** JavaScript string indexing uses UTF-16 code units. `for...of` iterates Unicode code points, whereas `s[i]` accesses individual UTF-16 code units. For arbitrary Unicode, use a consistent code-point representation and track original UTF-16 indices if the required output is a JavaScript string index.

### **Approach 2: Single-pass candidate tracking**

You can maintain counts and a queue of potential unique characters.

However, this requires more bookkeeping and does not improve the O(N) time complexity. The two-pass frequency-array approach is simpler.

## **5. Senior JavaScript Interview Follow-up Questions**

Try these scenarios:

**Interview practice**

0/12 explored

1.How would you solve this without using a frequency array?

2.What changes are needed to support uppercase and lowercase English letters?

3.How would you handle Unicode characters, emojis, and surrogate pairs?

4.Can you solve this using a Map while preserving the original string index?

5.What is the difference between charCodeAt(), codePointAt(), and at()?

6.Why does JavaScript string indexing use UTF-16 code units?

7.How would you find the first character that appears exactly twice?

8.How would you return all non-repeating character indices?

9.How would you solve this if the input string is extremely large and cannot fit into memory?

10.Can you solve this in one traversal while maintaining the first unique character?

11.How would you handle case-insensitive character comparisons?

12.What happens if the input is an empty string?

**Interview takeaway:** Your two-pass frequency-array solution is the best choice under the lowercase English constraint. Prefer `Int32Array(26)` or `Array(26).fill(0)` based on readability; neither changes the asymptotic complexity.

# **LeetCode 387 – First Unique Character: 12 Interview Follow-ups**

We'll cover all 12 questions with JavaScript implementations, explanations, edge cases, and time/space complexity.

## **1. How would you solve this without using a frequency array?**

Use a `Map` to count character occurrences.

**Approach:**

1. Count every character using a Map.
2. Traverse the string again.
3. Return the first index whose character has frequency `1`.

```javascript
function firstUniqChar(s) {
  const map = new Map();

  for (const char of s) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  for (let i = 0; i < s.length; i++) {
    if (map.get(s[i]) === 1) {
      return i;
    }
  }

  return -1;
}
```

**Complexity:**

- Time: O(N) expected.
- Space: O(K), where K is the number of distinct characters.

**Interview point:** A Map is more flexible than a frequency array because it doesn't require a fixed character range.

Note: This implementation assumes the problem's lowercase English character constraint. Unicode handling is covered in question 3.

## **2. What changes are needed to support uppercase and lowercase English letters?**

Expand the frequency array from 26 to 52.

- `a-z` → indexes 0–25.
- `A-Z` → indexes 26–51.

```javascript
function firstUniqChar(s) {
  const count = new Int32Array(52);

  function getIndex(code) {
    if (code >= 97 && code <= 122) {
      return code - 97;
    }

    if (code >= 65 && code <= 90) {
      return code - 65 + 26;
    }

    return -1;
  }

  for (let i = 0; i < s.length; i++) {
    const index = getIndex(s.charCodeAt(i));
    if (index !== -1) count[index]++;
  }

  for (let i = 0; i < s.length; i++) {
    const index = getIndex(s.charCodeAt(i));

    if (index !== -1 && count[index] === 1) {
      return i;
    }
  }

  return -1;
}
```

Example:

```javascript
firstUniqChar("aAbBcD");
// 4 -> c
```

**Complexity:** O(N) time, O(1) space.

This implementation ignores characters outside ASCII letters.

## **3. How would you handle Unicode characters, emojis, and surrogate pairs?**

This is an important JavaScript interview question.

JavaScript strings use UTF-16 encoding.

Consider:

```javascript
const s = "A😊B";

console.log(s.length); // 4
console.log([...s].length); // 3
```

Why?

- `A` occupies one UTF-16 code unit.
- `😊` occupies two UTF-16 code units.
- `B` occupies one UTF-16 code unit.

Using `for...of` iterates Unicode code points rather than individual UTF-16 code units.

**Solution: Map + code-point iteration**

```javascript
function firstUniqCharUnicode(s) {
  const chars = [...s];
  const count = new Map();

  for (const char of chars) {
    count.set(char, (count.get(char) || 0) + 1);
  }

  let utf16Index = 0;

  for (const char of chars) {
    if (count.get(char) === 1) {
      return utf16Index;
    }

    utf16Index += char.length;
  }

  return -1;
}
```

Example:

```javascript
firstUniqCharUnicode("😊a😊b");
// 2
```

The result is `2` because `a` starts at UTF-16 index 2.

**Important distinction:**

| Method           | Iteration unit                 |
| ---------------- | ------------------------------ |
| `s[i]`           | UTF-16 code unit               |
| `charAt(i)`      | UTF-16 code unit               |
| `for...of`       | Unicode code point             |
| `codePointAt(i)` | Unicode code point at an index |

One more Unicode complication: visually identical characters can have different representations, such as precomposed accented characters and combining marks. If the requirement is to find unique user-perceived characters, normalize the string and segment it into grapheme clusters using `Intl.Segmenter`.

## **4. Can you solve this using a Map while preserving the original string index?**

Yes. Store the original UTF-16 index alongside the frequency information.

```javascript
function firstUniqChar(s) {
  const map = new Map();

  let index = 0;

  for (const char of s) {
    const current = map.get(char);

    if (!current) {
      map.set(char, {
        count: 1,
        index,
      });
    } else {
      current.count++;
    }

    index += char.length;
  }

  for (const value of map.values()) {
    if (value.count === 1) {
      return value.index;
    }
  }

  return -1;
}
```

Example:

```javascript
firstUniqChar("😊a😊b");
// 2
```

**Why does this work?**

- Map preserves insertion order.
- Each entry remembers its first index.
- Entries with frequency 1 are unique.
- The first qualifying Map entry is the earliest unique character.

Complexity:

- Time: O(N) expected.
- Space: O(K).

## **5. What is the difference between&#x20;**`charCodeAt()`**,&#x20;**`codePointAt()`**, and&#x20;**`at()`**?**

These methods behave differently when working with Unicode.

```javascript
const s = "😊";

console.log(s.charCodeAt(0)); // 55357
console.log(s.charCodeAt(1)); // 56842

console.log(s.codePointAt(0)); // 128522
console.log(s.at(0)); // First surrogate code unit
console.log(s.at(1)); // Second surrogate code unit
```

| Method          | Returns                   | Unicode behavior                |
| --------------- | ------------------------- | ------------------------------- |
| `charCodeAt()`  | UTF-16 code unit number   | Doesn't combine surrogate pairs |
| `codePointAt()` | Unicode code point number | Combines valid surrogate pairs  |
| `at()`          | String character at index | Returns one UTF-16 code unit    |

Important:

```javascript
const s = "😊";

console.log(s.at(0).length); // 1
console.log(s.codePointAt(0)); // 128522
console.log(String.fromCodePoint(s.codePointAt(0))); // 😊
```

`at()` supports negative indexes:

```javascript
const s = "hello";

console.log(s.at(-1)); // o
console.log(s.at(-2)); // l
```

**Interview takeaway:** Use `codePointAt()` when you need a Unicode code point. Use `at()` when you need indexed UTF-16 access.

## **6. Why does JavaScript string indexing use UTF-16 code units?**

JavaScript represents strings as sequences of UTF-16 code units.

UTF-16 uses:

- One 16-bit code unit for many common characters.
- Two 16-bit code units (a surrogate pair) for characters outside the Basic Multilingual Plane.

For example:

```javascript
const str = "ABC😊";

console.log(str.length); // 5

console.log(str[0]); // A
console.log(str[3]); // First surrogate
console.log(str[4]); // Second surrogate
```

There are four Unicode code points but five UTF-16 code units.

Why does this matter?

1. JavaScript's string indexing is based on UTF-16 code units.
2. String `length` counts code units, not user-perceived characters.
3. Some Unicode characters require two code units.
4. Splitting a surrogate pair can produce an invalid standalone surrogate.

**Senior interview point:** There are three different concepts:

| Concept            | Example                    |
| ------------------ | -------------------------- |
| UTF-16 code unit   | One 16-bit unit            |
| Unicode code point | A Unicode numeric value    |
| Grapheme cluster   | A user-perceived character |

For example, a family emoji can contain multiple code points but appear as one grapheme cluster.

## **7. How would you find the first character that appears exactly twice?**

Change the frequency condition from `1` to `2`.

```javascript
function firstCharAppearingTwice(s) {
  const count = new Int32Array(26);
  const base = 97;

  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - base]++;
  }

  for (let i = 0; i < s.length; i++) {
    if (count[s.charCodeAt(i) - base] === 2) {
      return i;
    }
  }

  return -1;
}
```

Example:

```javascript
firstCharAppearingTwice("abacbd");
// 0
```

Explanation:

- `a` appears twice.
- `b` appears twice.
- `c` appears once.
- The first character whose total frequency is exactly two is `a`, at index 0.

**Important:** This returns the first character in the original string whose total frequency equals two. It does not return the position where a character's second occurrence appears.

Complexity:

- Time: O(N).
- Space: O(1).

## **8. How would you return all non-repeating character indices?**

Instead of returning immediately, collect all indexes whose frequency is exactly one.

```javascript
function allUniqueCharIndices(s) {
  const count = new Int32Array(26);
  const base = 97;

  // Count frequencies
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - base]++;
  }

  const result = [];

  // Collect unique character indices
  for (let i = 0; i < s.length; i++) {
    if (count[s.charCodeAt(i) - base] === 1) {
      result.push(i);
    }
  }

  return result;
}
```

Example:

```javascript
allUniqueCharIndices("leetcode");
// [0, 2, 3, 4, 6, 7]
```

Explanation:

| Index | Character | Frequency | Unique? |
| ----- | --------- | --------- | ------- |
| 0     | l         | 1         | Yes     |
| 1     | e         | 3         | No      |
| 2     | e         | 3         | No      |
| 3     | t         | 1         | Yes     |
| 4     | c         | 1         | Yes     |
| 5     | o         | 1         | Yes     |
| 6     | d         | 1         | Yes     |
| 7     | e         | 3         | No      |

Correction to the table's interpretation: for `"leetcode"`, the actual unique indexes are `[0, 3, 4, 5, 6]`.

**Complexity:**

- Time: O(N).
- Space: O(1) auxiliary counting space, excluding the O(U) output array, where U is the number of unique characters.

## **9. How would you solve this if the input string is extremely large and cannot fit into memory?**

This is a system-design-oriented question.

If the entire string cannot fit into memory, process it as a stream or in chunks.

**Challenge:** We cannot determine whether a character is unique until we have processed the entire input.

A practical solution:

1. Read the input in chunks.
2. Maintain a frequency Map or external key-value store.
3. Store the first occurrence position.
4. Process the complete stream.
5. Find the earliest character with frequency one.

Conceptual implementation:

```javascript
async function firstUniqueFromStream(stream) {
  const counts = new Map();

  let index = 0;

  for await (const chunk of stream) {
    for (const char of chunk) {
      const entry = counts.get(char);

      if (entry) {
        entry.count++;
      } else {
        counts.set(char, {
          count: 1,
          firstIndex: index,
        });
      }

      index++;
    }
  }

  let answer = -1;

  for (const entry of counts.values()) {
    if (entry.count === 1 && (answer === -1 || entry.firstIndex < answer)) {
      answer = entry.firstIndex;
    }
  }

  return answer;
}
```

This example assumes each chunk contains characters that can safely be iterated independently. A production Unicode implementation must preserve incomplete UTF-8 sequences or UTF-16 surrogate pairs across chunk boundaries.

**What if the Map also becomes too large?**

Use:

- Disk-backed key-value storage.
- External sorting.
- Database aggregation.
- Partitioning by character hash.

**Complexity:**

Let K be the number of distinct characters.

- Processing time: O(N) expected.
- Memory: O(K) for the in-memory Map.
- Disk-backed storage can reduce RAM requirements.

**Important interview insight:** An exact solution for an unrestricted character set generally needs to retain enough information about distinct characters and their counts. A single traversal does not eliminate that information requirement.

## **10. Can you solve this in one traversal while maintaining the first unique character?**

Yes. Use a Map and a doubly linked list.

This is a more advanced solution.

**Idea:**

- Map stores characters and their corresponding linked-list nodes.
- The linked list stores characters that have appeared exactly once.
- When a character appears for the first time, add it.
- When it appears for the second time, remove it.
- Further occurrences are ignored.

The head of the linked list always represents the first unique character.

```javascript
function firstUniqCharOnePass(s) {
  const map = new Map();

  const dummyHead = {};
  const dummyTail = {};

  dummyHead.next = dummyTail;
  dummyTail.prev = dummyHead;

  function remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  function append(node) {
    const last = dummyTail.prev;

    last.next = node;
    node.prev = last;

    node.next = dummyTail;
    dummyTail.prev = node;
  }

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (!map.has(char)) {
      const node = { char, index: i, prev: null, next: null };

      map.set(char, node);
      append(node);
    } else {
      const node = map.get(char);

      if (node !== null) {
        remove(node);
        map.set(char, null);
      }
    }
  }

  return dummyHead.next === dummyTail ? -1 : dummyHead.next.index;
}
```

Example:

```javascript
firstUniqCharOnePass("leetcode");
// 0
```

Let's understand the linked-list state:

**Processing&#x20;**`"leetcode"`

1. `l` → Add `l`

   l

2. `e` → Add `e`

   l

   e

3. `e` → Remove `e`

   l

4. `t` → Add `t`

   l

   t

5. `c` → Add `c`

   l

   t

   c

The first remaining node is `l`, index `0`.

**Complexity:**

| Metric                | Complexity    |
| --------------------- | ------------- |
| Time                  | O(N) expected |
| Space                 | O(K)          |
| Linked-list insertion | O(1)          |
| Linked-list removal   | O(1)          |
| First unique lookup   | O(1)          |

**Trade-off:** This solution is useful when the first unique character must be available immediately after each new character arrives. For the original static LeetCode problem, the two-pass frequency array is simpler and more memory-efficient.

## **11. How would you handle case-insensitive character comparisons?**

Convert characters to lowercase before counting.

For ASCII English letters, use `toLowerCase()`.

```javascript
function firstUniqCharIgnoreCase(s) {
  const count = new Map();

  for (const char of s) {
    const normalized = char.toLowerCase();

    count.set(normalized, (count.get(normalized) || 0) + 1);
  }

  for (let i = 0; i < s.length; i++) {
    const normalized = s[i].toLowerCase();

    if (count.get(normalized) === 1) {
      return i;
    }
  }

  return -1;
}
```

Example:

```javascript
firstUniqCharIgnoreCase("aAbBcD");
// 4 -> c
```

Explanation:

| Character | Normalized | Frequency |
| --------- | ---------- | --------- |
| a         | a          | 2         |
| A         | a          | 2         |
| b         | b          | 2         |
| B         | b          | 2         |
| c         | c          | 1         |
| D         | d          | 1         |

**Important Unicode consideration:**

For international text:

- `toLowerCase()` performs Unicode case conversion.
- `toLocaleLowerCase()` supports locale-specific case conversion.
- Case conversion can change string length.
- Unicode normalization may also be necessary.

For example, Turkish `I` and `İ` have locale-dependent casing behavior.

For a production Unicode implementation, normalize and segment consistently while retaining original UTF-16 indexes.

**Complexity:**

- Time: O(N) expected, excluding normalization costs.
- Space: O(K).

## **12. What happens if the input is an empty string?**

The function returns `-1`.

```javascript
function firstUniqChar(s) {
  const count = new Int32Array(26);

  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
  }

  for (let i = 0; i < s.length; i++) {
    if (count[s.charCodeAt(i) - 97] === 1) {
      return i;
    }
  }

  return -1;
}

console.log(firstUniqChar("")); // -1
```

Why?

1. `s.length` is zero.
2. First loop executes zero times.
3. Second loop executes zero times.
4. Function reaches `return -1`.

Other edge cases:

| Input     | Output |
| --------- | ------ |
| `""`      | -1     |
| `"a"`     | 0      |
| `"aa"`    | -1     |
| `"ab"`    | 0      |
| `"aabb"`  | -1     |
| `"abc"`   | 0      |
| `"aabbc"` | 4      |

# **Final interview comparison**

| Approach             | Time               | Space       | Best use case               |
| -------------------- | ------------------ | ----------- | --------------------------- |
| Frequency array      | O(N)               | O(1)        | Lowercase English           |
| Map                  | O(N) expected      | O(K)        | General characters          |
| Map + original index | O(N) expected      | O(K)        | Unicode code-point indexing |
| Map + linked list    | O(N) expected      | O(K)        | Streaming updates           |
| External storage     | Depends on storage | Limited RAM | Extremely large input       |

## **Important concepts to remember**

For senior JavaScript interviews, these are the key takeaways:

1. **Frequency array:** Best when the character set is fixed.
2. **Map:** Best when the character set is dynamic.
3. **UTF-16:** JavaScript indexes strings using UTF-16 code units.
4. **Unicode:** `for...of` iterates code points, not grapheme clusters.
5. **Streaming:** Exact uniqueness requires maintaining frequency information.
6. **Doubly linked list:** Supports O(1) insertion/removal of unique candidates.
7. **Case-insensitive comparison:** Normalize before counting, while preserving original indexes.

## **Additional coding challenges**

These are useful extensions of LeetCode 387:

| Problem                                        | Difficulty |
| ---------------------------------------------- | ---------- |
| First repeating character                      | Easy       |
| First character appearing exactly twice        | Easy       |
| All non-repeating characters                   | Easy       |
| First non-repeating character in a stream      | Medium     |
| First K non-repeating characters               | Medium     |
| Longest substring without repeating characters | Medium     |
| LRU Cache using Map + Doubly Linked List       | Medium     |
| Minimum window substring                       | Hard       |

**My recommendation:** Master questions 1, 3, 4, 9, and 10 particularly well. They test data structures, JavaScript string internals, indexing, streaming algorithms, and real-time data processing.
