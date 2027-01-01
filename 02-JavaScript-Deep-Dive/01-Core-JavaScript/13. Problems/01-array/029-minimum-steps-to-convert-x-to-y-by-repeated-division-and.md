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
X = 8;
Y = 12;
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
X = 4;
Y = 8;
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
X = 5;
Y = 5;
```

Output:

```javascript
0;
```

Explanation: Both numbers are already equal.

## **3. Understand the Given Solution**

```javascript
function solve(X, Y) {
  if (X > Y) {
    let temp = X;
    X = Y;
    Y = temp;
  }

  if (X == Y) document.write(0);
  else if (Y % X == 0) document.write(1);
  else document.write(2);
}
```

The algorithm follows three conditions.

**Condition 1: X equals Y**

```javascript
if (X === Y) return 0;
```

No operation is needed.

**Condition 2: Y is divisible by X**

```javascript
if (Y % X === 0) return 1;
```

We can directly multiply X by `Y / X`.

Example:

```plaintext
X = 4
Y = 8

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
function solve(X, Y) {
  if (X <= 0 || Y <= 0) {
    throw new Error("Inputs must be positive integers");
  }

  if (!Number.isSafeInteger(X) || !Number.isSafeInteger(Y)) {
    throw new Error("Inputs must be safe integers");
  }

  if (X === Y) return 0;

  if (X % Y === 0 || Y % X === 0) {
    return 1;
  }

  return 2;
}

console.log(solve(8, 12)); // 2
console.log(solve(4, 8)); // 1
console.log(solve(5, 5)); // 0
console.log(solve(12, 4)); // 1
console.log(solve(8, 13)); // 2
```

**Important correction:** The original code swaps the numbers so that `X` is smaller. The optimized solution does not need swapping because it checks divisibility in both directions.

## **5. Dry Run**

Input:

```javascript
X = 8;
Y = 13;
```

| Step | Condition      | Result   |
| ---- | -------------- | -------- |
| 1    | `X === Y`      | false    |
| 2    | `8 % 13 === 0` | false    |
| 3    | `13 % 8 === 0` | false    |
| 4    | Otherwise      | Return 2 |

One possible conversion:

```plaintext
8 / 2 = 4
4 * 13 / 4 = 13
```

Result: `2`

## **6. Alternative Approach: Using GCD**

We can explicitly calculate the GCD and construct the conversion.

```javascript
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }

  return a;
}

function solve(X, Y) {
  if (
    !Number.isSafeInteger(X) ||
    !Number.isSafeInteger(Y) ||
    X <= 0 ||
    Y <= 0
  ) {
    throw new Error("Inputs must be positive safe integers");
  }

  if (X === Y) return 0;

  const common = gcd(X, Y);

  if (common === X || common === Y) {
    return 1;
  }

  return 2;
}

console.log(solve(8, 12)); // 2
console.log(solve(4, 8)); // 1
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
function isPowerOfTwo(n) {
  while (n > 1 && n % 2 === 0) {
    n /= 2;
  }

  return n === 1;
}

function minimumSteps(X, Y) {
  if (X <= 0 || Y <= 0) {
    throw new Error("Inputs must be positive integers");
  }

  if (X === Y) return 0;

  if (Y % X === 0) return 1;

  if (X % Y === 0 && isPowerOfTwo(X / Y)) {
    return Math.log2(X / Y);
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
function removeFactorsOfTwo(n) {
  let count = 0;

  while (n % 2 === 0) {
    n /= 2;
    count++;
  }

  return { odd: n, count };
}

function minimumSteps(X, Y) {
  if (
    !Number.isSafeInteger(X) ||
    !Number.isSafeInteger(Y) ||
    X <= 0 ||
    Y <= 0
  ) {
    throw new Error("Inputs must be positive safe integers");
  }

  if (X === Y) return 0;

  const x = removeFactorsOfTwo(X);
  const y = removeFactorsOfTwo(Y);

  if (y.odd % x.odd !== 0) return -1;

  const divisions = Math.max(0, x.count - y.count);
  const needsMultiplication = y.odd !== x.odd || y.count > x.count;

  return divisions + (needsMultiplication ? 1 : 0);
}

console.log(minimumSteps(12, 3)); // 2
console.log(minimumSteps(6, 15)); // 2
console.log(minimumSteps(4, 8)); // 1
console.log(minimumSteps(6, 10)); // -1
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
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function countFactors(n, factor) {
  let count = 0;

  while (n % factor === 0) {
    n /= factor;
    count++;
  }

  return { count, remaining: n };
}

function minimumSteps(X, Y) {
  if (
    !Number.isSafeInteger(X) ||
    !Number.isSafeInteger(Y) ||
    X <= 0 ||
    Y <= 0
  ) {
    throw new Error("Invalid input");
  }

  const common = gcd(X, Y);
  const remove = X / common;
  let add = Y / common;

  const twos = countFactors(add, 2);
  const threes = countFactors(twos.remaining, 3);

  if (threes.remaining !== 1) return -1;

  const divisionSteps = remove > 1 ? 1 : 0;

  return divisionSteps + twos.count + threes.count;
}

console.log(minimumSteps(5, 60)); // 3
console.log(minimumSteps(12, 18)); // 2
console.log(minimumSteps(5, 25)); // -1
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
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function convertWithSteps(X, Y) {
  if (
    !Number.isSafeInteger(X) ||
    !Number.isSafeInteger(Y) ||
    X <= 0 ||
    Y <= 0
  ) {
    throw new Error("Invalid input");
  }

  if (X === Y) {
    return { steps: 0, operations: [], result: X };
  }

  const common = gcd(X, Y);
  const operations = [];
  let current = X;

  if (current !== common) {
    const divisor = current / common;
    current /= divisor;

    operations.push({
      operation: `Divide by ${divisor}`,
      result: current,
    });
  }

  if (current !== Y) {
    const multiplier = Y / current;
    current *= multiplier;

    operations.push({
      operation: `Multiply by ${multiplier}`,
      result: current,
    });
  }

  return {
    steps: operations.length,
    operations,
    result: current,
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
function minimumStepsBFS(X, Y) {
  if (
    !Number.isSafeInteger(X) ||
    !Number.isSafeInteger(Y) ||
    X <= 0 ||
    Y <= 0
  ) {
    throw new Error("Invalid input");
  }

  if (X === Y) return 0;

  const queue = [[X, 0]];
  const visited = new Set([X]);

  for (let head = 0; head < queue.length; head++) {
    const [current, steps] = queue[head];

    const nextValues = [current * 2, current % 2 === 0 ? current / 2 : null];

    for (const next of nextValues) {
      if (
        next === null ||
        !Number.isSafeInteger(next) ||
        next <= 0 ||
        visited.has(next)
      ) {
        continue;
      }

      if (next === Y) return steps + 1;

      visited.add(next);
      queue.push([next, steps + 1]);
    }
  }

  return -1;
}

console.log(minimumStepsBFS(3, 12)); // 2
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
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function minimumCost(X, Y, divisionCost, multiplicationCost) {
  if (
    !Number.isSafeInteger(X) ||
    !Number.isSafeInteger(Y) ||
    X <= 0 ||
    Y <= 0 ||
    divisionCost < 0 ||
    multiplicationCost < 0
  ) {
    throw new Error("Invalid input");
  }

  if (X === Y) return 0;

  if (Y % X === 0) {
    return multiplicationCost;
  }

  if (X % Y === 0) {
    return divisionCost;
  }

  return divisionCost + multiplicationCost;
}

console.log(minimumCost(8, 12, 2, 5)); // 7
console.log(minimumCost(4, 8, 2, 5)); // 5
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
function minimumSteps(X, Y) {
  if (X === Y) return 0;

  if (X % Y === 0 || Y % X === 0) {
    return 1;
  }

  return 2;
}
```

**Case B: Any positive real multiplier or divisor greater than 1 is allowed.**

Now every pair of different positive numbers can be converted in one operation.

```javascript
function convert(X, Y) {
  if (X === Y) {
    return { steps: 0, operation: null };
  }

  if (X < Y) {
    return {
      steps: 1,
      operation: `Multiply by ${Y / X}`,
    };
  }

  return {
    steps: 1,
    operation: `Divide by ${X / Y}`,
  };
}

console.log(convert(5, 2));
// { steps: 1, operation: 'Divide by 2.5' }
```

The allowed divisor/multiplier rules must be specified clearly in an interview.

## **7. Handle very large values using BigInt**

JavaScript `Number` cannot represent every integer exactly. `BigInt` supports arbitrarily large integers within available memory.

**Example:**

```javascript
const X = 100000000000000000000n;
const Y = 300000000000000000000n;
```

### **Implementation**

```javascript
function minimumStepsBigInt(X, Y) {
  if (X <= 0n || Y <= 0n) {
    throw new Error("Inputs must be positive");
  }

  if (X === Y) return 0;

  if (X % Y === 0n || Y % X === 0n) {
    return 1;
  }

  return 2;
}

console.log(minimumStepsBigInt(100000000000000000000n, 300000000000000000000n)); // 1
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
function minimumSteps(X, Y) {
  if (!Number.isSafeInteger(X) || !Number.isSafeInteger(Y) || X < 0 || Y < 0) {
    throw new Error("Invalid input");
  }

  if (X === Y) return 0;

  const maxValue = 2 * Math.max(X, Y) + 2;

  const queue = [[X, 0]];
  const visited = new Set([X]);

  for (let head = 0; head < queue.length; head++) {
    const [current, steps] = queue[head];

    const nextValues = [
      current + 1,
      current - 1,
      current * 2,
      current % 2 === 0 ? current / 2 : -1,
    ];

    for (const next of nextValues) {
      if (next < 0 || next > maxValue || visited.has(next)) {
        continue;
      }

      if (next === Y) return steps + 1;

      visited.add(next);
      queue.push([next, steps + 1]);
    }
  }

  return -1;
}

console.log(minimumSteps(3, 5)); // 2
console.log(minimumSteps(10, 5)); // 1
console.log(minimumSteps(4, 10)); // 3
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
function primeFactorCounts(n) {
  const factors = new Map();

  for (let p = 2; p * p <= n; p++) {
    while (n % p === 0) {
      factors.set(p, (factors.get(p) || 0) + 1);
      n /= p;
    }
  }

  if (n > 1) {
    factors.set(n, (factors.get(n) || 0) + 1);
  }

  return factors;
}

function minimumPrimeOperations(X, Y) {
  if (
    !Number.isSafeInteger(X) ||
    !Number.isSafeInteger(Y) ||
    X <= 0 ||
    Y <= 0
  ) {
    throw new Error("Inputs must be positive safe integers");
  }

  const factorsX = primeFactorCounts(X);
  const factorsY = primeFactorCounts(Y);

  const allPrimes = new Set([...factorsX.keys(), ...factorsY.keys()]);

  let steps = 0;

  for (const prime of allPrimes) {
    const countX = factorsX.get(prime) || 0;
    const countY = factorsY.get(prime) || 0;

    steps += Math.abs(countX - countY);
  }

  return steps;
}

console.log(minimumPrimeOperations(12, 18)); // 2
console.log(minimumPrimeOperations(8, 12)); // 3
console.log(minimumPrimeOperations(5, 5)); // 0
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
