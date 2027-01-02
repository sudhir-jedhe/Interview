# **Find Non-Duplicate Number in an Array (Single Number)**

## **1. Problem Statement**

Given an array of integers where every element appears an even number of times except one element, find the element that appears an odd number of times.

In the common interview version, every other element appears exactly twice and one element appears once.

### **Input**

```javascript
[2, 2, 1, 1, 1];
```

### **Output**

```javascript
1;
```

### **Explanation**

Frequency of each element:

| Number | Frequency |
| ------ | --------- |
| 2      | 2         |
| 1      | 3         |

Since `1` appears an odd number of times, return `1`.

## **2. Approach 1: Using Object (Your First Approach)**

Your approach uses an object to count element frequencies.

Your implementation is logically correct for ordinary integer inputs, but there are two improvements:

1. Use `Object.hasOwn()` instead of checking truthiness.
2. Convert the returned object key back to a number because `for...in` returns string keys.

### **Improved JavaScript**

```javascript
function findSingleNumber(numbers) {
  const numberFrequencies = {};

  // Count frequencies
  for (const currentNumber of numbers) {
    if (Object.hasOwn(numberFrequencies, currentNumber)) {
      numberFrequencies[currentNumber]++;
    } else {
      numberFrequencies[currentNumber] = 1;
    }
  }

  // Find the element with odd frequency
  for (const numberKey in numberFrequencies) {
    if (numberFrequencies[numberKey] % 2 !== 0) {
      return Number(numberKey);
    }
  }

  return undefined;
}

console.log(findSingleNumber([2, 2, 1, 1, 1])); // 1
```

**Complexity:**

- Time: O(n)
- Space: O(k), where k is the number of distinct elements.

## **3. Approach 2: Using Reduce and Filter (Your Second Approach)**

Your second approach combines `reduce()` and `filter()`.

### **Improved JavaScript**

```javascript
function findSingleNumber(numbers) {
  const numberFrequencies = numbers.reduce((frequencyCounts, currentNumber) => {
    frequencyCounts[currentNumber] = (frequencyCounts[currentNumber] || 0) + 1;
    return frequencyCounts;
  }, {});

  return Object.keys(numberFrequencies)
    .filter((numberKey) => numberFrequencies[numberKey] % 2 !== 0)
    .map(Number)[0];
}

console.log(findSingleNumber([2, 2, 1, 1, 1])); // 1
```

### **Explanation**

First, `reduce()` creates a frequency object:

```javascript
{
  1: 3,
  2: 2
}
```

Then `filter()` finds keys with odd frequencies:

```javascript
["1"];
```

Finally, `map(Number)` converts the key into a number.

**Complexity:**

- Time: O(n)
- Space: O(k).

Note: This implementation creates additional intermediate arrays. Also, an ordinary object converts keys to strings, so it is not ideal for every possible JavaScript value.

## **4. Approach 3: Using Map (Recommended for General Frequency Counting)**

`Map` supports keys without converting them to strings and avoids inherited object properties.

```javascript
function findSingleNumber(numbers) {
  const numberFrequencyMap = new Map();

  for (const currentNumber of numbers) {
    numberFrequencyMap.set(
      currentNumber,
      (numberFrequencyMap.get(currentNumber) || 0) + 1,
    );
  }

  for (const [number, occurrenceCount] of numberFrequencyMap) {
    if (occurrenceCount % 2 !== 0) {
      return number;
    }
  }

  return undefined;
}

console.log(findSingleNumber([2, 2, 1, 1, 1])); // 1
```

**Complexity:**

- Time: O(n) average.
- Space: O(k).

## **5. Approach 4: Using XOR (Most Optimized)**

Best approach when every other number appears twice

XOR is a bitwise operator with three important properties:

| Property            | Example       | Result        |
| ------------------- | ------------- | ------------- |
| Same numbers cancel | `5 ^ 5`       | 0             |
| XOR with zero       | `5 ^ 0`       | 5             |
| XOR is associative  | `(a ^ b) ^ c` | `a ^ (b ^ c)` |

### **JavaScript**

```javascript
function findSingleNumber(numbers) {
  let xorAccumulator = 0;

  for (const currentNumber of numbers) {
    xorAccumulator ^= currentNumber;
  }

  return xorAccumulator;
}

console.log(findSingleNumber([2, 2, 1, 1, 1])); // 1
```

### **Dry Run**

Input:

```javascript
[2, 2, 1, 1, 1];
```

| Iteration | Number | XOR result |
| --------- | ------ | ---------- |
| Initial   | -      | 0          |
| 1         | 2      | 2          |
| 2         | 2      | 0          |
| 3         | 1      | 1          |
| 4         | 1      | 0          |
| 5         | 1      | 1          |

Final result:

```plaintext
1
```

### **Why does XOR work?**

\\[ 2 \oplus 2 \oplus 1 \oplus 1 \oplus 1 \\]

Rearrange:

\\[ (2 \oplus 2) \oplus (1 \oplus 1) \oplus 1 \\]

\\[ 0 \oplus 0 \oplus 1 = 1 \\]

All duplicate pairs cancel each other.

**Complexity:**

- Time: O(n)
- Space: O(1)

**Important JavaScript limitation:** Bitwise operators convert `Number` values to signed 32-bit integers. This solution is safe for integers within the signed 32-bit range. For arbitrary safe integers, use `Map` or another frequency-counting approach.

## **6. Approach 5: Using Set**

If every duplicate occurs exactly twice and only one number occurs once, we can use a Set and arithmetic.

```javascript
function findSingleNumber(numbers) {
  const uniqueNumbers = new Set(numbers);

  const uniqueNumbersSum = [...uniqueNumbers].reduce(
    (runningSum, currentNumber) => runningSum + currentNumber,
    0,
  );

  const totalNumbersSum = numbers.reduce(
    (runningSum, currentNumber) => runningSum + currentNumber,
    0,
  );

  return 2 * uniqueNumbersSum - totalNumbersSum;
}

console.log(findSingleNumber([2, 2, 1, 1, 1])); // 1
```

### **Explanation**

This formula assumes every other number appears exactly twice.

\\[ \text{Answer} = 2 \times \text{Unique Sum} - \text{Original Sum} \\]

For the input:

```plaintext
Unique sum = 2 + 1 = 3
Original sum = 2 + 2 + 1 + 1 + 1 = 7

Answer = 2 × 3 - 7
       = -1
```

**Correction:** This formula is for an array where every duplicate appears exactly twice and one number appears once. The supplied input has `1` appearing three times, so the formula does not apply. The implementation above returns `-1`, not `1`.

For your actual problem, where the unique answer is the element with odd frequency, use XOR only if all other elements have even frequencies and the values fit in signed 32-bit integers.

## **7. Comparison of All Approaches**

| Approach         | Time         | Space | Suitable for                                         |
| ---------------- | ------------ | ----- | ---------------------------------------------------- |
| Object           | O(n)         | O(k)  | Frequency counting                                   |
| Reduce + Filter  | O(n)         | O(k)  | Functional approach                                  |
| Map              | O(n) average | O(k)  | General JavaScript values                            |
| XOR              | O(n)         | O(1)  | All other frequencies even                           |
| Set + arithmetic | O(n)         | O(k)  | Every duplicate exactly twice, one single occurrence |

## **8. Important Edge Cases**

| Input                   | Expected output | Explanation               |
| ----------------------- | --------------- | ------------------------- |
| `[5]`                   | 5               | One element               |
| `[2, 2, 1]`             | 1               | One unique element        |
| `[2, 2, 1, 1, 1]`       | 1               | Odd frequency             |
| `[4, 4, 3, 3, 3]`       | 3               | Odd frequency             |
| `[]`                    | `undefined`     | Empty input               |
| `[1, 1, 2, 2]`          | `undefined`     | No odd-frequency element  |
| `[1, 1, 2, 2, 3, 3, 3]` | 3               | One odd-frequency element |

One important distinction: if multiple elements have odd frequencies, the problem must define which one to return. The implementations above return the first one encountered in insertion order.

## **9. Interview Follow-up Questions**

1. How would you find the unique number using XOR without using a loop?
2. How would you find two numbers that appear only once while all other numbers appear twice?
3. How would you find the unique number when every other number appears three times?
4. How would you find the number that appears an odd number of times without using XOR?
5. How would you solve this problem without using extra space?
6. How would you find all numbers that appear exactly once?
7. How would you find the most frequently occurring element?
8. How would you find the first non-repeating element while preserving array order?
9. How would you handle negative numbers and very large integers?
10. Why is XOR more memory-efficient than a frequency Map?

# **Find Non-Duplicate Number – 10 Interview Follow-up Questions**

We will use these assumptions:

- Unless specified otherwise, the array contains integers.
- The unique-number problem assumes exactly one answer exists.
- XOR solutions using JavaScript `Number` bitwise operators have a signed 32-bit limitation. We will cover BigInt where necessary.

## **1. How would you find the unique number using XOR without using a loop?**

Use `reduce()` to combine all numbers using XOR.

### **JavaScript**

```javascript
function findSingleNumber(numbers) {
  return numbers.reduce(
    (xorAccumulator, currentNumber) => xorAccumulator ^ currentNumber,
    0,
  );
}

console.log(findSingleNumber([2, 2, 1])); // 1
console.log(findSingleNumber([4, 1, 2, 1, 2])); // 4
```

### **Explanation**

XOR has three important properties:

```javascript
a ^ (a === 0);
a ^ (0 === a);
```

Therefore:

```plaintext
[4, 1, 2, 1, 2]

4 ^ 1 ^ 2 ^ 1 ^ 2

= 4 ^ (1 ^ 1) ^ (2 ^ 2)

= 4 ^ 0 ^ 0

= 4
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1), excluding implementation details of `reduce()`.

Note: This assumes every other number appears exactly twice and one number appears once.

## **2. How would you find two numbers that appear only once while all other numbers appear twice?**

This is a classic XOR problem.

**Input:**

```javascript
[2, 4, 6, 2, 3, 4];
```

**Output:**

```javascript
[6, 3];
```

### **Approach: XOR + Bit Manipulation**

First, XOR all elements.

```plaintext
2 ^ 4 ^ 6 ^ 2 ^ 3 ^ 4

= 6 ^ 3

= 5
```

The result `5` represents the XOR of the two unique numbers.

Now find a bit where these two numbers differ.

```javascript
5 = 0101
```

The rightmost set bit is `0001`.

Use it to divide the numbers into two groups:

- Group 1: Numbers with that bit set.
- Group 2: Numbers with that bit unset.

The two unique numbers will fall into different groups.

### **JavaScript implementation**

```javascript
function findTwoSingleNumbers(numbers) {
  let combinedXor = 0;

  for (const currentNumber of numbers) {
    combinedXor ^= currentNumber;
  }

  // Isolate rightmost set bit
  const rightmostSetBitMask = combinedXor & -combinedXor;

  let firstUniqueNumber = 0;
  let secondUniqueNumber = 0;

  for (const currentNumber of numbers) {
    if (currentNumber & rightmostSetBitMask) {
      firstUniqueNumber ^= currentNumber;
    } else {
      secondUniqueNumber ^= currentNumber;
    }
  }

  return [firstUniqueNumber, secondUniqueNumber];
}

console.log(findTwoSingleNumbers([2, 4, 6, 2, 3, 4]));
// [6, 3]
```

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1).

The order of the two returned numbers is not guaranteed.

## **3. How would you find the unique number when every other number appears three times?**

**Approach: Bit counting**

Every number appears three times except one number.

For each bit position:

- Count how many numbers have that bit set.
- Take the count modulo `3`.
- The remaining bit belongs to the unique number.

### **JavaScript implementation**

```javascript
function findSingleNumberFromTriples(numbers) {
  let uniqueNumberBits = 0;

  for (let bitPosition = 0; bitPosition < 32; bitPosition++) {
    let setBitCount = 0;

    for (const currentNumber of numbers) {
      setBitCount += (currentNumber >>> bitPosition) & 1;
    }

    if (setBitCount % 3 !== 0) {
      uniqueNumberBits |= 1 << bitPosition;
    }
  }

  return uniqueNumberBits | 0;
}

console.log(findSingleNumberFromTriples([2, 2, 2, 5])); // 5
console.log(findSingleNumberFromTriples([7, 7, 7, 4])); // 4
console.log(findSingleNumberFromTriples([-2, -2, -2, -5])); // -5
```

### **Explanation**

Consider:

```plaintext
[2, 2, 2, 5]

2 = 0010
2 = 0010
2 = 0010
5 = 0101
```

Bit counts:

| Bit position | Count | Count % 3 |
| ------------ | ----- | --------- |
| 0            | 1     | 1         |
| 1            | 3     | 0         |
| 2            | 0     | 0         |
| 3            | 0     | 0         |

The remaining binary representation is:

```plaintext
0101 = 5
```

**Complexity:**

- Time: O(32 × n) = O(n), since 32 is constant.
- Auxiliary space: O(1).

**Alternative:** Use a frequency Map for arbitrary numeric values. This bit-counting implementation is limited to JavaScript's 32-bit bitwise representation.

## **4. How would you find the number that appears an odd number of times without using XOR?**

Use a frequency Map and return the first number with an odd frequency.

### **JavaScript**

```javascript
function findOddFrequencyNumber(numbers) {
  const numberFrequencyMap = new Map();

  for (const currentNumber of numbers) {
    numberFrequencyMap.set(
      currentNumber,
      (numberFrequencyMap.get(currentNumber) || 0) + 1,
    );
  }

  for (const [number, occurrenceCount] of numberFrequencyMap) {
    if (occurrenceCount % 2 !== 0) {
      return number;
    }
  }

  return undefined;
}

console.log(findOddFrequencyNumber([2, 2, 1, 1, 1])); // 1
console.log(findOddFrequencyNumber([4, 4, 3, 3, 3])); // 3
```

### **Explanation**

For:

```javascript
[2, 2, 1, 1, 1];
```

Frequency Map:

```javascript
Map {
  2 => 2,
  1 => 3
}
```

Since `1` appears three times, return `1`.

**Complexity:**

- Time: O(n) average.
- Space: O(k), where k is the number of distinct elements.

Unlike XOR, this approach can identify the first odd-frequency element even when multiple elements have odd frequencies.

## **5. How would you solve this problem without using extra space?**

One option is to sort the array in place and count consecutive occurrences.

### **JavaScript**

```javascript
function findSingleNumber(numbers) {
  numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);

  let groupStartIndex = 0;

  while (groupStartIndex < numbers.length) {
    let groupEndIndex = groupStartIndex + 1;

    while (
      groupEndIndex < numbers.length &&
      numbers[groupStartIndex] === numbers[groupEndIndex]
    ) {
      groupEndIndex++;
    }

    if ((groupEndIndex - groupStartIndex) % 2 !== 0) {
      return numbers[groupStartIndex];
    }

    groupStartIndex = groupEndIndex;
  }

  return undefined;
}

console.log(findSingleNumber([2, 2, 1, 1, 1])); // 1
```

### **Explanation**

After sorting:

```plaintext
[1, 1, 1, 2, 2]
```

Count consecutive occurrences:

| Number | Frequency | Odd? |
| ------ | --------- | ---- |
| 1      | 3         | Yes  |
| 2      | 2         | No   |

Return `1`.

**Complexity:**

- Time: O(n log n).
- Auxiliary space: Depends on the JavaScript engine's sorting implementation.

**Important:** `sort()` modifies the original array. JavaScript does not guarantee that `sort()` uses O(1) auxiliary space.

If the problem guarantees exactly one unique number and every other number appears twice, XOR is better: O(n) time and O(1) auxiliary space.

## **6. How would you find all numbers that appear exactly once?**

Use a Map to count frequencies, then filter elements whose frequency equals one.

### **JavaScript**

```javascript
function findAllUniqueNumbers(numbers) {
  const numberFrequencyMap = new Map();

  for (const currentNumber of numbers) {
    numberFrequencyMap.set(
      currentNumber,
      (numberFrequencyMap.get(currentNumber) || 0) + 1,
    );
  }

  const uniqueNumbers = [];

  for (const [number, occurrenceCount] of numberFrequencyMap) {
    if (occurrenceCount === 1) {
      uniqueNumbers.push(number);
    }
  }

  return uniqueNumbers;
}

console.log(findAllUniqueNumbers([2, 2, 1, 3, 4, 4, 5, 5]));

// [1, 3]
```

### **Explanation**

Frequency:

```javascript
Map {
  2 => 2,
  1 => 1,
  3 => 1,
  4 => 2,
  5 => 2
}
```

Numbers occurring exactly once:

```javascript
[1, 3];
```

**Complexity:**

- Time: O(n) average.
- Space: O(k), excluding the output array.

## **7. How would you find the most frequently occurring element?**

Use a Map to maintain frequencies and track the maximum frequency.

### **JavaScript**

```javascript
function findMostFrequentNumber(numbers) {
  const numberFrequencyMap = new Map();

  let highestFrequency = 0;
  let mostFrequentNumber;

  for (const currentNumber of numbers) {
    const currentFrequency = (numberFrequencyMap.get(currentNumber) || 0) + 1;

    numberFrequencyMap.set(currentNumber, currentFrequency);

    if (currentFrequency > highestFrequency) {
      highestFrequency = currentFrequency;
      mostFrequentNumber = currentNumber;
    }
  }

  return {
    number: mostFrequentNumber,
    frequency: highestFrequency,
  };
}

console.log(findMostFrequentNumber([1, 2, 2, 3, 3, 3, 4]));

// { number: 3, frequency: 3 }
```

### **Explanation**

```plaintext
1 → 1 occurrence
2 → 2 occurrences
3 → 3 occurrences
4 → 1 occurrence
```

The most frequent number is `3`.

**Tie behavior:** This implementation returns the number that first reaches the maximum frequency. To return all tied maximum-frequency elements, make a second pass through the Map.

**Complexity:**

- Time: O(n) average.
- Space: O(k).

## **8. How would you find the first non-repeating element while preserving array order?**

The first non-repeating element is the first element whose frequency is exactly one.

### **JavaScript**

```javascript
function findFirstNonRepeatingNumber(numbers) {
  const numberFrequencyMap = new Map();

  // First pass: count frequencies
  for (const currentNumber of numbers) {
    numberFrequencyMap.set(
      currentNumber,
      (numberFrequencyMap.get(currentNumber) || 0) + 1,
    );
  }

  // Second pass: preserve original order
  for (const currentNumber of numbers) {
    if (numberFrequencyMap.get(currentNumber) === 1) {
      return currentNumber;
    }
  }

  return undefined;
}

console.log(findFirstNonRepeatingNumber([4, 5, 1, 2, 1, 4, 5])); // 2
```

### **Explanation**

Input:

```javascript
[4, 5, 1, 2, 1, 4, 5];
```

Frequency:

```plaintext
4 → 2
5 → 2
1 → 2
2 → 1
```

The first element with frequency one is `2`.

**Why two passes?**

The first pass calculates complete frequencies. The second pass checks elements in their original order.

**Complexity:**

- Time: O(n) average.
- Space: O(k).

## **9. How would you handle negative numbers and very large integers?**

There are two important considerations.

### **A. Negative numbers**

XOR works with negative integers too, provided they fit within the signed 32-bit range.

```javascript
function findSingleNumber(numbers) {
  return numbers.reduce(
    (xorAccumulator, currentNumber) => xorAccumulator ^ currentNumber,
    0,
  );
}

console.log(findSingleNumber([-2, 3, 3])); // -2
```

### **B. Large integers**

JavaScript bitwise operators convert `Number` values to signed 32-bit integers.

For large integers, use `BigInt`.

```javascript
function findSingleNumberBigInt(numbers) {
  return numbers.reduce(
    (xorAccumulator, currentNumber) => xorAccumulator ^ currentNumber,
    0n,
  );
}

console.log(findSingleNumberBigInt([9007199254740993n, 5n, 5n])); // 9007199254740993n
```

BigInt supports arbitrary-size integers and bitwise XOR.

**Important:**

```javascript
10n ^ 10n; // 0n
```

But this is invalid:

```javascript
10n ^ 10; // TypeError
```

Never mix `Number` and `BigInt` in bitwise operations.

If the input comes from JSON or another text source, parse large integer values directly as BigInt. Converting an already-imprecise Number to BigInt cannot restore lost precision.

**Complexity:** O(n) XOR operations, with actual BigInt operation cost depending on integer size.

## **10. Why is XOR more memory-efficient than a frequency Map?**

The main difference is how both approaches store information.

### **Frequency Map**

```javascript
function findSingleNumber(numbers) {
  const numberFrequencyMap = new Map();

  for (const currentNumber of numbers) {
    numberFrequencyMap.set(
      currentNumber,
      (numberFrequencyMap.get(currentNumber) || 0) + 1,
    );
  }

  for (const [number, occurrenceCount] of numberFrequencyMap) {
    if (occurrenceCount % 2 !== 0) {
      return number;
    }
  }
}
```

A Map stores:

- Each distinct number.
- Its frequency.
- Internal Map bookkeeping.

Space complexity:

\\[ O(k) \\]

### **XOR**

```javascript
function findSingleNumber(numbers) {
  let xorAccumulator = 0;

  for (const currentNumber of numbers) {
    xorAccumulator ^= currentNumber;
  }

  return xorAccumulator;
}
```

XOR only maintains one accumulator:

```plaintext
xorAccumulator = 0

xorAccumulator = xorAccumulator ^ currentNumber1
xorAccumulator = xorAccumulator ^ currentNumber2
xorAccumulator = xorAccumulator ^ currentNumber3
...
```

Space complexity:

\\[ O(1) \\]

### **Comparison**

| Feature                            | XOR                                 | Map               |
| ---------------------------------- | ----------------------------------- | ----------------- |
| Time                               | O(n)                                | O(n) average      |
| Space                              | O(1)                                | O(k)              |
| Negative integers                  | Yes, within 32-bit range for Number | Yes               |
| Large BigInt                       | Yes, using BigInt                   | Yes               |
| Frequency information              | No                                  | Yes               |
| Multiple odd-frequency values      | Returns their XOR, not each value   | Can identify each |
| Requires duplicate-pair assumption | Yes, for single-number result       | No                |

**Key interview point:** XOR is memory-efficient because duplicate values cancel each other without storing their frequencies. However, it only works when the problem's frequency constraints guarantee that the XOR result is the desired answer.

## **Final interview revision**

| Question | Main technique            |
| -------- | ------------------------- |
| 1        | XOR + reduce              |
| 2        | XOR + rightmost set bit   |
| 3        | Bit counting modulo 3     |
| 4        | Frequency Map             |
| 5        | In-place sorting          |
| 6        | Map + frequency filtering |
| 7        | Frequency Map + maximum   |
| 8        | Two-pass Map              |
| 9        | BigInt                    |
| 10       | XOR vs Map complexity     |

**Important distinction for interviews:**

- Every other number appears twice → XOR.
- Every other number appears three times → Bit counting.
- Find multiple unique numbers → Frequency Map or specialized XOR.
- Find first/most frequent element → Frequency Map.
- Very large integers → BigInt.
