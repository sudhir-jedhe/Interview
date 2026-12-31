# Approach 4 – Brute force using nested loops

### **Approach 4 – Brute force using nested loops**

Count how often each number occurs.

```javascript
function singleNumber(nums) {
  for (let i = 0; i < nums.length; i++) {
    let count = 0;

    for (let j = 0; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        count++;
      }
    }

    if (count === 1) {
      return nums[i];
    }
  }
}
```

- Time: O(n²).
- Space: O(1).
- Advantage: Simple baseline solution.
- Disadvantage: Inefficient for large arrays.

### **Approach comparison**

| Approach     | Time         | Extra space | Best use                   |
| ------------ | ------------ | ----------- | -------------------------- |
| XOR          | O(n)         | O(1)        | Optimal solution           |
| Map          | O(n) average | O(n)        | Need frequency information |
| Set + sum    | O(n) average | O(n)        | Mathematical alternative   |
| Sorting      | O(n log n)   | O(n)        | Sorted output is useful    |
| Nested loops | O(n²)        | O(1)        | Basic brute-force approach |

## **3. Important JavaScript-specific detail: Bitwise operators**

JavaScript bitwise operators convert ordinary `Number` operands to signed 32-bit integers.

For example:

```javascript
console.log(5 ^ 3); // 6
```

But consider:

```javascript
const num = 2 ** 32 + 5;

console.log(num ^ 0);
// 5
```

The original value is not preserved because the bitwise operation uses its 32-bit representation.

**Interview distinction:**

- For the classic LeetCode problem, the constraints specify signed 32-bit integers, so XOR is appropriate.
- For arbitrary JavaScript safe integers, XOR with `Number` is not a general-purpose solution.

If the input uses `BigInt`, use BigInt XOR:

```javascript
function singleBigInt(nums) {
  let result = 0n;

  for (const num of nums) {
    result ^= num;
  }

  return result;
}

console.log(singleBigInt([4n, 1n, 2n, 1n, 2n]));
// 4n
```

Do not mix `Number` and `BigInt` in a bitwise operation.

## **4. Important variations of the problem**

These are common follow-up questions in senior JavaScript interviews.

### **Variation A – Every number appears twice except two numbers**

Example:

```javascript
[1, 2, 1, 3, 2, 5]
```

Expected:

```javascript
[3, 5]
```

Solution:

```javascript
function twoSingleNumbers(nums) {
  let xor = 0;

  for (const num of nums) {
    xor ^= num;
  }

  // Isolate the rightmost set bit.
  const bit = xor & -xor;

  let first = 0;
  let second = 0;

  for (const num of nums) {
    if ((num & bit) === 0) {
      first ^= num;
    } else {
      second ^= num;
    }
  }

  return [first, second];
}

console.log(twoSingleNumbers([1, 2, 1, 3, 2, 5]));
// [3, 5]
```

**How it works:**

1. XOR all values. Repeated pairs cancel, leaving `3 ^ 5`.
2. Find a bit where 3 and 5 differ.
3. Divide numbers into two groups according to that bit.
4. XOR each group independently.

Complexity: O(n) time and O(1) extra space.

### **Variation B – Every number appears three times except one**

Example:

```javascript
[2, 2, 3, 2]
```

Expected:

```javascript
3
```

XOR alone does not solve this variation because:

\\[ x \oplus x \oplus x = x \\]

Instead, count each bit's occurrences modulo 3.

```javascript
function singleNumberAmongTriples(nums) {
  let result = 0;

  for (let bit = 0; bit < 32; bit++) {
    let count = 0;

    for (const num of nums) {
      count += (num >>> bit) & 1;
    }

    if (count % 3 !== 0) {
      result |= (1 << bit);
    }
  }

  return result;
}

console.log(singleNumberAmongTriples([2, 2, 3, 2]));
// 3
```

- Time: O(32 × n) = O(n).
- Space: O(1).

This implementation assumes signed 32-bit integer inputs.

### **Variation C – Every number appears twice except one, but input is a stream**

You can use the same XOR approach without storing the input array.

```javascript
function singleFromIterable(iterable) {
  let result = 0;

  for (const num of iterable) {
    result ^= num;
  }

  return result;
}

console.log(singleFromIterable(new Set([2, 1, 3])));
// 0
```

The last example is deliberately not a valid input for the original problem: a Set removes duplicates. A stream must contain the original repeated values for XOR cancellation to work.

## **5. Edge cases**

| Input         | Expected                          | Explanation             |
| ------------- | --------------------------------- | ----------------------- |
| `[1]`         | `1`                               | One element             |
| `[2, 2, 1]`   | `1`                               | One unique number       |
| `[0, 0, 5]`   | `5`                               | Zero also cancels       |
| `[-1, 2, 2]`  | `-1`                              | Negative 32-bit integer |
| `[-3, -3, 7]` | `7`                               | Negative pair cancels   |
| `[4, 4]`      | Invalid under problem constraints | No single number        |
| `[]`          | Invalid under problem constraints | No result exists        |

The original problem guarantees exactly one single number. In production code, validate that assumption if invalid input is possible.

## **6. Senior JavaScript interview questions**

Try answering each question before revealing the answer.

**Interview practice**

15/15 revealed

1.Why does XOR solve the Single Number problem?

Because x ^ x = 0 and x ^ 0 = x. Every repeated pair cancels, leaving the unpaired value.

2.Why is XOR better than using a Map here?

Both take O(n) average time, but XOR uses O(1) extra space, whereas a Map uses O(n).

3.Does XOR depend on the order of array elements?

No. XOR is associative and commutative, so elements can be processed in any order.

4.What happens if the array contains zero?

Zero works normally because x ^ 0 = x and 0 ^ 0 = 0.

5.Can XOR solve the problem if every number appears three times except one?

Not directly. XOR of three identical values is the original value. Bit counting modulo three is one solution.

6.How would you find two numbers that appear once while all other numbers appear twice?

XOR everything, isolate a set bit in the combined XOR, partition values by that bit, and XOR each group.

7.Why does the XOR solution use O(1) extra space?

It maintains only one accumulator variable, regardless of input length.

8.What is the time complexity of the Map approach?

O(n) average time for insertion and lookup, with O(n) extra space.

9.Can we use sort() to solve this problem?

Yes. Sort a copy and compare adjacent pairs. It takes O(n log n) time and typically O(n) extra space for the copied array.

10.What is the JavaScript-specific limitation of the ^ operator?

Number operands are converted to signed 32-bit integers, so arbitrary large Number values cannot be preserved.

11.How do you perform XOR with BigInt?

Use BigInt operands and initialize the accumulator with 0n. For example, result ^= num.

12.What happens if you mix Number and BigInt with XOR?

JavaScript throws a TypeError because Number and BigInt operands cannot be mixed in bitwise operations.

13.Can the XOR solution work on a generator?

Yes, if the generator yields all original values and satisfies the same pairing condition. Iterate through it once without storing the values.

14.Why can't we pass a Set instead of the original array?

A Set removes duplicates, so the repeated pairs disappear before XOR can cancel them.

15.How would you test whether the input satisfies the problem's assumptions?

Use a frequency Map to verify exactly one value occurs once and every other value occurs twice. This requires O(n) extra space.

Hide all answers

## **7. Final interview answer**

If an interviewer asks you to solve this problem, explain it like this:

> I would use the bitwise XOR operator. XOR has the property that a number XORed with itself becomes zero, while XORing with zero preserves the number. I initialize a result variable to zero and XOR every array element into it. All duplicate pairs cancel each other, leaving the single number. This gives O(n) time and O(1) extra space.

**Remember these three patterns:**

| Problem                                     | Technique              |
| ------------------------------------------- | ---------------------- |
| One number appears once, others twice       | XOR                    |
| Two numbers appear once, others twice       | XOR + bit partitioning |
| One number appears once, others three times | Bit counting modulo 3  |

The most important interview detail is to mention JavaScript's 32-bit bitwise conversion when discussing inputs beyond the classic problem constraints.
