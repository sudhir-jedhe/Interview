# `stringReverse`

Your implementation uses the **Stack (LIFO)** approach to reverse a string. This is correct for basic strings.

A stack follows:

**LIFO = Last In, First Out**

The last character pushed is the first character popped.

## **1. Dry run of your implementation**

Input:

```javascript
reverseString("hello");
```

**Stack operations**

# **h**

Push 1

# **e**

Push 2

# **l**

Push 3

# **l**

Push 4

# **o**

Push 5

Stack bottom → top

**Pop operations**

Pop 1

**o**

Pop 2

**l**

Pop 3

**l**

Pop 4

**e**

Pop 5

**h**

**Reversed output**

# **olleh**

## **2. Complete Stack implementation**

Your code assumes a `Stack` class exists. Here is a complete implementation:

```javascript
class Stack {
  constructor() {
    this.items = [];
  }

  push(character) {
    this.items.push(character);
  }

  pop() {
    return this.items.pop();
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

const reverseString = (inputText) => {
  const characterStack = new Stack();

  for (const character of inputText) {
    characterStack.push(character);
  }

  let reversedText = "";

  while (!characterStack.isEmpty()) {
    reversedText += characterStack.pop();
  }

  return reversedText;
};

console.log(reverseString("hello"));
// "olleh"
```

## **3. Alternative approaches**

**Approach A: Built-in methods**

```javascript
const reverseString = (inputText) => {
  return inputText.split("").reverse().join("");
};
```

**Approach B: Two-pointer approach**

```javascript
const reverseString = (inputText) => {
  const characters = inputText.split("");

  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    [characters[leftIndex], characters[rightIndex]] = [
      characters[rightIndex],
      characters[leftIndex],
    ];

    leftIndex++;
    rightIndex--;
  }

  return characters.join("");
};
```

**Approach C: Recursion**

```javascript
const reverseString = (inputText) => {
  if (inputText.length <= 1) {
    return inputText;
  }

  return reverseString(inputText.slice(1)) + inputText[0];
};
```

Recursion is elegant but creates additional call-stack and string-allocation overhead.

## **4. Complexity comparison**

| Approach     | Time          | Extra space |
| ------------ | ------------- | ----------- |
| Stack        | O(N)          | O(N)        |
| Built-in     | O(N)          | O(N)        |
| Two pointers | O(N)          | O(N)        |
| Recursion    | O(N²) typical | O(N)        |

The two-pointer approach modifies an array, but JavaScript strings are immutable, so it still needs an array and output string.

## **5. Important Unicode edge case**

Your implementation uses:

```javascript
for (const character of inputText)
```

This iterates Unicode code points, not individual UTF-16 code units.

However, some visible characters consist of multiple code points.

Example:

```javascript
reverseString("A😀B");
```

This works for the emoji because it is represented by a surrogate pair.

But combining characters and joined emoji sequences can still be reversed incorrectly.

### **Better Unicode-aware solution**

Use `Intl.Segmenter` to reverse grapheme clusters (user-perceived characters):

```javascript
const reverseString = (inputText) => {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  const characters = Array.from(
    segmenter.segment(inputText),
    (segmentEntry) => segmentEntry.segment,
  );

  return characters.reverse().join("");
};

console.log(reverseString("hello"));
// "olleh"

console.log(reverseString("A😀B"));
// "B😀A"

console.log(reverseString("e\u0301"));
// "é"
```

## **6. Senior-level interview follow-up questions**

1. Reverse a string without using `reverse()`.
2. Reverse a string using recursion without creating a new string at every recursive call.
3. Reverse words in a sentence without reversing individual words.
4. Reverse each word while preserving word order.
5. Reverse a string while preserving spaces at their original positions.
6. Reverse Unicode strings containing emojis and combining characters.
7. Implement a stack using a linked list instead of an array.
8. Reverse a string using a stack with O(1) auxiliary space—is that possible?
9. Reverse only alphabetic characters while keeping special characters in their original positions.
10. Reverse a string in chunks of K characters.

**Interview recommendation:** Understand the stack approach, two-pointer approach, and Unicode grapheme handling. The two-pointer solution is a good choice when the interviewer asks you to reverse a string without using built-in `reverse()`.

# **String Reverse – 10 JavaScript Coding Interview Problems**

We'll solve each problem with an implementation, example, complexity, and important interview observations.

## **1. Reverse a string without using&#x20;**`reverse()`

**Approach: Two pointers**

Use an array and swap characters from both ends.

```javascript
const reverseString = (inputText) => {
  const characters = Array.from(inputText);

  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    const swappedCharacter = characters[leftIndex];
    characters[leftIndex] = characters[rightIndex];
    characters[rightIndex] = swappedCharacter;

    leftIndex++;
    rightIndex--;
  }

  return characters.join("");
};

console.log(reverseString("hello"));
// "olleh"
```

**Dry run:**

```plaintext
hello
^   ^  swap h and o
olleh
 ^ ^   swap e and l
olleh
```

- Time: O(N)
- Space: O(N) for the array.

**Interview follow-up:** Can you do it in place?

JavaScript strings are immutable, so you cannot modify the original string in place. You can modify a character array in place.

## **2. Reverse a string using recursion without creating a new string at every recursive call**

A common recursive solution is:

```javascript
return reverseString(inputText.slice(1)) + inputText[0];
```

But this creates intermediate strings and can take O(N²) time.

**Better approach: Convert to an array once and swap recursively.**

```javascript
const reverseString = (inputText) => {
  const characters = Array.from(inputText);

  const reverseRange = (leftIndex, rightIndex) => {
    if (leftIndex >= rightIndex) return;

    [characters[leftIndex], characters[rightIndex]] = [
      characters[rightIndex],
      characters[leftIndex],
    ];

    reverseRange(leftIndex + 1, rightIndex - 1);
  };

  reverseRange(0, characters.length - 1);

  return characters.join("");
};

console.log(reverseString("hello"));
// "olleh"
```

Complexity:

- Time: O(N)
- Array space: O(N)
- Recursion stack: O(N) in the worst case.

**Senior-level point:** If you need to eliminate recursion-stack overhead too, use the iterative two-pointer solution from question 1.

## **3. Reverse words in a sentence without reversing individual words**

Input:

```plaintext
JavaScript is awesome
```

Output:

```plaintext
awesome is JavaScript
```

**Approach: Split, reverse word order manually, join.**

```javascript
const reverseWords = (sentence) => {
  const words = sentence.trim().split(/\s+/);

  let leftIndex = 0;
  let rightIndex = words.length - 1;

  while (leftIndex < rightIndex) {
    [words[leftIndex], words[rightIndex]] = [words[rightIndex], words[leftIndex]];

    leftIndex++;
    rightIndex--;
  }

  return words.join(" ");
};

console.log(reverseWords("JavaScript is awesome"));
// "awesome is JavaScript"
```

For empty or whitespace-only input, return an empty string explicitly:

```javascript
if (!sentence.trim()) return "";
```

Complexity:

- Time: O(N)
- Space: O(N)

**Important:** This implementation normalizes whitespace to single spaces.

## **4. Reverse each word while preserving word order**

Input:

```plaintext
JavaScript is awesome
```

Output:

```plaintext
tpircSavaJ si emosewa
```

**Approach: Reverse each word independently.**

```javascript
const reverseEachWord = (sentence) => {
  return sentence
    .split(" ")
    .map((word) => {
      const wordCharacters = Array.from(word);

      let leftIndex = 0;
      let rightIndex = wordCharacters.length - 1;

      while (leftIndex < rightIndex) {
        [wordCharacters[leftIndex], wordCharacters[rightIndex]] = [
          wordCharacters[rightIndex],
          wordCharacters[leftIndex],
        ];
        leftIndex++;
        rightIndex--;
      }

      return wordCharacters.join("");
    })
    .join(" ");
};

console.log(reverseEachWord("JavaScript is awesome"));
// "tpircSavaJ si emosewa"
```

Complexity:

- Time: O(N)
- Space: O(N)

**Interview follow-up:** What if multiple spaces must be preserved? Use a token-based approach rather than splitting on a single space.

## **5. Reverse a string while preserving spaces at their original positions**

Input:

```plaintext
a b$c d
```

Output:

```plaintext
d c$b a
```

Only non-space characters are reversed. Spaces stay in their original indexes.

**Approach: Two pointers**

```javascript
const reversePreserveSpaces = (inputText) => {
  const characters = Array.from(inputText);

  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    if (characters[leftIndex] === " ") {
      leftIndex++;
    } else if (characters[rightIndex] === " ") {
      rightIndex--;
    } else {
      [characters[leftIndex], characters[rightIndex]] = [
        characters[rightIndex],
        characters[leftIndex],
      ];
      leftIndex++;
      rightIndex--;
    }
  }

  return characters.join("");
};

console.log(reversePreserveSpaces("a b$c d"));
// "d c$b a"
```

Dry run:

```plaintext
Input:  a b$c d
Output: d c$b a
        ^   ^
```

- Time: O(N)
- Space: O(N)

**Edge case:** This implementation preserves ordinary spaces. To preserve tabs, newlines, and other whitespace too, use a whitespace check such as `/\s/u.test(characters[leftIndex])`.

## **6. Reverse Unicode strings containing emojis and combining characters**

A JavaScript string is stored as UTF-16 code units. A visible character can consist of multiple code points.

Examples:

```javascript
"😀"; // Surrogate pair
"e\u0301"; // e + combining accent
"👨‍👩‍👧"; // Joined emoji sequence
```

Using `split("")` can break surrogate pairs. Using `Array.from()` handles code points, but not necessarily complete visible characters.

**Best approach:&#x20;**`Intl.Segmenter`

```javascript
const reverseUnicodeString = (inputText) => {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  const characters = Array.from(
    segmenter.segment(inputText),
    (segmentEntry) => segmentEntry.segment,
  );

  return characters.reverse().join("");
};

console.log(reverseUnicodeString("hello"));
// "olleh"

console.log(reverseUnicodeString("A😀B"));
// "B😀A"

console.log(reverseUnicodeString("e\u0301x"));
// "xé"

console.log(reverseUnicodeString("A👨‍👩‍👧B"));
// "B👨‍👩‍👧A"
```

Complexity:

- Time: O(N) approximately.
- Space: O(N).

**Interview distinction:**

| Method           | Handles             |
| ---------------- | ------------------- |
| `split("")`      | UTF-16 code units   |
| `Array.from()`   | Unicode code points |
| `Intl.Segmenter` | Grapheme clusters   |

Use grapheme segmentation when the requirement is to reverse user-perceived characters.

## **7. Implement a stack using a linked list instead of an array**

A stack supports three primary operations:

- `push()` – add an element.
- `pop()` – remove the latest element.
- `peek()` – inspect the latest element.

**Implementation:**

```javascript
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Stack {
  constructor() {
    this.top = null;
    this.size = 0;
  }

  push(value) {
    const newNode = new Node(value);

    newNode.next = this.top;
    this.top = newNode;

    this.size++;
  }

  pop() {
    if (this.isEmpty()) {
      return undefined;
    }

    const value = this.top.value;

    this.top = this.top.next;
    this.size--;

    return value;
  }

  peek() {
    return this.top?.value;
  }

  isEmpty() {
    return this.size === 0;
  }

  getSize() {
    return this.size;
  }
}
```

### **Use it to reverse a string**

```javascript
const reverseString = (inputText) => {
  const characterStack = new Stack();

  for (const character of inputText) {
    characterStack.push(character);
  }

  let reversedText = "";

  while (!characterStack.isEmpty()) {
    reversedText += characterStack.pop();
  }

  return reversedText;
};

console.log(reverseString("hello"));
// "olleh"
```

### **Complexity**

| Operation      | Time |
| -------------- | ---- |
| Push           | O(1) |
| Pop            | O(1) |
| Peek           | O(1) |
| IsEmpty        | O(1) |
| Reverse string | O(N) |

Space complexity for the stack: O(N).

**Senior-level point:** A linked-list stack avoids array resizing concerns, but each node has additional object and pointer overhead. An array-backed stack is usually simpler and often faster in JavaScript.

## **8. Reverse a string using a stack with O(1) auxiliary space – is that possible?**

**For a normal immutable JavaScript string, not with a conventional stack.**

A stack needs to store the characters before popping them in reverse order.

For N characters, that requires O(N) auxiliary space.

| Approach                                   | Auxiliary space |
| ------------------------------------------ | --------------- |
| Stack                                      | O(N)            |
| Array + two pointers                       | O(N)            |
| Recursive approach                         | O(N)            |
| In-place swap on mutable character storage | O(1)            |

### **Why is O(1) possible with two pointers?**

If the input is already a mutable character array, we can swap elements directly:

```javascript
const reverseArrayInPlace = (characters) => {
  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    [characters[leftIndex], characters[rightIndex]] = [
      characters[rightIndex],
      characters[leftIndex],
    ];

    leftIndex++;
    rightIndex--;
  }

  return characters;
};

const sampleCharacters = ["h", "e", "l", "l", "o"];

reverseArrayInPlace(sampleCharacters);

console.log(sampleCharacters);
// ["o", "l", "l", "e", "h"]
```

- Time: O(N)
- Auxiliary space: O(1)

The original array is modified.

**Interview answer:** A conventional stack-based reversal requires O(N) auxiliary space. O(1) auxiliary space is achievable by reversing mutable input storage in place, but that is no longer a conventional stack-based solution.

## **9. Reverse only alphabetic characters while keeping special characters in their original positions**

Input:

```plaintext
a-b$c@d
```

Output:

```plaintext
d-c$b@a
```

Only letters change positions. Numbers, punctuation, and symbols remain fixed.

**Approach: Two pointers**

```javascript
const reverseOnlyLetters = (inputText) => {
  const characters = Array.from(inputText);

  const isLetter = (character) => /\p{L}/u.test(character);

  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    if (!isLetter(characters[leftIndex])) {
      leftIndex++;
    } else if (!isLetter(characters[rightIndex])) {
      rightIndex--;
    } else {
      [characters[leftIndex], characters[rightIndex]] = [
        characters[rightIndex],
        characters[leftIndex],
      ];

      leftIndex++;
      rightIndex--;
    }
  }

  return characters.join("");
};

console.log(reverseOnlyLetters("a-b$c@d"));
// "d-c$b@a"

console.log(reverseOnlyLetters("ab-cd"));
// "dc-ba"
```

- Time: O(N)
- Space: O(N)

**Unicode consideration:** `Array.from()` handles code points, but a visible grapheme may contain multiple code points. For full grapheme support, use `Intl.Segmenter`:

```javascript
const reverseOnlyLettersUnicode = (inputText) => {
  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  const characters = Array.from(
    segmenter.segment(inputText),
    (segmentEntry) => segmentEntry.segment,
  );

  const isLetter = (character) => /\p{L}/u.test(character);

  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    if (!isLetter(characters[leftIndex])) {
      leftIndex++;
    } else if (!isLetter(characters[rightIndex])) {
      rightIndex--;
    } else {
      [characters[leftIndex], characters[rightIndex]] = [
        characters[rightIndex],
        characters[leftIndex],
      ];
      leftIndex++;
      rightIndex--;
    }
  }

  return characters.join("");
};
```

## **10. Reverse a string in chunks of K characters**

There are different interpretations of this question. Let's implement the common interpretation: reverse each consecutive group of K characters independently.

Input:

```javascript
reverseInChunks("abcdefgh", 3);
```

Output:

```plaintext
cbafedhg
```

Explanation:

```plaintext
Original:  abc | def | gh
Reversed:  cba | fed | hg
```

**Approach: Iterate through chunks**

```javascript
const reverseInChunks = (inputText, chunkSize) => {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new Error("K must be a positive integer");
  }

  const characters = Array.from(inputText);
  const reversedChunks = [];

  for (
    let chunkStartIndex = 0;
    chunkStartIndex < characters.length;
    chunkStartIndex += chunkSize
  ) {
    const chunk = characters.slice(
      chunkStartIndex,
      chunkStartIndex + chunkSize,
    );

    for (
      let leftIndex = 0, rightIndex = chunk.length - 1;
      leftIndex < rightIndex;
      leftIndex++, rightIndex--
    ) {
      [chunk[leftIndex], chunk[rightIndex]] = [
        chunk[rightIndex],
        chunk[leftIndex],
      ];
    }

    reversedChunks.push(...chunk);
  }

  return reversedChunks.join("");
};

console.log(reverseInChunks("abcdefgh", 3));
// "cbafedhg"

console.log(reverseInChunks("hello", 2));
// "ehllo"
```

- Time: O(N)
- Space: O(N)

### **Alternative: Reverse first K characters in every 2K block**

This is a common interview variation (similar to LeetCode 541).

Input:

```plaintext
abcdefgh
K = 2
```

Output:

```plaintext
bacdfegh
```

```javascript
const reverseFirstK = (inputText, chunkSize) => {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new Error("K must be a positive integer");
  }

  const characters = Array.from(inputText);

  for (
    let blockStartIndex = 0;
    blockStartIndex < characters.length;
    blockStartIndex += 2 * chunkSize
  ) {
    let leftIndex = blockStartIndex;
    let rightIndex = Math.min(
      blockStartIndex + chunkSize - 1,
      characters.length - 1,
    );

    while (leftIndex < rightIndex) {
      [characters[leftIndex], characters[rightIndex]] = [
        characters[rightIndex],
        characters[leftIndex],
      ];

      leftIndex++;
      rightIndex--;
    }
  }

  return characters.join("");
};

console.log(reverseFirstK("abcdefgh", 2));
// "bacdfegh"
```

## **Final complexity comparison**

| #   | Problem                     | Time | Auxiliary space |
| --- | --------------------------- | ---- | --------------- |
| 1   | Reverse without `reverse()` | O(N) | O(N)            |
| 2   | Recursive reversal          | O(N) | O(N)            |
| 3   | Reverse word order          | O(N) | O(N)            |
| 4   | Reverse each word           | O(N) | O(N)            |
| 5   | Preserve spaces             | O(N) | O(N)            |
| 6   | Unicode reversal            | O(N) | O(N)            |
| 7   | Linked-list stack           | O(N) | O(N)            |
| 8   | In-place mutable array      | O(N) | O(1)            |
| 9   | Reverse only letters        | O(N) | O(N)            |
| 10  | Reverse chunks              | O(N) | O(N)            |

_Space complexity excludes the input and required output where appropriate; JavaScript string immutability means most string-returning solutions need output storage._

## **5 additional senior-level interview challenges**

1. Reverse a string in place using a character array and no temporary array.
2. Reverse words while preserving the exact original whitespace.
3. Reverse a string using a deque.
4. Reverse only vowels while keeping all other characters fixed.
5. Build a reusable `reverseString(inputText, options)` utility supporting Unicode, word reversal, and chunk reversal.

**Recommended practice order:** 1 → 3 → 5 → 9 → 6 → 7 → 10. These cover two-pointer patterns, string manipulation, Unicode, data structures, and problem variations.

# **Advanced String Reversal – 5 JavaScript Interview Problems**

These problems cover in-place algorithms, whitespace preservation, deque implementation, two-pointer patterns, and reusable utility design.

## **1. Reverse a string in place using a character array and no temporary array**

**Requirement:** Reverse the input character array without creating another array.

JavaScript strings are immutable, but arrays are mutable.

```javascript
const reverseInPlace = (characters) => {
  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    const swappedCharacter = characters[leftIndex];

    characters[leftIndex] = characters[rightIndex];
    characters[rightIndex] = swappedCharacter;

    leftIndex++;
    rightIndex--;
  }

  return characters;
};

const sampleCharacters = ["h", "e", "l", "l", "o"];

reverseInPlace(sampleCharacters);

console.log(sampleCharacters);
// ["o", "l", "l", "e", "h"]
```

**Dry run:**

```plaintext
Initial:  h e l l o
          ^       ^

Step 1:   o e l l h
            ^   ^

Step 2:   o l l e h

Result:   o l l e h
```

Complexity:

- Time: O(N)
- Auxiliary space: O(1)

**Interview follow-up:** Why can't we do this directly with a JavaScript string?

Because strings are immutable. Assigning to `inputText[0]` does not modify the original string.

## **2. Reverse words while preserving the exact original whitespace**

Input:

```plaintext
JavaScript   is  awesome
```

Expected output:

```plaintext
awesome   is  JavaScript
```

Notice that the spaces remain in their original positions.

A simple `trim().split(/\s+/)` solution will not work because it normalizes whitespace.

### **Approach: Extract words and their positions**

```javascript
const reverseWordsPreserveSpaces = (sentence) => {
  const words = sentence.match(/\S+/g) || [];

  let wordIndex = words.length - 1;

  return sentence.replace(/\S+/g, () => {
    return words[wordIndex--];
  });
};

console.log(reverseWordsPreserveSpaces("JavaScript   is  awesome"));

// "awesome   is  JavaScript"
```

### **How it works**

Original:

```plaintext
JavaScript   is  awesome
```

Word positions:

```plaintext
JavaScript   is  awesome
     1        2     3
```

Replacement order:

```plaintext
awesome      is  JavaScript
```

The regex replaces only non-whitespace sequences. All whitespace remains untouched.

### **More examples**

```javascript
reverseWordsPreserveSpaces(" hello   world ");
// " world   hello "

reverseWordsPreserveSpaces("one");
// "one"

reverseWordsPreserveSpaces("   ");
// "   "

reverseWordsPreserveSpaces("hello\tworld\nagain");
// "again\tworld\nhello"
```

Complexity:

- Time: O(N)
- Space: O(N)

**Interview point:** This preserves the exact whitespace characters and their positions, including tabs and newlines.

## **3. Reverse a string using a Deque**

A **Deque (Double-Ended Queue)** allows insertion and removal from both ends.

Operations:

- `pushFront()` – insert at beginning.
- `pushBack()` – insert at end.
- `popFront()` – remove from beginning.
- `popBack()` – remove from end.

### **Implement Deque using a doubly linked list**

```javascript
class Node {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class Deque {
  constructor() {
    this.front = null;
    this.back = null;
    this.size = 0;
  }

  pushBack(value) {
    const newNode = new Node(value);

    if (!this.back) {
      this.front = this.back = newNode;
    } else {
      newNode.prev = this.back;
      this.back.next = newNode;
      this.back = newNode;
    }

    this.size++;
  }

  popBack() {
    if (!this.back) return undefined;

    const value = this.back.value;

    this.back = this.back.prev;

    if (this.back) {
      this.back.next = null;
    } else {
      this.front = null;
    }

    this.size--;
    return value;
  }

  isEmpty() {
    return this.size === 0;
  }
}
```

### **Reverse using Deque**

```javascript
const reverseString = (inputText) => {
  const characterDeque = new Deque();

  for (const character of inputText) {
    characterDeque.pushBack(character);
  }

  let reversedText = "";

  while (!characterDeque.isEmpty()) {
    reversedText += characterDeque.popBack();
  }

  return reversedText;
};

console.log(reverseString("hello"));
// "olleh"
```

Complexity:

- Time: O(N)
- Space: O(N)
- Each deque insertion/removal: O(1).

**Interview point:** A deque is more flexible than a stack because it supports operations at both ends. However, for simple string reversal, a stack is sufficient.

## **4. Reverse only vowels while keeping all other characters fixed**

Input:

```plaintext
hello
```

Output:

```plaintext
holle
```

Another example:

```plaintext
javascript
```

Output:

```plaintext
jivascrapt
```

**Approach: Two pointers**

1. Start from both ends.
2. Find the next vowel from the left.
3. Find the next vowel from the right.
4. Swap them.
5. Move both pointers inward.

```javascript
const reverseVowels = (inputText) => {
  const characters = Array.from(inputText);

  const vowels = new Set(["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"]);

  let leftIndex = 0;
  let rightIndex = characters.length - 1;

  while (leftIndex < rightIndex) {
    while (leftIndex < rightIndex && !vowels.has(characters[leftIndex])) {
      leftIndex++;
    }

    while (leftIndex < rightIndex && !vowels.has(characters[rightIndex])) {
      rightIndex--;
    }

    if (leftIndex < rightIndex) {
      [characters[leftIndex], characters[rightIndex]] = [
        characters[rightIndex],
        characters[leftIndex],
      ];

      leftIndex++;
      rightIndex--;
    }
  }

  return characters.join("");
};

console.log(reverseVowels("hello"));
// "holle"

console.log(reverseVowels("javascript"));
// "jivascrapt"

console.log(reverseVowels("leetcode"));
// "leotcede"
```

### **Dry run**

Input: `hello`

**Initial**

# **h e l l o**

Find vowels: e and o

**Swap**

# **h o l l e**

Result: holle

Complexity:

- Time: O(N)
- Space: O(N) for the character array.

**Senior-level follow-up:** How would you support accented vowels such as `á`, `é`, and `ü`?

You need a clearly defined language/vowel set. Unicode normalization can help compare accented characters, but vowel classification is language-dependent.

## **5. Build a reusable&#x20;**`reverseString(inputText, options)`**&#x20;utility**

Let's build one utility supporting:

- Character reversal.
- Unicode grapheme-aware reversal.
- Word-order reversal.
- Word reversal while preserving whitespace.
- Chunk reversal.
- Configurable chunk size.

### **API design**

```javascript
reverseString("hello");

reverseString("hello", {
  mode: "characters",
});

reverseString("JavaScript is awesome", {
  mode: "words",
});

reverseString("abcdefgh", {
  mode: "chunks",
  chunkSize: 3,
});
```

### **Complete implementation**

```javascript
const getCharacters = (inputText, useUnicode) => {
  if (!useUnicode) {
    return Array.from(inputText);
  }

  if (typeof Intl.Segmenter !== "function") {
    throw new Error("Intl.Segmenter is not supported");
  }

  const segmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  });

  return Array.from(
    segmenter.segment(inputText),
    (segmentEntry) => segmentEntry.segment,
  );
};

const reverseString = (
  inputText,
  { mode = "characters", unicode = true, chunkSize = 2 } = {},
) => {
  if (typeof inputText !== "string") {
    throw new TypeError("Input must be a string");
  }

  // 1. Reverse characters
  if (mode === "characters") {
    return getCharacters(inputText, unicode).reverse().join("");
  }

  // 2. Reverse word order, preserving whitespace
  if (mode === "words") {
    const words = inputText.match(/\S+/gu) || [];
    let reverseWordIndex = words.length - 1;

    return inputText.replace(/\S+/gu, () => {
      return words[reverseWordIndex--];
    });
  }

  // 3. Reverse each consecutive K-character chunk
  if (mode === "chunks") {
    if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
      throw new RangeError("K must be a positive integer");
    }

    const characters = getCharacters(inputText, unicode);
    const reversedChunks = [];

    for (
      let chunkStartIndex = 0;
      chunkStartIndex < characters.length;
      chunkStartIndex += chunkSize
    ) {
      const chunk = characters.slice(
        chunkStartIndex,
        chunkStartIndex + chunkSize,
      );

      reversedChunks.push(...chunk.reverse());
    }

    return reversedChunks.join("");
  }

  throw new Error(`Unsupported reverse mode: ${mode}`);
};
```

### **Test all modes**

```javascript
// Character reversal
console.log(reverseString("hello"));
// "olleh"

// Unicode reversal
console.log(reverseString("A😀B"));
// "B😀A"

// Word reversal
console.log(
  reverseString("JavaScript is awesome", {
    mode: "words",
  }),
);
// "awesome is JavaScript"

// Preserve original whitespace
console.log(
  reverseString("JavaScript   is  awesome", {
    mode: "words",
  }),
);
// "awesome   is  JavaScript"

// Chunk reversal
console.log(
  reverseString("abcdefgh", {
    mode: "chunks",
    chunkSize: 3,
  }),
);
// "cbafedhg"

// Unicode chunk reversal
console.log(
  reverseString("A😀BC", {
    mode: "chunks",
    chunkSize: 2,
  }),
);
// "😀ABC"
```

### **Complexity**

| Mode       | Time | Space |
| ---------- | ---- | ----- |
| Characters | O(N) | O(N)  |
| Words      | O(N) | O(N)  |
| Chunks     | O(N) | O(N)  |

### **Important design considerations**

1. `unicode: true` uses grapheme clusters rather than UTF-16 code units.
2. Word mode preserves the original whitespace, including tabs and newlines.
3. Chunk mode reverses each chunk independently, not the order of chunks.
4. Invalid modes and invalid chunk sizes produce errors.
5. This is a pure utility: it does not mutate the input string.

## **Final interview revision**

| Problem             | Main pattern        | Key concept               |
| ------------------- | ------------------- | ------------------------- |
| In-place reversal   | Two pointers        | Mutable arrays            |
| Preserve whitespace | Regex + replacement | Tokenization              |
| Deque reversal      | Doubly linked list  | Data structures           |
| Reverse vowels      | Two pointers        | Selective swapping        |
| Reusable utility    | Modular design      | API design and edge cases |

**Senior-level takeaway:** The most important skill is identifying the correct reversal unit before writing code: UTF-16 code unit, Unicode code point, grapheme, word, or chunk. Many string-reversal bugs happen because the algorithm reverses the wrong unit.
