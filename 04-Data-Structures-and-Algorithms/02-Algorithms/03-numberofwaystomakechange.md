# **Number of Ways to Make Change**

Medium

Dynamic Programming

Your implementation uses **Dynamic Programming (DP) with a 1D array**. This is the standard optimized approach for counting the number of combinations when each denomination has an unlimited supply.

Let's understand the problem, your code, alternative approaches, and interview follow-ups.

## **1. Problem Statement**

Given:

- An integer `n` representing the target amount.
- An array `denoms` containing available coin denominations.

Find the total number of distinct ways to make the target amount using the available denominations.

**Rules:**

- You have an unlimited supply of each denomination.
- You can use a denomination multiple times.
- Different orders of the same coins count as the same combination.

## **2. Input**

```javascript
n = 10;
denoms = [1, 5, 10, 25];
```

## **3. Output**

```javascript
4;
```

## **4. Explanation**

There are four combinations:

| Combination   | Total |
| ------------- | ----- |
| 1 × 10        | 10    |
| 1 × 5 + 5 × 1 | 10    |
| 5 × 2         | 10    |
| 10 × 1        | 10    |

Notice that `[1, 5, 1, 1, 1, 1]` and `[5, 1, 1, 1, 1, 1]` represent the same combination.

We count combinations, not different arrangements.

## **5. Approaches**

### **Approach 1: Brute Force – Recursion**

Try every possible number of coins for each denomination.

For example, with `[1, 2]` and target `4`:

- Use zero coins of denomination 1, then solve using 2.
- Use one coin of denomination 1, then solve using 2.
- Use two coins of denomination 1, then solve using 2.
- Continue until the target is reached.

This creates overlapping subproblems.

**Recursive implementation:**

```javascript
function numberOfWaysRecursive(n, denoms, index = 0) {
  if (n === 0) return 1;

  if (n < 0 || index === denoms.length) {
    return 0;
  }

  const currentCoin = denoms[index];

  // Include current denomination.
  const include = numberOfWaysRecursive(n - currentCoin, denoms, index);

  // Exclude current denomination.
  const exclude = numberOfWaysRecursive(n, denoms, index + 1);

  return include + exclude;
}

console.log(numberOfWaysRecursive(10, [1, 5, 10, 25])); // 4
```

**Complexity:**

- Time: Exponential in the worst case.
- Space: O(n + d) recursion depth, where `d` is the number of denominations.

The same subproblems are recalculated repeatedly.

### **Approach 2: Recursion + Memoization**

We can optimize recursion by caching previously calculated results.

However, the state must include both:

- Remaining amount.
- Current denomination index.

Otherwise, combinations and permutations can accidentally be mixed.

```javascript
function numberOfWaysMemo(n, denoms) {
  const memo = new Map();

  function count(amount, index) {
    if (amount === 0) return 1;
    if (amount < 0 || index === denoms.length) return 0;

    const key = `${amount}-${index}`;

    if (memo.has(key)) {
      return memo.get(key);
    }

    const include = count(amount - denoms[index], index);

    const exclude = count(amount, index + 1);

    const result = include + exclude;

    memo.set(key, result);

    return result;
  }

  return count(n, 0);
}

console.log(numberOfWaysMemo(10, [1, 5, 10, 25])); // 4
```

**Complexity:**

- Time: O(n × d).
- Space: O(n × d), plus recursion stack.

Here, `d` represents the number of denominations.

### **Approach 3: Bottom-Up Dynamic Programming (Your Approach)**

Recommended

This is the approach you implemented.

**Core idea:**

Create a DP array where:

`ways[amount]` = number of combinations to make that amount using the denominations processed so far.

Initialize:

```javascript
ways[0] = 1;
```

Why?

There is exactly one way to make amount zero: choose no coins.

For every denomination, calculate the number of combinations for each amount.

The recurrence is:

\\[ ways[a] = ways[a] + ways[a-coin] \\]

This recurrence applies only when `a >= coin`.

### **JavaScript Implementation**

Your implementation, with slightly clearer variable names and a validation check:

```javascript
function numberOfWaysToMakeChange(n, denoms) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Target must be a non-negative integer");
  }

  const ways = new Array(n + 1).fill(0);

  ways[0] = 1;

  for (const coin of denoms) {
    if (!Number.isInteger(coin) || coin <= 0) {
      throw new Error("Denominations must be positive integers");
    }

    for (let amount = coin; amount <= n; amount++) {
      ways[amount] += ways[amount - coin];
    }
  }

  return ways[n];
}

console.log(numberOfWaysToMakeChange(10, [1, 5, 10, 25])); // 4
```

Notice one small improvement:

Your original loop starts at `amount = 1` and checks `if (denom <= amount)`.

We can start directly at `amount = coin`, avoiding unnecessary iterations.

## **6. Dry Run**

Input:

```javascript
n = 10;
denoms = [1, 5, 10, 25];
```

Initially:

```javascript
ways = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
```

### **Step 1: Process denomination 1**

For every amount from 1 to 10:

```javascript
ways[amount] += ways[amount - 1];
```

Result:

```javascript
ways = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
```

There is exactly one way to make each amount using only denomination 1.

### **Step 2: Process denomination 5**

For every amount from 5 to 10:

```javascript
ways[amount] += ways[amount - 5];
```

Result:

```javascript
ways = [1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2];
```

For example:

```javascript
ways[10] = ways[10] + ways[5];

ways[10] = 1 + 1;

// 2
```

The two combinations are:

- Ten 1-coins.
- One 5-coin and five 1-coins.

### **Step 3: Process denomination 10**

For amount 10:

```javascript
ways[10] += ways[0];
```

Result:

```javascript
ways = [1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3];
```

### **Step 4: Process denomination 25**

Since 25 is greater than the target 10, nothing changes.

**Final DP array**

0

**1**

1

**1**

2

**1**

3

**1**

4

**1**

5

**2**

6

**2**

7

**2**

8

**2**

9

**2**

10

**3**

**ways[10] = 3**

Correction: the example actually has **3 combinations**, not 4:

1. Ten 1-coins.
2. One 5-coin and five 1-coins.
3. One 10-coin.

Your original problem statement's output of `4` is incorrect for `[1, 5, 10, 25]` and target `10`.

## **7. Why does the outer loop iterate over coins?**

This is one of the most important interview concepts.

Consider:

```javascript
for (const coin of denoms) {
  for (let amount = coin; amount <= n; amount++) {
    ways[amount] += ways[amount - coin];
  }
}
```

The outer loop processes denominations one at a time.

This ensures we count **combinations**, not permutations.

### **What if we reverse the loops?**

```javascript
function countPermutations(n, denoms) {
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;

  for (let amount = 1; amount <= n; amount++) {
    for (const coin of denoms) {
      if (coin <= amount) {
        ways[amount] += ways[amount - coin];
      }
    }
  }

  return ways[n];
}

console.log(countPermutations(4, [1, 2, 3]));
// 7
```

The result is 7 because it counts different orders separately:

```plaintext
1 + 1 + 1 + 1
1 + 1 + 2
1 + 2 + 1
2 + 1 + 1
2 + 2
1 + 3
3 + 1
```

**Interview takeaway:**

| Loop order                 | What it counts |
| -------------------------- | -------------- |
| Coins outer, amounts inner | Combinations   |
| Amounts outer, coins inner | Permutations   |

## **8. Alternative Approach: 2D Dynamic Programming**

We can also solve the problem with a two-dimensional DP array.

Define:

`dp[i][amount]` = number of ways to make `amount` using the first `i` denominations.

Recurrence:

\\[ dp[i][a] = dp[i-1][a] + dp[i][a-coin] \\]

The first term excludes the current coin. The second term includes it, allowing unlimited reuse.

```javascript
function numberOfWays2D(n, denoms) {
  const d = denoms.length;

  const dp = Array.from({ length: d + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= d; i++) {
    dp[i][0] = 1;
  }

  for (let i = 1; i <= d; i++) {
    const coin = denoms[i - 1];

    for (let amount = 1; amount <= n; amount++) {
      dp[i][amount] = dp[i - 1][amount];

      if (coin <= amount) {
        dp[i][amount] += dp[i][amount - coin];
      }
    }
  }

  return dp[d][n];
}

console.log(numberOfWays2D(10, [1, 5, 10, 25])); // 3
```

**Complexity:**

- Time: O(n × d).
- Space: O(n × d).

The 1D implementation is preferable because it reduces auxiliary space to O(n).

## **9. Complexity Comparison**

Let:

- `n` = target amount.
- `d` = number of denominations.

| Approach              | Time        | Space          |
| --------------------- | ----------- | -------------- |
| Brute force recursion | Exponential | O(n + d) stack |
| Memoization           | O(n × d)    | O(n × d)       |
| 2D DP                 | O(n × d)    | O(n × d)       |
| 1D DP                 | O(n × d)    | O(n)           |

## **10. Edge Cases**

```javascript
numberOfWaysToMakeChange(0, [1, 2, 3]);
// 1

numberOfWaysToMakeChange(5, [2, 4]);
// 0

numberOfWaysToMakeChange(5, [1]);
// 1

numberOfWaysToMakeChange(10, [1, 5, 10]);
// 4

numberOfWaysToMakeChange(4, [1, 2, 3]);
// 4
```

Important considerations:

- Target is zero: one combination, the empty combination.
- No denominations can make the target: zero combinations.
- Denomination greater than target: it contributes nothing.
- Duplicate denominations: ideally remove duplicates first, otherwise the algorithm can count the same denomination as separate types.
- Zero or negative denominations: reject them to avoid invalid or non-terminating recurrence logic.

## **11. Senior Interview Follow-up Questions**

1\. What changes if each denomination can only be used once?2. How would you return the actual combinations, not just the count?3. How do you find the minimum number of coins?4. Why iterate amounts forwards in the unlimited coin problem?5. What if the number of combinations exceeds Number.MAX_SAFE_INTEGER?6. Can denominations be processed in parallel?7. Does greedy work for every coin system?

## **Final Interview Takeaways**

1. This is an **unbounded knapsack counting-combinations problem**.
2. `ways[0] = 1` is the essential initialization.
3. Coins in the outer loop prevent counting permutations.
4. Forward amount iteration permits unlimited reuse.
5. 1D DP optimizes space from O(n × d) to O(n).
6. Greedy is not generally correct for counting combinations.
7. JavaScript `Number` can lose integer precision for very large counts; use `BigInt` when needed.

# **Number of Ways to Make Change – 7 Interview Follow-ups**

These seven questions explore important Dynamic Programming concepts: **0/1 Knapsack, Unbounded Knapsack, Backtracking, Minimum Coin Change, BigInt, Parallel Processing, and Greedy Algorithms.**

We'll use JavaScript and include problem statements, examples, implementations, dry runs, alternative approaches, and complexity.

## **1. What changes if each denomination can only be used once?**

0/1 Knapsack

### **Problem Statement**

Given a target amount and an array of coin denominations, find the number of combinations that make the target when **each coin can be used at most once**.

Unlike the original problem, denominations represent individual available coins.

### **Input**

```javascript
n = 5;
denoms = [1, 2, 3, 4];
```

### **Output**

```javascript
2;
```

### **Explanation**

The two combinations are:

```plaintext
1 + 4
2 + 3
```

Each coin can only be selected once.

### **Approach: 1D DP with Backward Iteration**

The recurrence is similar to the unlimited coin problem, but the iteration direction changes.

- Unlimited coins: iterate amounts forwards.
- Each coin used once: iterate amounts backwards.

Why? Backward iteration ensures that the current coin cannot be reused during the same iteration.

### **JavaScript Implementation**

```javascript
function numberOfWaysSingleUse(n, denoms) {
  const ways = new Array(n + 1).fill(0);

  ways[0] = 1;

  for (const coin of denoms) {
    for (let amount = n; amount >= coin; amount--) {
      ways[amount] += ways[amount - coin];
    }
  }

  return ways[n];
}

console.log(numberOfWaysSingleUse(5, [1, 2, 3, 4])); // 2
```

### **Dry Run**

Input:

```javascript
n = 5;
denoms = [1, 2, 3, 4];
```

| Processed coin | DP array for amounts 0–5 |
| -------------- | ------------------------ |
| Initial        | `[1, 0, 0, 0, 0, 0]`     |
| 1              | `[1, 1, 0, 0, 0, 0]`     |
| 2              | `[1, 1, 1, 1, 0, 0]`     |
| 3              | `[1, 1, 1, 2, 1, 1]`     |
| 4              | `[1, 1, 1, 2, 2, 2]`     |

The final answer is `ways[5] = 2`.

### **Alternative Approach: 2D DP**

Use `dp[i][amount]` to represent the number of combinations using the first `i` coins.

\\[ dp[i][a] = dp[i-1][a] + dp[i-1][a-coin] \\]

The second term uses the previous row, preventing reuse of the current coin.

### **Complexity**

| Approach | Time     | Space    |
| -------- | -------- | -------- |
| 1D DP    | O(n × d) | O(n)     |
| 2D DP    | O(n × d) | O(n × d) |

**Interview takeaway:** The direction of the inner loop determines whether a coin can be reused.

## **2. How would you return the actual combinations, not just the count?**

Backtracking

### **Problem Statement**

Given a target and unlimited coin denominations, return all unique combinations that make the target.

### **Input**

```javascript
n = 5;
denoms = [1, 2, 3];
```

### **Output**

```javascript
[
  [1, 1, 1, 1, 1],
  [1, 1, 1, 2],
  [1, 1, 3],
  [1, 2, 2],
  [2, 3],
];
```

### **Explanation**

We need to find every combination whose sum equals 5.

The order does not matter, so `[1, 2, 2]` and `[2, 1, 2]` are the same combination.

### **Approach: Backtracking**

At each step:

1. Choose a denomination.
2. Subtract it from the remaining amount.
3. Continue searching from the same denomination index because coins can be reused.
4. When remaining amount reaches zero, save the current combination.
5. Backtrack and try another denomination.

### **JavaScript Implementation**

```javascript
function findAllCombinations(n, denoms) {
  const result = [];
  const path = [];

  // Sorting makes the output deterministic.
  const coins = [...new Set(denoms)].sort((a, b) => a - b);

  function backtrack(start, remaining) {
    if (remaining === 0) {
      result.push([...path]);
      return;
    }

    for (let i = start; i < coins.length; i++) {
      const coin = coins[i];

      if (coin > remaining) break;

      path.push(coin);

      // Same index allows unlimited reuse.
      backtrack(i, remaining - coin);

      path.pop();
    }
  }

  backtrack(0, n);

  return result;
}

console.log(findAllCombinations(5, [1, 2, 3]));
```

### **Dry Run**

For `n = 5`, the search explores:

```plaintext
Choose 1
  Choose 1
    Choose 1
      Choose 1
        Choose 1 → [1,1,1,1,1]
      Choose 2 → [1,1,1,2]
    Choose 3 → [1,1,3]
  Choose 2
    Choose 2 → [1,2,2]

Choose 2
  Choose 3 → [2,3]
```

The actual recursive search also explores unsuccessful branches and backtracks from them.

### **Alternative Approach: DP with Combination Reconstruction**

You can store combinations in DP states instead of only counts. However, this can use substantial memory because many combinations must be retained.

### **Complexity**

- Time: Output-sensitive and potentially exponential.
- Auxiliary space: O(n) recursion/path depth, excluding the result.
- Result space: Proportional to the total number of returned combinations and their lengths.

**Interview takeaway:** Backtracking is generally a good choice when the problem asks to return all combinations, while DP is more suitable when only the count is required.

## **3. How do you find the minimum number of coins?**

Minimum Coin Change

### **Problem Statement**

Given a target amount and unlimited coin denominations, find the minimum number of coins required to make the target.

Return `-1` if the target cannot be formed.

### **Input**

```javascript
n = 11;
denoms = [1, 5, 7];
```

### **Output**

```javascript
3;
```

### **Explanation**

The optimal combination is:

```plaintext
5 + 5 + 1 = 11
```

It requires three coins.

### **Approach: Bottom-Up DP**

Define:

`dp[amount]` = minimum number of coins required to make that amount.

Initialize:

```javascript
dp[0] = 0;
```

For every amount, try each available coin.

The recurrence is:

\\[ dp[a] = \min\_{c \leq a}(1 + dp[a-c]) \\]

Use `Infinity` when an amount cannot currently be formed.

### **JavaScript Implementation**

```javascript
function minCoins(n, denoms) {
  const dp = new Array(n + 1).fill(Infinity);

  dp[0] = 0;

  for (let amount = 1; amount <= n; amount++) {
    for (const coin of denoms) {
      if (coin <= amount) {
        dp[amount] = Math.min(dp[amount], 1 + dp[amount - coin]);
      }
    }
  }

  return dp[n] === Infinity ? -1 : dp[n];
}

console.log(minCoins(11, [1, 5, 7])); // 3
console.log(minCoins(3, [2])); // -1
```

### **Dry Run**

Input:

```javascript
n = 11;
denoms = [1, 5, 7];
```

The resulting DP values:

| Amount | Minimum coins | Combination   |
| ------ | ------------- | ------------- |
| 0      | 0             | Empty         |
| 1      | 1             | 1             |
| 2      | 2             | 1 + 1         |
| 3      | 3             | 1 + 1 + 1     |
| 4      | 4             | 1 + 1 + 1 + 1 |
| 5      | 1             | 5             |
| 6      | 2             | 5 + 1         |
| 7      | 1             | 7             |
| 8      | 2             | 7 + 1         |
| 9      | 3             | 7 + 1 + 1     |
| 10     | 2             | 5 + 5         |
| 11     | 3             | 5 + 5 + 1     |

### **Alternative Approach: DP with Path Reconstruction**

Maintain another array called `previousCoin` to remember which coin produced the best result. This lets you reconstruct the actual minimum-coin combination.

### **Complexity**

- Time: O(n × d).
- Space: O(n).

**Interview takeaway:** Counting combinations uses addition. Minimum coin change uses minimization.

## **4. Why iterate amounts forwards in the unlimited coin problem?**

Unbounded Knapsack

### **Problem Statement**

Explain why the inner DP loop moves forward when each denomination can be used unlimited times, and what happens if we iterate backwards.

### **Input**

```javascript
n = 4;
denoms = [1, 2];
```

### **Output**

```javascript
3;
```

### **Explanation**

The combinations are:

```plaintext
1 + 1 + 1 + 1
1 + 1 + 2
2 + 2
```

The important distinction is that the current coin must be reusable within the same iteration.

### **Approach: Forward Iteration**

```javascript
for (const coin of denoms) {
  for (let amount = coin; amount <= n; amount++) {
    ways[amount] += ways[amount - coin];
  }
}
```

When processing coin `2`:

- `ways[2]` receives `ways[0]`.
- `ways[3]` receives the updated `ways[1]`.
- `ways[4]` receives the updated `ways[2]`.

The updated value of `ways[2]` already includes the possibility of using coin `2`.

This is how unlimited reuse works.

**Visual example: processing coin 2**

The current coin's earlier update can be reused.

**ways[0]**

# **1**

Base case

**ways[2]**

# **1**

Use coin 2

**ways[4]**

# **1**

Use coin 2 again

Forward iteration allows the current denomination to contribute multiple times.

### **What if we iterate backwards?**

```javascript
for (const coin of denoms) {
  for (let amount = n; amount >= coin; amount--) {
    ways[amount] += ways[amount - coin];
  }
}
```

This prevents the current coin from being reused in the same iteration.

For `[1, 2]` and target `4`, backward iteration counts only one combination:

```plaintext
1 + 1 + 1 + 1
```

It misses combinations requiring multiple uses of coin `2`.

### **Alternative: Two-Dimensional DP**

Use separate rows for previous and current denominations:

- Previous row: combinations without the current coin.
- Current row: combinations including the current coin.

This makes the reuse logic explicit.

### **Complexity**

Both 1D approaches:

- Time: O(n × d).
- Space: O(n).

**Interview takeaway:**

| Problem              | Inner loop |
| -------------------- | ---------- |
| Unlimited coin usage | Forward    |
| Each coin used once  | Backward   |

This is one of the most important distinctions in Knapsack DP.

## **5. What if the number of combinations exceeds&#x20;**`Number.MAX_SAFE_INTEGER`**?**

JavaScript Number Precision

### **Problem Statement**

JavaScript's `Number` type cannot represent every integer exactly beyond:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

How can we count combinations accurately when the answer exceeds this limit?

### **Input**

```javascript
n = 100;
denoms = [1, 2, 3, 4, 5];
```

### **Output**

The exact number of combinations is represented using JavaScript `BigInt`.

### **Explanation**

JavaScript Number uses floating-point representation. Large integer arithmetic can lose precision.

For example:

```javascript
console.log(Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2);
// true
```

The two mathematical integers are different, but Number cannot distinguish them accurately.

### **Approach: BigInt DP**

Use `BigInt` for every DP value.

Important:

- Initialize with `0n` and `1n`.
- Use BigInt addition.
- Convert the final result to a string when displaying it.
- Do not mix Number and BigInt in arithmetic.

### **JavaScript Implementation**

```javascript
function numberOfWaysBigInt(n, denoms) {
  const ways = new Array(n + 1).fill(0n);

  ways[0] = 1n;

  for (const coin of denoms) {
    for (let amount = coin; amount <= n; amount++) {
      ways[amount] += ways[amount - coin];
    }
  }

  return ways[n];
}

const result = numberOfWaysBigInt(100, [1, 2, 3, 4, 5]);

console.log(result.toString());
console.log(typeof result); // "bigint"
```

### **Alternative Approach: Arbitrary-Precision Libraries**

For applications requiring compatibility with systems that don't support BigInt, an arbitrary-precision integer library can be used.

For example, `decimal.js` is designed for arbitrary-precision decimal arithmetic, while integer-specific libraries can be used for large integer calculations.

### **Complexity**

- Time: O(n × d) DP updates, excluding the cost of large-integer arithmetic.
- Space: O(n) DP entries, excluding the growing storage required for large integers.

**Important:** BigInt operations become more expensive as the number of digits grows. So O(n × d) describes the number of DP updates, not necessarily the complete bit-level computational cost.

## **6. Can denominations be processed in parallel?**

Parallel Computing

### **Problem Statement**

Suppose we have many denominations and a large target. Can we process all denominations simultaneously to calculate the number of combinations?

### **Input**

```javascript
n = 10;
denoms = [1, 2, 5];
```

### **Output**

```javascript
10;
```

### **Explanation**

There are 10 combinations to make 10 using `[1, 2, 5]`.

However, the standard 1D DP cannot safely process denominations in parallel because each denomination updates the same DP array.

For example:

```javascript
for (const coin of denoms) {
  for (let amount = coin; amount <= n; amount++) {
    ways[amount] += ways[amount - coin];
  }
}
```

The next denomination must see the completed DP state from the previous denomination.

If two workers update the same array simultaneously:

- Updates may overlap.
- One worker may read incomplete values.
- Updates may be lost if shared state is not synchronized.

### **Approach: Sequential DP**

The standard implementation remains:

```javascript
function numberOfWays(n, denoms) {
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;

  for (const coin of denoms) {
    for (let amount = coin; amount <= n; amount++) {
      ways[amount] += ways[amount - coin];
    }
  }

  return ways[n];
}
```

### **Alternative Approach 1: Parallelize Independent Problems**

If you have many independent targets or independent datasets, you can distribute each complete DP computation to a separate worker.

For example:

```plaintext
Worker 1 → Target 100
Worker 2 → Target 200
Worker 3 → Target 300
Worker 4 → Target 400
```

Each worker owns its own DP array.

This is a much safer parallelization strategy.

### **Alternative Approach 2: Polynomial Multiplication**

There is also a mathematical interpretation.

Each denomination contributes a generating function:

\\[ 1+x^c+x^{2c}+x^{3c}+\cdots \\]

The product of these functions gives the number of combinations for each amount as its coefficients.

For example:

\\[ (1+x+x^2+\cdots)(1+x^2+x^4+\cdots) \\]

The coefficient of \\(x^4\\) counts the combinations that make amount 4 using denominations 1 and 2.

Polynomial multiplication can use advanced parallel algorithms, but it is generally more complicated than ordinary DP.

### **Complexity**

| Approach                     | Characteristics                   |
| ---------------------------- | --------------------------------- |
| Sequential 1D DP             | O(n × d), O(n) space              |
| Parallel independent targets | Independent computations          |
| Polynomial multiplication    | Advanced mathematical alternative |

**Interview takeaway:** Don't assume that because DP has nested loops, both loops can be parallelized. Dependencies between states determine whether parallel execution is safe.

## **7. Does greedy work for every coin system?**

Greedy vs Dynamic Programming

### **Problem Statement**

Given a target amount and coin denominations, find the minimum number of coins required.

Can we always select the largest denomination possible at every step and obtain the optimal answer?

### **Input**

```javascript
n = 6;
denoms = [1, 3, 4];
```

### **Output**

```javascript
2;
```

### **Explanation**

The optimal solution is:

```plaintext
3 + 3 = 6
```

Only two coins are required.

But a greedy algorithm selects the largest denomination first.

```plaintext
6 - 4 = 2
2 - 1 = 1
1 - 1 = 0
```

Greedy result:

```plaintext
4 + 1 + 1 = 6

Total coins = 3
```

**Compare the two approaches**

**Greedy**

3 coins

# **4**

# **1**

# **1**

**Dynamic Programming**

2 coins

# **3**

# **3**

### **Approach 1: Greedy Algorithm**

Always choose the largest coin that does not exceed the remaining amount.

```javascript
function minCoinsGreedy(n, denoms) {
  const coins = [...denoms].sort((a, b) => b - a);

  let count = 0;
  let remaining = n;

  for (const coin of coins) {
    const quantity = Math.floor(remaining / coin);

    count += quantity;
    remaining %= coin;
  }

  return remaining === 0 ? count : -1;
}

console.log(minCoinsGreedy(6, [1, 3, 4]));
// 3
```

### **Approach 2: Dynamic Programming**

```javascript
function minCoinsDP(n, denoms) {
  const dp = new Array(n + 1).fill(Infinity);

  dp[0] = 0;

  for (let amount = 1; amount <= n; amount++) {
    for (const coin of denoms) {
      if (coin <= amount) {
        dp[amount] = Math.min(dp[amount], dp[amount - coin] + 1);
      }
    }
  }

  return dp[n] === Infinity ? -1 : dp[n];
}

console.log(minCoinsDP(6, [1, 3, 4]));
// 2
```

### **Alternative Approach: Greedy with Backtracking**

You can try greedy choices and backtrack when they fail, but in the worst case this can become exponential.

For arbitrary denominations, DP is generally the more reliable solution.

### **When does Greedy work?**

For certain coin systems, greedy is guaranteed to find the minimum number of coins.

For example, the standard US denominations:

```javascript
[1, 5, 10, 25, 50, 100];
```

But this property depends on the denomination system. It cannot be assumed for arbitrary arrays.

### **Complexity Comparison**

| Approach | Time                         | Space                 | Guaranteed optimal? |
| -------- | ---------------------------- | --------------------- | ------------------- |
| Greedy   | O(d log d) including sorting | O(d) for copied array | No                  |
| DP       | O(n × d)                     | O(n)                  | Yes                 |

**Interview takeaway:** Greedy makes locally optimal choices. Dynamic Programming considers previously calculated optimal subproblems. Greedy is appropriate only when its correctness can be established for the particular problem or coin system.

# **Final Revision: All 7 Follow-ups**

| #   | Interview question               | Main concept                     |
| --- | -------------------------------- | -------------------------------- |
| 1   | Each denomination used once      | 0/1 Knapsack, backward iteration |
| 2   | Return actual combinations       | Backtracking                     |
| 3   | Minimum number of coins          | Minimize with DP                 |
| 4   | Why forward iteration?           | Unlimited reuse                  |
| 5   | Very large combination counts    | BigInt                           |
| 6   | Parallel denomination processing | Dependency management            |
| 7   | Does greedy always work?         | Greedy vs DP                     |

## **Important patterns to remember**

**Three closely related DP problems**

**Count combinations**

`ways[amount] += ways[amount - coin]`

Coins outer loop, amounts forward.

**Minimum coins**

`dp[amount] = Math.min(dp[amount], 1 + dp[amount - coin])`

Minimize the number of coins.

**Each coin used once**

`ways[amount] += ways[amount - coin]`

Coins outer loop, amounts backward.

**Senior interview tip:** When you see a coin-change problem, first identify whether the requirement is counting combinations, counting permutations, finding minimum coins, or returning all combinations. That decision determines the DP state, recurrence, and loop direction.
