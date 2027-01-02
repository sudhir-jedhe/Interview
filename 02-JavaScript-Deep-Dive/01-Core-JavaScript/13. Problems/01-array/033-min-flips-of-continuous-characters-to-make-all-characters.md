# **Minimum Flips of Continuous Characters to Make All Characters Same**

## **1. Problem Statement**

Given a binary string containing only `0` and `1`, find the minimum number of flips required to make all characters identical.

A flip means changing:

- `0` to `1`
- `1` to `0`

You can make the entire string either all `0`s or all `1`s.

### **Example 1**

**Input:**

```javascript
"00011110001110";
```

**Output:**

```plaintext
2
```

**Explanation:**

There are two groups of consecutive `1`s:

```plaintext
000 1111 000 111 0
```

Flip both groups to `0`:

```plaintext
000 0000 000 000 0
```

Total flips = `4 + 3 = 7`.

Correction: The stated output `2` counts the number of groups, not the number of individual character flips. If each character flip costs one operation, the correct answer is `7`.

### **Example 2**

**Input:**

```javascript
"010101100011";
```

**Output:**

```plaintext
4
```

Here, the minimum number of individual character flips is actually `5`:

- Convert all characters to `0`: flip five `1`s.
- Convert all characters to `1`: flip six `0`s.

Therefore, the correct minimum is `5`, not `4`.

**Important:** Your two code snippets are solving different interpretations of the problem, and neither is a correct general solution for minimum individual character flips.

## **2. Approach 1: Count zeros and ones (Recommended)**

To make every character identical, we have two choices:

1. Convert all `1`s into `0`s.
2. Convert all `0`s into `1`s.

Choose whichever requires fewer flips.

### **JavaScript implementation**

```javascript
function getMinimumFlips(binaryString) {
  let zeroCount = 0;
  let oneCount = 0;

  for (const currentChar of binaryString) {
    if (currentChar === "0") {
      zeroCount++;
    } else if (currentChar === "1") {
      oneCount++;
    } else {
      throw new Error("Input must contain only 0 and 1");
    }
  }

  return Math.min(zeroCount, oneCount);
}

console.log(getMinimumFlips("00011110001110")); // 7
console.log(getMinimumFlips("010101100011")); // 6
console.log(getMinimumFlips("000000")); // 0
console.log(getMinimumFlips("111111")); // 0
```

### **Dry run**

Input:

```plaintext
010101100011
```

Count the characters:

| Character | Count |
| --------- | ----- |
| `0`       | 6     |
| `1`       | 6     |

Options:

- Convert all `1`s to `0`s: 6 flips.
- Convert all `0`s to `1`s: 6 flips.

Minimum = `6`.

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)

## **3. Approach 2: Using Regular Expression**

Your first approach:

```javascript
const consecutiveGroupPattern = /([01])\1*/g;
const matchedGroups = binaryString.match(consecutiveGroupPattern) || [];
```

This regex groups consecutive identical characters.

For example:

```javascript
const binaryString = "00011110001110";

console.log(binaryString.match(/([01])\1*/g));
// ["000", "1111", "000", "111", "0"]
```

Your calculation:

```javascript
flipCount += matchedGroup.length - 1;
```

does not calculate the minimum flips to make all characters identical.

It calculates:

\\[ n-\text{number of groups} \\]

For this example:

```plaintext
Runs: 000 | 1111 | 000 | 111 | 0

Calculation:
(3-1) + (4-1) + (3-1) + (3-1) + (1-1)

= 9
```

This is not the required answer (`7`).

You can still use regex to count the number of zeros and ones, but a simple loop is more efficient and readable.

## **4. Approach 3: Using the Alternating Pattern (Your Second Code)**

Your second implementation:

```javascript
const binaryString = "010101100011";
let flipCount = 0;

for (let charIndex in binaryString) {
  if (charIndex % 2 === 0 && binaryString[charIndex] !== "0") {
    flipCount++;
  } else if (charIndex % 2 === 1 && binaryString[charIndex] !== "1") {
    flipCount++;
  }
}

console.log(flipCount); // 4
```

This solves a different problem:

**Minimum flips required to make a string alternating**, such as:

```plaintext
010101010101
```

or:

```plaintext
101010101010
```

It compares the input against both possible patterns.

### **Correct implementation for alternating strings**

```javascript
function getMinimumFlipsToAlternating(binaryString) {
  let flipsStartingWithZero = 0;
  let flipsStartingWithOne = 0;

  for (let charIndex = 0; charIndex < binaryString.length; charIndex++) {
    const expectedCharStartingWithZero = charIndex % 2 === 0 ? "0" : "1";
    const expectedCharStartingWithOne = charIndex % 2 === 0 ? "1" : "0";

    if (binaryString[charIndex] !== expectedCharStartingWithZero) {
      flipsStartingWithZero++;
    }

    if (binaryString[charIndex] !== expectedCharStartingWithOne) {
      flipsStartingWithOne++;
    }
  }

  return Math.min(flipsStartingWithZero, flipsStartingWithOne);
}

console.log(getMinimumFlipsToAlternating("010101100011")); // 4
```

**Complexity:** O(n) time and O(1) auxiliary space.

## **5. Important distinction between the problems**

| Problem                        | Input            | Minimum flips |
| ------------------------------ | ---------------- | ------------- |
| Make all characters `0` or `1` | `00011110001110` | 7             |
| Make all characters `0` or `1` | `010101100011`   | 6             |
| Make characters alternating    | `010101100011`   | 4             |

## **6. Interview Follow-up Questions**

1. How would you find the minimum flips to make all characters `0` without counting all characters separately?
2. How would you find the minimum flips to make all characters `1`?
3. How would you return the actual indexes that need to be flipped?
4. How would you solve this problem using `reduce()`?
5. How would you solve it without using extra space?
6. How would you find the minimum flips if only one contiguous substring can be flipped?
7. How would you find the minimum flips to make a binary string alternating?
8. How would you solve this problem if the string contains more than two characters?
9. How would you handle a very large string or streaming input?
10. How would you modify the solution if flipping `0` to `1` and `1` to `0` had different costs?

# **Minimum Flips – 10 Interview Follow-up Questions**

First, remember the distinction:

- **Make all characters identical:** Convert everything to either `0` or `1`.
- **Make the string alternating:** Convert it to `010101...` or `101010...`.
- **Flip one contiguous substring:** Reverse all bits inside one continuous range.

We will solve each variation separately.

## **1. How would you find the minimum flips to make all characters&#x20;**`0`**&#x20;without counting all characters separately?**

To make the entire string `0`, simply count the number of `1`s.

Every `1` requires exactly one flip.

### **JavaScript**

```javascript
function getMinimumFlipsToZero(binaryString) {
  let flipCount = 0;

  for (const currentChar of binaryString) {
    if (currentChar === "1") {
      flipCount++;
    }
  }

  return flipCount;
}

console.log(getMinimumFlipsToZero("010101100011")); // 6
console.log(getMinimumFlipsToZero("000111")); // 3
```

**Complexity:**

- Time: O(n)
- Space: O(1)

No need to count zeros because they already have the required value.

## **2. How would you find the minimum flips to make all characters&#x20;**`1`**?**

Count the number of zeros.

```javascript
function getMinimumFlipsToOne(binaryString) {
  let flipCount = 0;

  for (const currentChar of binaryString) {
    if (currentChar === "0") {
      flipCount++;
    }
  }

  return flipCount;
}

console.log(getMinimumFlipsToOne("010101100011")); // 6
console.log(getMinimumFlipsToOne("000111")); // 3
```

**Complexity:**

- Time: O(n)
- Space: O(1)

To make all characters identical, compare both possibilities:

```javascript
function getMinimumFlips(binaryString) {
  let zeroCount = 0;
  let oneCount = 0;

  for (const currentChar of binaryString) {
    if (currentChar === "0") zeroCount++;
    else if (currentChar === "1") oneCount++;
    else throw new Error("Invalid binary string");
  }

  return Math.min(zeroCount, oneCount);
}
```

## **3. How would you return the actual indexes that need to be flipped?**

Instead of returning only the count, collect the indexes of characters that differ from the chosen target.

### **JavaScript**

```javascript
function getFlipIndexes(binaryString) {
  let zeroCount = 0;
  let oneCount = 0;

  for (const currentChar of binaryString) {
    if (currentChar === "0") zeroCount++;
    else if (currentChar === "1") oneCount++;
    else throw new Error("Invalid binary string");
  }

  const targetChar = zeroCount <= oneCount ? "0" : "1";
  const flipIndexes = [];

  for (let charIndex = 0; charIndex < binaryString.length; charIndex++) {
    if (binaryString[charIndex] !== targetChar) {
      flipIndexes.push(charIndex);
    }
  }

  return {
    target: targetChar,
    indexes: flipIndexes,
    flips: flipIndexes.length,
  };
}

console.log(getFlipIndexes("010101100011"));
```

Output:

```javascript
{
  target: "0",
  indexes: [1, 3, 5, 6, 10, 11],
  flips: 6
}
```

The function chooses `0` in a tie.

**Complexity:**

- Time: O(n)
- Space: O(n) for the returned indexes.

## **4. How would you solve this problem using&#x20;**`reduce()`**?**

Use `reduce()` to count zeros and ones in a single traversal.

```javascript
function getMinimumFlips(binaryString) {
  const bitCounts = [...binaryString].reduce(
    (accumulator, currentChar) => {
      if (currentChar === "0") accumulator.zeroCount++;
      else if (currentChar === "1") accumulator.oneCount++;
      else throw new Error("Invalid binary string");

      return accumulator;
    },
    { zeroCount: 0, oneCount: 0 },
  );

  return Math.min(bitCounts.zeroCount, bitCounts.oneCount);
}

console.log(getMinimumFlips("010101100011")); // 6
```

Alternative using a single numeric accumulator:

```javascript
function getMinimumFlipsToZero(binaryString) {
  return [...binaryString].reduce(
    (flipCount, currentChar) => flipCount + (currentChar === "1" ? 1 : 0),
    0,
  );
}
```

**Complexity:**

- Time: O(n)
- Space: O(n) for the spread array; O(1) accumulator space.

For large strings, prefer `for...of` because it avoids creating an intermediate array.

## **5. How would you solve it without using extra space?**

Use two counters and traverse the original string directly.

```javascript
function getMinimumFlips(binaryString) {
  let zeroCount = 0;
  let oneCount = 0;

  for (let charIndex = 0; charIndex < binaryString.length; charIndex++) {
    if (binaryString[charIndex] === "0") zeroCount++;
    else if (binaryString[charIndex] === "1") oneCount++;
    else throw new Error("Invalid binary string");
  }

  return Math.min(zeroCount, oneCount);
}

console.log(getMinimumFlips("010101100011")); // 6
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1)

The input string is not modified.

## **6. How would you find the minimum flips if only one contiguous substring can be flipped?**

Assume one operation means selecting a contiguous substring and inverting every bit inside it.

For example:

```plaintext
Input:  000111000
Flip:      111
Output: 000000000
```

Here, flipping the single substring containing all three `1`s makes the entire string `0`.

### **JavaScript**

```javascript
function canMakeAllSameWithOneFlip(binaryString) {
  if (!/^[01]*$/.test(binaryString)) {
    throw new Error("Invalid binary string");
  }

  if (binaryString.length === 0) return true;

  let oneGroupCount = 0;

  for (let charIndex = 0; charIndex < binaryString.length; charIndex++) {
    if (
      binaryString[charIndex] === "1" &&
      (charIndex === 0 || binaryString[charIndex - 1] === "0")
    ) {
      oneGroupCount++;
    }
  }

  return oneGroupCount <= 1;
}

console.log(canMakeAllSameWithOneFlip("000111000")); // true
console.log(canMakeAllSameWithOneFlip("001110011")); // false
console.log(canMakeAllSameWithOneFlip("000000")); // true
```

**Explanation:**

To make everything `0`, all existing `1`s must form one continuous group.

If there are multiple separate groups of `1`s, one substring flip cannot convert all of them without changing some already-correct zeros.

Similarly, to make everything `1`, all zeros must form one continuous group.

**Complexity:**

- Time: O(n)
- Space: O(1)

If multiple substring-flip operations are allowed, the minimum number of operations is the number of groups of the character you want to eliminate.

## **7. How would you find the minimum flips to make a binary string alternating?**

An alternating string has no two adjacent identical characters.

There are only two possible patterns:

```plaintext
Pattern 1: 01010101
Pattern 2: 10101010
```

Calculate the flips required for both patterns and return the minimum.

### **JavaScript**

```javascript
function getMinimumFlipsToAlternating(binaryString) {
  let flipsForZeroStartPattern = 0;
  let flipsForOneStartPattern = 0;

  for (let charIndex = 0; charIndex < binaryString.length; charIndex++) {
    const expectedCharForZeroStart = charIndex % 2 === 0 ? "0" : "1";
    const expectedCharForOneStart = charIndex % 2 === 0 ? "1" : "0";

    if (binaryString[charIndex] !== expectedCharForZeroStart) {
      flipsForZeroStartPattern++;
    }
    if (binaryString[charIndex] !== expectedCharForOneStart) {
      flipsForOneStartPattern++;
    }
  }

  return Math.min(flipsForZeroStartPattern, flipsForOneStartPattern);
}

console.log(getMinimumFlipsToAlternating("010101100011")); // 4
console.log(getMinimumFlipsToAlternating("1111")); // 2
console.log(getMinimumFlipsToAlternating("0000")); // 2
```

### **Dry run**

Input:

```plaintext
010101100011
```

Compare against both patterns:

| Index | Input | Pattern 01 | Pattern 10 |
| ----- | ----- | ---------- | ---------- |
| 0     | 0     | 0          | 1          |
| 1     | 1     | 1          | 0          |
| 2     | 0     | 0          | 1          |
| 3     | 1     | 1          | 0          |
| 4     | 0     | 0          | 1          |
| 5     | 1     | 1          | 0          |
| 6     | 1     | 0          | 1          |
| 7     | 0     | 1          | 0          |
| 8     | 0     | 0          | 1          |
| 9     | 0     | 1          | 0          |
| 10    | 1     | 0          | 1          |
| 11    | 1     | 1          | 0          |

Results:

```plaintext
Pattern 01: 4 flips
Pattern 10: 8 flips

Minimum = 4
```

**Complexity:**

- Time: O(n)
- Space: O(1)

## **8. How would you solve this problem if the string contains more than two characters?**

For a string containing any characters, the goal is to make all characters identical.

The optimal target is the character that occurs most frequently.

Formula:

\\[ \text{Minimum flips} = n - \text{maximum frequency} \\]

### **JavaScript using Map**

```javascript
function getMinimumFlipsToSameCharacter(inputText) {
  const characterFrequency = new Map();
  let highestFrequency = 0;

  for (const currentChar of inputText) {
    const updatedCount = (characterFrequency.get(currentChar) || 0) + 1;

    characterFrequency.set(currentChar, updatedCount);

    highestFrequency = Math.max(highestFrequency, updatedCount);
  }

  return inputText.length - highestFrequency;
}

console.log(getMinimumFlipsToSameCharacter("aaabbbcc")); // 5
console.log(getMinimumFlipsToSameCharacter("aabbcc")); // 4
console.log(getMinimumFlipsToSameCharacter("aaaa")); // 0
console.log(getMinimumFlipsToSameCharacter("abc")); // 2
```

### **Dry run**

Input:

```plaintext
aaabbbcc
```

Frequency:

| Character | Frequency |
| --------- | --------- |
| a         | 3         |
| b         | 3         |
| c         | 2         |

Maximum frequency = 3.

\\[ 8-3=5 \\]

Minimum flips = `5`.

Both `a` and `b` are valid targets.

**Complexity:**

- Time: O(n) average.
- Space: O(k), where k is the number of distinct characters.

## **9. How would you handle a very large string or streaming input?**

For a very large string, avoid:

- Converting the entire string into an array.
- Using `split()`.
- Creating unnecessary intermediate strings.

Instead, process incoming chunks and maintain counters.

### **JavaScript**

```javascript
function createFlipCounter() {
  let zeroCount = 0;
  let oneCount = 0;

  return {
    process(textChunk) {
      for (const currentChar of textChunk) {
        if (currentChar === "0") {
          zeroCount++;
        } else if (currentChar === "1") {
          oneCount++;
        } else {
          throw new Error("Invalid binary input");
        }
      }
    },

    getSummary() {
      return {
        minFlips: Math.min(zeroCount, oneCount),
        target: zeroCount <= oneCount ? "0" : "1",
        zeros: zeroCount,
        ones: oneCount,
      };
    },
  };
}

const flipCounter = createFlipCounter();

flipCounter.process("0101");
flipCounter.process("0110");
flipCounter.process("0011");

console.log(flipCounter.getSummary());
```

Output:

```javascript
{
  minFlips: 6,
  target: "0",
  zeros: 6,
  ones: 6
}
```

The example has 12 characters, with six zeros and six ones.

### **Complexity**

Let `n` be the total number of characters.

- Time: O(n)
- Auxiliary space: O(1)
- Memory usage does not grow with the input size.

**Production consideration:** If chunks arrive asynchronously from a file or network stream, process them sequentially with backpressure. Avoid collecting all chunks into one large string.

If you also need actual flip indexes, you must either store those indexes or make a second pass over the input after deciding the target.

## **10. How would you modify the solution if flipping&#x20;**`0`**&#x20;to&#x20;**`1`**&#x20;and&#x20;**`1`**&#x20;to&#x20;**`0`**&#x20;had different costs?**

Suppose:

- Changing `0` to `1` costs 2.
- Changing `1` to `0` costs 5.

Now, count both characters and calculate the total cost of each target.

### **JavaScript**

```javascript
function getMinimumFlipCost(binaryString, zeroToOneCost, oneToZeroCost) {
  let zeroCount = 0;
  let oneCount = 0;

  for (const currentChar of binaryString) {
    if (currentChar === "0") zeroCount++;
    else if (currentChar === "1") oneCount++;
    else throw new Error("Invalid binary string");
  }

  const costToMakeAllZero = oneCount * oneToZeroCost;
  const costToMakeAllOne = zeroCount * zeroToOneCost;

  if (costToMakeAllZero <= costToMakeAllOne) {
    return {
      target: "0",
      cost: costToMakeAllZero,
    };
  }

  return {
    target: "1",
    cost: costToMakeAllOne,
  };
}

console.log(getMinimumFlipCost("010101", 2, 5));
```

Output:

```javascript
{
  target: "1",
  cost: 6
}
```

### **Explanation**

Input:

```plaintext
010101
```

There are:

- Three zeros.
- Three ones.

Option 1: Make everything `0`.

\\[ 3 \times 5 = 15 \\]

Option 2: Make everything `1`.

\\[ 3 \times 2 = 6 \\]

Therefore, the minimum cost is `6`.

**Complexity:**

- Time: O(n)
- Space: O(1)

## **Final interview revision**

| Question | Main concept                   | Time         |
| -------- | ------------------------------ | ------------ |
| 1        | Count ones                     | O(n)         |
| 2        | Count zeros                    | O(n)         |
| 3        | Return flip indexes            | O(n)         |
| 4        | Array reduce                   | O(n)         |
| 5        | Constant extra space           | O(n)         |
| 6        | Contiguous substring flip      | O(n)         |
| 7        | Alternating binary string      | O(n)         |
| 8        | Frequency Map                  | O(n) average |
| 9        | Streaming and chunk processing | O(n)         |
| 10       | Weighted flip costs            | O(n)         |

**Senior interview takeaway:** Always clarify what one flip means before implementing the solution. It could mean changing one character, inverting a contiguous substring, or performing a weighted operation. These interpretations lead to different algorithms.
