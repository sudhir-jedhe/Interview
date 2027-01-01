# **Find the Largest Perfect Square in an Array**

Your two implementations are correct for positive integer arrays. Both find the largest perfect square.

There is one important difference: the first sorts and modifies the original array, while the second scans the array without modifying it.

## **1. Problem Statement**

Given an array of numbers, find the **largest positive perfect square**.

A perfect square is a number whose square root is an integer.

Examples:

```plaintext
1  = 1 × 1
4  = 2 × 2
9  = 3 × 3
16 = 4 × 4
25 = 5 × 5
```

## **2. Input**

```javascript
[16, 20, 25, 2, 3, 10];
```

## **3. Output**

```javascript
25;
```

## **4. Explanation**

- `16` is a perfect square.
- `25` is a perfect square.
- `20`, `2`, `3`, and `10` are not perfect squares.
- The largest perfect square is `25`.

## **5. Approach 1: Sorting + Math.sqrt()**

Your first approach:

```javascript
function perfectSquare(arr) {
  arr.sort((a, b) => b - a);

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0 && Math.sqrt(arr[i]) % 1 === 0) {
      return arr[i];
    }
  }

  return -1;
}

console.log(perfectSquare([17, 20, 27, 2, 3, 10]));
// -1

console.log(perfectSquare([16, 20, 25, 2, 3, 10]));
// 25
```

### **How it works**

1. Sort the array in descending order.
2. Check each element using `Math.sqrt()`.
3. If the square root is an integer, return it immediately.
4. If no perfect square exists, return `-1`.

Because the array is sorted in descending order, the first perfect square is the largest.

**Complexity:**

- Time: O(n log n) for sorting + O(n) scanning.
- Auxiliary space: Depends on the sorting implementation.
- Mutates the original array.

## **6. Approach 2: Linear Search + Math.sqrt()**

Your second approach is better because it does not need sorting.

```javascript
function perfectSquare(arr) {
  let max = -1;

  for (const num of arr) {
    if (num > 0 && Number.isInteger(Math.sqrt(num))) {
      max = Math.max(max, num);
    }
  }

  return max;
}

console.log(perfectSquare([17, 20, 27, 2, 3, 10]));
// -1

console.log(perfectSquare([16, 20, 25, 2, 3, 10]));
// 25
```

### **How it works**

For every element:

1. Calculate its square root.
2. Check whether the square root is an integer.
3. If it is, update the maximum value.
4. Return the maximum after scanning the array.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).
- Does not modify the original array.

Recommended

&#x20;This is better than sorting when you only need the largest perfect square.

## **7. Alternative: Use Math.floor()**

You can also check whether the square root equals its floor value.

```javascript
function perfectSquare(arr) {
  let max = -1;

  for (const num of arr) {
    const sqrt = Math.sqrt(num);

    if (num > 0 && sqrt === Math.floor(sqrt)) {
      max = Math.max(max, num);
    }
  }

  return max;
}
```

`Number.isInteger()` is generally clearer for this particular check.

## **8. Alternative: Binary Search**

For positive integer values, binary search can determine whether a number is a perfect square without relying on floating-point square-root calculations.

```javascript
function isPerfectSquare(num) {
  if (!Number.isSafeInteger(num) || num <= 0) {
    return false;
  }

  let left = 1;
  let right = Math.min(num, 94906265);

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    const square = mid * mid;

    if (square === num) {
      return true;
    }

    if (square < num) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
}

function perfectSquare(arr) {
  let max = -1;

  for (const num of arr) {
    if (isPerfectSquare(num)) {
      max = Math.max(max, num);
    }
  }

  return max;
}

console.log(perfectSquare([16, 20, 25, 2, 3, 10]));
// 25
```

The upper bound `94906265` is the integer square root of the largest JavaScript safe integer.

**Complexity:**

- Time: O(n log M), where M is the largest input value.
- Auxiliary space: O(1).

This is useful when you want an integer-based check, although the square-root approach is simpler for ordinary safe integer inputs.

## **9. Important Edge Cases**

| Input          | Expected output | Reason                                       |
| -------------- | --------------- | -------------------------------------------- |
| `[]`           | -1              | Empty array                                  |
| `[2, 3, 5]`    | -1              | No perfect square                            |
| `[4, 9, 16]`   | 16              | Largest square                               |
| `[-4, -9, 16]` | 16              | Ignore negatives                             |
| `[0, 4, 9]`    | 9               | Ignore zero under positive-square definition |
| `[1, 1, 4]`    | 4               | Duplicate squares                            |
| `[25, 25, 16]` | 25              | Largest square                               |

**Precision warning:** `Math.sqrt()` uses floating-point arithmetic. For integer inputs within JavaScript's safe integer range, it is a practical approach. For arbitrary-size integers, use BigInt and an integer square-root algorithm.

## **10. Interview Follow-up Questions**

1. Find all perfect squares in an array.
2. Find the smallest perfect square in an array.
3. Count the number of perfect squares.
4. Find the first perfect square without sorting.
5. Find the second-largest perfect square.
6. Check whether a number is a perfect square without using `Math.sqrt()`.
7. Find perfect squares in a given range `[L, R]`.
8. Find the nearest perfect square to a given number.
9. Handle very large integers using BigInt.
10. Find the largest perfect square without modifying the original array.

## **Final comparison**

| Approach                  | Time       | Extra space    | Mutates input? |
| ------------------------- | ---------- | -------------- | -------------- |
| Sorting                   | O(n log n) | Sort-dependent | Yes            |
| Linear scan               | O(n)       | O(1)           | No             |
| Binary search per element | O(n log M) | O(1)           | No             |

**Interview recommendation:** Use the second approach (linear scan). It is optimal for this problem because you only need the largest perfect square, not a sorted array.

# **Perfect Square in JavaScript – 10 Interview Follow-up Questions**

First, let's understand your original implementation.

## **Original problem: Find the largest perfect square**

**Problem Statement:** Given an array of numbers, find the largest positive perfect square. Return `-1` if no perfect square exists.

**Input:**

```javascript
[16, 20, 25, 2, 3, 10];
```

**Output:**

```javascript
25;
```

### **Approach 1: Sort + Math.sqrt()**

```javascript
function perfectSquare(arr) {
  arr.sort((a, b) => b - a);

  for (const num of arr) {
    if (num > 0 && Number.isInteger(Math.sqrt(num))) {
      return num;
    }
  }

  return -1;
}
```

- Time: O(n log n)
- Space: Depends on the JavaScript sorting implementation.
- Drawback: Modifies the original array.

### **Approach 2: Single loop (better)**

```javascript
function perfectSquare(arr) {
  let max = -1;

  for (const num of arr) {
    if (num > 0 && Number.isInteger(Math.sqrt(num))) {
      max = Math.max(max, num);
    }
  }

  return max;
}
```

- Time: O(n)
- Auxiliary space: O(1).
- Advantage: Does not modify the original array.

## **1. Find all perfect squares in an array**

**Input:**

```javascript
[1, 4, 10, 16, 20, 25, 30, 36];
```

**Output:**

```javascript
[1, 4, 16, 25, 36];
```

### **Solution**

```javascript
function findPerfectSquares(arr) {
  return arr.filter((num) => num > 0 && Number.isInteger(Math.sqrt(num)));
}

console.log(findPerfectSquares([1, 4, 10, 16, 20, 25, 30, 36]));

// [1, 4, 16, 25, 36]
```

**Explanation:**

- `Math.sqrt(num)` calculates the square root.
- `Number.isInteger()` checks whether the square root is an integer.
- `filter()` retains only perfect squares.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(n) for the output.

## **2. Find the smallest perfect square in an array**

**Input:**

```javascript
[25, 16, 10, 4, 36, 9];
```

**Output:**

```javascript
4;
```

### **Solution**

```javascript
function smallestPerfectSquare(arr) {
  let min = Infinity;

  for (const num of arr) {
    if (num > 0 && Number.isInteger(Math.sqrt(num)) && num < min) {
      min = num;
    }
  }

  return min === Infinity ? -1 : min;
}

console.log(smallestPerfectSquare([25, 16, 10, 4, 36, 9]));

// 4
```

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

## **3. Count the number of perfect squares**

**Input:**

```javascript
[1, 4, 10, 16, 20, 25, 36];
```

**Output:**

```javascript
5;
```

### **Solution**

```javascript
function countPerfectSquares(arr) {
  let count = 0;

  for (const num of arr) {
    if (num > 0 && Number.isInteger(Math.sqrt(num))) {
      count++;
    }
  }

  return count;
}

console.log(countPerfectSquares([1, 4, 10, 16, 20, 25, 36]));

// 5
```

**Alternative using filter:**

```javascript
const count = arr.filter(
  (num) => num > 0 && Number.isInteger(Math.sqrt(num)),
).length;
```

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1) for the loop solution.

## **4. Find the first perfect square without sorting**

**Input:**

```javascript
[10, 25, 16, 4, 36];
```

**Output:**

```javascript
25;
```

### **Solution**

```javascript
function firstPerfectSquare(arr) {
  for (const num of arr) {
    if (num > 0 && Number.isInteger(Math.sqrt(num))) {
      return num;
    }
  }

  return -1;
}

console.log(firstPerfectSquare([10, 25, 16, 4, 36]));

// 25
```

**Explanation:**

The loop returns immediately when it finds the first perfect square.

Unlike finding the largest square, we don't need to examine the entire array.

**Complexity:**

- Best case: O(1).
- Worst case: O(n).
- Auxiliary space: O(1).

## **5. Find the second-largest perfect square**

**Input:**

```javascript
[16, 20, 25, 2, 3, 10, 36, 49];
```

**Output:**

```javascript
36;
```

Here, the largest is `49` and the second-largest distinct perfect square is `36`.

### **Solution: Single pass**

```javascript
function secondLargestPerfectSquare(arr) {
  let largest = -1;
  let secondLargest = -1;

  for (const num of arr) {
    if (num <= 0 || !Number.isInteger(Math.sqrt(num))) {
      continue;
    }

    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num < largest && num > secondLargest) {
      secondLargest = num;
    }
  }

  return secondLargest;
}

console.log(secondLargestPerfectSquare([16, 20, 25, 2, 3, 10, 36, 49]));

// 36
```

**Explanation:**

We maintain two variables:

- `largest`: Largest perfect square found.
- `secondLargest`: Second-largest distinct perfect square.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

**Edge case:**

```javascript
secondLargestPerfectSquare([4, 4, 4]);
// -1
```

This implementation requires two distinct perfect-square values.

## **6. Check whether a number is a perfect square without using Math.sqrt()**

Use binary search.

**Input:**

```javascript
25;
```

**Output:**

```javascript
true;
```

### **Solution**

```javascript
function isPerfectSquare(num) {
  if (!Number.isSafeInteger(num) || num < 0) {
    return false;
  }

  if (num < 2) return true;

  let left = 1;
  let right = Math.floor(num / 2);

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const square = mid * mid;

    if (square === num) {
      return true;
    }

    if (square < num) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
}

console.log(isPerfectSquare(25)); // true
console.log(isPerfectSquare(26)); // false
console.log(isPerfectSquare(0)); // true
```

**Explanation:**

For `25`:

```plaintext
left = 1, right = 12
mid = 6 → 36 > 25 → move left side

left = 1, right = 5
mid = 3 → 9 < 25 → move right side

left = 4, right = 5
mid = 4 → 16 < 25 → move right side

left = 5, right = 5
mid = 5 → 25 === 25

Result: true
```

**Complexity:**

- Time: O(log n).
- Auxiliary space: O(1).

## **7. Find perfect squares in a given range [L, R]**

**Problem Statement:** Find all perfect squares between two inclusive boundaries.

**Input:**

```javascript
L = 10;
R = 50;
```

**Output:**

```javascript
[16, 25, 36, 49];
```

### **Solution: Generate squares**

```javascript
function perfectSquaresInRange(L, R) {
  const result = [];

  if (!Number.isSafeInteger(L) || !Number.isSafeInteger(R) || L > R) {
    return result;
  }

  const start = Math.max(1, Math.ceil(Math.sqrt(L)));
  const end = Math.floor(Math.sqrt(R));

  for (let i = start; i <= end; i++) {
    result.push(i * i);
  }

  return result;
}

console.log(perfectSquaresInRange(10, 50));

// [16, 25, 36, 49]
```

**Explanation:**

Instead of checking every number in the range, calculate the square-root boundaries.

```plaintext
L = 10
R = 50

ceil(sqrt(10)) = 4
floor(sqrt(50)) = 7

4² = 16
5² = 25
6² = 36
7² = 49
```

**Complexity:**

- Time: O(√R − √L + 1), proportional to the number of generated squares.
- Space: O(k), where k is the number of results.

## **8. Find the nearest perfect square to a given number**

**Problem Statement:** Find the perfect square closest to the given number.

**Input:**

```javascript
num = 30;
```

**Output:**

```javascript
25;
```

Because:

```plaintext
√30 ≈ 5.47

5² = 25 → Difference = 5
6² = 36 → Difference = 6
```

### **Solution**

```javascript
function nearestPerfectSquare(num) {
  if (!Number.isSafeInteger(num) || num < 0) {
    return -1;
  }

  const root = Math.floor(Math.sqrt(num));

  const lower = root * root;
  const upper = (root + 1) * (root + 1);

  return num - lower <= upper - num ? lower : upper;
}

console.log(nearestPerfectSquare(30)); // 25
console.log(nearestPerfectSquare(35)); // 36
console.log(nearestPerfectSquare(25)); // 25
```

**Tie behavior:** If the distances are equal, this implementation returns the smaller square.

**Complexity:**

- Time: O(1).
- Auxiliary space: O(1).

## **9. Handle very large integers using BigInt**

JavaScript `Number` cannot represent every integer exactly beyond `Number.MAX_SAFE_INTEGER`.

For very large values, use BigInt.

### **BigInt perfect-square checker**

We can use binary search with BigInt, without converting the number to Number.

```javascript
function isPerfectSquareBigInt(num) {
  if (num < 0n) return false;

  if (num < 2n) return true;

  let left = 1n;
  let right = num / 2n;

  while (left <= right) {
    const mid = (left + right) / 2n;
    const square = mid * mid;

    if (square === num) {
      return true;
    }

    if (square < num) {
      left = mid + 1n;
    } else {
      right = mid - 1n;
    }
  }

  return false;
}

console.log(isPerfectSquareBigInt(9007199254740993n)); // false

console.log(isPerfectSquareBigInt(9007199254740994n)); // false

console.log(isPerfectSquareBigInt(9007199321849856n)); // true
```

**Complexity:** O(log n) BigInt arithmetic operations, with the cost of each operation depending on the number of digits/bits.

### **More efficient alternative: Integer square root**

Binary search over the entire range can be improved by implementing an integer square root using Newton's method.

```javascript
function integerSqrt(n) {
  if (n < 0n) {
    throw new RangeError("Negative number");
  }

  if (n < 2n) return n;

  let x = n;
  let y = (x + 1n) / 2n;

  while (y < x) {
    x = y;
    y = (x + n / x) / 2n;
  }

  return x;
}

function isPerfectSquareBigInt(num) {
  if (num < 0n) return false;

  const root = integerSqrt(num);

  return root * root === num;
}

console.log(isPerfectSquareBigInt(100000000000000000000n)); // true
```

Newton's method generally converges much faster than binary search for very large integers.

## **10. Find the largest perfect square without modifying the original array**

Your second implementation already achieves this.

We can also use `reduce()`.

### **Solution**

```javascript
function largestPerfectSquare(arr) {
  return arr.reduce((max, num) => {
    if (num > 0 && Number.isInteger(Math.sqrt(num))) {
      return Math.max(max, num);
    }

    return max;
  }, -1);
}

const numbers = [16, 20, 25, 2, 3, 10];

console.log(largestPerfectSquare(numbers)); // 25

console.log(numbers);
// [16, 20, 25, 2, 3, 10]
```

**Explanation:**

- `reduce()` maintains the largest perfect square.
- If the current number is a perfect square, update the maximum.
- Otherwise, retain the existing maximum.
- The original array is not modified.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

## **Final interview revision**

| #   | Problem                  | Best approach                | Time                  |
| --- | ------------------------ | ---------------------------- | --------------------- |
| 1   | All perfect squares      | `filter()` + `Math.sqrt()`   | O(n)                  |
| 2   | Smallest perfect square  | Single pass                  | O(n)                  |
| 3   | Count perfect squares    | Counter                      | O(n)                  |
| 4   | First perfect square     | Early return                 | O(n)                  |
| 5   | Second-largest square    | Two variables                | O(n)                  |
| 6   | Without `Math.sqrt()`    | Binary search                | O(log n)              |
| 7   | Squares in a range       | Generate squares             | O(k)                  |
| 8   | Nearest perfect square   | Square-root comparison       | O(1)                  |
| 9   | Very large integers      | BigInt + integer square root | Depends on bit length |
| 10  | Largest without mutation | Single pass / reduce         | O(n)                  |

## **Important edge cases**

| Input          | Expected behavior                         |
| -------------- | ----------------------------------------- |
| `[]`           | Return `-1` or `[]`, depending on problem |
| `[2, 3, 5, 7]` | No perfect square → `-1`                  |
| `[0, 1, 4, 9]` | Positive-square version returns `9`       |
| `[-4, -9, 16]` | Return `16`                               |
| `[4, 4, 4]`    | Second-largest distinct square → `-1`     |
| `[25, 16, 36]` | Largest → `36`                            |

**Senior interview tip:** Always clarify whether zero is considered a perfect square. Mathematically, zero is a perfect square because \\(0 = 0^2\\). Your original implementation deliberately excludes zero with `num > 0`. Also clarify whether negative values are ignored and whether the result must be distinct.
