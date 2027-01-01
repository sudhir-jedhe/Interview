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
function minFlips(str) {
  let zeros = 0;
  let ones = 0;

  for (const char of str) {
    if (char === "0") {
      zeros++;
    } else if (char === "1") {
      ones++;
    } else {
      throw new Error("Input must contain only 0 and 1");
    }
  }

  return Math.min(zeros, ones);
}

console.log(minFlips("00011110001110")); // 7
console.log(minFlips("010101100011")); // 6
console.log(minFlips("000000")); // 0
console.log(minFlips("111111")); // 0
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
const regex = /([01])\1*/g;
const result = inputStr.match(regex) || [];
```

This regex groups consecutive identical characters.

For example:

```javascript
const str = "00011110001110";

console.log(str.match(/([01])\1*/g));
// ["000", "1111", "000", "111", "0"]
```

Your calculation:

```javascript
flips += match.length - 1;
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
const inputStr = "010101100011";
let result = 0;

for (let i in inputStr) {
  if (i % 2 === 0 && inputStr[i] !== "0") {
    result++;
  } else if (i % 2 === 1 && inputStr[i] !== "1") {
    result++;
  }
}

console.log(result); // 4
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
function minFlipsToAlternating(str) {
  let flipsStartingWithZero = 0;
  let flipsStartingWithOne = 0;

  for (let i = 0; i < str.length; i++) {
    const expectedZero = i % 2 === 0 ? "0" : "1";
    const expectedOne = i % 2 === 0 ? "1" : "0";

    if (str[i] !== expectedZero) {
      flipsStartingWithZero++;
    }

    if (str[i] !== expectedOne) {
      flipsStartingWithOne++;
    }
  }

  return Math.min(flipsStartingWithZero, flipsStartingWithOne);
}

console.log(minFlipsToAlternating("010101100011")); // 4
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
function minFlipsToZero(str) {
  let flips = 0;

  for (const char of str) {
    if (char === "1") {
      flips++;
    }
  }

  return flips;
}

console.log(minFlipsToZero("010101100011")); // 6
console.log(minFlipsToZero("000111")); // 3
```

**Complexity:**

- Time: O(n)
- Space: O(1)

No need to count zeros because they already have the required value.

## **2. How would you find the minimum flips to make all characters&#x20;**`1`**?**

Count the number of zeros.

```javascript
function minFlipsToOne(str) {
  let flips = 0;

  for (const char of str) {
    if (char === "0") {
      flips++;
    }
  }

  return flips;
}

console.log(minFlipsToOne("010101100011")); // 6
console.log(minFlipsToOne("000111")); // 3
```

**Complexity:**

- Time: O(n)
- Space: O(1)

To make all characters identical, compare both possibilities:

```javascript
function minFlips(str) {
  let zeros = 0;
  let ones = 0;

  for (const char of str) {
    if (char === "0") zeros++;
    else if (char === "1") ones++;
    else throw new Error("Invalid binary string");
  }

  return Math.min(zeros, ones);
}
```

## **3. How would you return the actual indexes that need to be flipped?**

Instead of returning only the count, collect the indexes of characters that differ from the chosen target.

### **JavaScript**

```javascript
function getFlipIndexes(str) {
  let zeros = 0;
  let ones = 0;

  for (const char of str) {
    if (char === "0") zeros++;
    else if (char === "1") ones++;
    else throw new Error("Invalid binary string");
  }

  const target = zeros <= ones ? "0" : "1";
  const indexes = [];

  for (let i = 0; i < str.length; i++) {
    if (str[i] !== target) {
      indexes.push(i);
    }
  }

  return {
    target,
    indexes,
    flips: indexes.length,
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
function minFlips(str) {
  const counts = [...str].reduce(
    (acc, char) => {
      if (char === "0") acc.zeros++;
      else if (char === "1") acc.ones++;
      else throw new Error("Invalid binary string");

      return acc;
    },
    { zeros: 0, ones: 0 },
  );

  return Math.min(counts.zeros, counts.ones);
}

console.log(minFlips("010101100011")); // 6
```

Alternative using a single numeric accumulator:

```javascript
function minFlipsToZero(str) {
  return [...str].reduce((count, char) => count + (char === "1" ? 1 : 0), 0);
}
```

**Complexity:**

- Time: O(n)
- Space: O(n) for the spread array; O(1) accumulator space.

For large strings, prefer `for...of` because it avoids creating an intermediate array.

## **5. How would you solve it without using extra space?**

Use two counters and traverse the original string directly.

```javascript
function minFlips(str) {
  let zeros = 0;
  let ones = 0;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === "0") zeros++;
    else if (str[i] === "1") ones++;
    else throw new Error("Invalid binary string");
  }

  return Math.min(zeros, ones);
}

console.log(minFlips("010101100011")); // 6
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
function canMakeAllSameWithOneFlip(str) {
  if (!/^[01]*$/.test(str)) {
    throw new Error("Invalid binary string");
  }

  if (str.length === 0) return true;

  let runs = 0;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === "1" && (i === 0 || str[i - 1] === "0")) {
      runs++;
    }
  }

  return runs <= 1;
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
function minFlipsToAlternating(str) {
  let flips01 = 0;
  let flips10 = 0;

  for (let i = 0; i < str.length; i++) {
    const expected01 = i % 2 === 0 ? "0" : "1";
    const expected10 = i % 2 === 0 ? "1" : "0";

    if (str[i] !== expected01) flips01++;
    if (str[i] !== expected10) flips10++;
  }

  return Math.min(flips01, flips10);
}

console.log(minFlipsToAlternating("010101100011")); // 4
console.log(minFlipsToAlternating("1111")); // 2
console.log(minFlipsToAlternating("0000")); // 2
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
function minFlipsToSameCharacter(str) {
  const frequency = new Map();
  let maxFrequency = 0;

  for (const char of str) {
    const count = (frequency.get(char) || 0) + 1;

    frequency.set(char, count);

    maxFrequency = Math.max(maxFrequency, count);
  }

  return str.length - maxFrequency;
}

console.log(minFlipsToSameCharacter("aaabbbcc")); // 5
console.log(minFlipsToSameCharacter("aabbcc")); // 4
console.log(minFlipsToSameCharacter("aaaa")); // 0
console.log(minFlipsToSameCharacter("abc")); // 2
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
  let zeros = 0;
  let ones = 0;

  return {
    process(chunk) {
      for (const char of chunk) {
        if (char === "0") {
          zeros++;
        } else if (char === "1") {
          ones++;
        } else {
          throw new Error("Invalid binary input");
        }
      }
    },

    result() {
      return {
        minFlips: Math.min(zeros, ones),
        target: zeros <= ones ? "0" : "1",
        zeros,
        ones,
      };
    },
  };
}

const counter = createFlipCounter();

counter.process("0101");
counter.process("0110");
counter.process("0011");

console.log(counter.result());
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
function minFlipCost(str, cost01, cost10) {
  let zeros = 0;
  let ones = 0;

  for (const char of str) {
    if (char === "0") zeros++;
    else if (char === "1") ones++;
    else throw new Error("Invalid binary string");
  }

  const makeAllZero = ones * cost10;
  const makeAllOne = zeros * cost01;

  if (makeAllZero <= makeAllOne) {
    return {
      target: "0",
      cost: makeAllZero,
    };
  }

  return {
    target: "1",
    cost: makeAllOne,
  };
}

console.log(minFlipCost("010101", 2, 5));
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
