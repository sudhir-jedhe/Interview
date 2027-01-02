Your two approaches are correct for finding the **index of the first non-repeating character**. However, there are a few important interview-level improvements and edge cases worth understanding.

## **1. Brute force approach**

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    let hasDuplicate = false;

    for (
      let compareIndex = charIndex + 1;
      compareIndex < inputText.length;
      compareIndex++
    ) {
      if (inputText[charIndex] === inputText[compareIndex]) {
        hasDuplicate = true;
        break;
      }
    }

    if (!hasDuplicate) {
      return charIndex;
    }
  }

  return null;
};

console.log(findFirstNonRepeatingCharIndex("abcdcaf")); // 1
```

**Issue with this approach:**

You only check characters after the current index.

Consider:

```javascript
inputText = "aabc";
```

At index `0`, `a` is compared with `b` and `c`, so the algorithm incorrectly considers it non-repeating.

**Correct brute force:**

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    let hasDuplicate = false;

    for (
      let compareIndex = 0;
      compareIndex < inputText.length;
      compareIndex++
    ) {
      if (
        charIndex !== compareIndex &&
        inputText[charIndex] === inputText[compareIndex]
      ) {
        hasDuplicate = true;
        break;
      }
    }

    if (!hasDuplicate) return charIndex;
  }

  return null;
};
```

- Time: O(N²)
- Space: O(1)

## **2. Hash Map approach (Recommended)**

Your second approach is correct.

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  const characterFrequency = {};

  // Step 1: Count character frequencies
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const currentChar = inputText[charIndex];
    characterFrequency[currentChar] =
      (characterFrequency[currentChar] || 0) + 1;
  }

  // Step 2: Find first character with frequency 1
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (characterFrequency[inputText[charIndex]] === 1) {
      return charIndex;
    }
  }

  return null;
};

console.log(findFirstNonRepeatingCharIndex("abcdcaf")); // 1
console.log(findFirstNonRepeatingCharIndex("abcdefghabcdefgh")); // null
console.log(findFirstNonRepeatingCharIndex("aabc")); // 2
```

**Complexity:**

- Time: O(N) — two iterations.
- Space: O(K) — K distinct characters.

If the input is restricted to lowercase English letters, K is at most 26, so auxiliary space is O(1).

## **3. Visual dry run**

Input:

```javascript
"abcdcaf";
```

**Step 1: Build frequency map**

| Character | Frequency |
| --------- | --------- |
| a         | 2         |
| b         | 1         |
| c         | 2         |
| d         | 1         |
| f         | 1         |

**Step 2: Find the first frequency of 1**

**Input characters**

Index 1 found

**a**

0

**b**

1

**c**

2

**d**

3

**c**

4

**a**

5

**f**

6

**b occurs only once. Return index 1.**

## **4. Alternative: Using Map**

For general JavaScript strings, I prefer `Map` over a plain object because it avoids special object-property keys.

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  const characterFrequency = new Map();

  for (const currentChar of inputText) {
    characterFrequency.set(
      currentChar,
      (characterFrequency.get(currentChar) || 0) + 1
    );
  }

  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (characterFrequency.get(inputText[charIndex]) === 1) {
      return charIndex;
    }
  }

  return null;
};
```

Note: This returns UTF-16 string indices, consistent with the original problem's indexing convention.

## **5. Senior interview follow-up questions**

Try answering these:

1. Why do we need two iterations in the Hash Map approach?
2. Can we solve this using a fixed-size array of 26 elements?
3. What is the difference between O(1) space and O(N) space here?
4. Can we solve this in a single pass?
5. How would you handle uppercase, lowercase, spaces and special characters?
6. What changes if the input contains Unicode characters such as emojis?
7. Why is checking only `compareIndex = charIndex + 1` incorrect?

**Important interview takeaway:** The frequency-map approach is the optimal general solution for this problem: O(N) time and O(K) auxiliary space.

Let's go through all 7 questions from a senior JavaScript interview perspective, with examples and implementation.

## **1. Why do we need two iterations in the Hash Map approach?**

Because we need two pieces of information:

1. Count how many times each character occurs.
2. Find the first character whose frequency is exactly 1.

Consider:

```javascript
const inputText = "abcdcaf";
```

**First iteration: Build frequency map**

```javascript
{
  a: 2,
  b: 1,
  c: 2,
  d: 1,
  f: 1
}
```

**Second iteration: Find the first unique character**

- `a` → frequency 2 → skip.
- `b` → frequency 1 → return index 1.

Why can't we immediately return a character with frequency 1 during the first iteration?

Because its frequency might increase later.

Example:

```javascript
const inputText = "abac";
```

When we first encounter `b`, it occurs once. But we haven't finished scanning the string, and we don't yet know whether it appears again.

**Interview takeaway:** We need the complete frequency information before determining which character is the first non-repeating character.

## **2. Can we solve this using a fixed-size array of 26 elements?**

Yes! This is a good alternative when the input contains only lowercase English letters (`a-z`).

Instead of a Hash Map, use an array of 26 elements.

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  const letterFrequencies = new Array(26).fill(0);

  // Step 1: Count frequency
  for (const currentChar of inputText) {
    const alphabetIndex = currentChar.charCodeAt(0) - 97;
    letterFrequencies[alphabetIndex]++;
  }

  // Step 2: Find first unique character
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const alphabetIndex = inputText.charCodeAt(charIndex) - 97;

    if (letterFrequencies[alphabetIndex] === 1) {
      return charIndex;
    }
  }

  return null;
};

console.log(findFirstNonRepeatingCharIndex("abcdcaf")); // 1
```

**How does character indexing work?**

| Character | ASCII code | Array index |
| --------- | ---------- | ----------- |
| a         | 97         | 0           |
| b         | 98         | 1           |
| c         | 99         | 2           |
| d         | 100        | 3           |
| z         | 122        | 25          |

Complexity:

- Time: O(N)
- Space: O(26) = O(1)

Important: This implementation assumes lowercase English letters. It will need validation or normalization for other characters.

## **3. Difference between O(1) space and O(N) space?**

Let's understand with examples.

**O(1) space**

```javascript
const letterFrequencies = new Array(26).fill(0);
```

Regardless of whether the input contains 10 or 10,000 characters, the frequency array always has 26 elements.

Constant space

**O(N) space**

```javascript
const characterFrequency = new Map();

for (const currentChar of inputText) {
  characterFrequency.set(
    currentChar,
    (characterFrequency.get(currentChar) || 0) + 1
  );
}
```

If the input has N distinct characters, the Map can contain N entries.

Linear space in the worst case

| Input             | Fixed array | Hash Map             |
| ----------------- | ----------- | -------------------- |
| 10 characters     | 26 slots    | Up to 10 entries     |
| 100 characters    | 26 slots    | Up to 100 entries    |
| 10,000 characters | 26 slots    | Up to 10,000 entries |

One important distinction:

- O(K) means space depends on the number of distinct characters.
- O(N) is the worst case when every character is distinct.
- O(1) applies when the character alphabet has a fixed upper bound.

## **4. Can we solve this in a single pass?**

Yes, but there is an important trade-off.

We can maintain:

- A frequency Map.
- A queue containing candidate non-repeating characters.

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  const characterFrequency = new Map();
  const candidateQueue = [];

  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const currentChar = inputText[charIndex];

    characterFrequency.set(
      currentChar,
      (characterFrequency.get(currentChar) || 0) + 1
    );

    if (characterFrequency.get(currentChar) === 1) {
      candidateQueue.push(charIndex);
    }

    // Remove repeating characters from the front
    while (
      candidateQueue.length > 0 &&
      characterFrequency.get(inputText[candidateQueue[0]]) > 1
    ) {
      candidateQueue.shift();
    }
  }

  return candidateQueue.length > 0 ? candidateQueue[0] : null;
};

console.log(findFirstNonRepeatingCharIndex("abcdcaf")); // 1
```

**How does it work?**

Input: `"aabc"`

| Step | Character | Queue (candidate indices) | First unique |
| ---- | --------- | ------------------------- | ------------ |
| 1    | a         | [0]                       | 0            |
| 2    | a         | []                        | None         |
| 3    | b         | [2]                       | 2            |
| 4    | c         | [2, 3]                    | 2            |

Output: `2`.

The queue preserves insertion order, and repeating characters are removed from the front.

Complexity:

- Time: O(N) amortized, but use a queue with an efficient head pointer rather than `shift()` for guaranteed O(N).
- Space: O(K) candidate entries and frequency storage, bounded by O(N).

**Important:** Single pass doesn't necessarily mean less space or better performance.

## **5. How would you handle uppercase, lowercase, spaces and special characters?**

First, clarify the requirements.

Should `A` and `a` be considered the same character?

Should spaces count as characters?

For a case-insensitive comparison where spaces and special characters are included:

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  const characterFrequency = new Map();

  // Count normalized characters
  for (const currentChar of inputText) {
    const normalizedChar = currentChar.toLowerCase();

    characterFrequency.set(
      normalizedChar,
      (characterFrequency.get(normalizedChar) || 0) + 1
    );
  }

  // Find first unique character
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const normalizedChar = inputText[charIndex].toLowerCase();

    if (characterFrequency.get(normalizedChar) === 1) {
      return charIndex;
    }
  }

  return null;
};

console.log(findFirstNonRepeatingCharIndex("aAbBc")); // 4
```

Here:

- `a` and `A` are considered identical.
- Spaces are counted.
- Special characters are counted.
- The returned index refers to the original string.

If spaces should be ignored, skip whitespace during both counting and candidate selection.

## **6. What changes if the input contains Unicode characters such as emojis?**

This is an important JavaScript interview question.

JavaScript strings use UTF-16 encoding.

Consider:

```javascript
const inputText = "😀a😀b";
```

An emoji such as `😀` occupies two UTF-16 code units.

Therefore:

```javascript
console.log(inputText.length); // 6
```

But the string contains only four Unicode code points:

```javascript
console.log([...inputText].length); // 4
```

Using `inputText[charIndex]` can split an emoji into separate surrogate code units.

**Solution: Use&#x20;**`Array.from()`

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  const codePoints = Array.from(inputText);
  const characterFrequency = new Map();

  for (const codePoint of codePoints) {
    characterFrequency.set(
      codePoint,
      (characterFrequency.get(codePoint) || 0) + 1
    );
  }

  for (let codePointIndex = 0; codePointIndex < codePoints.length; codePointIndex++) {
    if (characterFrequency.get(codePoints[codePointIndex]) === 1) {
      return codePointIndex;
    }
  }

  return null;
};

console.log(findFirstNonRepeatingCharIndex("😀a😀b")); // 1
```

Here the result is index `1` in the Unicode code-point array.

**What about grapheme clusters?**

Some visually single characters consist of multiple Unicode code points.

For example, certain emoji sequences combine multiple code points using zero-width joiners.

If the requirement is to treat each user-perceived character as one unit, use `Intl.Segmenter`:

```javascript
const findFirstNonRepeatingCharIndex = (inputText) => {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  const graphemes = [...segmenter.segment(inputText)].map(
    (segmentEntry) => segmentEntry.segment
  );

  const characterFrequency = new Map();

  for (const grapheme of graphemes) {
    characterFrequency.set(
      grapheme,
      (characterFrequency.get(grapheme) || 0) + 1
    );
  }

  for (let graphemeIndex = 0; graphemeIndex < graphemes.length; graphemeIndex++) {
    if (characterFrequency.get(graphemes[graphemeIndex]) === 1) {
      return graphemeIndex;
    }
  }

  return null;
};
```

Now the returned index represents the grapheme's position, not its UTF-16 string offset.

## **7. Why is checking only&#x20;**`compareIndex = charIndex + 1`**&#x20;incorrect?**

Because you are checking only the characters that appear after the current character.

You are not checking whether the character appeared before it.

Consider:

```javascript
const inputText = "aabc";
```

Your original logic:

```javascript
for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
  let hasDuplicate = false;

  for (
    let compareIndex = charIndex + 1;
    compareIndex < inputText.length;
    compareIndex++
  ) {
    if (inputText[charIndex] === inputText[compareIndex]) {
      hasDuplicate = true;
      break;
    }
  }

  if (!hasDuplicate) return charIndex;
}
```

At `charIndex = 0`:

- Current character = `a`.
- Checks index 1 onwards.
- Finds another `a` at index 1.

So far, correct.

But consider:

```javascript
const inputText = "baac";
```

At `charIndex = 0`:

- Current character = `b`.
- No matching character after index 0.
- Returns index 0.

Correct.

The actual failure case is when a character has already appeared before its current occurrence.

For example:

```javascript
const inputText = "aab";
```

At `charIndex = 1`:

- Current character = `a`.
- Checks only index 2.
- Does not find another `a`.
- Incorrectly returns index 1.

The correct implementation checks the entire string:

```javascript
for (
  let compareIndex = 0;
  compareIndex < inputText.length;
  compareIndex++
) {
  if (
    charIndex !== compareIndex &&
    inputText[charIndex] === inputText[compareIndex]
  ) {
    hasDuplicate = true;
    break;
  }
}
```

## **Final interview revision**

| Approach         | Time           | Auxiliary space | Recommendation      |
| ---------------- | -------------- | --------------- | ------------------- |
| Nested loops     | O(N²)          | O(1)            | Brute force         |
| Hash Map         | O(N)           | O(K)            | Recommended         |
| Fixed array (26) | O(N)           | O(1)            | Restricted alphabet |
| Map + Queue      | O(N) amortized | O(N)            | Streaming scenarios |

## **Test yourself: Senior interview challenges**

Try implementing these without looking at the solutions.

**5 coding challenges**

5/5 hints opened

**1. Find the first non-repeating character in a stream of characters.**

Hide hint

Maintain frequency and an ordered queue.

**2. Find the first repeating character instead of the first non-repeating character.**

Hide hint

Think about when a frequency first becomes 2.

**3. Return the character instead of its index.**

Hide hint

Change the return value in the second iteration.

**4. Find the first non-repeating character after every incoming character.**

Hide hint

Think about a streaming queue with a head pointer.

**5. Handle Unicode grapheme clusters and return the original UTF-16 index.**

Hide hint

Combine Intl.Segmenter with original segment indices.

**My recommendation:** Master the Hash Map solution first, then the fixed-size array and Map + Queue approaches. These three cover most variations of this interview problem.
