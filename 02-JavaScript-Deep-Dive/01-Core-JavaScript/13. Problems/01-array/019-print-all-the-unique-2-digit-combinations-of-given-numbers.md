# **Print All Unique 2-Digit Combinations of Given Numbers**

Your implementation is correct. It generates all unique pairs from the input array without repeating the same number or reversing pair order.

Let's understand it step by step.

## **1. Problem Statement**

Given an array of numbers:

- Remove duplicate numbers.
- Generate all possible pairs of two different numbers.
- Do not generate duplicate combinations.
- Print each pair only once.

**Input 1:**

```javascript
[1, 2, 3];
```

**Output 1:**

```plaintext
1 2
1 3
2 3
```

**Input 2:**

```javascript
[1, 2, 3, 4, 5];
```

**Output 2:**

```plaintext
1 2
1 3
1 4
1 5
2 3
2 4
2 5
3 4
3 5
4 5
```

## **2. Explanation of your code**

```javascript
function printUniqueCombinations(numbers) {
  // Remove duplicate numbers
  let uniqueNumberSet = new Set(numbers);

  // Convert Set back to array
  numbers = [...uniqueNumberSet];

  // Generate combinations
  for (let firstIndex = 0; firstIndex < numbers.length - 1; firstIndex++) {
    for (
      let secondIndex = firstIndex + 1;
      secondIndex < numbers.length;
      secondIndex++
    ) {
      console.log(numbers[firstIndex], numbers[secondIndex]);
    }
  }
}
```

### **Step 1: Remove duplicates**

```javascript
let uniqueNumberSet = new Set(numbers);
numbers = [...uniqueNumberSet];
```

Example:

```javascript
[1, 2, 2, 3, 3];
```

After using `Set`:

```javascript
[1, 2, 3];
```

`Set` preserves insertion order and removes duplicate primitive values.

### **Step 2: Outer loop**

```javascript
for (let firstIndex = 0; firstIndex < numbers.length - 1; firstIndex++)
```

Selects the first number of the pair.

### **Step 3: Inner loop**

```javascript
for (let secondIndex = firstIndex + 1; secondIndex < numbers.length; secondIndex++)
```

Selects the second number.

Starting at `firstIndex + 1` ensures:

- A number is never paired with itself.
- Previously generated pairs are not repeated in reverse order.

### **Step 4: Print the combination**

```javascript
console.log(numbers[firstIndex], numbers[secondIndex]);
```

For `[1, 2, 3]`:

| firstIndex | secondIndex | Combination |
| ---------- | ----------- | ----------- |
| 0          | 1           | 1, 2        |
| 0          | 2           | 1, 3        |
| 1          | 2           | 2, 3        |

Draw 1 of 2Available1235Group4

\\(\binom{5}{2}=\frac{5!}{2!(5-2)!}=10\\)

After all 2 draws finish, their numerical order shows one combination; changing draw order does not create a new one.

Options

Draws

Give feedback

The total number of unique pairs from `n` distinct numbers is:

\\[ C(n,2)=\frac{n(n-1)}{2} \\]

For 5 numbers:

\\[ C(5,2)=\frac{5\times4}{2}=10 \\]

## **3. Improved implementation: Return combinations instead of printing**

Returning results makes the function reusable and easier to test.

```javascript
function getUniquePairs(numbers) {
  const uniqueNumbers = [...new Set(numbers)];
  const combinations = [];

  for (
    let firstIndex = 0;
    firstIndex < uniqueNumbers.length - 1;
    firstIndex++
  ) {
    for (
      let secondIndex = firstIndex + 1;
      secondIndex < uniqueNumbers.length;
      secondIndex++
    ) {
      combinations.push([
        uniqueNumbers[firstIndex],
        uniqueNumbers[secondIndex],
      ]);
    }
  }

  return combinations;
}

console.log(getUniquePairs([1, 2, 3]));
```

Output:

```javascript
[
  [1, 2],
  [1, 3],
  [2, 3],
];
```

## **4. Alternative: Sort numbers before generating combinations**

Your original implementation preserves insertion order. If the requirement is to always print pairs in ascending numerical order, sort the unique numbers first.

```javascript
function printSortedUniquePairs(numbers) {
  const sortedUniqueNumbers = [...new Set(numbers)].sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber
  );

  for (
    let firstIndex = 0;
    firstIndex < sortedUniqueNumbers.length - 1;
    firstIndex++
  ) {
    for (
      let secondIndex = firstIndex + 1;
      secondIndex < sortedUniqueNumbers.length;
      secondIndex++
    ) {
      console.log(
        sortedUniqueNumbers[firstIndex],
        sortedUniqueNumbers[secondIndex]
      );
    }
  }
}

printSortedUniquePairs([3, 1, 2, 1]);
```

Output:

```plaintext
1 2
1 3
2 3
```

Use this approach when pair ordering must be canonical.

## **5. Alternative: Generate combinations using recursion**

Recursion is useful when you want to generalize the problem to combinations of K elements.

```javascript
function generateCombinations(numbers, combinationSize = 2) {
  const uniqueNumbers = [...new Set(numbers)];
  const combinations = [];

  function backtrack(startIndex, currentCombination) {
    if (currentCombination.length === combinationSize) {
      combinations.push([...currentCombination]);
      return;
    }

    for (
      let currentIndex = startIndex;
      currentIndex < uniqueNumbers.length;
      currentIndex++
    ) {
      currentCombination.push(uniqueNumbers[currentIndex]);

      backtrack(currentIndex + 1, currentCombination);

      currentCombination.pop();
    }
  }

  backtrack(0, []);

  return combinations;
}

console.log(generateCombinations([1, 2, 3, 4], 2));
```

Output:

```javascript
[
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 4],
  [3, 4],
];
```

The important part is:

```javascript
backtrack(currentIndex + 1, currentCombination);
```

Starting from `currentIndex + 1` prevents reusing earlier elements.

## **6. Complexity Analysis**

Let `n` be the original array length and `u` be the number of unique elements.

| Operation            | Complexity    |
| -------------------- | ------------- |
| Create Set           | O(n) expected |
| Convert Set to array | O(u)          |
| Generate pairs       | O(u²)         |
| Total time           | O(n + u²)     |
| Output space         | O(u²)         |
| Auxiliary space      | O(u)          |

The number of generated pairs is:

\\[ \frac{u(u-1)}{2} \\]

## **7. Important Edge Cases**

| Input          | Expected combinations      |
| -------------- | -------------------------- |
| `[]`           | `[]`                       |
| `[1]`          | `[]`                       |
| `[1, 1, 1]`    | `[]`                       |
| `[1, 2]`       | `[[1, 2]]`                 |
| `[1, 2, 2, 3]` | `[[1, 2], [1, 3], [2, 3]]` |

**Important:** `Set` removes duplicate primitive numbers, but objects are compared by reference, not by their contents.

## **8. Senior JavaScript Interview Follow-up Questions**

1. Generate all unique combinations of three numbers.
2. Generate combinations of K elements from an array.
3. Generate all permutations instead of combinations.
4. Find all pairs whose sum equals a target.
5. Find pairs whose difference equals a target.
6. Generate combinations without using nested loops.
7. Generate combinations lazily using a generator.
8. Handle duplicate values while preserving their frequencies.
9. Find the total number of combinations without generating them.
10. Generate combinations from a very large array efficiently.

**Key interview distinction:**

- Combinations: `[1, 2]` and `[2, 1]` are the same.
- Permutations: `[1, 2]` and `[2, 1]` are different.

Your original nested-loop approach is the best simple solution for generating all unique pairs.&#x20;

# **10 Advanced JavaScript Combination and Permutation Problems**

These problems build on your original unique-pairs implementation.

We'll use these conventions:

- **Combination:** Order does not matter. `[1, 2]` and `[2, 1]` are the same.
- **Permutation:** Order matters. `[1, 2]` and `[2, 1]` are different.
- Unless stated otherwise, combinations select elements without replacement.
- Duplicate primitive values are removed when the problem asks for unique combinations.

## **1. Generate all unique combinations of three numbers**

### **Problem Statement**

Given an array, generate every unique combination containing exactly three distinct numbers.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5];
```

**Output:**

```javascript
[
  [1, 2, 3],
  [1, 2, 4],
  [1, 2, 5],
  [1, 3, 4],
  [1, 3, 5],
  [1, 4, 5],
  [2, 3, 4],
  [2, 3, 5],
  [2, 4, 5],
  [3, 4, 5],
];
```

### **Solution: Three nested loops**

```javascript
function getCombinationsOfThree(numbers) {
  const uniqueNumbers = [...new Set(numbers)];
  const combinations = [];

  for (
    let firstIndex = 0;
    firstIndex < uniqueNumbers.length - 2;
    firstIndex++
  ) {
    for (
      let secondIndex = firstIndex + 1;
      secondIndex < uniqueNumbers.length - 1;
      secondIndex++
    ) {
      for (
        let thirdIndex = secondIndex + 1;
        thirdIndex < uniqueNumbers.length;
        thirdIndex++
      ) {
        combinations.push([
          uniqueNumbers[firstIndex],
          uniqueNumbers[secondIndex],
          uniqueNumbers[thirdIndex],
        ]);
      }
    }
  }

  return combinations;
}

console.log(getCombinationsOfThree([1, 2, 3, 4, 5]));
```

### **Explanation**

The loops use increasing indexes:

```javascript
firstIndex < secondIndex < thirdIndex;
```

This guarantees:

- No element is selected twice.
- No combination is repeated in a different order.
- Every possible three-element combination is generated.

Draw 1 of 3Available2345Group1

\\(\binom{5}{3}=\frac{5!}{3!(5-3)!}=10\\)

After all 3 draws finish, their numerical order shows one combination; changing draw order does not create a new one.

Options

Draws

Give feedback

**Complexity:**

- Time: O(n³) including the output generation, plus O(n) expected for deduplication.
- Output space: O(n³).
- Auxiliary space excluding output: O(n).

More precisely, the number of combinations is \\(\binom{u}{3}\\), where `u` is the number of unique elements.

## **2. Generate combinations of K elements from an array**

### **Problem Statement**

Generate all combinations containing exactly `combinationSize` elements.

**Input:**

```javascript
const numbers = [1, 2, 3, 4];
const combinationSize = 2;
```

**Output:**

```javascript
[
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 4],
  [3, 4],
];
```

### **Solution: Backtracking**

```javascript
function getCombinationsOfSize(numbers, combinationSize) {
  const uniqueNumbers = [...new Set(numbers)];
  const combinations = [];
  const currentCombination = [];

  function backtrack(startIndex) {
    if (currentCombination.length === combinationSize) {
      combinations.push([...currentCombination]);
      return;
    }

    for (
      let currentIndex = startIndex;
      currentIndex < uniqueNumbers.length;
      currentIndex++
    ) {
      currentCombination.push(uniqueNumbers[currentIndex]);

      backtrack(currentIndex + 1);

      currentCombination.pop();
    }
  }

  if (
    !Number.isInteger(combinationSize) ||
    combinationSize < 0 ||
    combinationSize > uniqueNumbers.length
  ) {
    return [];
  }

  if (combinationSize === 0) return [[]];

  backtrack(0);

  return combinations;
}

console.log(getCombinationsOfSize([1, 2, 3, 4], 2));
```

### **How backtracking works**

Suppose:

```javascript
numbers = [1, 2, 3];
combinationSize = 2;
```

**Combination decision tree**

Start

**1**

**2**

**3**

Choose the first element

[1, 2]

[1, 3]

[2, 3]

Each pair is generated once.

The important operations are:

```javascript
currentCombination.push(uniqueNumbers[currentIndex]);
backtrack(currentIndex + 1);
currentCombination.pop();
```

- `push()` selects an element.
- Recursive call explores the next choices.
- `pop()` removes the selected element when backtracking.

**Complexity:**

- Time: O(k × C(u,k)) for generating and copying the combinations.
- Output space: O(k × C(u,k)).
- Recursion space: O(k).

Here, \\(C(u,k)\\) is the number of combinations.

**Edge cases:**

| Input           | Output          |
| --------------- | --------------- |
| `([1,2,3], 0)`  | `[[]]`          |
| `([1,2,3], 1)`  | `[[1],[2],[3]]` |
| `([1,2,3], 3)`  | `[[1,2,3]]`     |
| `([1,2,3], 4)`  | `[]`            |
| `([1,2,3], -1)` | `[]`            |

## **3. Generate all permutations instead of combinations**

### **Problem Statement**

Generate all possible arrangements of the given numbers.

Unlike combinations, order matters.

**Input:**

```javascript
const numbers = [1, 2, 3];
```

**Output:**

```javascript
[
  [1, 2, 3],
  [1, 3, 2],
  [2, 1, 3],
  [2, 3, 1],
  [3, 1, 2],
  [3, 2, 1],
];
```

### **Solution: Backtracking with used array**

```javascript
function generatePermutations(numbers) {
  const permutations = [];
  const currentPermutation = [];
  const usedIndices = new Array(numbers.length).fill(false);

  function backtrack() {
    if (currentPermutation.length === numbers.length) {
      permutations.push([...currentPermutation]);
      return;
    }

    for (let currentIndex = 0; currentIndex < numbers.length; currentIndex++) {
      if (usedIndices[currentIndex]) continue;

      usedIndices[currentIndex] = true;
      currentPermutation.push(numbers[currentIndex]);

      backtrack();

      currentPermutation.pop();
      usedIndices[currentIndex] = false;
    }
  }

  backtrack();

  return permutations;
}

console.log(generatePermutations([1, 2, 3]));
```

### **Explanation**

For `[1, 2, 3]`:

1. Select `1`.
2. Select `2`.
3. Select `3`.
4. Store `[1, 2, 3]`.
5. Backtrack and generate `[1, 3, 2]`.
6. Continue with `2` and `3` as starting elements.

Draw 3 of 3Available1Arrangement243

\\({}^{4}P_3=\frac{4!}{(4-3)!}=24\\)

This run constructs the arrangement 2, 4, and 3. Drawing the same tokens in another order gives a different permutation.

Options

Draws

Give feedback

**Complexity:**

- Time: O(n × n!).
- Output space: O(n × n!).
- Auxiliary space: O(n) for recursion and `usedIndices`.

### **Alternative: In-place swapping**

```javascript
function generatePermutations(numbers) {
  const permutations = [];

  function backtrack(startIndex) {
    if (startIndex === numbers.length) {
      permutations.push([...numbers]);
      return;
    }

    for (
      let currentIndex = startIndex;
      currentIndex < numbers.length;
      currentIndex++
    ) {
      [numbers[startIndex], numbers[currentIndex]] = [
        numbers[currentIndex],
        numbers[startIndex],
      ];

      backtrack(startIndex + 1);

      [numbers[startIndex], numbers[currentIndex]] = [
        numbers[currentIndex],
        numbers[startIndex],
      ];
    }
  }

  backtrack(0);

  return permutations;
}
```

This approach modifies the input temporarily, then restores it through swapping.

## **4. Find all pairs whose sum equals a target**

### **Problem Statement**

Find all unique pairs whose sum equals the target.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 2];
const targetSum = 7;
```

**Output:**

```javascript
[
  [1, 6],
  [2, 5],
  [3, 4],
];
```

Here, we want unique value pairs, not every pair of indexes.

### **Solution: Set**

```javascript
function findTargetSumPairs(numbers, targetSum) {
  const seenNumbers = new Set();
  const matchingPairs = [];
  const recordedPairKeys = new Set();

  for (const currentNumber of numbers) {
    const complement = targetSum - currentNumber;

    if (seenNumbers.has(complement)) {
      const smallerValue = Math.min(currentNumber, complement);
      const largerValue = Math.max(currentNumber, complement);
      const pairKey = `${smallerValue},${largerValue}`;

      if (!recordedPairKeys.has(pairKey)) {
        matchingPairs.push([smallerValue, largerValue]);
        recordedPairKeys.add(pairKey);
      }
    }

    seenNumbers.add(currentNumber);
  }

  return matchingPairs;
}

console.log(findTargetSumPairs([1, 2, 3, 4, 5, 6, 2], 7));
```

### **Explanation**

For every number:

1. Calculate its complement: `targetSum - currentNumber`.
2. Check whether the complement has already appeared.
3. If it has, a valid pair exists.
4. Store the pair only once.

**Complexity:**

- Expected time: O(n).
- Space: O(n).

### **Alternative: Sorting + two pointers**

```javascript
function findTargetSumPairs(numbers, targetSum) {
  const sortedUniqueNumbers = [...new Set(numbers)].sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber
  );

  const matchingPairs = [];
  let leftPointer = 0;
  let rightPointer = sortedUniqueNumbers.length - 1;

  while (leftPointer < rightPointer) {
    const pairSum =
      sortedUniqueNumbers[leftPointer] + sortedUniqueNumbers[rightPointer];

    if (pairSum === targetSum) {
      matchingPairs.push([
        sortedUniqueNumbers[leftPointer],
        sortedUniqueNumbers[rightPointer],
      ]);
      leftPointer++;
      rightPointer--;
    } else if (pairSum < targetSum) {
      leftPointer++;
    } else {
      rightPointer--;
    }
  }

  return matchingPairs;
}
```

- Time: O(n log n).
- Space: O(n).

**Interview follow-up:** If the question asks for pairs of indexes rather than unique value pairs, don't deduplicate the input. The implementation and expected output will be different.

## **5. Find pairs whose difference equals a target**

### **Problem Statement**

Find all unique pairs where the larger number minus the smaller number equals the target.

**Input:**

```javascript
const numbers = [1, 3, 4, 6, 8, 9];
const targetDifference = 3;
```

**Output:**

```javascript
[
  [1, 4],
  [3, 6],
  [6, 9],
];
```

### **Solution: Set**

```javascript
function findTargetDifferencePairs(numbers, targetDifference) {
  if (targetDifference < 0) return [];

  const uniqueValues = new Set(numbers);
  const matchingPairs = [];

  for (const currentNumber of uniqueValues) {
    if (uniqueValues.has(currentNumber + targetDifference)) {
      matchingPairs.push([currentNumber, currentNumber + targetDifference]);
    }
  }

  return matchingPairs;
}

console.log(findTargetDifferencePairs([1, 3, 4, 6, 8, 9], 3));
```

### **Explanation**

We use:

\\[ larger-smaller=target \\]

Rearranging:

\\[ larger=smaller+target \\]

For every number, check whether `currentNumber + targetDifference` exists in the Set.

**Complexity:**

- Expected time: O(n).
- Space: O(n).

**Important edge case:**

When `targetDifference === 0`, each distinct number forms a pair with itself:

```javascript
findTargetDifferencePairs([1, 1, 2, 3], 0);
```

Output:

```javascript
[
  [1, 1],
  [2, 2],
  [3, 3],
];
```

This represents value pairs, not two distinct array positions. If the requirement is to select two different occurrences, frequency counting is necessary.

## **6. Generate combinations without using nested loops**

### **Problem Statement**

Generate all combinations of K elements without writing nested `for` loops.

We can use recursion and backtracking.

**Input:**

```javascript
const numbers = [1, 2, 3, 4];
const combinationSize = 2;
```

**Output:**

```javascript
[
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 4],
  [3, 4],
];
```

### **Solution: Recursive backtracking**

```javascript
function generateCombinationsWithoutNestedLoops(numbers, combinationSize) {
  const combinations = [];
  const currentCombination = [];

  function generateFromIndex(startIndex) {
    if (currentCombination.length === combinationSize) {
      combinations.push([...currentCombination]);
      return;
    }

    if (
      numbers.length - startIndex <
      combinationSize - currentCombination.length
    ) {
      return;
    }

    for (
      let currentIndex = startIndex;
      currentIndex < numbers.length;
      currentIndex++
    ) {
      currentCombination.push(numbers[currentIndex]);

      generateFromIndex(currentIndex + 1);

      currentCombination.pop();
    }
  }

  if (
    !Number.isInteger(combinationSize) ||
    combinationSize < 0 ||
    combinationSize > numbers.length
  ) {
    return [];
  }

  if (combinationSize === 0) return [[]];

  generateFromIndex(0);

  return combinations;
}

console.log(generateCombinationsWithoutNestedLoops([1, 2, 3, 4], 2));
```

This uses one loop inside a recursive function, rather than writing a separate nested loop for each combination size.

### **Can we avoid&#x20;**`for`**&#x20;loops entirely?**

Yes. Use a choose-or-skip recursive strategy:

```javascript
function generateCombinationsChooseOrSkip(numbers, combinationSize) {
  const combinations = [];
  const currentCombination = [];

  function generateAtIndex(currentIndex) {
    if (currentCombination.length === combinationSize) {
      combinations.push([...currentCombination]);
      return;
    }

    if (currentIndex === numbers.length) return;

    if (
      currentCombination.length + numbers.length - currentIndex <
      combinationSize
    ) {
      return;
    }

    // Choose current element
    currentCombination.push(numbers[currentIndex]);
    generateAtIndex(currentIndex + 1);

    // Skip current element
    currentCombination.pop();
    generateAtIndex(currentIndex + 1);
  }

  if (
    !Number.isInteger(combinationSize) ||
    combinationSize < 0 ||
    combinationSize > numbers.length
  ) {
    return [];
  }

  if (combinationSize === 0) return [[]];

  generateAtIndex(0);

  return combinations;
}
```

**Complexity:**

- Time: O(k × C(n,k)) for the generated output, with additional recursive search work.
- Output space: O(k × C(n,k)).
- Recursion space: O(n).

The choose-or-skip approach explores a binary decision at each index, but pruning avoids branches that cannot produce a combination of the required size.

## **7. Generate combinations lazily using a generator**

### **Problem Statement**

Generate combinations one at a time instead of storing all combinations in memory.

This is useful when:

- There are many possible combinations.
- You only need the first few results.
- You want to process each combination immediately.
- You want to stop generation early.

### **Solution: Generator function**

```javascript
function* generateCombinationsLazily(numbers, combinationSize) {
  const currentCombination = [];

  function* generateFromIndex(startIndex) {
    if (currentCombination.length === combinationSize) {
      yield [...currentCombination];
      return;
    }

    for (
      let currentIndex = startIndex;
      currentIndex < numbers.length;
      currentIndex++
    ) {
      currentCombination.push(numbers[currentIndex]);

      yield* generateFromIndex(currentIndex + 1);

      currentCombination.pop();
    }
  }

  if (
    !Number.isInteger(combinationSize) ||
    combinationSize < 0 ||
    combinationSize > numbers.length
  ) {
    return;
  }

  if (combinationSize === 0) {
    yield [];
    return;
  }

  yield* generateFromIndex(0);
}
```

### **Usage**

```javascript
const combinationGenerator = generateCombinationsLazily([1, 2, 3, 4], 2);

console.log(combinationGenerator.next());
console.log(combinationGenerator.next());
console.log(combinationGenerator.next());
```

Output:

```javascript
{ value: [1, 2], done: false }
{ value: [1, 3], done: false }
{ value: [1, 4], done: false }
```

To process all combinations:

```javascript
for (const combination of generateCombinationsLazily([1, 2, 3, 4], 2)) {
  console.log(combination);
}
```

To stop after the first two:

```javascript
let yieldedCount = 0;

for (const combination of generateCombinationsLazily([1, 2, 3, 4], 2)) {
  console.log(combination);

  if (++yieldedCount === 2) break;
}
```

### **Why use&#x20;**`yield`**&#x20;instead of&#x20;**`return`**?**

- `return` finishes the generator.
- `yield` pauses execution and returns one result.
- The next `.next()` resumes execution from where it paused.

**Complexity:**

- Total time to generate everything: O(k × C(n,k)).
- Auxiliary space per generation path: O(k), excluding the input.
- All combinations are not stored in memory.

The generator still takes time proportional to the number of combinations actually requested.

## **8. Handle duplicate values while preserving their frequencies**

### **Problem Statement**

Generate unique combinations of values without using more occurrences of a value than are present in the original array.

This is different from simply removing duplicates with `Set`.

**Input:**

```javascript
const numbers = [1, 1, 2, 2, 3];
const combinationSize = 2;
```

**Output:**

```javascript
[
  [1, 1],
  [1, 2],
  [1, 3],
  [2, 2],
  [2, 3],
];
```

Notice:

- `[1, 1]` is allowed because the input contains two `1`s.
- `[2, 2]` is allowed because the input contains two `2`s.
- `[1, 1, 1]` would not be allowed because only two `1`s exist.

### **Solution: Frequency map + backtracking**

```javascript
function generateCombinationsWithDuplicates(numbers, combinationSize) {
  const valueFrequencies = new Map();

  for (const currentNumber of numbers) {
    valueFrequencies.set(
      currentNumber,
      (valueFrequencies.get(currentNumber) ?? 0) + 1
    );
  }

  const uniqueValues = [...valueFrequencies.keys()];
  const combinations = [];
  const currentCombination = [];

  function backtrack(valueIndex) {
    if (currentCombination.length === combinationSize) {
      combinations.push([...currentCombination]);
      return;
    }

    if (valueIndex === uniqueValues.length) return;

    const currentValue = uniqueValues[valueIndex];
    const availableCount = valueFrequencies.get(currentValue);

    const maxTakeCount = Math.min(
      availableCount,
      combinationSize - currentCombination.length
    );

    for (let takeCount = 0; takeCount <= maxTakeCount; takeCount++) {
      for (let repeatIndex = 0; repeatIndex < takeCount; repeatIndex++) {
        currentCombination.push(currentValue);
      }

      backtrack(valueIndex + 1);

      for (let repeatIndex = 0; repeatIndex < takeCount; repeatIndex++) {
        currentCombination.pop();
      }
    }
  }

  if (
    !Number.isInteger(combinationSize) ||
    combinationSize < 0 ||
    combinationSize > numbers.length
  ) {
    return [];
  }

  if (combinationSize === 0) return [[]];

  backtrack(0);

  return combinations;
}

console.log(generateCombinationsWithDuplicates([1, 1, 2, 2, 3], 2));
```

### **Explanation**

First, count occurrences:

```javascript
Map {
  1 => 2,
  2 => 2,
  3 => 1
}
```

Then, for each distinct value, choose how many occurrences to include.

For example:

| Value | Available occurrences | Possible choices |
| ----- | --------------------- | ---------------- |
| 1     | 2                     | 0, 1, 2          |
| 2     | 2                     | 0, 1, 2          |
| 3     | 1                     | 0, 1             |

The algorithm explores these counts while ensuring exactly `combinationSize` elements are selected.

**Complexity:**

- Frequency counting: O(n) expected.
- Generation: proportional to the number of valid combinations and their output size.
- Auxiliary space: O(u + k), excluding output.
- Output space: O(k × R), where `R` is the number of unique combinations generated.

**Important distinction:**

- `new Set(numbers)` discards duplicate occurrences.
- Frequency counting preserves how many times each value can be selected.

## **9. Find the total number of combinations without generating them**

### **Problem Statement**

Calculate how many combinations are possible when selecting `k` elements from `n` elements, without actually generating the combinations.

The mathematical formula is:

\\[ C(n,k)=\frac{n!}{k!(n-k)!} \\]

**Input:**

```javascript
const totalElements = 5;
const selectionCount = 2;
```

**Output:**

```javascript
10;
```

### **Solution: Optimized calculation**

Instead of calculating factorials separately, use:

\\[ C(n,k)=\prod\_{i=1}^{k}\frac{n-k+i}{i} \\]

```javascript
function countCombinations(totalElements, selectionCount) {
  if (
    !Number.isSafeInteger(totalElements) ||
    !Number.isSafeInteger(selectionCount) ||
    totalElements < 0 ||
    selectionCount < 0 ||
    selectionCount > totalElements
  ) {
    return 0n;
  }

  const effectiveSelectionCount = Math.min(
    selectionCount,
    totalElements - selectionCount
  );

  let combinationCount = 1n;

  for (
    let stepIndex = 1;
    stepIndex <= effectiveSelectionCount;
    stepIndex++
  ) {
    combinationCount =
      (combinationCount *
        BigInt(totalElements - effectiveSelectionCount + stepIndex)) /
      BigInt(stepIndex);
  }

  return combinationCount;
}

console.log(countCombinations(5, 2));
// 10n

console.log(countCombinations(100, 50));
// Large exact BigInt result
```

### **Why use BigInt?**

JavaScript's `Number` cannot represent every integer exactly beyond:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

`BigInt` allows exact integer calculations for much larger combinations.

**Complexity:**

- Time: O(min(k, n-k)) BigInt arithmetic operations.
- Auxiliary space: O(1) BigInt variables, excluding the storage required for large integer values.

### **Important distinction**

If the array contains duplicate values and you want unique value combinations, the formula above needs adjustment.

For example:

```javascript
numbers = [1, 1, 2, 2, 3];
combinationSize = 2;
```

There are 10 index-based combinations, but only 5 unique value combinations:

```javascript
[
  [1, 1],
  [1, 2],
  [1, 3],
  [2, 2],
  [2, 3],
];
```

## **10. Generate combinations from a very large array efficiently**

### **Problem Statement**

Suppose an array contains millions of elements. Generating and storing every possible combination could consume a huge amount of memory.

We need to:

- Generate combinations incrementally.
- Avoid storing all combinations.
- Allow early termination.
- Avoid unnecessary recursive branches.

### **Solution: Lazy generator with pruning**

```javascript
function* generateLargeArrayCombinations(numbers, combinationSize) {
  if (
    !Number.isInteger(combinationSize) ||
    combinationSize < 0 ||
    combinationSize > numbers.length
  ) {
    return;
  }

  const currentCombination = [];

  function* backtrack(startIndex) {
    if (currentCombination.length === combinationSize) {
      yield [...currentCombination];
      return;
    }

    const remainingNeeded = combinationSize - currentCombination.length;

    // Stop if not enough elements remain
    if (numbers.length - startIndex < remainingNeeded) {
      return;
    }

    const lastValidStartIndex = numbers.length - remainingNeeded;

    for (
      let currentIndex = startIndex;
      currentIndex <= lastValidStartIndex;
      currentIndex++
    ) {
      currentCombination.push(numbers[currentIndex]);

      yield* backtrack(currentIndex + 1);

      currentCombination.pop();
    }
  }

  if (combinationSize === 0) {
    yield [];
    return;
  }

  yield* backtrack(0);
}
```

### **Usage: Process one combination at a time**

```javascript
const largeNumberList = Array.from(
  { length: 100000 },
  (unusedValue, elementIndex) => elementIndex + 1
);

let yieldedCount = 0;

for (const combination of generateLargeArrayCombinations(largeNumberList, 2)) {
  console.log(combination);

  yieldedCount++;

  if (yieldedCount === 5) {
    break;
  }
}
```

Only the first five combinations are generated.

Output:

```javascript
[1, 2][(1, 3)][(1, 4)][(1, 5)][(1, 6)];
```

### **Explanation**

The generator uses three important techniques:

**1. Lazy generation**

```javascript
yield [...currentCombination];
```

Returns one combination at a time instead of storing every combination.

**2. Early termination**

```javascript
if (yieldedCount === 5) break;
```

Stops generating more combinations when the consumer has enough results.

**3. Pruning**

```javascript
if (numbers.length - startIndex < remainingNeeded) {
  return;
}
```

Stops searching when there are not enough remaining elements to complete the combination.

### **Complexity**

For `n` elements and combinations of size `k`:

- Total possible combinations: \\(\binom{n}{k}\\).
- Time to generate all combinations: O(k × C(n,k)).
- Auxiliary space: O(k) for the recursion path and current combination.
- Output storage: O(k) per yielded combination, assuming the consumer processes it and doesn't retain it.

### **What if the array is extremely large?**

Consider these practical strategies:

| Strategy          | When to use                       |
| ----------------- | --------------------------------- |
| Generator         | Need combinations one at a time   |
| Early termination | Need only the first few           |
| Pagination        | Need combinations in batches      |
| Pruning           | Can eliminate invalid branches    |
| Sampling          | Need a representative subset      |
| Streaming input   | Input itself cannot fit in memory |

**Important:** Lazy generation reduces memory consumption, but it cannot eliminate the combinatorial explosion.

For example, selecting 50 elements from 1000 produces an astronomically large number of combinations. No implementation can practically enumerate all of them.

## **Final interview revision**

| #   | Problem             | Main technique               | Time complexity  |
| --- | ------------------- | ---------------------------- | ---------------- |
| 1   | Combinations of 3   | Three loops                  | O(n³)            |
| 2   | Combinations of K   | Backtracking                 | O(k × C(n,k))    |
| 3   | All permutations    | Backtracking                 | O(n × n!)        |
| 4   | Pair sum            | Set                          | O(n) expected    |
| 5   | Pair difference     | Set                          | O(n) expected    |
| 6   | No nested loops     | Recursion                    | Output-dependent |
| 7   | Lazy combinations   | Generator                    | Output-dependent |
| 8   | Preserve duplicates | Frequency Map + backtracking | Output-dependent |
| 9   | Count combinations  | Mathematical formula         | O(min(k,n-k))    |
| 10  | Very large arrays   | Generator + pruning          | Output-dependent |

## **Important concepts to remember**

1. **Combination:** Order does not matter.
2. **Permutation:** Order matters.
3. **Backtracking:** Choose, explore, undo.
4. **Set:** Removes duplicate primitive values.
5. **Map:** Tracks duplicate frequencies.
6. **Generator:** Produces results lazily.
7. **Pruning:** Avoids exploring branches that cannot produce valid results.
8. **BigInt:** Supports exact large integer combination counts.

### **Recommended interview practice**

Try implementing these three without looking at the solutions:

- Question 2: K combinations using backtracking.
- Question 3: Permutations using swapping.
- Question 8: Unique combinations while preserving duplicate frequencies.

These three cover recursion, backtracking, state management, and combinatorial complexity.&#x20;
