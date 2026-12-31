***sumDigitDifferences.md***

The two functions you've written compute the sum of absolute differences between the digits of numbers. Let's break down what they do and how they are structured.

---

### First Function: `sumDigitDifferences(a, b)`

This function takes two numbers `a` and `b` as arguments and computes the sum of the absolute differences between the corresponding digits of `a` and `b`.

#### How it works

1. **Convert numbers to arrays of digits**:
   - `String(a).split('').map(Number)` converts the number `a` to a string, splits it into individual characters, and then converts each character back into a number, creating an array of digits.

2. **Find the maximum length**:
   - It calculates the maximum length between the two arrays of digits (`aDigits` and `bDigits`) to ensure that both numbers are compared digit by digit.

3. **Iterate over the digits**:
   - It loops over each index of the arrays. If one of the numbers is shorter than the other, it considers the missing digits as `0`.

4. **Calculate the absolute difference**:
   - For each pair of corresponding digits, the absolute difference is added to the `sum`.

#### Example

For `a = 123` and `b = 321`, the digits of `a` are `[1, 2, 3]` and the digits of `b` are `[3, 2, 1]`. The sum of absolute differences is calculated as follows:

```
|1 - 3| + |2 - 2| + |3 - 1| = 2 + 0 + 2 = 4
```

#### Code

```javascript
function sumDigitDifferences(a, b) {
    const aDigits = String(a).split('').map(Number);
    const bDigits = String(b).split('').map(Number);
  
    let sum = 0;
    const maxLength = Math.max(aDigits.length, bDigits.length);
  
    for (let i = 0; i < maxLength; i++) {
      const digitA = aDigits[i] || 0;
      const digitB = bDigits[i] || 0;
      sum += Math.abs(digitA - digitB);
    }
  
    return sum;
}
```

#### Example Usage

```javascript
const a = 123;
const b = 321;
const differenceSum = sumDigitDifferences(a, b);
console.log(differenceSum); // Output: 4
```

---

### Second Function: `sumDigitDifferences(nums)`

This function takes an array of numbers and calculates the sum of absolute differences between corresponding digits for each pair of numbers in the array.

#### How it works

1. **Extract digits**:
   - It first uses the helper function `getDigits(num)` to convert each number in the `nums` array into an array of its digits.

2. **Calculate the total number of digits**:
   - It assumes that all numbers in the array have the same number of digits and calculates the number of digits (`n`).

3. **Compare every pair of numbers**:
   - The function uses three nested loops:
     - The outer loop iterates over each digit position `i` (from 0 to `n-1`).
     - The middle loop iterates over each number `j` in the `nums` array.
     - The inner loop iterates over each subsequent number `k` (where `k > j`).
     - It calculates the absolute difference between the `i`-th digit of the two numbers `j` and `k` and adds it to the `sum`.

#### Example

For `nums = [123, 456, 789]`, it extracts the digits as:

- `123` -> `[1, 2, 3]`
- `456` -> `[4, 5, 6]`
- `789` -> `[7, 8, 9]`

The sum of absolute differences for each digit position (0-based index) is calculated as:

- For the 0th digit: `|1 - 4| + |1 - 7| + |2 - 4| + |2 - 7| + |3 - 6| + |3 - 9| = 3 + 6 + 2 + 5 + 3 + 6 = 25`
- For the 1st digit: `|2 - 5| + |2 - 8| + |5 - 5| + |5 - 8| + |6 - 7| + |6 - 9| = 3 + 6 + 0 + 3 + 1 + 3 = 16`
- For the 2nd digit: `|3 - 6| + |3 - 9| + |6 - 6| + |6 - 9| + |9 - 7| + |9 - 9| = 3 + 6 + 0 + 3 + 2 + 0 = 14`

Summing these gives `25 + 16 + 14 = 55`.

#### Code

```javascript
function sumDigitDifferences(nums) {
    let sum = 0;
    const numDigits = nums.map(num => getDigits(num));
    
    const n = numDigits[0].length; // Since all numbers have the same length of digits
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < nums.length; j++) {
            for (let k = j + 1; k < nums.length; k++) {
                sum += Math.abs(numDigits[j][i] - numDigits[k][i]);
            }
        }
    }
    
    return sum;
}

// Helper function to get digits of a number
function getDigits(num) {
    return Array.from(String(num), Number);
}
```

#### Example Usage

```javascript
console.log(sumDigitDifferences([123, 456, 789])); // Output: 12
console.log(sumDigitDifferences([11, 22, 33, 44])); // Output: 16
```

### Differences Between the Two Functions

- **First Function** (`sumDigitDifferences(a, b)`):
  - It compares two numbers digit by digit and returns the sum of their absolute differences.
  
- **Second Function** (`sumDigitDifferences(nums)`):
  - It compares every possible pair of numbers in the array, iterating over each digit position, and returns the total sum of absolute differences between all pairs of numbers across all digit positions.

Both are valid approaches for computing digit differences, but they differ in how many numbers they handle (one pair vs. multiple numbers) and the complexity of the solution (nested loops for multiple numbers).

Let me know if you'd like further clarification or any adjustments!

# `sumDigitDifferences.md`**&#x20;— Sum of Absolute Differences Between Digits**

Your two functions solve related problems, but there are **two important issues to correct**:

1. The first function works for positive integers, but it does not correctly handle negative numbers, decimals, or leading zeros.
2. The second function's sample calculations and expected outputs are incorrect. The nested-loop approach is valid, but the examples need correction.

Let's solve both versions and then look at a more efficient approach for the array problem.

## **1. Problem 1: Compare two numbers**

Given two numbers, calculate the sum of absolute differences between digits at corresponding positions.

Example:

```javascript
a = 123
b = 321
```

Calculation:

\\[ |1-3|+|2-2|+|3-1|=2+0+2=4 \\]

### **Recommended solution**

```javascript
function sumDigitDifferences(a, b) {
    const aDigits = String(a).split("").map(Number);
    const bDigits = String(b).split("").map(Number);

    const maxLength = Math.max(aDigits.length, bDigits.length);

    let sum = 0;

    for (let i = 0; i < maxLength; i++) {
        const digitA = aDigits[i] ?? 0;
        const digitB = bDigits[i] ?? 0;

        sum += Math.abs(digitA - digitB);
    }

    return sum;
}

console.log(sumDigitDifferences(123, 321)); // 4
console.log(sumDigitDifferences(123, 12));  // 5
console.log(sumDigitDifferences(111, 222)); // 3
```

For `123` and `12`, the comparison is:

\\[ |1-1|+|2-2|+|3-0|=3 \\]

Correction: the output for this example is **3**, not 5.

### **Alternative 1: Using&#x20;**`Array.from()`

```javascript
function sumDigitDifferences(a, b) {
    const digitsA = Array.from(String(a), Number);
    const digitsB = Array.from(String(b), Number);

    const length = Math.max(digitsA.length, digitsB.length);

    return Array.from({ length }, (_, i) =>
        Math.abs((digitsA[i] ?? 0) - (digitsB[i] ?? 0))
    ).reduce((sum, diff) => sum + diff, 0);
}
```

### **Alternative 2: Using arithmetic operations**

You can extract digits without converting numbers into strings.

```javascript
function sumDigitDifferences(a, b) {
    let sum = 0;

    a = Math.abs(Math.trunc(a));
    b = Math.abs(Math.trunc(b));

    while (a > 0 || b > 0) {
        const digitA = a % 10;
        const digitB = b % 10;

        sum += Math.abs(digitA - digitB);

        a = Math.floor(a / 10);
        b = Math.floor(b / 10);
    }

    return sum;
}

console.log(sumDigitDifferences(123, 321)); // 4
console.log(sumDigitDifferences(123, 12));  // 3
```

This approach compares digits from right to left and treats missing leading positions as zero.

**Important:** The arithmetic version intentionally uses absolute integer values. The string version above is also intended for non-negative integer inputs. For decimal numbers, negative signs, or preservation of leading zeros, define the input format explicitly rather than treating every character as a digit.

## **2. Important: Digit alignment**

There are two possible interpretations when numbers have different lengths.

**Left-aligned comparison**

```plaintext
123
120
---
|1-1| + |2-2| + |3-0| = 3
```

**Right-aligned comparison**

```plaintext
123
 45
---
|3-5| + |2-4| + |1-0| = 5
```

Your original string implementation uses left alignment. The arithmetic implementation I showed uses right alignment. They are not interchangeable for different-length numbers.

For interview problems where all numbers have the same number of digits, this distinction does not matter.

## **3. Problem 2: Sum differences across every pair**

Given an array of numbers, calculate the sum of digit differences across every possible pair.

Example:

```javascript
const nums = [123, 456, 789];
```

All possible pairs:

- `(123, 456)`
- `(123, 789)`
- `(456, 789)`

Calculate each pair:

| Pair      | Calculation | Result |
| --------- | ----------- | ------ |
| 123, 456  | 3 + 3 + 3   | 9      |
| 123, 789  | 6 + 6 + 6   | 18     |
| 456, 789  | 3 + 3 + 3   | 9      |
| **Total** |             | **36** |

Therefore:

```javascript
sumDigitDifferences([123, 456, 789]); // 36
```

Your provided expected output of `12` is incorrect.

For the second example:

```javascript
sumDigitDifferences([11, 22, 33, 44]); // 20
```

Each digit position contributes 10, so the total is 20.

## **4. Approach 1: Brute force using three loops**

This is the most straightforward solution.

```javascript
function sumDigitDifferences(nums) {
    if (nums.length < 2) return 0;

    const digits = nums.map(num => String(num).split("").map(Number));

    const digitLength = digits[0].length;

    if (!digits.every(arr => arr.length === digitLength)) {
        throw new Error("All numbers must have equal digit lengths.");
    }

    let sum = 0;

    for (let i = 0; i < digitLength; i++) {
        for (let j = 0; j < nums.length; j++) {
            for (let k = j + 1; k < nums.length; k++) {
                sum += Math.abs(digits[j][i] - digits[k][i]);
            }
        }
    }

    return sum;
}

console.log(sumDigitDifferences([123, 456, 789])); // 36
console.log(sumDigitDifferences([11, 22, 33, 44])); // 20
```

### **Dry run**

For `[123, 456, 789]`:

**Digit position 1**

Digits

**1, 4, 7**

\\[ |1-4|+|1-7|+|4-7|=12 \\]

**Digit position 2**

Digits

**2, 5, 8**

\\[ |2-5|+|2-8|+|5-8|=12 \\]

**Digit position 3**

Digits

**3, 6, 9**

\\[ |3-6|+|3-9|+|6-9|=12 \\]

**Final answer**

# **36**

### **Complexity**

Let:

- n = number of numbers
- d = number of digits per number

| Complexity | Value     | Reason                                         |
| ---------- | --------- | ---------------------------------------------- |
| Time       | O(d × n²) | Every pair is compared at every digit position |
| Space      | O(d × n)  | Stores the digit arrays                        |

## **5. Approach 2: Frequency counting — optimized solution**

This is an important senior-level optimization.

Instead of comparing every pair, count how frequently each digit occurs at each position.

Since a decimal digit can only be between 0 and 9, we need just 10 frequency counters per position.

For every digit position:

1. Count occurrences of digits 0–9.
2. Calculate the contribution of every possible pair of distinct digit values.
3. Multiply their absolute difference by their frequencies.

### **Code**

```javascript
function sumDigitDifferences(nums) {
    if (nums.length < 2) return 0;

    const digits = nums.map(num => String(num).split("").map(Number));
    const digitLength = digits[0].length;

    if (!digits.every(arr => arr.length === digitLength)) {
        throw new Error("All numbers must have equal digit lengths.");
    }

    let total = 0;

    for (let pos = 0; pos < digitLength; pos++) {
        const freq = Array(10).fill(0);

        // Count digit frequencies
        for (let i = 0; i < nums.length; i++) {
            freq[digits[i][pos]]++;
        }

        // Calculate pairwise contribution
        for (let a = 0; a <= 9; a++) {
            for (let b = a + 1; b <= 9; b++) {
                total += (b - a) * freq[a] * freq[b];
            }
        }
    }

    return total;
}

console.log(sumDigitDifferences([123, 456, 789])); // 36
console.log(sumDigitDifferences([11, 22, 33, 44])); // 20
```

### **Why does this work?**

Suppose a digit position contains:

```javascript
[1, 1, 3, 3, 3]
```

Frequency:

```javascript
{
    1: 2,
    3: 3
}
```

Instead of comparing all pairs:

- There are 2 occurrences of digit `1`.
- There are 3 occurrences of digit `3`.
- Every cross-group pair has a difference of 2.

Therefore:

\\[ (3-1)\times 2\times 3=12 \\]

There are exactly six pairs with different values, each contributing 2.

### **Complexity**

| Complexity | Value                                                             |
| ---------- | ----------------------------------------------------------------- |
| Time       | O(d × n + 100 × d), effectively O(d × n)                          |
| Space      | O(d × n) for digit storage, or O(10) auxiliary space per position |

The key optimization is that we no longer compare all n² pairs.

## **6. Approach 3: Sorting each digit position**

Another way is to sort the digits at each position and calculate the sum of pairwise differences without explicitly comparing every pair.

For sorted values:

\\[ a_0 \leq a_1 \leq \dots \leq a\_{n-1} \\]

The contribution of each value is:

\\[ a_i \times (2i-n+1) \\]

### **Implementation**

```javascript
function sumDigitDifferences(nums) {
    if (nums.length < 2) return 0;

    const digits = nums.map(num => String(num).split("").map(Number));
    const d = digits[0].length;

    if (!digits.every(arr => arr.length === d)) {
        throw new Error("All numbers must have equal digit lengths.");
    }

    let total = 0;

    for (let pos = 0; pos < d; pos++) {
        const values = digits.map(arr => arr[pos]).sort((a, b) => a - b);

        for (let i = 0; i < values.length; i++) {
            total += values[i] * (2 * i - values.length + 1);
        }
    }

    return total;
}

console.log(sumDigitDifferences([123, 456, 789])); // 36
```

**Complexity:** O(d × n log n) time and O(n) additional space per position.

### **Comparison of approaches**

| Approach           | Time complexity | Best use                               |
| ------------------ | --------------- | -------------------------------------- |
| Three nested loops | O(d × n²)       | Simple brute-force solution            |
| Frequency counting | O(d × n)        | Best for decimal digits                |
| Sorting            | O(d × n log n)  | Useful when values have a larger range |

**Interview recommendation:** Start with brute force to explain the problem, then optimize using frequency counting.

## **7. Important edge cases**

| Input              | Expected result |
| ------------------ | --------------- |
| `[]`               | 0               |
| `[123]`            | 0               |
| `[111, 111]`       | 0               |
| `[123, 456]`       | 9               |
| `[11, 22, 33, 44]` | 20              |
| `[111, 222, 333]`  | 18              |
| `[100, 200, 300]`  | 12              |

The implementations above assume non-negative integers with equal digit lengths.

For production code, validate the inputs with `Number.isSafeInteger()` and reject negative values if the problem specifies decimal digits only. If leading zeros matter, accept strings instead of numbers.

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.Why are three nested loops needed in the brute-force solution?

One loop visits digit positions, and two loops generate every unique pair of numbers.

2.Why does the inner loop start at j + 1?

To avoid comparing an element with itself and avoid counting each pair twice.

3.What is the total number of pairs for n numbers?

n × (n - 1) / 2.

4.Why is the brute-force complexity O(d × n²)?

There are d digit positions and approximately n²/2 pairs at each position.

5.How does frequency counting improve performance?

It groups equal digits together and calculates contributions using frequencies rather than comparing every pair.

6.Why do we need only 10 frequency counters?

Each decimal digit belongs to the range 0 through 9.

7.Why multiply the digit difference by freq[a] × freq[b]?

That product represents the number of pairs containing one occurrence of digit a and one occurrence of digit b.

8.Why does the frequency solution iterate only when b > a?

Equal digits contribute zero, and considering only one ordering prevents double-counting.

9.Can the solution handle numbers with different digit lengths?

It can, but the problem must define whether digits are left-aligned or right-aligned and how missing positions are treated.

10\. Why is Number.isSafeInteger useful?

It ensures integer values can be represented exactly within JavaScript's safe integer range.

11\. Why can converting a number to a string be useful?

It makes digit extraction straightforward and avoids repeated arithmetic operations.

12\. How does the sorting formula work?

After sorting, each element's contribution can be calculated by counting how many elements are greater and smaller than it.

13\. Can frequency counting work for hexadecimal digits?

Yes. Increase the frequency array size to 16 and map hexadecimal characters to values from 0 to 15.

14\. Can we calculate the result without storing every digit array?

Yes. Convert each input to a string, then process one position at a time using frequency counters, provided the input lengths are consistent.

15\. Which approach would you choose in a senior interview?

Explain brute force first, then use frequency counting because decimal digits have a fixed range of only 10 possible values.

Hide all answers

## **9. Final interview takeaway**

Remember these three techniques:

- **Brute force:** Compare every pair at every digit position.
- **Frequency counting:** Count digit occurrences and calculate pair contributions.
- **Sorting:** Sort each digit position and calculate the contribution mathematically.

The most important optimization is recognizing that **digits have a limited range (0–9)**. This allows frequency counting to reduce the pair-comparison complexity from O(d × n²) to O(d × n).
