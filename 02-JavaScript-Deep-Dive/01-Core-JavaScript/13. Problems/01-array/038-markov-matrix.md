# **Markov Matrix in JavaScript**

Your implementation checks whether the sum of every row equals `1`. This is the main condition for a Markov matrix.

However, there are two important improvements:

1. A Markov matrix must contain **non-negative probabilities**.
2. For a square matrix, each row must sum to `1`. For floating-point numbers, use a small tolerance instead of `sum != 1`.

## **1. Problem Statement**

Given an \\(n \times n\\) matrix, determine whether it is a Markov matrix.

A matrix is a Markov matrix (row-stochastic matrix) when:

- Every element is non-negative.
- The sum of every row is equal to `1`.

Mathematically:

\\[ \sum\_{j=0}^{n-1} M[i][j] = 1 \\]

for every row \\(i\\).

## **2. Input**

```javascript
const matrix = [
  [0, 0, 1],
  [0.5, 0, 0.5],
  [1, 0, 0],
];
```

## **3. Output**

```plaintext
yes
```

Explanation:

| Row             | Sum | Valid? |
| --------------- | --- | ------ |
| `[0, 0, 1]`     | 1   | Yes    |
| `[0.5, 0, 0.5]` | 1   | Yes    |
| `[1, 0, 0]`     | 1   | Yes    |

All rows contain non-negative values and sum to `1`.

## **4. Approach 1: Your implementation**

```javascript
function checkMarkov(matrix) {
  const n = matrix.length;

  for (let i = 0; i < n; i++) {
    let sum = 0;

    for (let j = 0; j < n; j++) {
      sum += matrix[i][j];
    }

    if (sum != 1) {
      return false;
    }
  }

  return true;
}
```

Your approach works for the given example.

However, it has some limitations:

- `n` should be derived from the matrix instead of being hardcoded.
- It does not check negative values.
- It does not validate whether the matrix is square.
- Floating-point comparisons should use a tolerance.

## **5. Optimized and robust solution**

```javascript
function checkMarkov(matrix, epsilon = 1e-10) {
  const n = matrix.length;

  if (n === 0) return false;

  // Validate square matrix
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== n) {
      return false;
    }
  }

  // Check every row
  for (const row of matrix) {
    let sum = 0;

    for (const value of row) {
      // Check valid non-negative probabilities
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        return false;
      }

      sum += value;
    }

    // Floating-point comparison
    if (Math.abs(sum - 1) > epsilon) {
      return false;
    }
  }

  return true;
}

const matrix = [
  [0, 0, 1],
  [0.5, 0, 0.5],
  [1, 0, 0],
];

console.log(checkMarkov(matrix)); // true
```

### **Explanation**

1. Check whether the matrix is non-empty.
2. Verify that every row has exactly `n` elements.
3. Reject negative, non-numeric, `NaN`, and infinite values.
4. Calculate each row's sum.
5. Check whether the sum is approximately equal to `1`.

The tolerance handles floating-point precision issues.

For example:

```javascript
0.1 + 0.2 === 0.3;
// false

Math.abs(0.1 + 0.2 - 0.3) < 1e-10;
// true
```

**Complexity:**

- Time: O(n²), because we inspect every matrix element.
- Auxiliary space: O(1), excluding the input matrix.

## **6. Alternative: Using every() and reduce()**

A functional approach:

```javascript
function checkMarkov(matrix, epsilon = 1e-10) {
  const n = matrix.length;

  return (
    n > 0 &&
    matrix.length === n &&
    matrix.every(
      (row) =>
        Array.isArray(row) &&
        row.length === n &&
        row.every(
          (value) =>
            typeof value === "number" && Number.isFinite(value) && value >= 0,
        ) &&
        Math.abs(row.reduce((sum, value) => sum + value, 0) - 1) <= epsilon,
    )
  );
}
```

This is concise, but the loop-based solution is easier to debug and explain in interviews.

**Complexity:**

- Time: O(n²).
- Auxiliary space: O(1), excluding temporary implementation details.

## **7. Important test cases**

**Try these test cases**

Select a test case to see the expected result.

1\. Valid Markov matrix2. Row sum greater than 13. Negative probability4. Non-square matrix5. Empty matrix6. Floating-point values

**Input**

```javascript
{
  JSON.stringify(cases[caseIndex].matrix);
}
```

**Expected output**

true

## **8. Important Markov Matrix concepts**

**A. Row-stochastic matrix**

Each row sums to `1`.

```plaintext
[0.2  0.3  0.5]
[0.1  0.6  0.3]
[0.4  0.4  0.2]
```

**B. Column-stochastic matrix**

Each column sums to `1`, instead of each row.

**C. Doubly stochastic matrix**

Both every row and every column sum to `1`.

A Markov transition matrix represents probabilities of moving from one state to another. With a row-stochastic matrix, each row represents the current state, and each column represents the next state.

## **9. Interview follow-up questions**

1. How would you check whether a matrix is column-stochastic?
2. How would you check whether a matrix is doubly stochastic?
3. How would you validate a Markov matrix with floating-point precision?
4. How would you check a rectangular probability matrix?
5. How would you find the row with the maximum probability?
6. How would you find the sum of each column?
7. How would you calculate the probability of transitioning from one state to another?
8. How would you multiply two matrices?
9. How would you calculate the probability distribution after two transitions?
10. How would you find a stationary distribution of a Markov chain?

**Interview takeaway:** Checking row sums is necessary, but not sufficient. A proper row-stochastic Markov matrix must also have non-negative, finite probabilities and a valid matrix shape.

# **Markov Matrix – 10 Interview Follow-up Questions**

Let's solve all 10 questions with JavaScript implementations, examples, explanations, and time complexities.

First, remember these three definitions:

| Matrix type       | Condition                      |
| ----------------- | ------------------------------ |
| Row-stochastic    | Every row sums to 1            |
| Column-stochastic | Every column sums to 1         |
| Doubly stochastic | Every row and column sums to 1 |

We'll use this helper for floating-point comparisons:

```javascript
const isEqual = (a, b, epsilon = 1e-10) => Math.abs(a - b) <= epsilon;
```

## **1. How would you check whether a matrix is column-stochastic?**

**Problem Statement:** Check whether every column sums to `1` and every element is a valid non-negative probability.

**Input:**

```javascript
const matrix = [
  [0.5, 0.2],
  [0.5, 0.8],
];
```

**Output:**

```plaintext
true
```

**Explanation:**

- Column 1: `0.5 + 0.5 = 1`
- Column 2: `0.2 + 0.8 = 1`

**Solution:**

```javascript
function isColumnStochastic(matrix, epsilon = 1e-10) {
  const rows = matrix.length;

  if (rows === 0) return false;

  const cols = matrix[0].length;

  if (cols === 0) return false;

  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== cols) {
      return false;
    }

    for (const value of row) {
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        return false;
      }
    }
  }

  for (let j = 0; j < cols; j++) {
    let sum = 0;

    for (let i = 0; i < rows; i++) {
      sum += matrix[i][j];
    }

    if (!isEqual(sum, 1, epsilon)) {
      return false;
    }
  }

  return true;
}
```

**Complexity:**

- Time: O(rows × columns).
- Auxiliary space: O(1).

## **2. How would you check whether a matrix is doubly stochastic?**

**Problem Statement:** Check whether every row and every column sums to `1`, with all elements non-negative.

**Input:**

```javascript
const matrix = [
  [0.5, 0.5],
  [0.5, 0.5],
];
```

**Output:**

```plaintext
true
```

**Explanation:**

- Row 1 = `1`
- Row 2 = `1`
- Column 1 = `1`
- Column 2 = `1`

**Solution:**

```javascript
function isDoublyStochastic(matrix, epsilon = 1e-10) {
  const n = matrix.length;

  if (n === 0) return false;

  // Doubly stochastic matrices must be square.
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== n) {
      return false;
    }

    for (const value of row) {
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        return false;
      }
    }
  }

  // Check row sums.
  for (let i = 0; i < n; i++) {
    let sum = 0;

    for (let j = 0; j < n; j++) {
      sum += matrix[i][j];
    }

    if (!isEqual(sum, 1, epsilon)) return false;
  }

  // Check column sums.
  for (let j = 0; j < n; j++) {
    let sum = 0;

    for (let i = 0; i < n; i++) {
      sum += matrix[i][j];
    }

    if (!isEqual(sum, 1, epsilon)) return false;
  }

  return true;
}
```

**Complexity:**

- Time: O(n²).
- Auxiliary space: O(1).

**Interview point:** Every doubly stochastic matrix is both row-stochastic and column-stochastic.

## **3. How would you validate a Markov matrix with floating-point precision?**

**Problem Statement:** Floating-point arithmetic can produce small precision errors. Validate row sums using a tolerance.

**Input:**

```javascript
const matrix = [
  [0.1, 0.2, 0.7],
  [0.3, 0.3, 0.4],
];
```

**Output:**

```plaintext
true
```

**Solution:**

```javascript
function isRowStochastic(matrix, epsilon = 1e-10) {
  const n = matrix.length;

  if (n === 0) return false;

  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== n) {
      return false;
    }

    let sum = 0;

    for (const value of row) {
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        return false;
      }

      sum += value;
    }

    if (Math.abs(sum - 1) > epsilon) {
      return false;
    }
  }

  return true;
}
```

**Why use epsilon?**

```javascript
console.log(0.1 + 0.2 + 0.7 === 1);
// true for this expression

console.log(0.1 + 0.2 === 0.3);
// false
```

Floating-point calculations are approximate. Therefore:

```javascript
Math.abs(sum - 1) <= epsilon;
```

is safer than:

```javascript
sum === 1;
```

**Complexity:**

- Time: O(n²).
- Auxiliary space: O(1).

## **4. How would you check a rectangular probability matrix?**

**Problem Statement:** Validate a rectangular matrix in which every row sums to `1` and all values are non-negative.

Unlike a square Markov transition matrix, a rectangular row-stochastic probability matrix can have different numbers of rows and columns.

**Input:**

```javascript
const matrix = [
  [0.2, 0.3, 0.5],
  [0.4, 0.4, 0.2],
];
```

**Output:**

```plaintext
true
```

**Explanation:**

- Row 1 = `1`
- Row 2 = `1`

**Solution:**

```javascript
function isRectangularProbabilityMatrix(matrix, epsilon = 1e-10) {
  if (!Array.isArray(matrix) || matrix.length === 0) {
    return false;
  }

  const cols = matrix[0].length;

  if (cols === 0) return false;

  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== cols) {
      return false;
    }

    let sum = 0;

    for (const value of row) {
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        return false;
      }

      sum += value;
    }

    if (Math.abs(sum - 1) > epsilon) {
      return false;
    }
  }

  return true;
}
```

**Complexity:**

- Time: O(rows × columns).
- Auxiliary space: O(1).

**Important:** A rectangular matrix can be row-stochastic, but it cannot be doubly stochastic under the usual definition because its row and column counts differ.

## **5. How would you find the row with the maximum probability?**

**Problem Statement:** Find the row with the highest sum.

For a row-stochastic matrix, all rows sum to `1`. Therefore, the interesting variation is to find the row containing the largest individual probability.

**Input:**

```javascript
const matrix = [
  [0.2, 0.3, 0.5],
  [0.7, 0.1, 0.2],
  [0.4, 0.4, 0.2],
];
```

**Output:**

```plaintext
{
  rowIndex: 1,
  probability: 0.7,
  columnIndex: 0
}
```

**Solution:**

```javascript
function findMaximumProbability(matrix) {
  if (!matrix.length || !matrix[0].length) {
    return null;
  }

  let maxProbability = -Infinity;
  let rowIndex = -1;
  let columnIndex = -1;

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] > maxProbability) {
        maxProbability = matrix[i][j];
        rowIndex = i;
        columnIndex = j;
      }
    }
  }

  return {
    rowIndex,
    probability: maxProbability,
    columnIndex,
  };
}
```

**Complexity:**

- Time: O(rows × columns).
- Auxiliary space: O(1).

**Alternative:** If the question asks for the row with the maximum total probability, calculate each row's sum and track the maximum. For a valid row-stochastic matrix, all row sums tie at `1`.

## **6. How would you find the sum of each column?**

**Problem Statement:** Calculate the sum of every column in a matrix.

**Input:**

```javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

**Output:**

```javascript
[12, 15, 18];
```

**Explanation:**

- Column 1: `1 + 4 + 7 = 12`
- Column 2: `2 + 5 + 8 = 15`
- Column 3: `3 + 6 + 9 = 18`

**Solution:**

```javascript
function columnSums(matrix) {
  if (!matrix.length) return [];

  const rows = matrix.length;
  const cols = matrix[0].length;

  const result = Array(cols).fill(0);

  for (let j = 0; j < cols; j++) {
    for (let i = 0; i < rows; i++) {
      result[j] += matrix[i][j];
    }
  }

  return result;
}

console.log(columnSums(matrix));
// [12, 15, 18]
```

**Complexity:**

- Time: O(rows × columns).
- Auxiliary space: O(columns) for the result.

## **7. How would you calculate the probability of transitioning from one state to another?**

**Problem Statement:** Given a transition matrix, find the probability of moving from a current state to a destination state in one transition.

For a row-stochastic matrix:

\\[ P(i \rightarrow j) = M[i][j] \\]

**Input:**

```javascript
const states = ["A", "B", "C"];

const matrix = [
  [0.7, 0.2, 0.1],
  [0.3, 0.5, 0.2],
  [0.1, 0.4, 0.5],
];
```

Find the probability of transitioning from state `A` to state `B`.

**Output:**

```plaintext
0.2
```

**Solution:**

```javascript
function transitionProbability(matrix, from, to) {
  if (
    from < 0 ||
    from >= matrix.length ||
    to < 0 ||
    to >= matrix[from].length
  ) {
    return null;
  }

  return matrix[from][to];
}

console.log(transitionProbability(matrix, 0, 1));
// 0.2
```

Here, `0` represents state A and `1` represents state B.

**What about two transitions?**

To calculate the probability of going from A to C in exactly two transitions:

\\[ P^2(A,C) = P(A,A)P(A,C) + P(A,B)P(B,C) + P(A,C)P(C,C) \\]

Using the example:

\\[ = (0.7 \times 0.1) + (0.2 \times 0.2) + (0.1 \times 0.5) \\]

\\[ = 0.12 \\]

**Complexity:**

- One transition: O(1).
- Two transitions using the formula: O(n).

## **8. How would you multiply two matrices?**

**Problem Statement:** Given two matrices A and B, calculate their matrix product.

Matrix multiplication is possible when:

\\[ \text{columns of A} = \text{rows of B} \\]

If A has dimensions \\(m \times n\\) and B has dimensions \\(n \times p\\), the result has dimensions \\(m \times p\\).

**Input:**

```javascript
const A = [
  [1, 2],
  [3, 4],
];

const B = [
  [5, 6],
  [7, 8],
];
```

**Output:**

```javascript
[
  [19, 22],
  [43, 50],
];
```

**Explanation:**

For the first result element:

\\[ (1 \times 5) + (2 \times 7) = 19 \\]

For the second:

\\[ (1 \times 6) + (2 \times 8) = 22 \\]

**Optimized standard solution:**

```javascript
function multiplyMatrices(A, B) {
  if (!A.length || !B.length) {
    throw new Error("Matrices cannot be empty");
  }

  const rowsA = A.length;
  const colsA = A[0].length;
  const rowsB = B.length;
  const colsB = B[0].length;

  // Validate matrix dimensions
  if (
    A.some((row) => row.length !== colsA) ||
    B.some((row) => row.length !== colsB)
  ) {
    throw new Error("Invalid matrix shape");
  }

  if (colsA !== rowsB) {
    throw new Error("Matrix multiplication not possible");
  }

  const result = Array.from({ length: rowsA }, () => Array(colsB).fill(0));

  for (let i = 0; i < rowsA; i++) {
    for (let k = 0; k < colsA; k++) {
      for (let j = 0; j < colsB; j++) {
        result[i][j] += A[i][k] * B[k][j];
      }
    }
  }

  return result;
}

console.log(multiplyMatrices(A, B));
// [[19, 22], [43, 50]]
```

**Why use the&#x20;**`i-k-j`**&#x20;loop order?**

It reuses `A[i][k]` while updating multiple result columns. This can improve memory access patterns compared with the conventional `i-j-k` order.

**Complexity:**

- Time: O(m × n × p).
- Auxiliary space: O(m × p) for the result.

## **9. How would you calculate the probability distribution after two transitions?**

**Problem Statement:** Given an initial probability distribution and a transition matrix, calculate the probability distribution after exactly two transitions.

For a row-stochastic matrix:

\\[ P_2 = P_0 \times M \times M \\]

Where:

- \\(P_0\\) = initial probability distribution.
- \\(M\\) = transition matrix.
- \\(P_2\\) = probability distribution after two transitions.

**Input:**

```javascript
const initial = [1, 0];

const transition = [
  [0.7, 0.3],
  [0.4, 0.6],
];
```

**Step 1: First transition**

\\[ [1,0] \times M = [0.7,0.3] \\]

**Step 2: Second transition**

\\[ [0.7,0.3] \times M \\]

First state:

\\[ (0.7 \times 0.7) + (0.3 \times 0.4) = 0.61 \\]

Second state:

\\[ (0.7 \times 0.3) + (0.3 \times 0.6) = 0.39 \\]

Final output

```javascript
[0.61, 0.39];
```

**Solution:**

```javascript
function multiplyVector(vector, matrix) {
  const result = Array(matrix[0].length).fill(0);

  for (let j = 0; j < matrix[0].length; j++) {
    for (let i = 0; i < vector.length; i++) {
      result[j] += vector[i] * matrix[i][j];
    }
  }

  return result;
}

function probabilityAfterTwoTransitions(initial, matrix) {
  const afterOne = multiplyVector(initial, matrix);

  return multiplyVector(afterOne, matrix);
}

const initial = [1, 0];

const transition = [
  [0.7, 0.3],
  [0.4, 0.6],
];

console.log(probabilityAfterTwoTransitions(initial, transition));
// [0.61, 0.39]
```

**Complexity:**

- Time: O(n²) for an n-state transition matrix.
- Auxiliary space: O(n) for the resulting distribution.

**Interview follow-up:** For `k` transitions, repeatedly multiply the probability vector by the transition matrix. For many transitions, matrix exponentiation can calculate \\(M^k\\) in O(n³ log k) time using standard matrix multiplication.

## **10. How would you find a stationary distribution of a Markov chain?**

**Problem Statement:** Find a probability distribution that remains unchanged after applying the transition matrix.

A stationary distribution satisfies:

\\[ \pi M = \pi \\]

Where:

- \\(\pi\\) is the stationary probability distribution.
- \\(M\\) is the transition matrix.

**Input:**

```javascript
const matrix = [
  [0.7, 0.3],
  [0.4, 0.6],
];
```

We want to find:

```plaintext
π = [x, y]
```

Such that:

\\[ [x,y]M = [x,y] \\]

This gives:

\\[ 0.7x + 0.4y = x \\]

\\[ 0.3x + 0.6y = y \\]

And:

\\[ x+y=1 \\]

Solving:

\\[ x = \frac{4}{7}, \quad y = \frac{3}{7} \\]

Stationary distribution

```javascript
[0.5714286, 0.4285714];
```

### **Approach 1: Iterative method (Power iteration)**

Repeatedly multiply an initial probability distribution by the transition matrix until the distribution stops changing significantly.

```javascript
function stationaryDistribution(
  matrix,
  epsilon = 1e-12,
  maxIterations = 10000,
) {
  const n = matrix.length;

  if (
    n === 0 ||
    matrix.some((row) => !Array.isArray(row) || row.length !== n)
  ) {
    throw new Error("Expected a non-empty square matrix");
  }

  // Validate row-stochastic matrix
  for (const row of matrix) {
    let sum = 0;

    for (const value of row) {
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        throw new Error("Invalid probability");
      }

      sum += value;
    }

    if (Math.abs(sum - 1) > 1e-10) {
      throw new Error("Matrix must be row-stochastic");
    }
  }

  // Start with a uniform distribution
  let distribution = Array(n).fill(1 / n);

  for (let iteration = 0; iteration < maxIterations; iteration++) {
    const next = Array(n).fill(0);

    // next = distribution * matrix
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        next[j] += distribution[i] * matrix[i][j];
      }
    }

    // Calculate difference
    const difference = next.reduce(
      (sum, value, i) => sum + Math.abs(value - distribution[i]),
      0,
    );

    distribution = next;

    if (difference < epsilon) {
      return {
        distribution,
        converged: true,
        iterations: iteration + 1,
      };
    }
  }

  return {
    distribution,
    converged: false,
    iterations: maxIterations,
  };
}

const matrix = [
  [0.7, 0.3],
  [0.4, 0.6],
];

console.log(stationaryDistribution(matrix));
```

Expected distribution is approximately:

```javascript
[0.5714285714, 0.4285714286];
```

### **Important limitation**

Power iteration does not always converge.

For example, consider:

```javascript
const matrix = [
  [0, 1],
  [1, 0],
];
```

This chain alternates between two states. Starting with `[1, 0]`, the distributions alternate:

```plaintext
[1, 0]
[0, 1]
[1, 0]
[0, 1]
...
```

A stationary distribution exists (`[0.5, 0.5]`), but this iteration does not converge from that initial distribution.

For a finite irreducible and aperiodic Markov chain, power iteration converges to its unique stationary distribution.

### **Approach 2: Solve linear equations**

For a small matrix, solve:

\\[ \pi M = \pi \\]

together with:

\\[ \sum_i \pi_i = 1 \\]

This can be done using Gaussian elimination or another linear-system solver.

**Complexity comparison:**

| Approach              | Time        | When useful                                                     |
| --------------------- | ----------- | --------------------------------------------------------------- |
| Power iteration       | O(k × n²)   | Large sparse or moderate matrices, when convergence is suitable |
| Gaussian elimination  | O(n³)       | Direct solution for smaller dense matrices                      |
| Matrix exponentiation | O(n³ log k) | Distribution after a large number of transitions                |

## **11. Quick interview revision**

| Question                          | Main concept                       | Time complexity   |
| --------------------------------- | ---------------------------------- | ----------------- |
| 1. Column-stochastic              | Column sum = 1                     | O(r × c)          |
| 2. Doubly stochastic              | Row and column sums = 1            | O(n²)             |
| 3. Floating-point validation      | Epsilon comparison                 | O(n²)             |
| 4. Rectangular probability matrix | Each row sums to 1                 | O(r × c)          |
| 5. Maximum probability            | Track maximum element              | O(r × c)          |
| 6. Column sums                    | Nested loops                       | O(r × c)          |
| 7. Transition probability         | Matrix element lookup              | O(1)              |
| 8. Matrix multiplication          | Three nested loops                 | O(m × n × p)      |
| 9. Two transitions                | Vector × matrix × matrix           | O(n²)             |
| 10. Stationary distribution       | Power iteration / linear equations | O(k × n²) / O(n³) |

### **Important senior interview concepts**

- **Probability validation:** Every probability must be finite and non-negative.
- **Floating-point precision:** Use an epsilon comparison.
- **Matrix multiplication:** Check dimensions before multiplying.
- **Transition direction:** Be consistent with row-vector versus column-vector conventions.
- **Stationary distribution:** Existence does not guarantee uniqueness or convergence of power iteration.
- **Rectangular matrices:** A rectangular row-stochastic probability matrix can represent transitions between different state spaces, but is not a conventional square Markov transition matrix.

The most important formulas to remember are:

\\[ \boxed{\pi\_{next} = \pi\_{current}M} \\]

\\[ \boxed{\pi_k = \pi_0 M^k} \\]

\\[ \boxed{\pi M = \pi} \\]

These three formulas cover probability transitions, multiple transitions, and stationary distributions.
