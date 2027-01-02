# **First Non-Repeating Character in a String**

Your implementation is correct for the provided examples. You are using a **two-pass frequency-counting approach** with an object to identify the first character that appears exactly once.

Let's understand the implementation, complexity, alternative approaches, and important interview edge cases.

## **1. Problem statement**

Given a string, find the first character that appears exactly once.

If no character appears exactly once, return `null`.

### **Input and output**

| Input       | Output | Explanation             |
| ----------- | ------ | ----------------------- |
| `"hello"`   | `"h"`  | h appears once          |
| `"dad"`     | `"a"`  | a appears once          |
| `"racecar"` | `null` | Every character repeats |
| `"aabbcc"`  | `null` | Every character repeats |
| `""`        | `null` | Empty string            |

## **2. Your implementation**

```javascript
export const findFirstNonRepeatingCharacter = (inputText) => {
  const characterCounts = {};

  // First pass: Count character frequency
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const currentChar = inputText[charIndex];

    if (characterCounts[currentChar] === undefined) {
      characterCounts[currentChar] = 1;
    } else {
      characterCounts[currentChar]++;
    }
  }

  // Second pass: Find first non-repeating character
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const currentChar = inputText[charIndex];

    if (characterCounts[currentChar] === 1) {
      return currentChar;
    }
  }

  return null;
};
```

### **Step-by-step explanation**

Consider:

```javascript
findFirstNonRepeatingCharacter("hello");
```

**Step 1: Count character frequencies**

First iteration:

INPUT STRING: HELLO

| Index | Character | Frequency |
| ----- | --------- | --------- |
| 0     | h         | 1         |
| 1     | e         | 1         |
| 2     | l         | 1         |
| 3     | l         | 2         |
| 4     | o         | 1         |

Final frequency object:

```javascript
{
  h: 1,
  e: 1,
  l: 2,
  o: 1
}
```

**Step 2: Find the first character with frequency 1**

| Index | Character | Frequency | Result   |
| ----- | --------- | --------- | -------- |
| 0     | h         | 1         | Return h |

Output:

```javascript
"h";
```

### **Complexity analysis**

| Complexity | Value | Reason                     |
| ---------- | ----- | -------------------------- |
| Time       | O(n)  | Two traversals             |
| Space      | O(k)  | Stores distinct characters |

Here:

- `n` = string length.
- `k` = number of distinct characters.

For a fixed-size alphabet, auxiliary space is O(1).

## **3. Alternative approach 1: Using&#x20;**`Map`

This is a good alternative for interviews because `Map` avoids ordinary object-property key issues.

```javascript
function findFirstNonRepeatingCharacter(inputText) {
  const characterCounts = new Map();

  // First pass
  for (const currentChar of inputText) {
    characterCounts.set(currentChar, (characterCounts.get(currentChar) || 0) + 1);
  }

  // Second pass
  for (const currentChar of inputText) {
    if (characterCounts.get(currentChar) === 1) {
      return currentChar;
    }
  }

  return null;
}

console.log(findFirstNonRepeatingCharacter("hello")); // h
console.log(findFirstNonRepeatingCharacter("dad")); // a
console.log(findFirstNonRepeatingCharacter("racecar")); // null
```

**Why use Map?**

- Supports arbitrary string keys.
- Does not have inherited object-property collisions.
- Preserves insertion order.
- Provides convenient `get()` and `set()` methods.

Complexity: O(n) time and O(k) space.

## **4. Alternative approach 2: Using&#x20;**`indexOf()`**&#x20;and&#x20;**`lastIndexOf()`

A shorter implementation:

```javascript
function findFirstNonRepeatingCharacter(inputText) {
  for (const currentChar of inputText) {
    if (inputText.indexOf(currentChar) === inputText.lastIndexOf(currentChar)) {
      return currentChar;
    }
  }

  return null;
}
```

### **Explanation**

```javascript
const inputText = "hello";

console.log(inputText.indexOf("h")); // 0
console.log(inputText.lastIndexOf("h")); // 0

console.log(inputText.indexOf("l")); // 2
console.log(inputText.lastIndexOf("l")); // 3
```

If the first and last positions are equal, the character appears only once.

**Complexity:**

- Time: O(n²) in the worst case.
- Space: O(1).

This is concise but less efficient for large strings.

## **5. Alternative approach 3: Using&#x20;**`filter()`

```javascript
function findFirstNonRepeatingCharacter(inputText) {
  const nonRepeatingChars = [...inputText].filter(
    (currentChar) => inputText.indexOf(currentChar) === inputText.lastIndexOf(currentChar),
  );

  return nonRepeatingChars[0] ?? null;
}
```

Example:

```javascript
console.log(findFirstNonRepeatingCharacter("hello")); // h
console.log(findFirstNonRepeatingCharacter("dad")); // a
console.log(findFirstNonRepeatingCharacter("aabb")); // null
```

Complexity:

- Time: O(n²).
- Space: O(n).

The filter approach creates an intermediate array, so it is not the most efficient solution.

## **6. Important interview edge cases**

### **Case 1: Empty string**

```javascript
console.log(findFirstNonRepeatingCharacter(""));
// null
```

Both loops execute zero times, so the function returns `null`.

### **Case 2: Single character**

```javascript
console.log(findFirstNonRepeatingCharacter("a"));
// "a"
```

Frequency is one.

### **Case 3: All characters repeated**

```javascript
console.log(findFirstNonRepeatingCharacter("aabbcc"));
// null
```

Every character has frequency greater than one.

### **Case 4: Spaces**

```javascript
console.log(findFirstNonRepeatingCharacter("a b a"));
// " "
```

A space is also a character and is counted.

### **Case 5: Case sensitivity**

```javascript
console.log(findFirstNonRepeatingCharacter("aAbB"));
// "a"
```

JavaScript treats uppercase and lowercase characters as different characters.

### **Case 6: Special characters**

```javascript
console.log(findFirstNonRepeatingCharacter("@@@##$"));
// "$"
```

Special characters are also counted.

## **7. Important issue with your object implementation**

Consider:

```javascript
const characterCounts = {};

console.log(characterCounts["constructor"]); // inherited function
console.log(characterCounts["toString"]); // inherited function
```

Your condition:

```javascript
if (characterCounts[currentChar] === undefined)
```

works for ordinary single-character inputs, but using an object as a frequency dictionary can introduce prototype-related issues with arbitrary keys.

A safer object-based implementation uses `Object.create(null)`:

```javascript
function findFirstNonRepeatingCharacter(inputText) {
  const characterCounts = Object.create(null);

  for (const currentChar of inputText) {
    characterCounts[currentChar] = (characterCounts[currentChar] ?? 0) + 1;
  }

  for (const currentChar of inputText) {
    if (characterCounts[currentChar] === 1) {
      return currentChar;
    }
  }

  return null;
}
```

This creates an object without a prototype.

**Interview recommendation:** Prefer `Map` for a general-purpose frequency dictionary, or `Object.create(null)` when you specifically want an object-based solution.

## **8. Advanced JavaScript: Unicode considerations**

Your implementation uses:

```javascript
inputText[charIndex];
```

JavaScript string indexing works with UTF-16 code units, not necessarily complete Unicode characters.

For example:

```javascript
const emojiText = "😀a😀b";

console.log(emojiText.length); // 6
```

The emoji occupies two UTF-16 code units.

Using `for...of` iterates Unicode code points:

```javascript
function findFirstNonRepeatingCharacter(inputText) {
  const characterCounts = new Map();

  for (const currentChar of inputText) {
    characterCounts.set(currentChar, (characterCounts.get(currentChar) ?? 0) + 1);
  }

  for (const currentChar of inputText) {
    if (characterCounts.get(currentChar) === 1) {
      return currentChar;
    }
  }

  return null;
}

console.log(findFirstNonRepeatingCharacter("😀a😀b")); // a
```

Note that even `for...of` does not group every user-perceived character into one unit. Some accented characters and combined emoji sequences contain multiple code points. For that, consider `Intl.Segmenter` with grapheme segmentation.

## **9. Comparison of approaches**

| Approach              | Time  | Space | Recommendation              |
| --------------------- | ----- | ----- | --------------------------- |
| Object frequency      | O(n)  | O(k)  | Good                        |
| Map frequency         | O(n)  | O(k)  | Best general-purpose choice |
| indexOf + lastIndexOf | O(n²) | O(1)  | Simple approach             |
| filter + indexOf      | O(n²) | O(n)  | Less efficient              |

## **10. Senior JavaScript interview follow-up questions**

Try these scenarios to understand the deeper concepts.

1. Why do we need two loops in the frequency-counting approach?
2. Can you solve this problem in one pass? What trade-offs would that introduce?
3. What is the difference between `Map` and a plain object for frequency counting?
4. Why can `Object.create(null)` be safer than `{}`?
5. How would you find the first non-repeating word instead of a character?
6. How would you handle case-insensitive input?
7. How would you handle Unicode characters and emoji correctly?
8. How would you find the first non-repeating character in a continuously arriving stream?
9. How would you optimize the solution when the input contains only lowercase English letters?
10. What happens if the string contains combining Unicode characters?

## **11. Practice challenge**

**Test your understanding**

0/4 answered

**1. What is the output?**

findFirstNonRepeatingCharacter('swiss')

s

w

i

null

**2. What is the output?**

findFirstNonRepeatingCharacter('aabbcdd')

a

b

c

null

**3. What is the output?**

findFirstNonRepeatingCharacter('AaBB')

A

a

B

null

**4. What is the output?**

findFirstNonRepeatingCharacter(' a ')

' '

'a'

null

undefined

Check answers

**My recommendation for interviews:** Master the two-pass `Map` solution first. It demonstrates frequency counting, insertion-independent lookup, traversal order, and efficient O(n) complexity.

Let's understand what this statement means using the `findFirstNonRepeatingCharacter()` problem.

## **1. Frequency counting**

Frequency counting means storing how many times each character appears.

```javascript
const inputText = "hello";
const characterCounts = new Map();

for (const currentChar of inputText) {
  characterCounts.set(currentChar, (characterCounts.get(currentChar) || 0) + 1);
}

console.log(characterCounts);
```

Output:

```plaintext
Map {
  'h' => 1,
  'e' => 1,
  'l' => 2,
  'o' => 1
}
```

Each character is stored as a key, and its occurrence count is stored as a value.

## **2. Insertion-independent lookup**

This means we can look up a character's frequency using its key without searching through the entire Map.

```javascript
characterCounts.get("h"); // 1
characterCounts.get("l"); // 2
```

Map provides efficient average-case lookup, insertion and deletion.

**Important:** Insertion-independent lookup doesn't mean insertion order is ignored. It means lookup doesn't require traversing all previously inserted entries.

## **3. Traversal order**

After counting frequencies, we traverse the original string again.

```javascript
for (const currentChar of inputText) {
  if (characterCounts.get(currentChar) === 1) {
    return currentChar;
  }
}
```

For `"hello"`:

**Original string**

**h**

Index 0

**e**

Index 1

**l**

Index 2

**l**

Index 3

**o**

Index 4

First match

`h` has frequency 1.

Return `"h"` immediately.

Even though `e` and `o` also occur once, `h` appears first in the original string.

## **4. Efficient O(n) complexity**

There are two loops:

```javascript
// First loop: O(n)
for (const currentChar of inputText) {
  characterCounts.set(currentChar, (characterCounts.get(currentChar) || 0) + 1);
}

// Second loop: O(n)
for (const currentChar of inputText) {
  if (characterCounts.get(currentChar) === 1) {
    return currentChar;
  }
}
```

Total:

\\[ O(n) + O(n) = O(2n) = O(n) \\]

O(1)

O(log n)

O(n)

O(n log n)

O(n²)

O(2ⁿ)

10203040506050100150200Input size nGrowth

\\(O(1):\\;\text{1},\quad O(\log_2 n):\\;\text{4}\\)

\\(O(n):\\;\text{16},\quad O(n\log_2 n):\\;\text{64}\\)

\\(O(n^2):\\;\text{256},\quad O(2^n):\\;\text{65,536}\\)

View

\\(\text{All curves}\\)\\(O(1)\\)\\(O(\log_2 n)\\)\\(O(n)\\)\\(O(n\log_2 n)\\)\\(O(n^2)\\)\\(O(2^n)\\)

\\(n\\)

48163264

Give feedback

### **Final optimized implementation**

```javascript
function findFirstNonRepeatingCharacter(inputText) {
  const characterCounts = new Map();

  // Count frequencies
  for (const currentChar of inputText) {
    characterCounts.set(currentChar, (characterCounts.get(currentChar) || 0) + 1);
  }

  // Find first non-repeating character
  for (const currentChar of inputText) {
    if (characterCounts.get(currentChar) === 1) {
      return currentChar;
    }
  }

  return null;
}
```

| Concept                   | What it demonstrates             |
| ------------------------- | -------------------------------- |
| Frequency counting        | Hash-based data storage          |
| Map lookup                | Efficient average-case access    |
| Original string traversal | Maintains first-occurrence order |
| Two-pass algorithm        | O(n) time                        |
| Map storage               | O(k) auxiliary space             |

**Senior interview takeaway:** The key insight is that frequency counting tells us _which_ characters are unique, while traversing the original string tells us _which unique character comes first_.
