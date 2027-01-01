# **Check Whether a Number Can Be Expressed as a Sum of Consecutive Numbers**

Your code uses a **bitwise operation** to solve this problem efficiently. The idea is correct for positive integers, but the comments contain a small mistake.

## **1. Problem Statement**

Determine whether a positive integer can be represented as the sum of two or more consecutive positive integers.

**Input:**

```javascript
n = 10;
n = 16;
n = 5;
n = 15;
```

**Output:**

```javascript
true;
false;
true;
true;
```

**Explanation:**

```plaintext
10 = 1 + 2 + 3 + 4

16 cannot be represented as a sum
of two or more consecutive positive integers.

5 = 2 + 3

15 = 7 + 8
   = 4 + 5 + 6
   = 1 + 2 + 3 + 4 + 5
```

## **2. Explanation of Your Code**

Your implementation:

```javascript
function canBeSumofConsec(n) {
  return (n & (n - 1)) != 0 && n != 0;
}
```

The important expression is:

```javascript
n & (n - 1);
```

It checks whether `n` is a power of two.

- If the result is `0`, `n` is a power of two.
- If the result is non-zero, `n` is not a power of two.

For positive integers:

**A number can be expressed as a sum of two or more consecutive positive integers if and only if it is not a power of two.**

Therefore, your condition works for positive integers within JavaScript's 32-bit bitwise integer range.

### **Bitwise dry run**

Example: `n = 16`

```plaintext
16 = 10000
15 = 01111

     10000
   & 01111
   -------
     00000
```

Result is zero, so 16 is a power of two.

Example: `n = 15`

```plaintext
15 = 01111
14 = 01110

     01111
   & 01110
   -------
     01110
```

Result is non-zero, so 15 is not a power of two.

## **3. Recommended JavaScript Solution**

For general JavaScript positive safe integers, avoid bitwise operators because they convert numbers to signed 32-bit integers.

Use this instead:

```javascript
function canBeSumOfConsecutive(n) {
  if (!Number.isSafeInteger(n) || n <= 0) {
    return false;
  }

  return !Number.isInteger(Math.log2(n));
}

console.log(canBeSumOfConsecutive(10)); // true
console.log(canBeSumOfConsecutive(16)); // false
console.log(canBeSumOfConsecutive(5)); // true
console.log(canBeSumOfConsecutive(15)); // true
```

For exact power-of-two detection without floating-point logarithms, use BigInt:

```javascript
function canBeSumOfConsecutive(n) {
  if (typeof n !== "bigint" || n <= 0n) {
    return false;
  }

  return (n & (n - 1n)) !== 0n;
}

console.log(canBeSumOfConsecutive(10n)); // true
console.log(canBeSumOfConsecutive(16n)); // false
console.log(canBeSumOfConsecutive(5n)); // true
```

## **4. Alternative Approach: Brute Force**

We can directly check whether the number can be represented as a sum of consecutive positive integers.

```javascript
function canBeSumOfConsecutive(n) {
  for (let start = 1; start < n; start++) {
    let sum = 0;

    for (let current = start; sum < n; current++) {
      sum += current;

      if (sum === n && current > start) {
        return true;
      }
    }
  }

  return false;
}

console.log(canBeSumOfConsecutive(10)); // true
console.log(canBeSumOfConsecutive(16)); // false
console.log(canBeSumOfConsecutive(5)); // true
```

This approach explicitly searches for consecutive sequences.

## **5. Complexity Comparison**

| Approach                   | Time complexity         | Space          |
| -------------------------- | ----------------------- | -------------- |
| Bitwise power-of-two check | O(1)                    | O(1)           |
| BigInt bitwise check       | Depends on integer size | O(1) auxiliary |
| Brute force                | O(n)                    | O(1)           |

The BigInt operation has size-dependent computational cost, unlike fixed-width Number bitwise operations.

## **6. Why Does This Mathematical Property Work?**

Every positive integer can be expressed as a sum of consecutive positive integers of length at least two if and only if it has an odd divisor greater than 1.

Examples:

| Number | Odd divisor | Consecutive representation |
| ------ | ----------- | -------------------------- |
| 10     | 5           | 1 + 2 + 3 + 4              |
| 15     | 3, 5        | 7 + 8                      |
| 21     | 3, 7        | 10 + 11                    |
| 16     | None        | Not possible               |
| 32     | None        | Not possible               |

Powers of two have no odd divisor greater than 1, which explains why they cannot be represented this way.

## **7. Senior JavaScript Interview Follow-up Questions**

1. How would you print all possible consecutive sequences whose sum equals N?
2. How would you find the longest consecutive sequence whose sum equals N?
3. How would you solve this problem without using bitwise operators?
4. How would you solve it using a mathematical formula?
5. How would you find consecutive sequences that can include negative numbers?
6. How would you count the total number of possible consecutive representations?
7. How would you optimize the solution for very large numbers using BigInt?
8. How would you generate all sequences using recursion?
9. How would you solve the problem using a sliding window?
10. Why can powers of two never be represented as the sum of two or more consecutive positive integers?

**Interview takeaway:** The most important observation is that a positive integer has a consecutive-positive-integer representation of length at least two exactly when it is not a power of two.

# **Consecutive Number Sum – 10 Interview Follow-up Questions**

We will assume **N is a positive integer** and, unless stated otherwise, consecutive numbers are positive integers.

For example, when `N = 15`, the possible representations are:

```plaintext
15 = 7 + 8
15 = 4 + 5 + 6
15 = 1 + 2 + 3 + 4 + 5
```

An important mathematical observation: a positive integer has a representation as consecutive positive integers of length at least two if and only if it is **not a power of two**.

## **1. Print all possible consecutive sequences whose sum equals N**

**Approach: Try every starting number.**

For each starting number, keep adding consecutive integers until the sum reaches or exceeds `N`.

```javascript
function findAllSequences(n) {
  const result = [];

  for (let start = 1; start < n; start++) {
    let sum = 0;
    const sequence = [];

    for (let current = start; sum < n; current++) {
      sum += current;
      sequence.push(current);

      if (sum === n && sequence.length >= 2) {
        result.push(sequence);
        break;
      }
    }
  }

  return result;
}

console.log(findAllSequences(15));
```

Output:

```javascript
[
  [7, 8],
  [4, 5, 6],
  [1, 2, 3, 4, 5],
];
```

**Complexity:**

- Time: O(N²) worst case.
- Space: O(N²) including returned sequences.

## **2. Find the longest consecutive sequence whose sum equals N**

We can reuse the previous approach and keep the longest valid sequence.

```javascript
function longestSequence(n) {
  let longest = [];

  for (let start = 1; start < n; start++) {
    let sum = 0;
    const sequence = [];

    for (let current = start; sum < n; current++) {
      sum += current;
      sequence.push(current);

      if (sum === n && sequence.length >= 2) {
        if (sequence.length > longest.length) {
          longest = sequence;
        }
        break;
      }
    }
  }

  return longest;
}

console.log(longestSequence(15));
// [1, 2, 3, 4, 5]

console.log(longestSequence(21));
// [1, 2, 3, 4, 5, 6]
```

**Optimization:** We can derive the sequence length directly using a mathematical formula, which avoids building every possible sequence.

## **3. Solve without bitwise operators**

A simple approach is to repeatedly divide the number by two.

If we can keep dividing by two until we reach 1, the original number was a power of two.

```javascript
function canBeSumOfConsecutive(n) {
  if (!Number.isSafeInteger(n) || n <= 0) {
    return false;
  }

  while (n % 2 === 0) {
    n /= 2;
  }

  return n !== 1;
}

console.log(canBeSumOfConsecutive(10)); // true
console.log(canBeSumOfConsecutive(16)); // false
console.log(canBeSumOfConsecutive(15)); // true
console.log(canBeSumOfConsecutive(32)); // false
```

**Complexity:**

- Time: O(log N)
- Space: O(1)

## **4. Solve using a mathematical formula**

Suppose a sequence has:

- Starting number = `a`
- Length = `k`
- Sum = `N`

The sequence is:

\\[ a+(a+1)+(a+2)+\cdots +(a+k-1)=N \\]

Using the arithmetic progression formula:

\\[ N=\frac{k(2a+k-1)}{2} \\]

Rearrange:

\\[ a=\frac{2N-k(k-1)}{2k} \\]

A valid sequence exists when:

1. `k >= 2`.
2. The numerator is positive.
3. `a` is a positive integer.

JavaScript implementation:

```javascript
function findSequenceByFormula(n) {
  const result = [];

  for (let k = 2; k * (k - 1) < 2 * n; k++) {
    const numerator = 2 * n - k * (k - 1);
    const denominator = 2 * k;

    if (numerator % denominator === 0) {
      const start = numerator / denominator;

      result.push(Array.from({ length: k }, (_, i) => start + i));
    }
  }

  return result;
}

console.log(findSequenceByFormula(15));
```

Output:

```javascript
[
  [7, 8],
  [4, 5, 6],
  [1, 2, 3, 4, 5],
];
```

**Complexity:** O(√N) time for checking possible lengths, plus the cost of constructing the returned sequences.

## **5. Find consecutive sequences that can include negative numbers**

Now allow the starting number to be negative, zero, or positive.

For example:

```plaintext
N = 5

-1 + 0 + 1 + 2 + 3 = 5
2 + 3 = 5
```

We can use the arithmetic progression formula again, but the starting number is no longer required to be positive.

For a sequence of length `k`:

\\[ a=\frac{2N-k(k-1)}{2k} \\]

A valid sequence requires `a` to be an integer. Since `a` may be negative, we only need to check possible lengths up to `2N`.

```javascript
function findSequencesIncludingNegative(n) {
  const result = [];

  for (let k = 2; k <= 2 * n; k++) {
    const numerator = 2 * n - k * (k - 1);
    const denominator = 2 * k;

    if (numerator % denominator === 0) {
      const start = numerator / denominator;

      result.push(Array.from({ length: k }, (_, i) => start + i));
    }
  }

  return result;
}

console.log(findSequencesIncludingNegative(5));
```

Output:

```javascript
[
  [2, 3],
  [-1, 0, 1, 2, 3],
];
```

**Why is the length bounded?**

For an integer starting value, the formula requires:

\\[ k \mid 2N \\]

Therefore, `k` cannot exceed `2N`.

**Complexity:** O(N²) time including sequence construction; O(N²) output space in the worst case.

## **6. Count the total number of possible consecutive representations**

Instead of storing sequences, just count valid lengths.

```javascript
function countConsecutiveRepresentations(n) {
  let count = 0;

  for (let k = 2; k * (k - 1) < 2 * n; k++) {
    const numerator = 2 * n - k * (k - 1);
    const denominator = 2 * k;

    if (numerator % denominator === 0) {
      count++;
    }
  }

  return count;
}

console.log(countConsecutiveRepresentations(15)); // 3
console.log(countConsecutiveRepresentations(10)); // 2
console.log(countConsecutiveRepresentations(16)); // 0
```

This counts representations using **positive consecutive integers**.

For `N = 15`:

```plaintext
7 + 8
4 + 5 + 6
1 + 2 + 3 + 4 + 5

Total = 3
```

**Complexity:**

- Time: O(√N)
- Space: O(1)

The reason for O(√N) is that the sequence length must satisfy `k(k - 1) < 2N`.

## **7. Optimize for very large numbers using BigInt**

JavaScript `Number` cannot represent every integer exactly beyond `Number.MAX_SAFE_INTEGER`.

Use `BigInt` for exact arithmetic.

```javascript
function findSequencesBigInt(n) {
  if (typeof n !== "bigint" || n <= 0n) {
    throw new Error("N must be a positive BigInt");
  }

  const result = [];

  for (let k = 2n; k * (k - 1n) < 2n * n; k++) {
    const numerator = 2n * n - k * (k - 1n);
    const denominator = 2n * k;

    if (numerator % denominator === 0n) {
      const start = numerator / denominator;
      const sequence = [];

      for (let i = 0n; i < k; i++) {
        sequence.push(start + i);
      }

      result.push(sequence);
    }
  }

  return result;
}

console.log(findSequencesBigInt(15n));
// [[7n, 8n], [4n, 5n, 6n], [1n, 2n, 3n, 4n, 5n]]
```

**Important:**

- Use `2n`, `1n`, and other BigInt literals.
- Do not mix `Number` and `BigInt` in arithmetic.
- BigInt avoids precision loss, but it does not make huge computations automatically fast.
- Returning every sequence can consume substantial memory.

If you only need to know whether a representation exists, use the power-of-two property with BigInt instead:

```javascript
function canBeRepresentedBigInt(n) {
  if (n <= 0n) return false;

  return (n & (n - 1n)) !== 0n;
}

console.log(canBeRepresentedBigInt(15n)); // true
console.log(canBeRepresentedBigInt(16n)); // false
```

## **8. Generate all sequences using recursion**

We can recursively try adding the next consecutive number.

```javascript
function findSequencesRecursive(n) {
  const result = [];

  function search(start, sum, sequence) {
    if (sum === n) {
      if (sequence.length >= 2) {
        result.push([...sequence]);
      }
      return;
    }

    if (sum > n) return;

    sequence.push(start);

    search(start + 1, sum + start, sequence);

    sequence.pop();
  }

  for (let start = 1; start < n; start++) {
    search(start, 0, []);
  }

  return result;
}

console.log(findSequencesRecursive(15));
```

Output:

```javascript
[
  [7, 8],
  [4, 5, 6],
  [1, 2, 3, 4, 5],
];
```

**How recursion works:**

For `N = 15`, starting at 4:

```plaintext
search(4, 0, [])
    |
search(5, 4, [4])
    |
search(6, 9, [4, 5])
    |
search(7, 15, [4, 5, 6])
    |
    Found: [4, 5, 6]
```

`pop()` performs backtracking, restoring the sequence before exploring another branch.

**Complexity:** O(N²) worst-case time across all starting values, including sequence construction; O(N) maximum recursion depth, excluding output storage.

## **9. Solve using a sliding window**

This is a particularly useful interview approach when all numbers are positive.

Maintain:

- `start`: first number in the window.
- `end`: last number in the window.
- `sum`: sum of all numbers in the window.

Rules:

1. If `sum === n`, save the sequence.
2. If `sum < n`, expand the window by increasing `end`.
3. If `sum > n`, shrink the window by increasing `start`.

```javascript
function findSequencesSlidingWindow(n) {
  const result = [];

  let start = 1;
  let end = 1;
  let sum = 0;

  while (start < n) {
    if (sum < n) {
      sum += end;
      end++;
    } else if (sum > n) {
      sum -= start;
      start++;
    } else {
      if (end - start >= 2) {
        result.push(Array.from({ length: end - start }, (_, i) => start + i));
      }

      sum -= start;
      start++;
    }
  }

  return result;
}

console.log(findSequencesSlidingWindow(15));
```

Output:

```javascript
[
  [7, 8],
  [4, 5, 6],
  [1, 2, 3, 4, 5],
];
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(1), excluding returned sequences.
- Output space depends on the number and lengths of the sequences.

**Important interview point:** Sliding window works here because all numbers are positive. If negative numbers are allowed, expanding or shrinking the window does not guarantee that the sum moves in the expected direction.

## **10. Why can powers of two never be represented as sums of two or more consecutive positive integers?**

We can prove this using the arithmetic progression formula:

\\[ N=\frac{k(2a+k-1)}{2} \\]

Assume `N` is a power of two:

\\[ N=2^m \\]

There are two cases.

**Case 1: The sequence length&#x20;**`k`**&#x20;is odd.**

Since `k` is odd, the formula can be written as:

\\[ N=k\left(a+\frac{k-1}{2}\right) \\]

Therefore, `k` must divide `N`.

But the only odd positive divisor of a power of two is `1`.

That means `k = 1`, which contradicts our requirement that the sequence contains at least two numbers.

**Case 2: The sequence length&#x20;**`k`**&#x20;is even.**

Rewrite the formula:

\\[ N=\frac{k}{2}(2a+k-1) \\]

Because `k` is even, `2a+k-1` is odd.

But `N` is a power of two, so its only odd divisor is `1`.

Therefore:

\\[ 2a+k-1=1 \\]

This is impossible because `a >= 1` and `k >= 2`.

Both cases lead to contradictions.

Therefore, a power of two cannot be expressed as the sum of two or more consecutive positive integers.

**Visual example: 16**

# **16**

Power of two

```plaintext
16 = 2 × 2 × 2 × 2
```

No valid consecutive-positive-integer representation exists.

**Visual example: 15**

# **15**

Not a power of two

```plaintext
15 = 7 + 8
   = 4 + 5 + 6
   = 1 + 2 + 3 + 4 + 5
```

## **Complexity summary**

| Question | Approach                       | Time complexity                               |
| -------- | ------------------------------ | --------------------------------------------- |
| 1        | Generate all sequences         | O(N log N)                                    |
| 2        | Find longest sequence          | O(N log N)                                    |
| 3        | Repeated division by 2         | O(log N)                                      |
| 4        | Arithmetic progression formula | O(√N)                                         |
| 5        | Allow negative starting values | O(N), excluding output construction           |
| 6        | Count valid lengths            | O(√N)                                         |
| 7        | BigInt formula                 | O(√N) iterations, with BigInt operation costs |
| 8        | Recursion and backtracking     | O(N log N)                                    |
| 9        | Sliding window                 | O(N)                                          |
| 10       | Mathematical proof             | O(1)                                          |

_These are high-level bounds; generating and returning sequences adds output-construction costs. The O(N log N) bounds for Questions 1, 2, and 8 come from trying each starting number and extending its sequence._

## **Important interview takeaways**

1. Recognize the power-of-two property for the simple existence check.
2. Use the arithmetic progression formula to find actual sequences.
3. Use sliding window when all values are positive.
4. Use BigInt when integer precision exceeds JavaScript's safe Number range.
5. Do not use ordinary sliding window when negative values are allowed.
6. Distinguish between finding one representation, counting representations, and generating all representations.

**One important correction for Question 5:** For `N = 5`, allowing negative and zero values gives three representations, not just two:

```plaintext
2 + 3 = 5
-1 + 0 + 1 + 2 + 3 = 5
-4 + -3 + -2 + -1 + 0 + 1 + 2 + 3 + 4 + 5 = 5
```

The code in Question 5 generates all three.
