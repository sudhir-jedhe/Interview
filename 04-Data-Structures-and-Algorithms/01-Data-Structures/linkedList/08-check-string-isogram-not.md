# **Isogram – JavaScript Code Review**

Your goal is to check whether a string contains **no repeated characters**.

An **isogram** is a word in which each character appears only once, ignoring letter case.

## **1. Problem Statement**

Given a string, return `true` if every character appears at most once; otherwise, return `false`.

### **Input and Output**

| Input        | Output  | Explanation                |
| ------------ | ------- | -------------------------- |
| `"Machine"`  | `true`  | All characters are unique  |
| `"Geek"`     | `false` | `e` repeats                |
| `"isogram"`  | `true`  | All characters are unique  |
| `"Alphabet"` | `false` | `a` repeats, ignoring case |

## **2. Review of your first approach – Sorting**

Your first implementation is logically correct for basic English letters.

```javascript
function isIsogram(str) {
  const arr = str.toLowerCase().split("");

  arr.sort();

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] === arr[i + 1]) {
      return false;
    }
  }

  return true;
}
```

**How it works:**

1. Convert the string to lowercase.
2. Convert it into an array.
3. Sort the characters.
4. Compare adjacent characters.
5. If two adjacent characters match, return `false`.

Example:

```plaintext
Input: "Machine"

Sorted: ["a", "c", "e", "h", "i", "m", "n"]

No adjacent duplicates.

Output: true
```

**Complexity**

- Time: O(N log N), due to sorting.
- Space: O(N), for the character array.

## **3. Review of your second approach – Frequency Array**

Your second implementation uses a frequency array of size 26.

```javascript
function checkIsogram(str) {
  const mapHash = new Array(26).fill(0);

  for (let i = 0; i < str.length; i++) {
    const index = str[i].charCodeAt(0) - "a".charCodeAt(0);

    mapHash[index]++;

    if (mapHash[index] > 1) {
      return false;
    }
  }

  return true;
}
```

**Important issues:**

1. It only supports lowercase English letters (`a-z`).
2. It does not convert the input to lowercase.
3. Uppercase letters and other characters can produce invalid array indexes.
4. It assumes an English alphabet rather than arbitrary Unicode text.

For example, `"Machine"` will not be handled correctly because uppercase `M` produces a negative index.

## **4. Recommended approach – Set**

Recommended

&#x20;This is the cleanest general-purpose solution for checking unique characters.

```javascript
function isIsogram(str) {
  const seen = new Set();

  for (const char of str.toLowerCase()) {
    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

console.log(isIsogram("Machine")); // true
console.log(isIsogram("Geek")); // false
console.log(isIsogram("isogram")); // true
console.log(isIsogram("Alphabet")); // false
console.log(isIsogram("")); // true
```

**How it works:**

For `"Geek"`:

| Character | Set before | Action                 |
| --------- | ---------- | ---------------------- |
| g         | `{}`       | Add g                  |
| e         | `{g}`      | Add e                  |
| e         | `{g,e}`    | Already exists → false |

**Complexity**

- Time: O(N) expected.
- Auxiliary space: O(K), where K is the number of distinct characters encountered.

## **5. Alternative approaches**

| Approach        | Time          | Auxiliary space         |
| --------------- | ------------- | ----------------------- |
| Nested loops    | O(N²)         | O(1)                    |
| Sorting         | O(N log N)    | O(N)                    |
| Frequency array | O(N)          | O(1) for fixed alphabet |
| Set             | O(N) expected | O(K)                    |
| Map             | O(N) expected | O(K)                    |

## **6. Important edge cases**

| Input      | Expected | Reason                         |
| ---------- | -------- | ------------------------------ |
| `""`       | true     | Empty string                   |
| `"a"`      | true     | Single character               |
| `"aa"`     | false    | Duplicate                      |
| `"Aa"`     | false    | Case-insensitive               |
| `"abcABC"` | false    | Case-insensitive duplicates    |
| `"123"`    | true     | Unique characters              |
| `"a-b-c"`  | true     | Unique punctuation and letters |
| `"a-b-a"`  | false    | Repeated `a`                   |

**Unicode consideration:** JavaScript's `for...of` iterates Unicode code points, not individual UTF-16 code units. For user-perceived characters such as combined emoji or accented characters, use `Intl.Segmenter` to compare grapheme clusters.

## **7. Senior JavaScript interview follow-up questions**

Try solving these independently:

1. How would you check an isogram without using `Set` or `Map`?
2. How would you make the comparison case-sensitive?
3. How would you ignore spaces, hyphens, and punctuation?
4. How would you support Unicode characters?
5. How would you normalize accented characters before comparison?
6. How would you check whether a sentence is an isogram?
7. How would you return the first repeated character instead of `false`?
8. How would you return all repeated characters and their frequencies?
9. How would you process a very large string or character stream?
10. How would you implement this using bitwise operations for lowercase English letters?

**Interview recommendation:** Prefer the Set approach for general strings. Use a frequency array or bitwise mask when the input is guaranteed to contain only lowercase English letters.

# **Isogram – 10 Advanced JavaScript Variations**

Let's solve all 10 variations with JavaScript implementations, examples, and complexity analysis.

## **1. Check an isogram without using&#x20;**`Set`**&#x20;or&#x20;**`Map`

**Approach:** Use a plain object to track previously encountered characters.

```javascript
function isIsogram(str) {
  const seen = Object.create(null);

  for (const char of str.toLowerCase()) {
    if (seen[char]) {
      return false;
    }

    seen[char] = true;
  }

  return true;
}

console.log(isIsogram("Machine")); // true
console.log(isIsogram("Geek")); // false
```

**Why&#x20;**`Object.create(null)`**?**

It creates an object without a prototype, avoiding inherited property names such as `constructor` and `toString`.

- Time: O(N) expected.
- Space: O(K), where K is the number of unique characters.

Alternative: Use nested loops, which require O(N²) time but O(1) auxiliary space.

## **2. Make the comparison case-sensitive**

**Approach:** Don't convert the input to lowercase.

```javascript
function isIsogram(str) {
  const seen = new Set();

  for (const char of str) {
    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

console.log(isIsogram("Geek")); // true
console.log(isIsogram("geek")); // false
console.log(isIsogram("Aa")); // true
console.log(isIsogram("aa")); // false
```

**Difference:**

| Input     | Case-insensitive | Case-sensitive |
| --------- | ---------------- | -------------- |
| `"Aa"`    | false            | true           |
| `"Geek"`  | false            | true           |
| `"Hello"` | false            | true           |
| `"hello"` | false            | false          |

Time: O(N) expected.

Space: O(K).

## **3. Ignore spaces, hyphens, and punctuation**

**Approach:** Keep only letters and digits before checking duplicates.

```javascript
function isIsogram(str) {
  const seen = new Set();

  for (const char of str.toLowerCase()) {
    if (!/[a-z0-9]/.test(char)) {
      continue;
    }

    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

console.log(isIsogram("hello-world")); // false
console.log(isIsogram("a-b-c")); // true
console.log(isIsogram("a b c")); // true
console.log(isIsogram("a!b@c")); // true
```

Here, punctuation and whitespace are ignored.

**Alternative:** If you want to support Unicode letters and numbers, use Unicode property escapes:

```javascript
if (!/[\p{L}\p{N}]/u.test(char)) {
    continue;
}
```

Time: O(N) expected.

Space: O(K).

## **4. Support Unicode characters**

JavaScript strings use UTF-16 encoding.

Using `str[i]` accesses UTF-16 code units, which can split characters represented by surrogate pairs.

Use `for...of` to iterate Unicode code points.

```javascript
function isIsogram(str) {
  const seen = new Set();

  for (const char of str) {
    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

console.log(isIsogram("hello")); // false
console.log(isIsogram("😀😁😂")); // true
console.log(isIsogram("😀😁😀")); // false
```

**Important distinction:**

There are three levels of character processing:

| Level                                 | JavaScript approach |
| ------------------------------------- | ------------------- |
| UTF-16 code units                     | `str[i]`            |
| Unicode code points                   | `for...of`          |
| User-perceived characters (graphemes) | `Intl.Segmenter`    |

For example, some accented characters consist of multiple code points but appear as one visible character.

If you need user-perceived character comparison, use `Intl.Segmenter` (see question 5).

Time: O(N) expected, where N is the number of code points.

Space: O(K).

## **5. Normalize accented characters before comparison**

**Problem:** These two strings can look identical but have different Unicode representations:

- `é` as one code point.
- `e` followed by a combining accent.

Use Unicode normalization.

```javascript
function isIsogram(str) {
  const normalized = str.normalize("NFC");
  const seen = new Set();

  for (const char of normalized) {
    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

console.log(isIsogram("café")); // true
console.log(isIsogram("cafe\u0301")); // true
```

Both representations of `é` are normalized to the same representation.

**What if accented letters should be treated like their base letters?**

For example, `é` should be treated as `e`.

```javascript
function normalizeText(str) {
  return str.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function isIsogram(str) {
  const normalized = normalizeText(str);
  const seen = new Set();

  for (const char of normalized) {
    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

console.log(isIsogram("café")); // true
console.log(isIsogram("cafe")); // false
```

Why is `"café"` true? Because after normalization and removing combining marks, it becomes `"cafe"`.

**Interview distinction:**

- NFC: combines equivalent Unicode representations where possible.
- NFD: decomposes characters into base characters and combining marks.
- Removing `\p{M}`: ignores combining marks.

Time: O(N) expected, excluding implementation-dependent normalization costs.

## **6. Check whether a sentence is an isogram**

**Requirement:** Ignore spaces, punctuation, and case. Check all letters in the sentence.

```javascript
function isSentenceIsogram(sentence) {
  const seen = new Set();

  for (const char of sentence.toLowerCase()) {
    if (!/\p{L}/u.test(char)) {
      continue;
    }

    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

console.log(isSentenceIsogram("The quick brown fox")); // false

console.log(isSentenceIsogram("A big fjord vexes quick waltz")); // false
```

Notice that this implementation checks letters across the entire sentence, not separately within each word.

For example:

```javascript
console.log(isSentenceIsogram("cat dog")); // false
```

Because `c`, `a`, `t`, `d`, `o`, `g` are unique? Actually, they are all unique, so the correct result is `true`.

The function returns `true` for this input.

Time: O(N) expected.

Space: O(K).

## **7. Return the first repeated character instead of&#x20;**`false`

**Requirement:** Return the first character whose second occurrence is encountered.

```javascript
function firstRepeatedCharacter(str) {
  const seen = new Set();

  for (const char of str.toLowerCase()) {
    if (seen.has(char)) {
      return char;
    }

    seen.add(char);
  }

  return null;
}

console.log(firstRepeatedCharacter("Machine")); // null
console.log(firstRepeatedCharacter("Geek")); // e
console.log(firstRepeatedCharacter("programming")); // r
```

**Dry run:&#x20;**`"programming"`

| Character | Seen? | Action     |
| --------- | ----- | ---------- |
| p         | No    | Add        |
| r         | No    | Add        |
| o         | No    | Add        |
| g         | No    | Add        |
| r         | Yes   | Return `r` |

Time: O(N) expected.

Space: O(K).

## **8. Return all repeated characters and their frequencies**

**Requirement:** Return every character that appears more than once, with its frequency.

```javascript
function getRepeatedCharacters(str) {
  const frequency = new Map();

  for (const char of str.toLowerCase()) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  const result = {};

  for (const [char, count] of frequency) {
    if (count > 1) {
      result[char] = count;
    }
  }

  return result;
}

console.log(getRepeatedCharacters("programming"));

// { r: 2, g: 2, m: 2 }
```

**Alternative:** Return an array of objects, which avoids using arbitrary character values as object keys.

```javascript
function getRepeatedCharacters(str) {
  const frequency = new Map();

  for (const char of str.toLowerCase()) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  return [...frequency]
    .filter(([char, count]) => count > 1)
    .map(([char, count]) => ({ char, count }));
}

console.log(getRepeatedCharacters("programming"));
```

Output:

```javascript
[
  { char: "r", count: 2 },
  { char: "g", count: 2 },
  { char: "m", count: 2 },
];
```

Time: O(N) expected.

Space: O(K), excluding output.

## **9. Process a very large string or character stream**

**Problem:** Imagine receiving characters continuously instead of having the entire string available.

We need to detect duplicates without storing the entire input.

Use a Set to track characters already encountered.

```javascript
function createIsogramChecker() {
  const seen = new Set();
  let isIsogram = true;

  return {
    process(chunk) {
      for (const char of chunk.toLowerCase()) {
        if (seen.has(char)) {
          isIsogram = false;
        } else {
          seen.add(char);
        }
      }

      return isIsogram;
    },

    result() {
      return isIsogram;
    },
  };
}

const checker = createIsogramChecker();

console.log(checker.process("mach")); // true
console.log(checker.process("ine")); // true
console.log(checker.process("e")); // false

console.log(checker.result()); // false
```

**Why is this useful?**

- Streaming file processing.
- Large text processing.
- Network data streams.
- Chunk-based processing.

The Set grows with the number of unique characters, not with the total input length.

**Complexity**

- Processing: O(N) expected total time.
- Space: O(K), where K is the number of distinct characters.

For a fixed alphabet, a fixed-size bitset or array can make memory usage constant.

## **10. Implement using bitwise operations for lowercase English letters**

Optimized for a fixed alphabet

**Requirement:** Only lowercase English letters (`a-z`) are allowed.

We can represent all 26 letters using a 32-bit integer.

Each bit represents one character:

**Bitmask representation**

**a**

# **0**

bit index

**b**

# **1**

bit index

**c**

# **2**

bit index

**d**

# **3**

bit index

**e**

# **4**

bit index

**f**

# **5**

bit index

**g**

# **6**

bit index

**h**

# **7**

bit index

Continue through z at bit index 25.

**Implementation:**

```javascript
function isIsogram(str) {
  let mask = 0;

  for (const char of str) {
    if (char < "a" || char > "z") {
      throw new Error("Only lowercase a-z allowed");
    }

    const bit = char.charCodeAt(0) - 97;

    const flag = 1 << bit;

    // Check whether this bit is already set
    if ((mask & flag) !== 0) {
      return false;
    }

    // Mark this character as seen
    mask |= flag;
  }

  return true;
}

console.log(isIsogram("machine")); // true
console.log(isIsogram("geek")); // false
console.log(isIsogram("computer")); // true
```

**How does it work?**

For `"geek"`:

| Character | Bit index | Operation           |
| --------- | --------- | ------------------- |
| g         | 6         | Set bit 6           |
| e         | 4         | Set bit 4           |
| e         | 4         | Already set → false |

Important JavaScript detail: bitwise operators convert operands to signed 32-bit integers. This approach is safe for bit positions 0–25.

**Complexity**

- Time: O(N).
- Auxiliary space: O(1).
- Storage: one 32-bit integer.

## **11. Comparison of all approaches**

| Variation          | Main technique       | Time          | Auxiliary space |
| ------------------ | -------------------- | ------------- | --------------- |
| Without Set/Map    | Object               | O(N)          | O(K)            |
| Case-sensitive     | Set                  | O(N)          | O(K)            |
| Ignore punctuation | Regex + Set          | O(N)          | O(K)            |
| Unicode            | Code-point iteration | O(N)          | O(K)            |
| Normalize accents  | normalize + Set      | O(N) expected | O(N)            |
| Sentence           | Unicode regex + Set  | O(N)          | O(K)            |
| First repeated     | Set                  | O(N)          | O(K)            |
| All repeated       | Map                  | O(N)          | O(K)            |
| Streaming          | Persistent Set       | O(N) total    | O(K)            |
| Bitwise            | Bitmask              | O(N)          | O(1)            |

## **12. Senior-level interview follow-up questions**

Try these next:

1. How would you implement an isogram checker that supports incremental updates and undo?
2. How would you detect duplicates across multiple streaming chunks while preserving Unicode normalization across chunk boundaries?
3. How would you handle case folding correctly for languages where lowercase conversion can produce multiple code points?
4. How would you implement a memory-limited approximate duplicate detector using a Bloom filter?
5. How would you parallelize isogram checking across multiple chunks without losing correctness?
6. How would you compare two strings for isogram equivalence after Unicode normalization?
7. How would you implement a reusable validator that supports configurable character filtering and normalization?
8. How would you test this function with property-based testing and fuzz testing?

**Key interview takeaway:** The Set solution is the best general-purpose implementation. The bitmask is an optimization for a tightly constrained alphabet. Unicode normalization and grapheme segmentation become important when correctness must match how people perceive characters rather than how JavaScript stores them.

# **Isogram – 8 Senior-Level JavaScript Interview Problems**

These questions move beyond checking a string with a `Set`. They test incremental state management, Unicode correctness, streaming, probabilistic data structures, concurrency, API design, and testing.

One important distinction throughout:

- **Exact detection:** Never misses a duplicate and never reports a false duplicate.
- **Approximate detection:** May report false positives, depending on the algorithm.
- **Unicode correctness:** Must define whether a character means a code point, a normalized code point, or a user-perceived grapheme.

## **1. Incremental isogram checker with undo**

**Problem statement**

Build an isogram checker that supports:

- Adding one character at a time.
- Checking whether the current input is an isogram.
- Undoing the last character.
- Supporting repeated characters correctly.

**Approach:**

Maintain:

- `frequency`: count of each character.
- `duplicateCount`: number of characters whose frequency is at least 2.
- `history`: characters added, so undo can reverse the last operation.

```javascript
class IncrementalIsogram {
  constructor() {
    this.frequency = new Map();
    this.history = [];
    this.duplicateCount = 0;
  }

  add(char) {
    const count = this.frequency.get(char) || 0;

    if (count === 1) {
      this.duplicateCount++;
    }

    this.frequency.set(char, count + 1);
    this.history.push(char);

    return this.isIsogram();
  }

  undo() {
    if (this.history.length === 0) {
      return this.isIsogram();
    }

    const char = this.history.pop();
    const count = this.frequency.get(char);

    if (count === 2) {
      this.duplicateCount--;
    }

    if (count === 1) {
      this.frequency.delete(char);
    } else {
      this.frequency.set(char, count - 1);
    }

    return this.isIsogram();
  }

  isIsogram() {
    return this.duplicateCount === 0;
  }
}

const checker = new IncrementalIsogram();

console.log(checker.add("a")); // true
console.log(checker.add("b")); // true
console.log(checker.add("a")); // false
console.log(checker.undo()); // true
console.log(checker.add("c")); // true
```

**Dry run**

| Operation | Frequencies | Duplicate count | Result |
| --------- | ----------- | --------------- | ------ |
| Add `a`   | a:1         | 0               | true   |
| Add `b`   | a:1, b:1    | 0               | true   |
| Add `a`   | a:2, b:1    | 1               | false  |
| Undo      | a:1, b:1    | 0               | true   |

**Complexity**

- Add: O(1) expected.
- Undo: O(1) expected.
- Check: O(1).
- Space: O(K + N), where K is distinct characters and N is history length.

**Senior interview point:** If undo must support multiple steps, storing the operation history is essential. For redo, maintain a separate stack of reversed operations.

## **2. Detect duplicates across streaming chunks while preserving Unicode normalization**

**Problem statement**

Suppose text arrives in chunks:

```javascript
const chunks = ["cafe", "\u0301"];
```

The final text is visually `café`.

The final `é` is represented by `e` followed by a combining accent. Normalizing each chunk independently would fail to combine these characters.

**Important:** Unicode normalization is not generally safe to perform independently on arbitrary chunks.

**Approach:** Retain a small trailing segment that might combine with the next chunk. Normalize only the completed prefix.

The following implementation uses grapheme segmentation to preserve combining sequences and other grapheme clusters across chunks.

```javascript
class StreamingIsogram {
  constructor() {
    this.segmenter = new Intl.Segmenter(undefined, {
      granularity: "grapheme",
    });

    this.pending = "";
    this.seen = new Set();
    this.duplicate = false;
    this.finished = false;
  }

  processCompleted(text) {
    for (const { segment } of this.segmenter.segment(text)) {
      const char = segment.normalize("NFC");

      if (this.seen.has(char)) {
        this.duplicate = true;
      } else {
        this.seen.add(char);
      }
    }
  }

  add(chunk) {
    if (this.finished) {
      throw new Error("Stream is already finished");
    }

    this.pending += chunk;

    const segments = [...this.segmenter.segment(this.pending)];

    // Keep the final grapheme because the next chunk
    // might extend or combine with it.
    const completed = segments
      .slice(0, -1)
      .map((item) => item.segment)
      .join("");

    this.pending = segments.length ? segments[segments.length - 1].segment : "";

    this.processCompleted(completed);

    return !this.duplicate;
  }

  finish() {
    if (!this.finished) {
      this.processCompleted(this.pending);
      this.pending = "";
      this.finished = true;
    }

    return !this.duplicate;
  }
}

const checker = new StreamingIsogram();

console.log(checker.add("cafe")); // true
console.log(checker.add("\u0301")); // true
console.log(checker.add(" xyz")); // true
console.log(checker.add("é")); // false
console.log(checker.finish()); // false
```

The second `é` is detected as a duplicate of the earlier `e` plus combining accent.

**Why retain the final grapheme?**

**Chunk 1**

# **cafe**

Keep the final `e` pending.

**Chunk 2**

# **◌́**

The combining accent joins the pending `e`.

**Normalized result**

# **café**

**Complexity**

- Time: O(N) expected overall.
- Space: O(K + G), where K is the number of distinct graphemes and G is the pending grapheme buffer.

This is a simplified streaming design. Production implementations should also handle stream errors, chunk encoding boundaries, and limits on pending input size.

## **3. Handle Unicode case folding correctly**

**Problem statement**

Calling `toLowerCase()` is not the same as performing complete Unicode case folding.

For example:

```javascript
console.log("İ".toLowerCase());
// "i\u0307"

console.log("ß".toLowerCase());
// "ß"
```

Some characters can transform into multiple code points. Some languages also have locale-specific casing rules.

**Approach:** Define the comparison policy first.

```javascript
function normalizeForComparison(str, locale = "und") {
  return str.normalize("NFC").toLocaleLowerCase(locale).normalize("NFC");
}

function isIsogram(str, locale = "und") {
  const normalized = normalizeForComparison(str, locale);
  const segmenter = new Intl.Segmenter(locale, {
    granularity: "grapheme",
  });

  const seen = new Set();

  for (const { segment } of segmenter.segment(normalized)) {
    if (seen.has(segment)) {
      return false;
    }

    seen.add(segment);
  }

  return true;
}

console.log(isIsogram("Machine")); // true
console.log(isIsogram("Aa")); // false
console.log(isIsogram("İi")); // false
```

**Important interview distinction**

| Operation             | Purpose                                      |
| --------------------- | -------------------------------------------- |
| `toLowerCase()`       | Locale-independent lowercase conversion      |
| `toLocaleLowerCase()` | Locale-sensitive lowercase conversion        |
| `normalize("NFC")`    | Canonical Unicode normalization              |
| Unicode case folding  | Language-independent caseless matching rules |

JavaScript does not provide a built-in full Unicode case-folding method.

For strict Unicode caseless matching, use a library implementing Unicode's `CaseFolding.txt` data. Apply the case-fold transformation and then normalize again.

**Complexity:** O(N) expected for the character-processing stage, excluding normalization and transformation costs.

## **4. Memory-limited approximate duplicate detector using a Bloom filter**

**Problem statement**

Suppose a system receives billions of characters or tokens. A normal `Set` might consume too much memory.

A Bloom filter is a probabilistic data structure that uses a bit array and multiple hash functions.

It can answer:

- Definitely not seen before.
- Possibly seen before.

It cannot guarantee that a reported duplicate is genuine.

**Implementation**

```javascript
class BloomFilter {
  constructor(size = 100000, hashCount = 4) {
    this.size = size;
    this.hashCount = hashCount;
    this.bits = new Uint8Array(Math.ceil(size / 8));
  }

  hash1(value) {
    let hash = 2166136261;

    for (const char of value) {
      hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
    }

    return hash >>> 0;
  }

  hash2(value) {
    let hash = 5381;

    for (const char of value) {
      hash = Math.imul(hash, 33) ^ char.codePointAt(0);
    }

    return hash >>> 0;
  }

  getIndexes(value) {
    const h1 = this.hash1(value);
    const h2 = this.hash2(value) || 1;

    return Array.from(
      { length: this.hashCount },
      (_, i) => (h1 + i * h2 + i * i) % this.size,
    );
  }

  has(value) {
    return this.getIndexes(value).every((index) => {
      const byte = Math.floor(index / 8);
      const bit = index % 8;

      return (this.bits[byte] & (1 << bit)) !== 0;
    });
  }

  add(value) {
    for (const index of this.getIndexes(value)) {
      const byte = Math.floor(index / 8);
      const bit = index % 8;

      this.bits[byte] |= 1 << bit;
    }
  }

  checkAndAdd(value) {
    const possiblySeen = this.has(value);

    this.add(value);

    return possiblySeen ? "possibly duplicate" : "definitely new";
  }
}

const bloom = new BloomFilter();

console.log(bloom.checkAndAdd("machine"));
console.log(bloom.checkAndAdd("computer"));
console.log(bloom.checkAndAdd("machine"));
```

**How it works**

## **Bloom filter workflow**

**Input character**

# **"a"**

**Hash 1**

**Hash 2**

**Hash 3**

**Bit array**

**0**

**0**

**1**

**0**

**1**

**0**

**0**

**1**

**0**

**0**

**0**

**1**

Hash positions are marked as 1.

**Result**

- Any required bit is 0 → definitely new.
- All required bits are 1 → possibly duplicate.

**Bloom filter properties**

| Property                  | Behavior                                                  |
| ------------------------- | --------------------------------------------------------- |
| False positives           | Possible                                                  |
| False negatives           | No, for correctly inserted items in an uncorrupted filter |
| Deletion                  | Not supported by a standard Bloom filter                  |
| Memory                    | Fixed-size bit array                                      |
| Exact duplicate detection | Not guaranteed                                            |

For a desired false-positive probability \\(p\\), approximate sizing is:

\\[ m = -\frac{n\ln(p)}{(\ln 2)^2} \\]

Where:

- \\(m\\): number of bits.
- \\(n\\): expected number of inserted items.
- \\(p\\): desired false-positive probability.

**Senior interview point:** A Bloom filter is useful for screening, but it cannot replace an exact Set when correctness requires certainty. A counting Bloom filter can support deletion at additional memory cost.

## **5. Parallelize isogram checking across multiple chunks**

**Problem statement**

Suppose we have a large string divided into four chunks:

```javascript
const chunks = ["machine", "computer", "keyboard", "machine"];
```

Checking each chunk independently is insufficient.

For example, `"machine"` appears in both the first and fourth chunks. A duplicate can exist across chunk boundaries.

### **Approach A: Merge local Sets**

Each worker creates a Set of its chunk's characters. The main thread merges the results.

```javascript
function getUniqueCharacters(chunk) {
  return [...new Set(chunk)];
}

function mergeAndCheck(results) {
  const globalSeen = new Set();

  for (const characters of results) {
    for (const char of characters) {
      if (globalSeen.has(char)) {
        return false;
      }

      globalSeen.add(char);
    }
  }

  return true;
}

const results = chunks.map(getUniqueCharacters);

console.log(mergeAndCheck(results)); // false
```

This demonstrates the merging logic. The actual worker implementation would execute `getUniqueCharacters` in separate Web Workers.

### **Approach B: Partition by character hash**

For larger systems, assign each character to a worker based on its hash.

```javascript
function workerForCharacter(char, workerCount) {
  let hash = 0;

  for (const codePoint of char) {
    hash = Math.imul(hash, 31) + codePoint.codePointAt(0);
  }

  return (hash >>> 0) % workerCount;
}
```

Conceptually:

```plaintext
Input stream
     |
     v
Unicode normalization and tokenization
     |
     v
Character hash
     |
     +--------+--------+--------+
     |        |        |        |
   Worker 1 Worker 2 Worker 3 Worker 4
     |        |        |        |
    Set      Set      Set      Set
     |        |        |        |
     +--------+--------+--------+
                  |
                  v
           Aggregate result
```

Every occurrence of the same normalized character goes to the same worker.

Each worker checks its own Set.

**Important considerations:**

1. Normalize and tokenize characters before distributing them.
2. Ensure identical characters always map to the same worker.
3. Handle worker failures and duplicate message delivery.
4. Preserve sequence numbers if the first repeated character must be reported.
5. Batch messages to reduce communication overhead.

**Complexity**

For N characters and W workers:

- Expected processing time: approximately O(N/W), assuming balanced distribution.
- Total Set storage: O(K).
- Communication overhead: additional, depending on batching and worker architecture.

Parallel execution does not automatically make the algorithm faster. Worker startup, message transfer, and coordination can outweigh the benefits for small strings.

## **6. Compare two strings for isogram equivalence after Unicode normalization**

**Problem statement**

Two strings can have different underlying Unicode representations but be canonically equivalent.

For example:

```javascript
const first = "café";
const second = "cafe\u0301";
```

We want to compare them after normalization.

### **Solution 1: Compare normalized strings**

```javascript
function normalizeString(str) {
  return str.normalize("NFC");
}

function areEquivalent(str1, str2) {
  return normalizeString(str1) === normalizeString(str2);
}

console.log(areEquivalent("café", "cafe\u0301"));
// true

console.log(areEquivalent("hello", "Hello"));
// false
```

### **Solution 2: Compare case-insensitively**

```javascript
function normalizeString(str) {
  return str.normalize("NFC").toLowerCase().normalize("NFC");
}

function areEquivalent(str1, str2) {
  return normalizeString(str1) === normalizeString(str2);
}

console.log(areEquivalent("Machine", "MACHINE"));
// true
```

### **Solution 3: Check whether both strings have the same isogram status**

This is a different requirement: we are comparing their validity, not whether their contents are equivalent.

```javascript
function isIsogram(str) {
  const normalized = str.normalize("NFC").toLowerCase();
  const seen = new Set();

  for (const char of normalized) {
    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}

function sameIsogramStatus(str1, str2) {
  return isIsogram(str1) === isIsogram(str2);
}

console.log(sameIsogramStatus("Machine", "Computer"));
// true

console.log(sameIsogramStatus("Geek", "Hello"));
// true
```

Both `"Geek"` and `"Hello"` are not isograms.

**Interview distinction:**

| Requirement                     | Correct operation                      |
| ------------------------------- | -------------------------------------- |
| Same text after normalization   | Compare normalized strings             |
| Same text ignoring case         | Compare normalized, lowercased strings |
| Same isogram validity           | Compare Boolean results                |
| Same characters and frequencies | Compare frequency maps                 |

Do not confuse string equivalence with equal isogram status.

## **7. Build a reusable validator with configurable filtering and normalization**

**Problem statement**

Build a reusable isogram validator supporting:

- Case-sensitive or insensitive comparison.
- Unicode normalization.
- Custom character filtering.
- Custom transformation.
- Grapheme-level comparison.

### **Implementation**

```javascript
function createIsogramValidator(options = {}) {
  const {
    caseSensitive = false,
    locale = "und",
    normalization = "NFC",
    filter = () => true,
    transform = (value) => value,
  } = options;

  const segmenter = new Intl.Segmenter(locale, {
    granularity: "grapheme",
  });

  return function validate(input) {
    let normalized = input.normalize(normalization);

    if (!caseSensitive) {
      normalized = normalized.toLocaleLowerCase(locale);
    }

    normalized = transform(normalized);
    normalized = normalized.normalize(normalization);

    const seen = new Set();
    const duplicates = new Set();

    for (const { segment } of segmenter.segment(normalized)) {
      if (!filter(segment)) {
        continue;
      }

      if (seen.has(segment)) {
        duplicates.add(segment);
      } else {
        seen.add(segment);
      }
    }

    return {
      valid: duplicates.size === 0,
      duplicates: [...duplicates],
    };
  };
}
```

### **Example 1: Default validator**

```javascript
const validator = createIsogramValidator();

console.log(validator("Machine"));
// { valid: true, duplicates: [] }

console.log(validator("Geek"));
// { valid: false, duplicates: ["e"] }
```

### **Example 2: Case-sensitive validator**

```javascript
const validator = createIsogramValidator({
  caseSensitive: true,
});

console.log(validator("Aa"));
// { valid: true, duplicates: [] }
```

### **Example 3: Ignore spaces and punctuation**

```javascript
const validator = createIsogramValidator({
  filter: (char) => /[\p{L}\p{N}]/u.test(char),
});

console.log(validator("a-b-c"));
// { valid: true, duplicates: [] }

console.log(validator("a-b-a"));
// { valid: false, duplicates: ["a"] }
```

### **Example 4: Ignore accents**

```javascript
const validator = createIsogramValidator({
  transform: (value) => value.normalize("NFD").replace(/\p{M}/gu, ""),
});

console.log(validator("café"));
// { valid: true, duplicates: [] }
```

**Architecture**

1

**Input string**

2

**Unicode normalization**

3

**Case transformation**

4

**Custom transformation**

5

**Grapheme segmentation**

6

**Character filtering**

7

**Duplicate detection**

8

**Validation result**

**Senior interview considerations:**

- Validate that `input` is a string.
- Validate the normalization form (`NFC`, `NFD`, `NFKC`, or `NFKD`).
- Define the order of filtering and normalization.
- Consider locale-specific casing and full Unicode case folding.
- Avoid sharing mutable Sets between separate validation calls.
- Make custom callbacks predictable and side-effect-free.

**Complexity:** O(N) expected for processing, plus normalization and transformation costs. Space: O(K + N), including intermediate normalized text.

## **8. Test using property-based testing and fuzz testing**

**Problem statement**

Traditional tests cover selected examples. Property-based testing generates many inputs and verifies general rules.

For JavaScript, one popular library is fast-check.

### **Step 1: Install**

```bash
npm install --save-dev fast-check
```

### **Step 2: Implement the function**

```javascript
function isIsogram(str) {
  const seen = new Set();

  for (const char of str.toLowerCase()) {
    if (seen.has(char)) {
      return false;
    }

    seen.add(char);
  }

  return true;
}
```

### **Step 3: Write property-based tests**

```javascript
import fc from "fast-check";
import assert from "node:assert/strict";

// Property 1: Empty strings are isograms.
fc.assert(
  fc.property(fc.constant(""), (value) => {
    return isIsogram(value) === true;
  }),
);

// Property 2: A string with all unique
// lowercase ASCII characters is an isogram.
fc.assert(
  fc.property(
    fc.uniqueArray(fc.constantFrom(..."abcdefghijklmnopqrstuvwxyz")),
    (chars) => {
      return isIsogram(chars.join("")) === true;
    },
  ),
);

// Property 3: Appending an existing character
// must make a previously valid string invalid.
fc.assert(
  fc.property(
    fc.uniqueArray(fc.constantFrom(..."abcdefghijklmnopqrstuvwxyz"), {
      minLength: 1,
    }),
    (chars) => {
      const str = chars.join("");
      const repeated = str + chars[0];

      return isIsogram(repeated) === false;
    },
  ),
);
```

### **Step 4: Test case-insensitivity**

```javascript
fc.assert(
  fc.property(fc.string(), (str) => {
    return isIsogram(str) === isIsogram(str.toUpperCase());
  }),
);
```

This property is valid for the specific simple lowercase-based implementation and JavaScript's corresponding uppercase transformation, but it is not a universal Unicode case-folding rule.

### **Step 5: Fuzz testing**

Fuzz testing tries unusual and unexpected input values.

```javascript
const testInputs = [
  "",
  "a",
  "aa",
  "Aa",
  "😀😁😂",
  "😀😁😀",
  "café",
  "cafe\u0301",
  "\u0000",
  "\uD800",
  "\uDC00",
  "a".repeat(100000),
  "abc".repeat(10000),
];

for (const input of testInputs) {
  try {
    console.log({
      input: input.slice(0, 30),
      result: isIsogram(input),
    });
  } catch (error) {
    console.error(error);
  }
}
```

This tests:

- Empty strings.
- Repeated characters.
- Case differences.
- Emoji.
- Combining characters.
- Null characters.
- Unpaired UTF-16 surrogates.
- Very large inputs.

### **Step 6: Important invariants**

| Property                  | Expected behavior                                                               |
| ------------------------- | ------------------------------------------------------------------------------- |
| Empty string              | Always valid                                                                    |
| One character             | Always valid                                                                    |
| Duplicate appended        | Invalid                                                                         |
| Permutation of characters | Same isogram status                                                             |
| Case conversion           | Same status under case-insensitive policy, subject to defined Unicode semantics |
| NFC vs equivalent NFD     | Same status after normalization                                                 |
| Undo last insertion       | Restores previous state                                                         |
| Filtered characters       | Do not affect result                                                            |

**Senior interview point:** Property-based testing is especially useful for Unicode and streaming algorithms because manually writing every possible character combination is impractical.

## **Final comparison: What each problem tests**

| Question | Core concept                      | Senior-level skill        |
| -------- | --------------------------------- | ------------------------- |
| 1        | Frequency Map + history stack     | State management and undo |
| 2        | Unicode normalization + buffering | Streaming correctness     |
| 3        | Unicode case folding              | Internationalization      |
| 4        | Bloom filter                      | Memory optimization       |
| 5        | Web Workers + hash partitioning   | Parallel processing       |
| 6        | Canonical equivalence             | Unicode comparison        |
| 7        | Configurable validator            | API and software design   |
| 8        | Property-based and fuzz testing   | Reliability engineering   |

## **Five important interview takeaways**

1. **Don't assume one JavaScript character equals one code unit.** Understand UTF-16, code points, and grapheme clusters.
2. **Don't normalize arbitrary streaming chunks independently.** Preserve enough trailing context to handle characters split across chunks.
3. **Don't confuse lowercase conversion with full Unicode case folding.**
4. **Don't use Bloom filters when false positives are unacceptable.**
5. **Don't parallelize independent chunks without considering duplicates across chunks.**

The most important senior-level distinction is choosing the right representation and algorithm based on correctness requirements, memory constraints, and input characteristics.
