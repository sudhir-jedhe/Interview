***canThreePartsEqualSum.md***

```js
export function canThreePartsEqualSum(arr) {
  const totalSum = arr.reduce((acc, curr) => acc + curr, 0);
  if (totalSum % 3 !== 0) {
    return false; // Total sum is not divisible by 3
  }

  const targetSum = totalSum / 3;
  let sum = 0;
  let count = 0;

  for (const num of arr) {
    sum += num;
    if (sum === targetSum) {
      count++;
      sum = 0;
    }
  }

  return count >= 3;
}

import { canThreePartsEqualSum } from "./canThreePartsEqualSum.js";

const arr1 = [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1];
console.log(canThreePartsEqualSum(arr1)); // Output: true

const arr2 = [0, 2, 1, -6, 6, 7, 9, -1, 2, 0, 1];
console.log(canThreePartsEqualSum(arr2)); // Output: false

```

The function `canThreePartsEqualSum` checks whether it is possible to split an array `arr` into three contiguous subarrays with equal sum.

### Approach

1. **Calculate Total Sum**:
   - We first compute the total sum of all elements in the array using the `reduce()` function.

2. **Check Divisibility by 3**:
   - If the total sum is not divisible by 3, it's impossible to divide it into three equal parts, so we return `false`.

3. **Set the Target Sum**:
   - If the total sum is divisible by 3, we set `targetSum` to `totalSum / 3`.

4. **Traverse the Array**:
   - We initialize `sum = 0` and `count = 0`. We then iterate through the array and keep adding the elements to `sum`.
   - Whenever `sum` equals `targetSum`, it means we have found a valid partition. We reset `sum = 0` and increment `count`.

5. **Return the Result**:
   - If we can find at least 3 valid partitions, then we return `true`. Otherwise, we return `false`.

### Code Explanation

```javascript
export function canThreePartsEqualSum(arr) {
  // Calculate the total sum of the array elements
  const totalSum = arr.reduce((acc, curr) => acc + curr, 0);

  // If the total sum is not divisible by 3, return false
  if (totalSum % 3 !== 0) {
    return false;
  }

  // Calculate the target sum for each part
  const targetSum = totalSum / 3;
  let sum = 0;  // to accumulate the current sum
  let count = 0;  // to count the number of valid partitions

  // Iterate through the array
  for (const num of arr) {
    sum += num;  // add the current number to the sum

    // If the sum equals the target, we have a valid partition
    if (sum === targetSum) {
      count++;  // increment the partition count
      sum = 0;  // reset sum to start checking the next partition
    }
  }

  // If we found at least 3 valid partitions, return true
  return count >= 3;
}
```

### Example Walkthrough

#### Example 1

```javascript
const arr1 = [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1];
console.log(canThreePartsEqualSum(arr1)); // Output: true
```

**Step-by-Step Execution**:

1. `totalSum = 0 + 2 + 1 - 6 + 6 - 7 + 9 + 1 + 2 + 0 + 1 = 9`.
2. Since `9 % 3 == 0`, we can proceed. The target sum for each partition is `9 / 3 = 3`.
3. Traverse the array:
   - Sum from start until `sum = 3`, count 1 partition, reset sum.
   - Sum from start until `sum = 3`, count 2 partitions, reset sum.
   - Sum from start until `sum = 3`, count 3 partitions, reset sum.
4. We have found 3 partitions, so the function returns `true`.

#### Example 2

```javascript
const arr2 = [0, 2, 1, -6, 6, 7, 9, -1, 2, 0, 1];
console.log(canThreePartsEqualSum(arr2)); // Output: false
```

**Step-by-Step Execution**:

1. `totalSum = 0 + 2 + 1 - 6 + 6 + 7 + 9 - 1 + 2 + 0 + 1 = 21`.
2. Since `21 % 3 == 0`, we can proceed. The target sum for each partition is `21 / 3 = 7`.
3. Traverse the array:
   - Sum from start until `sum = 7`, count 1 partition, reset sum.
   - Sum from start until `sum = 7`, count 2 partitions, reset sum.
   - We cannot get a valid partition for the third subarray because the remaining elements don't sum to `7`.
4. Therefore, the function returns `false`.

### Edge Case Considerations

- **Empty Array**: If `arr` is empty, the total sum will be `0`, which is divisible by `3`, but since we can't form three non-empty subarrays, the function will return `false`.
- **Single Element Arrays**: If the array has fewer than 3 elements, it's impossible to split it into 3 partitions, and the function will return `false`.
- **All Zero Arrays**: If the array contains only zeros, it is trivially split into three equal subarrays.

### Time and Space Complexity

- **Time Complexity**: O(n), where `n` is the length of the array. We only need to traverse the array once to calculate the total sum and once more to check for partitions.
- **Space Complexity**: O(1), as we are using a constant amount of extra space, apart from the input array.

This solution is efficient for the problem and works for any valid array of integers.

canThreePartsEqualSum – JavaScript Interview Explanation
Your solution uses a greedy prefix-sum approach and is close to the optimal solution.

The important requirement is to divide the array into exactly three non-empty, contiguous parts, each having the same sum.

There is one important improvement to make:

Return as soon as you find the first two target-sum partitions. The remaining elements automatically form the third partition because the total sum is three times the target.

This also avoids a subtle issue with counting three target-sum segments without explicitly checking that the third segment is non-empty.

1. Understand the problem
Example:
const arr = [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1];

Total sum:
\[
0+2+1-6+6-7+9+1+2+0+1=9
\]

Target sum:
\[
9/3=3
\]

One valid partition is:
Part 1
0

2

1

Sum = 3

Part 2
-6

6

-7

9

1

Sum = 3

Part 3
2

0

1

Sum = 3

All three parts are contiguous, non-empty, and have equal sums.
2. Approach 1 – Greedy prefix sum (recommended)
Optimized code
function canThreePartsEqualSum(arr) {
    const n = arr.length;

    if (n < 3) return false;

    const totalSum = arr.reduce(
        (sum, num) => sum + num,
        0
    );

    if (totalSum % 3 !== 0) {
        return false;
    }

    const targetSum = totalSum / 3;

    let currentSum = 0;
    let partitions = 0;

    // Leave at least one element for the final partition
    for (let i = 0; i < n - 1; i++) {
        currentSum += arr[i];

        if (currentSum === targetSum) {
            partitions++;
            currentSum = 0;
        }

        if (partitions === 2) {
            return true;
        }
    }

    return false;
}

Why stop after two partitions?
Suppose:
\[
TotalSum=3T
\]

If the first two non-empty contiguous partitions each have sum T, the remaining suffix must have sum:
\[
3T-T-T=T
\]

Therefore, we only need to find two valid partitions.

We also iterate only until n - 2, ensuring at least one element remains for the third partition.
Dry run
Input:
const arr = [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1];

Target = 3.
Index Number Current sum Partitions found
0 0 0 0
1 2 2 0
2 1 0 (reached 3) 1
3 '-6 '-6 1
4 6 0 1
5 '-7 '-7 1
6 9 2 1
7 1 0 (reached 3) 2
We found two partitions. The remaining elements are:
[2, 0, 1]

Their sum is also 3.

Result: true.

Complexity:

- Time: O(n) – one pass for total sum and one pass for partitions.
- Space: O(1) – constant extra variables.

1. Approach 2 – Brute force
We can try every possible pair of partition boundaries.

For an array of length n, choose:

- First partition: arr[0...i]
- Second partition: arr[i+1...j]
- Third partition: arr[j+1...n-1]
function canThreePartsEqualSumBrute(arr) {
    const n = arr.length;

    if (n < 3) return false;

    for (let i = 0; i < n - 2; i++) {
        const firstSum = arr
            .slice(0, i + 1)
            .reduce((a, b) => a + b, 0);

        for (let j = i + 1; j < n - 1; j++) {
            const secondSum = arr
                .slice(i + 1, j + 1)
                .reduce((a, b) => a + b, 0);

            const thirdSum = arr
                .slice(j + 1)
                .reduce((a, b) => a + b, 0);

            if (
                firstSum === secondSum &&
                secondSum === thirdSum
            ) {
                return true;
            }
        }
    }

    return false;
}

This version is easy to understand, but inefficient because it repeatedly calculates sums and creates slices.

Complexity:

- Time: O(n³) in this implementation.
- Space: O(n) for temporary slices.
We can optimize the brute-force approach using prefix sums.

1. Approach 3 – Prefix sum + two boundaries
A prefix sum stores the cumulative sum up to each index.

For example:
const arr = [1, 2, 3, 0, 3];

const prefix = [1, 3, 6, 6, 9];

If we find:

- First prefix sum = target.
- Second prefix sum = target × 2.
- At least one element remains after the second boundary.
Then the three partitions have equal sums.
function canThreePartsEqualSumPrefix(arr) {
    const n = arr.length;

    if (n < 3) return false;

    const total = arr.reduce((sum, num) => sum + num, 0);

    if (total % 3 !== 0) return false;

    const target = total / 3;

    let prefixSum = 0;
    let firstFound = false;

    for (let i = 0; i < n - 1; i++) {
        prefixSum += arr[i];

        if (!firstFound && prefixSum === target) {
            firstFound = true;
        } else if (firstFound && prefixSum === 2 * target) {
            return true;
        }
    }

    return false;
}

This version handles negative numbers because it checks actual prefix sums rather than assuming that sums increase monotonically.

Complexity:

- Time: O(n).
- Space: O(1).

1. Important edge cases
Input Expected Reason
[] false Cannot form three non-empty parts
[1, 2] false Fewer than three elements
[0, 0, 0] true Three single-element parts
[0, 0, 0, 0] true Can divide into three non-empty parts
[1, 1, 1] true Each part sums to 1
[1, 2, 3] false Total is not divisible by 3
[3, -3, 0, 0, 0] true Three contiguous parts can each sum to zero
[1, -1, 1, -1] false Total is zero, but no valid three-part split
One especially important case:
console.log(canThreePartsEqualSum([0, 0, 0])); // true

The algorithm must allow zero-sum partitions. Never skip a zero just because the running sum is already zero.
6. Important interview follow-up questions

1. Why do we need the total sum to be divisible by 3?
2. Why does the greedy approach work with negative numbers?
3. Why must the three partitions be non-empty?
4. Why do we stop after finding two target sums?
5. Can we solve this without calculating the total sum first?
6. What changes if we need to split the array into K equal-sum parts?
7. Does the greedy approach work if the array contains only positive numbers?
8. How would you return the actual partition indices instead of a boolean?
9. Comparison of approaches
Approach Time Extra space Recommendation
Brute force with slices O(n³) O(n) Learning
Prefix sum O(n) O(1) Good alternative
Greedy running sum O(n) O(1) Recommended
My recommendation: Use the greedy approach in interviews. Explain the divisibility condition, find the first two target-sum partitions, and prove that the remaining non-empty suffix must have the target sum.

That final mathematical observation is the most important part of this problem.

# **canThreePartsEqualSum – 8 Advanced Interview Questions**

Let's use the following definition throughout:

We need to divide an array into exactly three contiguous, non-empty partitions with equal sums.

The key equation is:

\\[ S_1=S_2=S_3 \\]

Therefore:

\\[ TotalSum=3\times TargetSum \\]

## **1. Why do we need the total sum to be divisible by 3?**

Because all three partitions must have exactly the same integer sum.

Suppose:

```javascript
const arr = [1, 2, 4];
```

Total:

\\[ 1+2+4=7 \\]

To divide this into three equal integer sums:

\\[ 7/3=2.333... \\]

This is impossible because the sum of each partition must be an integer.

### **Code**

```javascript
const totalSum = arr.reduce((sum, num) => sum + num, 0);

if (totalSum % 3 !== 0) {
    return false;
}

const targetSum = totalSum / 3;
```

### **Important: Negative numbers**

Divisibility works with negative numbers too.

```javascript
const arr = [-3, -3, -3];

totalSum = -9;
targetSum = -3;
```

This is valid:

```plaintext
[-3] | [-3] | [-3]
```

**Interview takeaway:** Divisibility is a necessary mathematical condition, regardless of whether the array contains positive, negative, or zero values.

## **2. Why does the greedy approach work with negative numbers?**

Because the algorithm checks whether the running sum is exactly equal to the target. It does not assume that the running sum always increases.

Consider:

```javascript
const arr = [3, -5, 2, 4, -1, 0];
```

Total sum = 3.

Target sum = 1.

A running sum can increase or decrease:

| Number | Running sum |
| ------ | ----------- |
| 3      | 3           |
| -5     | -2          |
| 2      | 0           |
| 4      | 4           |
| -1     | 3           |
| 0      | 3           |

This example does not produce three equal partitions, but it demonstrates why negative values can move the running sum in either direction.

A valid example is:

```javascript
const arr = [2, -1, -1, 3, -2, 2];
```

Total = 3, target = 1.

Partition:

```plaintext
[2, -1] | [-1, 3, -2, 1] 
```

That example would need a final element of 1 to be valid; instead, use:

```javascript
const arr = [2, -1, -1, 3, -2, 0];
```

Its total is 1, not divisible by 3. A correct valid example is:

```javascript
const arr = [2, -1, -1, 2, -1, -1];
```

Partitions:

```plaintext
[2, -1] | [-1, 2] | [-1, -1, 2]
```

Each partition sums to 1.

The important point: negative values do not break the greedy algorithm because it uses exact equality, not a comparison such as `sum > target`.

**Important distinction:** Greedy target-sum partitioning works here because we know the total sum and only need to find three equal-sum contiguous segments. This is not the same as general subset-sum partitioning, where greedy choices can fail.

## **3. Why must the three partitions be non-empty?**

Because the problem requires three actual subarrays, not three positions that may contain no elements.

Consider:

```javascript
const arr = [0, 0, 0];
```

Valid partition:

```plaintext
[0] | [0] | [0]
```

All three partitions are non-empty and have sum zero.

Now consider:

```javascript
const arr = [1, 2];
```

Even though its total is 3 and the target is 1, it cannot be divided into three non-empty parts.

### **Why do we use&#x20;**`n - 1`**?**

```javascript
for (let i = 0; i < n - 1; i++) {
```

This ensures at least one element remains for the final partition.

For three partitions, we need at least two cut positions:

```plaintext
[Part 1] | [Part 2] | [Part 3]
```

For an array of length 3, the only possible partition is:

```plaintext
[arr[0]] | [arr[1]] | [arr[2]]
```

**Interview takeaway:** Always consider partition boundaries and ensure every resulting partition contains at least one element.

## **4. Why do we stop after finding two target sums?**

This is the most important greedy observation.

Suppose:

\\[ TotalSum=3T \\]

We find:

\\[ Part1=T \\]

And:

\\[ Part2=T \\]

Then:

\\[ Part3=TotalSum-Part1-Part2 \\]

\\[ =3T-T-T=T \\]

Therefore, the third partition automatically has the target sum.

### **Example**

```javascript
const arr = [2, -1, -1, 2, -1, 2];
```

Total sum = 3.

Target = 1.

Valid partition:

```plaintext
[2, -1] | [-1, 2] | [-1, 2]
```

Sums:

```plaintext
1 | 1 | 1
```

We only need to identify the first two partitions.

### **Code**

```javascript
if (currentSum === targetSum) {
    partitions++;
    currentSum = 0;
}

if (partitions === 2) {
    return true;
}
```

We must ensure at least one element remains when making the second cut.

## **5. Can we solve this without calculating the total sum first?**

Yes, but it is generally less efficient or requires storing information until the total is known.

### **Approach A – Brute force using two boundaries**

We can try every possible pair of cut positions and compare the three sums directly.

```javascript
function canThreePartsEqualSum(arr) {
    const n = arr.length;

    for (let i = 0; i < n - 2; i++) {
        let firstSum = 0;

        for (let x = 0; x <= i; x++) {
            firstSum += arr[x];
        }

        let secondSum = 0;

        for (let j = i + 1; j < n - 1; j++) {
            secondSum += arr[j];

            let thirdSum = 0;

            for (let k = j + 1; k < n; k++) {
                thirdSum += arr[k];
            }

            if (
                firstSum === secondSum &&
                secondSum === thirdSum
            ) {
                return true;
            }
        }
    }

    return false;
}
```

This version does not explicitly calculate the total sum, but repeatedly calculates partition sums.

- Time: O(n³).
- Space: O(1).

### **Approach B – Prefix sums**

We can calculate prefix sums and then search for two valid boundaries.

The prefix sum array is:

```javascript
const arr = [1, 2, 3, 0, 3];

// Prefix sums
[1, 3, 6, 6, 9]
```

For boundaries `i` and `j`, the conditions are:

\\[ prefix[i]=prefix[j]-prefix[i] \\]

\\[ prefix[j]-prefix[i]=total-prefix[j] \\]

This is equivalent to checking whether all three partitions have equal sums.

**Interview recommendation:** Calculating the total sum first is simpler and gives an O(n) greedy solution. Avoiding that calculation does not improve the overall complexity.

## **6. What changes if we need to split the array into K equal-sum parts?**

Instead of three partitions, we need exactly K non-empty contiguous partitions.

The mathematical condition becomes:

\\[ TotalSum \bmod K=0 \\]

Target:

\\[ TargetSum=\frac{TotalSum}{K} \\]

We greedily find the first K-1 partitions. The remaining suffix automatically forms the final partition.

### **Generalized JavaScript solution**

```javascript
function canSplitIntoKParts(arr, k) {
    const n = arr.length;

    if (!Number.isInteger(k) || k < 1 || n < k) {
        return false;
    }

    const totalSum = arr.reduce(
        (sum, num) => sum + num,
        0
    );

    if (totalSum % k !== 0) {
        return false;
    }

    const targetSum = totalSum / k;

    let currentSum = 0;
    let partitions = 0;

    for (let i = 0; i < n; i++) {
        currentSum += arr[i];

        if (currentSum === targetSum) {
            partitions++;
            currentSum = 0;

            if (partitions === k - 1) {
                return true;
            }

            // Leave at least one element
            // for every remaining partition.
            if (n - i - 1 < k - partitions) {
                return false;
            }
        }
    }

    return false;
}
```

### **Example**

```javascript
const arr = [2, -1, -1, 2, -1, 2];

console.log(canSplitIntoKParts(arr, 3)); // true
```

Partition:

```plaintext
[2, -1] | [-1, 2] | [-1, 2]
```

Each sum is 1.

Another example:

```javascript
const arr = [1, 1, 1, 1, 1, 1];

console.log(canSplitIntoKParts(arr, 3)); // true
```

Partition:

```plaintext
[1, 1] | [1, 1] | [1, 1]
```

**Complexity:**

- Time: O(n).
- Space: O(1).

Note: This greedy approach is for contiguous partitions. If the problem asks for arbitrary, non-contiguous groups, a different algorithm may be needed.

## **7. Does the greedy approach work if the array contains only positive numbers?**

Yes. In fact, it works with positive numbers, negative numbers, and zeros.

Example:

```javascript
const arr = [1, 2, 3, 0, 3];
```

Total = 9.

Target = 3.

Partition:

```plaintext
[1, 2] | [3, 0] | [3]
```

All sums are 3.

### **Why does greedy work?**

When we encounter the target sum for the first time, we can safely complete the first partition.

With positive numbers, the running sum increases, so once it exceeds the target, it cannot return to the target.

With negative numbers, the running sum can go above and later return to the target. However, our algorithm doesn't discard such possibilities; it keeps accumulating until exact equality occurs.

**Important interview distinction:**

- Positive numbers: running sums are monotonic.
- Negative numbers: running sums are not monotonic.
- Both: the greedy algorithm works for this equal contiguous partition problem.

## **8. How would you return the actual partition indices instead of a boolean?**

Instead of returning `true`, store the ending index of each partition.

For three partitions, we need two cut positions.

### **JavaScript solution**

```javascript
function threePartsEqualSumIndices(arr) {
    const n = arr.length;

    if (n < 3) return null;

    const totalSum = arr.reduce(
        (sum, num) => sum + num,
        0
    );

    if (totalSum % 3 !== 0) {
        return null;
    }

    const targetSum = totalSum / 3;

    let currentSum = 0;
    const cuts = [];

    for (let i = 0; i < n - 1; i++) {
        currentSum += arr[i];

        if (currentSum === targetSum) {
            cuts.push(i);
            currentSum = 0;

            if (cuts.length === 2) {
                const firstCut = cuts[0];
                const secondCut = cuts[1];

                return [
                    [0, firstCut],
                    [firstCut + 1, secondCut],
                    [secondCut + 1, n - 1]
                ];
            }
        }
    }

    return null;
}
```

### **Example**

```javascript
const arr = [2, -1, -1, 2, -1, 2];

console.log(threePartsEqualSumIndices(arr));
```

Output:

```javascript
[
    [0, 1],
    [2, 3],
    [4, 5]
]
```

These are inclusive index ranges.

**Visual partition**

### **2**

[0]

### **-1**

[1]

### **-1**

[2]

### **2**

[3]

### **-1**

[4]

### **2**

[5]

Part 1: 1

Part 2: 1

Part 3: 1

**Complexity:**

- Time: O(n).
- Space: O(1), because we store only two cut indices.

## **Final interview comparison**

| Question             | Key concept                    |
| -------------------- | ------------------------------ |
| Divisibility by 3    | Mathematical necessity         |
| Negative numbers     | Exact prefix-sum equality      |
| Non-empty partitions | Valid boundary positions       |
| Stop after two sums  | Remaining suffix is guaranteed |
| Without total sum    | Brute force or prefix sums     |
| K partitions         | Generalized greedy             |
| Positive-only array  | Monotonic running sum          |
| Return indices       | Store partition boundaries     |

**One important correction to the earlier examples:** A valid negative-number example is `[2, -1, -1, 2, -1, 2]`, which divides into `[2,-1]`, `[-1,2]`, and `[-1,2]`, each summing to 1.

## **Test your understanding**

**Quick interview quiz**

0/5

**1. If total sum is 15, what is the target for 3 partitions?**

3

5

15

Cannot determine

**2. Can greedy work when the array contains negative numbers?**

No

Yes, with exact target-sum checks

Only if sorted

Only if all values are distinct

**3. For K = 4, how many target-sum partitions must we explicitly find?**

1

2

3

4

**4. Why must at least one element remain for the final partition?**

To avoid sorting

To guarantee non-empty partitions

To reduce total sum

To handle duplicates

**5. What is the time complexity of the optimized solution?**

O(n²)

O(n log n)

O(n)

O(1)

Submit answers
