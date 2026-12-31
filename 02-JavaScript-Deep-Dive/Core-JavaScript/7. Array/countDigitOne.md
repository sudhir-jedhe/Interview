***countDigitOne.md***

Both of the functions you've written aim to count how many times the digit **1** appears in all numbers from **1** to **n**. The logic of both functions is based on processing each digit of **n** and examining how many times **1** can appear at that digit's position.

### Let's break down the logic

#### **First Version (Using `Math.floor` to find the current, higher, and lower digits)**

```javascript
function countDigitOne(n) {
    if (n <= 0) return 0;
    
    let count = 0;
    let factor = 1; // To track the digit positions
    
    while (factor <= n) {
        let current = Math.floor(n / factor) % 10; // Current digit
        let higher = Math.floor(n / (factor * 10)); // Higher digits
        let lower = n % factor; // Lower digits
        
        if (current === 0) {
            count += higher * factor;
        } else if (current === 1) {
            count += higher * factor + lower + 1;
        } else {
            count += (higher + 1) * factor;
        }
        
        factor *= 10;
    }
    
    return count;
}
```

**Explanation:**

1. **Factor Tracking:** This keeps track of the digit position, starting from the least significant digit (ones place).
   - Example: Start with `factor = 1`, then `factor = 10`, `factor = 100`, etc.

2. **For each digit position (ones, tens, hundreds, etc.):**
   - **Current digit**: The digit in the current position.
   - **Higher digits**: Digits to the left of the current digit (used to calculate the total number of times `1` appears).
   - **Lower digits**: Digits to the right of the current digit (used to adjust the count for the current position).

3. **Counting Logic:**
   - If the **current digit** is `0`, then the number of times `1` can appear in this digit's place is determined by the number of higher digits.
   - If the **current digit** is `1`, then `1` appears in this position plus the number of possible lower digits, plus `1` for the current digit itself.
   - If the **current digit** is greater than `1`, then all positions in this digit are valid for `1` to appear, so the count is incremented by `higher + 1`.

4. **Factor Update:** Multiply the `factor` by 10 after each iteration to move to the next digit.

#### **Second Version (With `high`, `cur`, and `low` variables)**

```javascript
function countDigitOne(n) {
    let count = 0;
    let digit = 1;
  
    while (digit <= n) {
      const high = Math.floor(n / (digit * 10)); // Count 1s in the high digits (e.g., hundreds, thousands)
      const cur = n % (digit * 10); // Current digit (tens place)
      const low = Math.floor(cur / digit); // Count 1s in the low digits (e.g., ones)
  
      if (cur < digit) {
        count += high * digit; // No 1s in the current digit (tens place)
      } else if (cur === digit) {
        count += high * digit + low + 1; // All 1s in the current digit + remaining low digits + 1 (for the current digit itself)
      } else {
        count += (high + 1) * digit; // All 1s in the current digit and high digits
      }
  
      digit *= 10; // Move to the next digit position (hundreds, thousands, etc.)
    }
  
    return count;
}
```

**Explanation:**

1. **Digit Tracking (`digit`):** This starts at `1` (ones place) and increases by a factor of 10 (tens, hundreds, etc.) after each iteration.

2. **Breaking down the number:**
   - **High**: The higher digits to the left of the current digit.
   - **Cur**: The entire number modulo the current digit place (`digit * 10`), representing the current and lower digits.
   - **Low**: The current digit itself, derived from `cur / digit`.

3. **Counting Logic:**
   - If the **current digit** is less than the `digit`, then `1` cannot appear at this position. We count all the `1`s that can appear in the higher digits (higher * digit).
   - If the **current digit** is exactly `digit`, we count all `1`s in the higher digits and the lower digits, plus one for the current digit itself.
   - If the **current digit** is greater than the `digit`, then `1` can appear in all numbers at this digit's position, including higher digits, so the count is incremented by `(high + 1) * digit`.

4. **Digit Update:** Multiply `digit` by 10 to move to the next position.

### **Examples:**

1. **Example 1 (`countDigitOne(13)`)**
   - The digit `1` appears 6 times in numbers from 1 to 13: `1, 10, 11, 12, 13`.

   Both implementations will correctly return `6`.

2. **Example 2 (`countDigitOne(0)`)**
   - There are no numbers from 1 to 0, so the count is `0`.

   Both implementations will correctly return `0`.

3. **Example 3 (`countDigitOne(100)`)**
   - The digit `1` appears 21 times in numbers from 1 to 100. Numbers where `1` appears include `1, 10-19, 21, 31, ..., 91`.

   Both implementations will correctly return `21`.

---

### **Summary of Differences:**

- **First version:** Uses `Math.floor()` to extract the current digit, higher digits, and lower digits.
- **Second version:** Extracts `high`, `cur`, and `low` by dividing and taking modulo with respect to the current digit, but both essentially follow the same logic.

Both functions will give you the correct count of how many times the digit `1` appears in numbers from `1` to `n`. The overall approach and the logic used in both implementations are quite similar, and they work for large inputs efficiently by reducing the problem to each digit place rather than iterating through each number individually.

# `countDigitOne.md`**&#x20;– LeetCode 233: Number of Digit One**

Your two implementations use the same mathematical approach: **count how many times digit&#x20;**`1`**&#x20;occurs at each decimal position**, rather than checking every number individually.

Both are correct for non-negative safe integers, but the explanations for the second implementation need one important correction: `cur` is not the current digit. It contains the current digit and all lower digits.

## **1. Recommended implementation**

I recommend the first version because `higher`, `current`, and `lower` make the positional counting logic easier to understand.

```javascript
function countDigitOne(n) {
  if (n <= 0) return 0;

  let count = 0;

  for (let factor = 1; factor <= n; factor *= 10) {
    const current = Math.floor(n / factor) % 10;
    const higher = Math.floor(n / (factor * 10));
    const lower = n % factor;

    if (current === 0) {
      count += higher * factor;
    } else if (current === 1) {
      count += higher * factor + lower + 1;
    } else {
      count += (higher + 1) * factor;
    }
  }

  return count;
}

console.log(countDigitOne(13));  // 6
console.log(countDigitOne(100)); // 21
console.log(countDigitOne(0));   // 0
```

## **2. Understand the mathematical logic**

For each position, divide the number into three parts:

**Example: n = 21345**

# **21**

Higher

# **3**

Current

# **45**

Lower

For the hundreds position, factor = 100.

- `higher`: digits to the left of the current position.
- `current`: digit at the current position.
- `lower`: digits to the right of the current position.

The counting rules are:

| Current digit  | Number of occurrences of 1    |
| -------------- | ----------------------------- |
| 0              | `higher × factor`             |
| 1              | `higher × factor + lower + 1` |
| Greater than 1 | `(higher + 1) × factor`       |

**Why these formulas work:**

- If current is 0, only complete cycles of the current position contribute.
- If current is 1, complete cycles contribute, plus the partial range represented by `lower`.
- If current is greater than 1, the current position completes one additional full cycle.

## **3. Important correction: Your second implementation is incorrect**

Your second version contains this logic:

```javascript
const high = Math.floor(n / (digit * 10));
const cur = n % (digit * 10);
const low = Math.floor(cur / digit);

if (cur < digit) {
  count += high * digit;
} else if (cur === digit) {
  count += high * digit + low + 1;
} else {
  count += (high + 1) * digit;
}
```

The problem is that `cur` represents the current digit **and the lower digits together**. Comparing `cur` directly with `digit` does not correctly distinguish all three cases.

For example, `countDigitOne(13)` would return `12` instead of `6`.

Here is the corrected version using the `high` and `remainder` approach:

```javascript
function countDigitOne(n) {
  if (n <= 0) return 0;

  let count = 0;

  for (let digit = 1; digit <= n; digit *= 10) {
    const high = Math.floor(n / (digit * 10));
    const remainder = n % (digit * 10);

    if (remainder < digit) {
      count += high * digit;
    } else if (remainder < 2 * digit) {
      count += high * digit + remainder - digit + 1;
    } else {
      count += (high + 1) * digit;
    }
  }

  return count;
}

console.log(countDigitOne(13));  // 6
console.log(countDigitOne(100)); // 21
```

This version uses the same mathematical principle as the first implementation.

## **4. Dry run:&#x20;**`countDigitOne(13)`

# **Answer = 6**

| Position  | Higher | Current | Lower | Contribution |
| --------- | ------ | ------- | ----- | ------------ |
| Ones (1)  | 1      | 3       | 0     | 2            |
| Tens (10) | 0      | 1       | 3     | 4            |
| **Total** |        |         |       | **6**        |

**Explanation**

- Ones position: `1` appears in 1 and 11 → 2 times.
- Tens position: `1` appears in 10, 11, 12, 13 → 4 times.
- Total: 2 + 4 = 6.

## **5. Complexity analysis**

| Approach                          | Time complexity | Auxiliary space |
| --------------------------------- | --------------- | --------------- |
| Brute force: inspect every number | O(n log n)      | O(1)            |
| Positional counting               | O(log₁₀ n)      | O(1)            |
| Corrected high/remainder version  | O(log₁₀ n)      | O(1)            |

The positional approach processes each decimal digit once. It is substantially more efficient for large inputs.

**JavaScript limitation:** These implementations use `Number`. For reliable integer results, keep `n` within `Number.MAX_SAFE_INTEGER` (`9007199254740991`). Also, `n` should be a non-negative integer.

## **6. Edge cases to test**

| Input | Expected output | Reason                      |
| ----- | --------------- | --------------------------- |
| 0     | 0               | No numbers to count         |
| 1     | 1               | One occurrence              |
| 9     | 1               | Only number 1               |
| 10    | 2               | Numbers 1 and 10            |
| 11    | 4               | Number 11 contains two ones |
| 13    | 6               | Standard example            |
| 20    | 12              | Includes 1 and 10–19        |
| 99    | 20              | Two decimal positions       |
| 100   | 21              | Includes 100                |
| 101   | 23              | Two additional occurrences  |

## **7. Alternative: Brute-force solution**

This is easier to understand but inefficient for large inputs.

```javascript
function countDigitOneBruteForce(n) {
  let count = 0;

  for (let i = 1; i <= n; i++) {
    for (const char of String(i)) {
      if (char === "1") {
        count++;
      }
    }
  }

  return count;
}

console.log(countDigitOneBruteForce(13)); // 6
```

Complexity:

- Time: O(n log n)
- Auxiliary space: O(log n) for the string representation of a number.

Use this approach to verify small test cases, not for large constraints.

## **8. Senior JavaScript interview questions**

**Interview practice**

14/14 revealed

1.Why don't we iterate from 1 to n in the optimized solution?

That would require O(n log n) work. Positional counting calculates all occurrences at each decimal place in O(log n) time.

2.What do higher, current, and lower represent?

They represent the digits to the left, the digit at the current position, and the digits to the right.

3.Why do we add higher × factor when current is zero?

Only complete cycles contribute occurrences at the current position. There is no additional partial cycle containing 1.

4.Why do we add lower + 1 when current is one?

The current partial cycle includes values from the beginning of that cycle through the current lower portion, inclusive.

5.Why do we add (higher + 1) × factor when current is greater than one?

The current position has completed an additional full cycle containing the digit 1.

6.What is the time complexity?

O(log₁₀ n), because the loop processes one decimal position per iteration.

7.What is the auxiliary space complexity?

O(1), because only a fixed number of variables are used.

8.Why is the second implementation in the original notes incorrect?

It compares the entire remainder with the place value instead of checking whether the remainder is below one place, between one and two places, or above two places.

9.How would you count digit 2 instead of digit 1?

Use the same positional logic, replacing the target digit with 2. For a general digit d, compare the current digit against d.

10.How would you count occurrences of every digit from 0 to 9?

Apply positional counting separately for each digit, with special handling for leading zeros when counting zero.

11.Why must leading zeros be handled differently when counting zero?

Numbers are represented without leading zeros. For example, 007 is actually 7, so those leading zero positions must not be counted.

12.What JavaScript issue can occur for very large n?

Number uses floating-point representation and cannot represent every integer beyond Number.MAX_SAFE_INTEGER exactly. BigInt is needed for larger integer inputs.

13.Why does the number 11 contribute two occurrences?

It has a 1 in both its tens and ones positions. Positional counting naturally counts each occurrence separately.

14.Can the algorithm work for negative numbers?

The standard problem counts from 1 to n, so negative values are outside its intended input domain. Returning zero for n <= 0 is a convenient guard.

Hide all answers

## **Final interview takeaway**

Remember this formula for counting digit `1`:

\\[ \text{count} = \begin{cases} higher \times factor & current = 0\\\ higher \times factor + lower + 1 & current = 1\\\ (higher+1)\times factor & current > 1 \end{cases} \\]

The key senior-level concept is **mathematical positional counting**: count occurrences independently at each digit position instead of iterating through every number.
