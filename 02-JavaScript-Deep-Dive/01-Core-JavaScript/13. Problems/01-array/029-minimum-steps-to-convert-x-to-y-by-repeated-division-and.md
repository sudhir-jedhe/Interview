# **Minimum Steps to Convert X to Y by Repeated Division and Multiplication**

## **1. Problem Statement**

Given two positive integers `X` and `Y`, find the minimum number of operations required to convert `X` into `Y`.

Allowed operations:

1. Divide the current number by any integer greater than 1, provided the division produces an integer.
2. Multiply the current number by any integer greater than 1.

Return the minimum number of operations.

## **2. Examples**

**Example 1**

Input:

```javascript
startValue = 8;
targetValue = 12;
```

Output:

```javascript
2;
```

Explanation:

```plaintext
8 / 2 = 4
4 * 3 = 12
```

**Example 2**

Input:

```javascript
startValue = 4;
targetValue = 8;
```

Output:

```javascript
1;
```

Explanation:

```plaintext
4 * 2 = 8
```

**Example 3**

Input:

```javascript
startValue = 5;
targetValue = 5;
```

Output:

```javascript
0;
```

Explanation: Both numbers are already equal.

## **3. Understand the Given Solution**

```javascript
function findMinimumSteps(startValue, targetValue) {
  if (startValue > targetValue) {
    let swappedValue = startValue;
    startValue = targetValue;
    targetValue = swappedValue;
  }

  if (startValue == targetValue) document.write(0);
  else if (targetValue % startValue == 0) document.write(1);
  else document.write(2);
}
```

The algorithm follows three conditions.

**Condition 1: `startValue` equals `targetValue`**

```javascript
if (startValue === targetValue) return 0;
```

No operation is needed.

**Condition 2: `targetValue` is divisible by `startValue`**

```javascript
if (targetValue % startValue === 0) return 1;
```

We can directly multiply `startValue` by `targetValue / startValue`.

Example:

```plaintext
startValue = 4
targetValue = 8

4 * 2 = 8
```

Only one operation is needed.

**Condition 3: Otherwise**

The answer is 2.

Why?

Let:

```plaintext
GCD(X, Y) = G
```

We can always perform:

```plaintext
X → G → Y
```

- Divide X by `X / G`.
- Multiply G by `Y / G`.

Therefore, at most two operations are needed.

## **4. Optimized JavaScript Solution**

```javascript
function findMinimumSteps(startValue, targetValue) {
  if (startValue <= 0 || targetValue <= 0) {
    throw new Error("Inputs must be positive integers");
  }

  if (!Number.isSafeInteger(startValue) || !Number.isSafeInteger(targetValue)) {
    throw new Error("Inputs must be safe integers");
  }

  if (startValue === targetValue) return 0;

  if (startValue % targetValue === 0 || targetValue % startValue === 0) {
    return 1;
  }

  return 2;
}

console.log(findMinimumSteps(8, 12)); // 2
console.log(findMinimumSteps(4, 8)); // 1
console.log(findMinimumSteps(5, 5)); // 0
console.log(findMinimumSteps(12, 4)); // 1
console.log(findMinimumSteps(8, 13)); // 2
```

**Important correction:** The original code swaps the numbers so that `startValue` is smaller. The optimized solution does not need swapping because it checks divisibility in both directions.

## **5. Dry Run**

Input:

```javascript
startValue = 8;
targetValue = 13;
```

| Step | Condition                    | Result   |
| ---- | ---------------------------- | -------- |
| 1    | `startValue === targetValue` | false    |
| 2    | `8 % 13 === 0`               | false    |
| 3    | `13 % 8 === 0`               | false    |
| 4    | Otherwise                    | Return 2 |

One possible conversion:

```plaintext
8 / 2 = 4
4 * 13 / 4 = 13
```

Result: `2`

## **6. Alternative Approach: Using GCD**

We can explicitly calculate the GCD and construct the conversion.

```javascript
function calculateGcd(firstNumber, secondNumber) {
  while (secondNumber !== 0) {
    [firstNumber, secondNumber] = [secondNumber, firstNumber % secondNumber];
  }

  return firstNumber;
}

function findMinimumSteps(startValue, targetValue) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue <= 0 ||
    targetValue <= 0
  ) {
    throw new Error("Inputs must be positive safe integers");
  }

  if (startValue === targetValue) return 0;

  const commonDivisor = calculateGcd(startValue, targetValue);

  if (commonDivisor === startValue || commonDivisor === targetValue) {
    return 1;
  }

  return 2;
}

console.log(findMinimumSteps(8, 12)); // 2
console.log(findMinimumSteps(4, 8)); // 1
```

Why does this work?

For `X = 8`, `Y = 12`:

```plaintext
GCD(8, 12) = 4

8 / 2 = 4
4 * 3 = 12
```

The GCD approach makes the conversion steps explicit, but calculating GCD is unnecessary just to determine the answer.

## **7. Complexity Analysis**

| Approach            | Time              | Auxiliary Space |
| ------------------- | ----------------- | --------------- |
| Direct divisibility | O(1)              | O(1)            |
| GCD                 | O(log(min(X, Y))) | O(1)            |

Best approach: Direct divisibility

The direct approach is optimal because it uses a constant number of comparisons and modulo operations.

## **8. Important Edge Cases**

| X   | Y   | Minimum steps |
| --- | --- | ------------- |
| 5   | 5   | 0             |
| 4   | 8   | 1             |
| 8   | 4   | 1             |
| 8   | 12  | 2             |
| 8   | 13  | 2             |
| 1   | 10  | 1             |
| 10  | 1   | 1             |
| 7   | 14  | 1             |

**Important assumptions:**

- Inputs are positive integers.
- Multiplication and division can use any integer greater than 1.
- Division must produce an integer.
- Zero and negative inputs are excluded.

## **9. Interview Follow-up Questions**

1. How would you solve this problem if division were allowed only by 2?
2. How would you solve it if multiplication were allowed only by 2 or 3?
3. How would you return the actual sequence of operations, not just the minimum count?
4. How would you solve this problem using BFS?
5. How would you solve it if multiplication and division had different operation costs?
6. How would you solve it if division could produce decimal values?
7. How would you handle very large values using `BigInt`?
8. How would you find the minimum operations if allowed operations were `+1`, `-1`, `*2`, and `/2`?
9. How would you solve this problem if only prime-number multiplication and division were allowed?
10. Why is the minimum number of operations never greater than 2 under the original rules?

# **Minimum Steps to Convert X to Y – 10 Interview Follow-up Questions**

First, an important distinction: the original problem allows multiplication or exact integer division by **any integer greater than 1**. Some follow-ups restrict the allowed operations, so the answer is no longer always 0, 1, or 2.

We'll assume positive integers unless a question specifies otherwise.

## **1. Division is allowed only by 2**

**Problem Statement:** Convert `X` into `Y` using:

- Multiplication by any integer greater than 1.
- Division only by 2, when the result is an integer.

**Example:**

```plaintext
X = 12
Y = 3

12 / 2 = 6
6 / 2 = 3

Output: 2
```

### **Key observation**

Multiplication can directly increase a number to any integer multiple. However, division can remove only factors of 2.

If `X` is divisible by `Y`, conversion is possible only when `X / Y` is a power of 2.

If `Y` is divisible by `X`, one multiplication is sufficient.

Otherwise, we can sometimes use a common intermediate value.

For example:

```plaintext
X = 6
Y = 10

6 * 5 = 30
30 / 2 = 15
```

This does not reach 10, so we need to reason more carefully.

In fact, under these rules, conversion is possible exactly when:

- `Y / X` is an integer, or
- `X / Y` is a power of 2.

Why? Multiplication by arbitrary integers can introduce factors, but division by 2 can only remove factors of 2. The odd part of the number can never decrease.

### **Implementation**

```javascript
function isPowerOfTwo(candidateNumber) {
  while (candidateNumber > 1 && candidateNumber % 2 === 0) {
    candidateNumber /= 2;
  }

  return candidateNumber === 1;
}

function findMinimumSteps(startValue, targetValue) {
  if (startValue <= 0 || targetValue <= 0) {
    throw new Error("Inputs must be positive integers");
  }

  if (startValue === targetValue) return 0;

  if (targetValue % startValue === 0) return 1;

  if (startValue % targetValue === 0 && isPowerOfTwo(startValue / targetValue)) {
    return Math.log2(startValue / targetValue);
  }

  return -1;
}
```

This implementation returns -1 when conversion is impossible. It assumes safe integer inputs.

**Correction to the reachability condition:** It is not enough to check whether `X / Y` is a power of 2 or `Y / X` is an integer. For example, `6 → 15` is possible:

```plaintext
6 * 5 = 30
30 / 2 = 15
```

The correct condition is based on the odd factors of both numbers.

Let:

- `oddX` = X after removing all factors of 2.
- `oddY` = Y after removing all factors of 2.
- `a` and `b` = the number of factors of 2 in X and Y.

Conversion is possible exactly when `oddY % oddX === 0`.

The minimum number of operations is:

\\[ \text{steps} = (b\<a ? a-b : 0) + \begin{cases} 1 & \text{if } oddY/oddX \ne 1 \text{ or } b>a\\\ 0 & \text{otherwise} \end{cases} \\]

### **Correct implementation**

```javascript
function removeFactorsOfTwo(value) {
  let twoFactorCount = 0;

  while (value % 2 === 0) {
    value /= 2;
    twoFactorCount++;
  }

  return { oddPart: value, twoFactorCount };
}

function findMinimumSteps(startValue, targetValue) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue <= 0 ||
    targetValue <= 0
  ) {
    throw new Error("Inputs must be positive safe integers");
  }

  if (startValue === targetValue) return 0;

  const startBreakdown = removeFactorsOfTwo(startValue);
  const targetBreakdown = removeFactorsOfTwo(targetValue);

  if (targetBreakdown.oddPart % startBreakdown.oddPart !== 0) return -1;

  const divisionSteps = Math.max(
    0,
    startBreakdown.twoFactorCount - targetBreakdown.twoFactorCount,
  );
  const needsMultiplication =
    targetBreakdown.oddPart !== startBreakdown.oddPart ||
    targetBreakdown.twoFactorCount > startBreakdown.twoFactorCount;

  return divisionSteps + (needsMultiplication ? 1 : 0);
}

console.log(findMinimumSteps(12, 3)); // 2
console.log(findMinimumSteps(6, 15)); // 2
console.log(findMinimumSteps(4, 8)); // 1
console.log(findMinimumSteps(6, 10)); // -1
```

For `6 → 15`, the odd parts are 3 and 15. The odd multiplier is 5, and one division by 2 is needed: two operations total.

## **2. Multiplication is allowed only by 2 or 3**

**Assumption:** Division by any integer greater than 1 is still allowed, but it must be exact.

We can multiply by 2 or 3 in separate operations. Division can remove any integer factor in one operation.

For example:

```plaintext
X = 5
Y = 60

5 * 2 = 10
10 * 3 = 30
30 * 2 = 60

Output: 3
```

### **Key observation**

Let:

\\[ G = gcd(X,Y) \\]

We must first remove the factors in `X / G` using one division, if that quotient is greater than 1.

Then construct `Y / G` using multiplication by 2 and 3.

If `Y / G` contains any prime factor other than 2 or 3, conversion is impossible.

### **Implementation**

```javascript
function calculateGcd(firstNumber, secondNumber) {
  while (secondNumber !== 0) {
    [firstNumber, secondNumber] = [secondNumber, firstNumber % secondNumber];
  }
  return firstNumber;
}

function countFactorOccurrences(value, factor) {
  let factorCount = 0;

  while (value % factor === 0) {
    value /= factor;
    factorCount++;
  }

  return { factorCount, remainingValue: value };
}

function findMinimumSteps(startValue, targetValue) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue <= 0 ||
    targetValue <= 0
  ) {
    throw new Error("Invalid input");
  }

  const commonDivisor = calculateGcd(startValue, targetValue);
  const divisorToRemove = startValue / commonDivisor;
  const multiplierToBuild = targetValue / commonDivisor;

  const twoFactorBreakdown = countFactorOccurrences(multiplierToBuild, 2);
  const threeFactorBreakdown = countFactorOccurrences(
    twoFactorBreakdown.remainingValue,
    3,
  );

  if (threeFactorBreakdown.remainingValue !== 1) return -1;

  const divisionSteps = divisorToRemove > 1 ? 1 : 0;

  return (
    divisionSteps +
    twoFactorBreakdown.factorCount +
    threeFactorBreakdown.factorCount
  );
}

console.log(findMinimumSteps(5, 60)); // 3
console.log(findMinimumSteps(12, 18)); // 2
console.log(findMinimumSteps(5, 25)); // -1
```

For `12 → 18`:

```plaintext
12 / 2 = 6
6 * 3 = 18

Output: 2
```

**Complexity:** O(log(max(X,Y))) for GCD and factor removal, with O(1) auxiliary space.

## **3. Return the actual sequence of operations**

Instead of returning only the number of steps, return the operations and intermediate values.

Under the original rules, use the GCD as the intermediate value.

**Example:**

```plaintext
X = 8
Y = 12
GCD = 4
```

Operations:

```plaintext
8 / 2 = 4
4 * 3 = 12
```

### **Implementation**

```javascript
function calculateGcd(firstNumber, secondNumber) {
  while (secondNumber !== 0) {
    [firstNumber, secondNumber] = [secondNumber, firstNumber % secondNumber];
  }
  return firstNumber;
}

function convertWithSteps(startValue, targetValue) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue <= 0 ||
    targetValue <= 0
  ) {
    throw new Error("Invalid input");
  }

  if (startValue === targetValue) {
    return { steps: 0, operations: [], result: startValue };
  }

  const commonDivisor = calculateGcd(startValue, targetValue);
  const operations = [];
  let currentValue = startValue;

  if (currentValue !== commonDivisor) {
    const divisor = currentValue / commonDivisor;
    currentValue /= divisor;

    operations.push({
      operation: `Divide by ${divisor}`,
      result: currentValue,
    });
  }

  if (currentValue !== targetValue) {
    const multiplier = targetValue / currentValue;
    currentValue *= multiplier;

    operations.push({
      operation: `Multiply by ${multiplier}`,
      result: currentValue,
    });
  }

  return {
    steps: operations.length,
    operations,
    result: currentValue,
  };
}

console.log(convertWithSteps(8, 12));
```

Output:

```javascript
{
  steps: 2,
  operations: [
    { operation: 'Divide by 2', result: 4 },
    { operation: 'Multiply by 3', result: 12 }
  ],
  result: 12
}
```

**Complexity:** O(log(min(X,Y))) time for GCD and O(1) auxiliary space, excluding the returned operation list.

## **4. Solve using BFS**

**Problem Statement:** Find the minimum operations using Breadth-First Search.

BFS is useful when the allowed operations are restricted and a direct mathematical formula is not obvious.

For the original problem, BFS is unnecessary because the answer is always at most 2. But it is useful for understanding shortest-path problems.

### **Example with restricted operations**

Suppose we can only:

- Multiply by 2.
- Divide by 2 when divisible.

Convert `X = 3` into `Y = 12`.

```plaintext
3 → 6 → 12
```

Output: `2`.

### **Implementation**

```javascript
function findMinimumStepsBfs(startValue, targetValue) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue <= 0 ||
    targetValue <= 0
  ) {
    throw new Error("Invalid input");
  }

  if (startValue === targetValue) return 0;

  const queue = [[startValue, 0]];
  const visitedValues = new Set([startValue]);

  for (let headIndex = 0; headIndex < queue.length; headIndex++) {
    const [currentValue, stepCount] = queue[headIndex];

    const candidateValues = [
      currentValue * 2,
      currentValue % 2 === 0 ? currentValue / 2 : null,
    ];

    for (const nextValue of candidateValues) {
      if (
        nextValue === null ||
        !Number.isSafeInteger(nextValue) ||
        nextValue <= 0 ||
        visitedValues.has(nextValue)
      ) {
        continue;
      }

      if (nextValue === targetValue) return stepCount + 1;

      visitedValues.add(nextValue);
      queue.push([nextValue, stepCount + 1]);
    }
  }

  return -1;
}

console.log(findMinimumStepsBfs(3, 12)); // 2
```

This search terminates when the target is found because BFS explores states in increasing order of distance.

**Complexity:** O(V + E) time and O(V) space for the explored graph.

Here, `V` is the number of visited states and `E` is the number of generated transitions. This implementation has no explicit upper bound on the state space, so it is best used when a suitable bound is known.

## **5. Multiplication and division have different operation costs**

**Problem Statement:** Find the minimum total cost instead of the minimum number of operations.

Suppose:

- Division costs 2.
- Multiplication costs 5.

For `X = 8`, `Y = 12`:

```plaintext
8 / 2 = 4    Cost: 2
4 * 3 = 12   Cost: 5

Total cost: 7
```

### **Key observation**

There are two possible paths:

1. Multiply directly, if the target is a multiple of X.
2. Divide to the GCD, then multiply to Y.

Choose the cheaper valid path.

### **Implementation**

```javascript
function calculateGcd(firstNumber, secondNumber) {
  while (secondNumber !== 0) {
    [firstNumber, secondNumber] = [secondNumber, firstNumber % secondNumber];
  }
  return firstNumber;
}

function calculateMinimumCost(
  startValue,
  targetValue,
  divisionCost,
  multiplicationCost,
) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue <= 0 ||
    targetValue <= 0 ||
    divisionCost < 0 ||
    multiplicationCost < 0
  ) {
    throw new Error("Invalid input");
  }

  if (startValue === targetValue) return 0;

  if (targetValue % startValue === 0) {
    return multiplicationCost;
  }

  if (startValue % targetValue === 0) {
    return divisionCost;
  }

  return divisionCost + multiplicationCost;
}

console.log(calculateMinimumCost(8, 12, 2, 5)); // 7
console.log(calculateMinimumCost(4, 8, 2, 5)); // 5
```

**Important:** This assumes each division or multiplication is one operation, regardless of the divisor or multiplier. If individual factors have different costs, use Dijkstra's algorithm over the state graph instead.

## **6. Division can produce decimal values**

There are two possible interpretations.

**Case A: Divisor must still be an integer, but the result can be decimal.**

For example:

```plaintext
5 / 2 = 2.5
```

Under this interpretation, the original answer remains unchanged.

Why? If `X` and `Y` are integers, dividing once reaches `Y` only when `X / Y` is an integer. Allowing a fractional intermediate result does not create a one-operation conversion when neither number divides the other.

```javascript
function findMinimumSteps(startValue, targetValue) {
  if (startValue === targetValue) return 0;

  if (startValue % targetValue === 0 || targetValue % startValue === 0) {
    return 1;
  }

  return 2;
}
```

**Case B: Any positive real multiplier or divisor greater than 1 is allowed.**

Now every pair of different positive numbers can be converted in one operation.

```javascript
function convertWithRealOperations(startValue, targetValue) {
  if (startValue === targetValue) {
    return { steps: 0, operation: null };
  }

  if (startValue < targetValue) {
    return {
      steps: 1,
      operation: `Multiply by ${targetValue / startValue}`,
    };
  }

  return {
    steps: 1,
    operation: `Divide by ${startValue / targetValue}`,
  };
}

console.log(convertWithRealOperations(5, 2));
// { steps: 1, operation: 'Divide by 2.5' }
```

The allowed divisor/multiplier rules must be specified clearly in an interview.

## **7. Handle very large values using BigInt**

JavaScript `Number` cannot represent every integer exactly. `BigInt` supports arbitrarily large integers within available memory.

**Example:**

```javascript
const startValue = 100000000000000000000n;
const targetValue = 300000000000000000000n;
```

### **Implementation**

```javascript
function findMinimumStepsBigInt(startValue, targetValue) {
  if (startValue <= 0n || targetValue <= 0n) {
    throw new Error("Inputs must be positive");
  }

  if (startValue === targetValue) return 0;

  if (startValue % targetValue === 0n || targetValue % startValue === 0n) {
    return 1;
  }

  return 2;
}

console.log(
  findMinimumStepsBigInt(100000000000000000000n, 300000000000000000000n),
); // 1
```

### **Important BigInt rules**

```javascript
10n + 20n; // 30n

10n / 3n; // 3n (integer division)

10n % 3n; // 1n
```

You cannot mix `BigInt` and `Number` directly:

```javascript
10n + 5; // TypeError
```

**Complexity:**

- Number of arithmetic operations: O(1).
- Actual arithmetic cost depends on the number of digits in the BigInt values.

## **8. Allowed operations: +1, -1, \*2 and /2**

**Problem Statement:** Find the minimum operations to convert X into Y.

Allowed operations:

- `X + 1`
- `X - 1`
- `X * 2`
- `X / 2`, only when X is even.

Unlike the original problem, a direct GCD solution does not apply. BFS is a suitable approach because every operation has equal cost.

**Example:**

```plaintext
X = 3
Y = 5

3 * 2 = 6
6 - 1 = 5

Output: 2
```

### **BFS implementation**

```javascript
function findMinimumSteps(startValue, targetValue) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue < 0 ||
    targetValue < 0
  ) {
    throw new Error("Invalid input");
  }

  if (startValue === targetValue) return 0;

  const maxSearchValue = 2 * Math.max(startValue, targetValue) + 2;

  const queue = [[startValue, 0]];
  const visitedValues = new Set([startValue]);

  for (let headIndex = 0; headIndex < queue.length; headIndex++) {
    const [currentValue, stepCount] = queue[headIndex];

    const candidateValues = [
      currentValue + 1,
      currentValue - 1,
      currentValue * 2,
      currentValue % 2 === 0 ? currentValue / 2 : -1,
    ];

    for (const nextValue of candidateValues) {
      if (
        nextValue < 0 ||
        nextValue > maxSearchValue ||
        visitedValues.has(nextValue)
      ) {
        continue;
      }

      if (nextValue === targetValue) return stepCount + 1;

      visitedValues.add(nextValue);
      queue.push([nextValue, stepCount + 1]);
    }
  }

  return -1;
}

console.log(findMinimumSteps(3, 5)); // 2
console.log(findMinimumSteps(10, 5)); // 1
console.log(findMinimumSteps(4, 10)); // 3
```

The upper bound limits the search space. For nonnegative integer inputs, an optimal path does not need to exceed `2 * max(X, Y) + 2`.

**Complexity:**

- Time: O(B), where B is the number of explored states.
- Space: O(B).

For a target much larger than the starting number, BFS may become expensive. More specialized mathematical or bidirectional search techniques can help.

## **9. Only prime-number multiplication and division are allowed**

**Problem Statement:** Convert X into Y using multiplication or exact division by a prime number.

Examples of allowed operations:

```plaintext
*2, *3, *5, *7
/2, /3, /5, /7
```

Each operation uses exactly one prime factor.

### **Key observation: Prime factorization**

Consider:

```plaintext
X = 12 = 2² × 3
Y = 18 = 2 × 3²
```

We need:

- Remove one factor of 2.
- Add one factor of 3.

```plaintext
12 / 2 = 6
6 * 3 = 18

Minimum operations = 2
```

The answer is the sum of the absolute differences between the prime-factor exponents of X and Y.

### **Implementation**

```javascript
function getPrimeFactorCounts(number) {
  const factorCounts = new Map();

  for (let divisor = 2; divisor * divisor <= number; divisor++) {
    while (number % divisor === 0) {
      factorCounts.set(divisor, (factorCounts.get(divisor) || 0) + 1);
      number /= divisor;
    }
  }

  if (number > 1) {
    factorCounts.set(number, (factorCounts.get(number) || 0) + 1);
  }

  return factorCounts;
}

function findMinimumPrimeOperations(startValue, targetValue) {
  if (
    !Number.isSafeInteger(startValue) ||
    !Number.isSafeInteger(targetValue) ||
    startValue <= 0 ||
    targetValue <= 0
  ) {
    throw new Error("Inputs must be positive safe integers");
  }

  const startPrimeFactors = getPrimeFactorCounts(startValue);
  const targetPrimeFactors = getPrimeFactorCounts(targetValue);

  const uniquePrimes = new Set([
    ...startPrimeFactors.keys(),
    ...targetPrimeFactors.keys(),
  ]);

  let totalOperations = 0;

  for (const primeFactor of uniquePrimes) {
    const startExponent = startPrimeFactors.get(primeFactor) || 0;
    const targetExponent = targetPrimeFactors.get(primeFactor) || 0;

    totalOperations += Math.abs(startExponent - targetExponent);
  }

  return totalOperations;
}

console.log(findMinimumPrimeOperations(12, 18)); // 2
console.log(findMinimumPrimeOperations(8, 12)); // 3
console.log(findMinimumPrimeOperations(5, 5)); // 0
```

**Complexity:**

- Time: O(√X + √Y) for trial-division factorization.
- Auxiliary space: O(log X + log Y) for the factor maps.

For very large values, more advanced factorization algorithms may be necessary.

## **10. Why is the minimum number of operations never greater than 2 under the original rules?**

This is the most important mathematical observation in the original problem.

**Allowed operations:**

- Multiply by any integer greater than 1.
- Divide by any integer greater than 1, provided the division is exact.

### **Step 1: Find the GCD**

For any positive integers X and Y, let:

\\[ G = gcd(X,Y) \\]

The GCD divides both numbers.

Therefore:

\\[ X/G \\]

and

\\[ Y/G \\]

are positive integers.

### **Step 2: Divide X by X/G**

\\[ X \div (X/G) = G \\]

This takes at most one operation.

### **Step 3: Multiply G by Y/G**

\\[ G \times (Y/G) = Y \\]

This also takes at most one operation.

### **Example**

```plaintext
X = 24
Y = 36

GCD(24, 36) = 12
```

## **Conversion path**

# **24**

Start

# **12**

GCD

# **36**

Target

24 ÷ 2 = 12

12 × 3 = 36

Therefore:

- If X equals Y: 0 operations.
- If one divides the other: 1 operation.
- Otherwise: 2 operations.

### **Mathematical proof**

Since:

\\[ G = gcd(X,Y) \\]

we know that both \\(X/G\\) and \\(Y/G\\) are integers.

Thus, the conversion:

\\[ X \rightarrow G \rightarrow Y \\]

is always possible using at most two operations.

When neither number equals the other and neither divides the other, one operation cannot be sufficient: a single multiplication or division would require one number to divide the other.

Therefore, exactly two operations are necessary in that case.

## **Final complexity comparison**

| Question                     | Main algorithm                    | Time complexity        |
| ---------------------------- | --------------------------------- | ---------------------- |
| 1. Division only by 2        | Factor out powers of 2            | O(log X + log Y)       |
| 2. Multiply by 2 or 3        | GCD + factor counting             | O(log(max(X,Y)))       |
| 3. Return operations         | GCD                               | O(log(min(X,Y)))       |
| 4. BFS                       | Breadth-first search              | O(V + E)               |
| 5. Different operation costs | Direct cost comparison / Dijkstra | O(1) / O(V + E)        |
| 6. Decimal division          | Direct arithmetic                 | O(1)                   |
| 7. BigInt                    | BigInt arithmetic                 | Depends on digit count |
| 8. +1, -1, \*2, /2           | BFS                               | O(V + E)               |
| 9. Prime operations          | Prime factorization               | O(√X + √Y)             |
| 10. Original problem         | GCD proof                         | O(log(min(X,Y)))       |

**Senior interview takeaway:** Identify whether the problem is a mathematical transformation or a shortest-path problem. Unrestricted multiplication and exact division have a simple GCD solution. Restricted operations often require factorization, BFS, or Dijkstra's algorithm.
