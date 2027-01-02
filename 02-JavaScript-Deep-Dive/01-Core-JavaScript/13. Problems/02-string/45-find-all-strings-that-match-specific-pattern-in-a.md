# **Find all strings that match a specific pattern in a dictionary**

This problem checks whether two strings have the **same character-mapping structure**, not whether they contain the same characters.

This is commonly known as the **Isomorphic Strings** problem.

## **1. Understand the pattern**

Two strings match when:

1. Each character in the first string maps to exactly one character in the second.
2. Two different characters cannot map to the same character.
3. The mapping must remain consistent throughout the string.
4. Both strings must have the same length.

### **Examples**

| Pattern | Word  | Encoded pattern | Match? |
| ------- | ----- | --------------- | ------ |
| `aaa`   | `sss` | `000`           | Yes    |
| `aaa`   | `mmm` | `000`           | Yes    |
| `aaa`   | `abc` | `012`           | No     |
| `mno`   | `123` | `012`           | Yes    |
| `mno`   | `456` | `012`           | Yes    |
| `mno`   | `112` | `001`           | No     |

## **2. Understand your&#x20;**`encodeString()`**&#x20;approach**

Your implementation assigns a unique number to each new character.

```javascript
function encodeString(inputString) {
  const characterMap = new Map();
  let encodedString = "";
  let uniqueCharacterIndex = 0;

  for (const character of inputString) {
    if (!characterMap.has(character)) {
      characterMap.set(character, uniqueCharacterIndex++);
    }

    encodedString += characterMap.get(character);
  }

  return encodedString;
}
```

### **Dry run:&#x20;**`"rss"`

Input string: r s s

| Character | Map          | Encoded result |
| --------- | ------------ | -------------- |
| `r`       | r → 0        | `0`            |
| `s`       | r → 0, s → 1 | `01`           |
| `s`       | r → 0, s → 1 | `011`          |

Result:

```javascript
encodeString("rss"); // "011"
encodeString("122"); // "011"
encodeString("123"); // "012"
encodeString("155"); // "011"
```

Therefore, for pattern `"rss"`:

```javascript
["123", "122", "155", "177"];
```

Matching words are:

```javascript
["122", "155", "177"];
```

Your encoding approach is correct for this problem.

## **3. Recommended approach: Two-way character mapping**

Instead of encoding strings, we can directly maintain two maps:

- `forwardMap`: Pattern character → Word character.
- `reverseMap`: Word character → Pattern character.

Why two maps?

Consider:

```javascript
pattern = "ab";
word = "xx";
```

A single map could allow both `a` and `b` to map to `x`, but this is not a valid one-to-one mapping.

### **Implementation**

```javascript
const isPatternMatching = (word, pattern) => {
  const wordCharacters = Array.from(word);
  const patternCharacters = Array.from(pattern);

  if (wordCharacters.length !== patternCharacters.length) {
    return false;
  }

  const forwardMap = new Map();
  const reverseMap = new Map();

  for (let index = 0; index < patternCharacters.length; index++) {
    const patternCharacter = patternCharacters[index];
    const wordCharacter = wordCharacters[index];

    if (
      forwardMap.has(patternCharacter) &&
      forwardMap.get(patternCharacter) !== wordCharacter
    ) {
      return false;
    }

    if (
      reverseMap.has(wordCharacter) &&
      reverseMap.get(wordCharacter) !== patternCharacter
    ) {
      return false;
    }

    forwardMap.set(patternCharacter, wordCharacter);
    reverseMap.set(wordCharacter, patternCharacter);
  }

  return true;
};

const findMatchingWords = (wordList, pattern) => {
  return wordList.filter((word) => isPatternMatching(word, pattern));
};
```

### **Usage**

```javascript
console.log(findMatchingWords(["sss", "mmm", "tyu", "abc"], "aaa"));

// ["sss", "mmm"]

console.log(findMatchingWords(["123", "112", "456", "133"], "mno"));

// ["123", "456"]

console.log(findMatchingWords(["123", "122", "155", "177"], "rss"));

// ["122", "155", "177"]
```

## **4. Dry run**

Input:

```javascript
pattern = "rss";
word = "122";
```

Character-by-character mapping

| Index | Pattern | Word | Forward mapping | Reverse mapping |
| ----- | ------- | ---- | --------------- | --------------- |
| 0     | r       | 1    | r → 1           | 1 → r           |
| 1     | s       | 2    | s → 2           | 2 → s           |
| 2     | s       | 2    | Already mapped  | Already mapped  |

Match

&#x20;Both mappings remain consistent.

Now consider:

```javascript
pattern = "rss";
word = "123";
```

At index 2:

- `s` is already mapped to `2`.
- Current word character is `3`.
- Mapping conflicts.

No match

## **5. Alternative: Improve your encoding approach**

Your original encoding solution is also useful. One improvement is to return an array of numeric identifiers rather than concatenating numbers into a string.

```javascript
const encodeString = (inputString) => {
  const characterMap = new Map();
  const encodedCharacters = [];
  let nextIdentifier = 0;

  for (const character of inputString) {
    if (!characterMap.has(character)) {
      characterMap.set(character, nextIdentifier++);
    }

    encodedCharacters.push(characterMap.get(character));
  }

  return encodedCharacters.join(",");
};

const findMatchingWords = (wordList, pattern) => {
  const patternSignature = encodeString(pattern);

  return wordList.filter((word) => encodeString(word) === patternSignature);
};
```

This avoids ambiguity when numeric identifiers have multiple digits.

## **6. Complexity analysis**

Let:

- `N` = number of words.
- `L` = average word length.

| Approach          | Time complexity | Auxiliary space     |
| ----------------- | --------------- | ------------------- |
| Two-way mapping   | O(N × L)        | O(L) per comparison |
| Encoding approach | O(N × L)        | O(L) per encoding   |

Both approaches are efficient.

## **7. Senior-level interview follow-up questions**

1. Find matching words without using `Map` or `Set`.
2. Handle Unicode characters, including emojis and combined characters.
3. Match patterns case-insensitively.
4. Find matching patterns for a dictionary containing millions of words.
5. Precompute pattern signatures to support multiple pattern searches efficiently.
6. Find all words matching the same pattern and group them together.

**Interview recommendation:** Learn both approaches. The encoding technique is concise and useful for grouping words by pattern, while the two-way mapping approach makes the one-to-one mapping rules explicit and is easier to explain during an interview.

# **Advanced variations: Find strings matching a specific pattern**

We'll build on the isomorphic-string problem and solve all six variations.

## **1. Find matching words without using&#x20;**`Map`**&#x20;or&#x20;**`Set`

Use two ordinary objects to maintain forward and reverse mappings.

```javascript
const isPatternMatching = (word, pattern) => {
  if (word.length !== pattern.length) {
    return false;
  }

  const forwardMapping = Object.create(null);
  const reverseMapping = Object.create(null);

  for (let index = 0; index < pattern.length; index++) {
    const patternCharacter = pattern[index];
    const wordCharacter = word[index];

    if (
      forwardMapping[patternCharacter] !== undefined &&
      forwardMapping[patternCharacter] !== wordCharacter
    ) {
      return false;
    }

    if (
      reverseMapping[wordCharacter] !== undefined &&
      reverseMapping[wordCharacter] !== patternCharacter
    ) {
      return false;
    }

    forwardMapping[patternCharacter] = wordCharacter;
    reverseMapping[wordCharacter] = patternCharacter;
  }

  return true;
};

const findMatchingWords = (wordList, pattern) => {
  return wordList.filter((word) => isPatternMatching(word, pattern));
};
```

Example:

```javascript
console.log(findMatchingWords(["sss", "mmm", "abc", "tyu"], "aaa"));

// ["sss", "mmm"]
```

**Why&#x20;**`Object.create(null)`**?**

It creates an object without an inherited prototype, avoiding special property-name issues such as `constructor` and `__proto__`.

Complexity:

- Time: O(N × L)
- Auxiliary space: O(L) per comparison.

Note: This implementation uses UTF-16 indexing. We'll improve Unicode handling in variation 2.

## **2. Handle Unicode characters, emojis, and combined characters**

JavaScript strings use UTF-16 encoding.

Consider:

```javascript
const text = "😀";

console.log(text.length); // 2
console.log([...text].length); // 1
```

`[...text]` handles Unicode code points, but some visible characters contain multiple code points.

For example:

```javascript
const text = "👨‍👩‍👧‍👦";

console.log([...text].length); // Multiple code points
```

The entire family emoji is one visible grapheme cluster.

### **Solution:&#x20;**`Intl.Segmenter`

```javascript
const segmentIntoCharacters = (inputText) => {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  return Array.from(segmenter.segment(inputText), (item) => item.segment);
};
```

Now update our matching function:

```javascript
const isPatternMatchingUnicode = (word, pattern) => {
  const wordCharacters = segmentIntoCharacters(word);
  const patternCharacters = segmentIntoCharacters(pattern);

  if (wordCharacters.length !== patternCharacters.length) {
    return false;
  }

  const forwardMapping = new Map();
  const reverseMapping = new Map();

  for (let index = 0; index < patternCharacters.length; index++) {
    const patternCharacter = patternCharacters[index];
    const wordCharacter = wordCharacters[index];

    if (
      forwardMapping.has(patternCharacter) &&
      forwardMapping.get(patternCharacter) !== wordCharacter
    ) {
      return false;
    }

    if (
      reverseMapping.has(wordCharacter) &&
      reverseMapping.get(wordCharacter) !== patternCharacter
    ) {
      return false;
    }

    forwardMapping.set(patternCharacter, wordCharacter);
    reverseMapping.set(wordCharacter, patternCharacter);
  }

  return true;
};
```

Example:

```javascript
console.log(isPatternMatchingUnicode("😀😀", "😂😂")); // true

console.log(isPatternMatchingUnicode("😀😂", "😂😂")); // false

console.log(isPatternMatchingUnicode("👨‍👩‍👧‍👦😀", "😂😂")); // true
```

The last example has two grapheme clusters on each side.

**Interview point:** Use `Intl.Segmenter` when the requirement is based on user-perceived characters, not UTF-16 code units or Unicode code points.

## **3. Match patterns case-insensitively**

Here, uppercase and lowercase characters should be treated as equivalent.

For example:

```javascript
pattern = "AaB";
word = "xXy";
```

Both have the same pattern because `A` and `a` represent the same character.

### **Implementation**

```javascript
const isPatternMatchingCaseInsensitive = (word, pattern) => {
  const wordCharacters = Array.from(word.normalize("NFC").toLowerCase());

  const patternCharacters = Array.from(pattern.normalize("NFC").toLowerCase());

  if (wordCharacters.length !== patternCharacters.length) {
    return false;
  }

  const forwardMapping = new Map();
  const reverseMapping = new Map();

  for (let index = 0; index < patternCharacters.length; index++) {
    const patternCharacter = patternCharacters[index];
    const wordCharacter = wordCharacters[index];

    if (
      forwardMapping.has(patternCharacter) &&
      forwardMapping.get(patternCharacter) !== wordCharacter
    ) {
      return false;
    }

    if (
      reverseMapping.has(wordCharacter) &&
      reverseMapping.get(wordCharacter) !== patternCharacter
    ) {
      return false;
    }

    forwardMapping.set(patternCharacter, wordCharacter);
    reverseMapping.set(wordCharacter, patternCharacter);
  }

  return true;
};
```

### **Test cases**

```javascript
console.log(isPatternMatchingCaseInsensitive("xXy", "AaB")); // true

console.log(isPatternMatchingCaseInsensitive("ABC", "aaa")); // false

console.log(isPatternMatchingCaseInsensitive("Hello", "Apple")); // false

console.log(isPatternMatchingCaseInsensitive("AaA", "XxX")); // true
```

**Important Unicode consideration:**

`toLowerCase()` is not a complete Unicode case-folding implementation. Some languages have special casing rules, and lowercasing can change the number of code points.

For production multilingual applications, define the normalization and case-folding rules explicitly. The above is a practical basic case-insensitive implementation, not a universal linguistic comparison algorithm.

## **4. Find matching patterns for a dictionary containing millions of words**

For millions of words, repeatedly comparing every word against a pattern is expensive.

Instead, use a **pattern signature index**.

### **Main idea**

Generate a signature for every word.

Words with identical signatures belong to the same pattern group.

Example:

| Word  | Signature |
| ----- | --------- |
| `abc` | `0,1,2`   |
| `xyz` | `0,1,2`   |
| `foo` | `0,1,2`   |
| `egg` | `0,1,1`   |
| `add` | `0,1,1`   |
| `abb` | `0,1,1`   |

### **Implementation**

```javascript
const getPatternSignature = (inputString) => {
  const characterIndexes = new Map();
  const signature = [];

  let nextIndex = 0;

  for (const character of inputString) {
    if (!characterIndexes.has(character)) {
      characterIndexes.set(character, nextIndex++);
    }

    signature.push(characterIndexes.get(character));
  }

  return JSON.stringify(signature);
};

const buildPatternIndex = (dictionary) => {
  const patternIndex = new Map();

  for (const word of dictionary) {
    const signature = getPatternSignature(word);

    if (!patternIndex.has(signature)) {
      patternIndex.set(signature, []);
    }

    patternIndex.get(signature).push(word);
  }

  return patternIndex;
};

const findWordsUsingIndex = (patternIndex, pattern) => {
  const signature = getPatternSignature(pattern);

  return patternIndex.get(signature) ?? [];
};
```

### **Usage**

```javascript
const dictionary = ["abc", "xyz", "foo", "egg", "add", "abb", "hello", "world"];

const patternIndex = buildPatternIndex(dictionary);

console.log(findWordsUsingIndex(patternIndex, "mno"));
// ["abc", "xyz", "foo"]

console.log(findWordsUsingIndex(patternIndex, "rss"));
// ["egg", "add", "abb"]
```

### **Architecture**

**Dictionary: millions of words**

**Generate pattern signatures**

**Build Hash Index**

**0,1,2**

abc, xyz, foo

**0,1,1**

egg, add, abb

### **Complexity**

Let:

- N = number of dictionary words.
- L = average word length.

| Operation          | Complexity       |
| ------------------ | ---------------- |
| Build index        | O(N × L) average |
| Search by pattern  | O(L + K)         |
| Additional storage | O(N × L)         |

K is the number of matching words returned.

For millions of words, consider:

- Building the index once instead of per request.
- Persisting signatures in a database.
- Using database indexes on the signature column.
- Partitioning the index by word length.
- Caching frequently requested signatures.
- Streaming dictionary loading if memory is limited.

## **5. Precompute pattern signatures to support multiple pattern searches efficiently**

This is a refinement of variation 4.

Suppose the application receives thousands of pattern-search requests.

We should not regenerate the signature for every dictionary word on each request.

### **Implementation**

```javascript
const createDictionarySearch = (dictionary) => {
  const signatureIndex = new Map();

  // Precompute signatures once.
  for (const word of dictionary) {
    const signature = getPatternSignature(word);

    const matchingWords = signatureIndex.get(signature) ?? [];

    matchingWords.push(word);

    signatureIndex.set(signature, matchingWords);
  }

  // Return a reusable search function.
  const search = (pattern) => {
    const patternSignature = getPatternSignature(pattern);

    return signatureIndex.get(patternSignature) ?? [];
  };

  return {
    search,
    totalPatterns: signatureIndex.size,
  };
};
```

### **Usage**

```javascript
const dictionary = [
  "abc",
  "xyz",
  "foo",
  "egg",
  "add",
  "abb",
  "paper",
  "title",
  "apple",
];

const dictionarySearch = createDictionarySearch(dictionary);

console.log(dictionarySearch.search("mno"));
// ["abc", "xyz", "foo"]

console.log(dictionarySearch.search("rss"));
// ["egg", "add", "abb"]

console.log(dictionarySearch.search("abcde"));
// ["paper", "title"]
```

### **Why is this efficient?**

Without precomputation:

```plaintext
Search 1 → Scan all words
Search 2 → Scan all words
Search 3 → Scan all words
Search 4 → Scan all words
```

With precomputation:

```plaintext
Build index once

Search 1 → Generate signature → Lookup
Search 2 → Generate signature → Lookup
Search 3 → Generate signature → Lookup
Search 4 → Generate signature → Lookup
```

### **Senior-level improvement: Database index**

For a large persistent dictionary, store:

```sql
CREATE TABLE dictionary_words (
    id BIGINT PRIMARY KEY,
    word VARCHAR(255) NOT NULL,
    pattern_signature VARCHAR(1000) NOT NULL
);

CREATE INDEX idx_pattern_signature
ON dictionary_words(pattern_signature);
```

Then query:

```sql
SELECT word
FROM dictionary_words
WHERE pattern_signature = ?;
```

In a real database, use an appropriately sized signature column or a collision-resistant digest of a canonical signature, and consider a composite index with word length.

**Important:** If using a hash digest, verify the original signature when necessary to handle the theoretical possibility of hash collisions.

## **6. Find all words matching the same pattern and group them together**

Instead of searching for one pattern, group the entire dictionary by pattern signature.

This is useful for:

- Dictionary applications.
- Word games.
- Anagram-like grouping problems (although this is not anagram matching).
- Search engines.
- Pattern-based autocomplete.

### **Implementation**

```javascript
const groupWordsByPattern = (dictionary) => {
  const groupedWords = new Map();

  for (const word of dictionary) {
    const signature = getPatternSignature(word);

    if (!groupedWords.has(signature)) {
      groupedWords.set(signature, []);
    }

    groupedWords.get(signature).push(word);
  }

  return Object.fromEntries(groupedWords);
};
```

### **Usage**

```javascript
const dictionary = [
  "abc",
  "xyz",
  "foo",
  "egg",
  "add",
  "abb",
  "paper",
  "title",
  "apple",
  "deed",
];

console.log(groupWordsByPattern(dictionary));
```

Expected grouping:

```javascript
{
  "[0,1,2]": [
    "abc",
    "xyz"
  ],

  "[0,1,1]": [
    "foo",
    "egg",
    "add",
    "abb"
  ],

  "[0,1,0,2,3]": [
    "deed"
  ],

  "[0,1,0,2,3]": [
    "paper",
    "title"
  ]
}
```

**Correction to the example above:** `paper` and `title` have signature `[0,1,0,2,3]`, but `deed` has `[0,1,1,2]`. The correct grouping is:

```javascript
{
  "[0,1,2]": ["abc", "xyz"],
  "[0,1,1]": ["foo", "egg", "add", "abb"],
  "[0,1,0,2,3]": ["paper", "title"],
  "[0,1,1,2]": ["deed"],
  "[0,1,2,3,4]": ["apple"]
}
```

Notice that `foo`, `egg`, `add`, and `abb` all have the same structure.

### **Complexity**

- Time: O(N × L) average.
- Space: O(N × L) for signatures and grouped words.

## **7. Bonus: Reusable Unicode-aware pattern grouping**

We can combine the Unicode handling from variation 2 with signature-based indexing.

```javascript
const getUnicodePatternSignature = (inputString) => {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  const characters = Array.from(
    segmenter.segment(inputString),
    ({ segment }) => segment,
  );

  const characterIndexes = new Map();
  const signature = [];

  let nextIndex = 0;

  for (const character of characters) {
    if (!characterIndexes.has(character)) {
      characterIndexes.set(character, nextIndex++);
    }

    signature.push(characterIndexes.get(character));
  }

  return JSON.stringify(signature);
};

const groupUnicodeWordsByPattern = (dictionary) => {
  const groups = new Map();

  for (const word of dictionary) {
    const signature = getUnicodePatternSignature(word);

    if (!groups.has(signature)) {
      groups.set(signature, []);
    }

    groups.get(signature).push(word);
  }

  return groups;
};
```

Example:

```javascript
const words = ["😀😀", "😂😂", "😀😂", "👨‍👩‍👧‍👦😀", "abc", "xyz"];

console.log([...groupUnicodeWordsByPattern(words).values()]);
```

## **Final interview revision**

| Variation               | Main technique         |
| ----------------------- | ---------------------- |
| 1. Without Map or Set   | Two-way object mapping |
| 2. Unicode and emojis   | `Intl.Segmenter`       |
| 3. Case-insensitive     | Normalize + lowercase  |
| 4. Millions of words    | Signature indexing     |
| 5. Multiple searches    | Precomputed hash index |
| 6. Group matching words | HashMap grouping       |

### **Important concepts to remember**

1. **Isomorphic strings:** One-to-one character mapping.
2. **Two-way mapping:** Prevents multiple source characters mapping to the same target.
3. **Canonical signature:** Represents the structure of a string independently of its actual characters.
4. **Precomputation:** Moves repeated work to an initialization phase.
5. **Hash indexing:** Makes repeated searches much faster.
6. **Unicode graphemes:** Treats visually combined characters as one unit.

**Senior interview challenge:** Design a dictionary search service that handles 10 million words, supports Unicode, case-insensitive searches, and allows thousands of concurrent pattern queries. Explain how you would build, persist, update, and cache its signature index.
