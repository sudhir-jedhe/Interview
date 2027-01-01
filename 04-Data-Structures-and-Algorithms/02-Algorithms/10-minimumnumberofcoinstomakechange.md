# **Minimum Number of Coins to Make Change**

Your implementation is **correct**. You have used **Dynamic Programming (Unbounded Knapsack)** to calculate the minimum number of coins required to make a target amount when each denomination is available infinitely.

Let's review your solution, understand the DP recurrence, and improve the implementation.

## **1. Problem Statement**

Given:

- An array of coin denominations.
- A target amount.
- Unlimited availability of each denomination.

Find the minimum number of coins required to make the target amount.

If the target cannot be formed, return `-1`.

## **2. Input**

**Example 1**

```javascript
coins = [1, 2, 4];
target = 6;
```

**Example 2**

```javascript
coins = [2, 3, 7, 8];
target = 27;
```

## **3. Output**

```javascript
2; // 4 + 2
4; // 8 + 8 + 8 + 3
```

## **4. Explanation**

For `coins = [1, 2, 4]` and `target = 6`, possible combinations include:

| Combination           | Number of coins |
| --------------------- | --------------- |
| 1 + 1 + 1 + 1 + 1 + 1 | 6               |
| 2 + 2 + 2             | 3               |
| 4 + 1 + 1             | 3               |
| 4 + 2                 | **2**           |

The minimum number of coins required is `2`.

## **5. Review your implementation**

Your code:

```javascript
const minimumNumberOfCoinsToMakeChange = (coins, target) => {
  const ways = new Array(target + 1).fill(Infinity);
  ways[0] = 0;

  for (let i = 0; i < coins.length; i++) {
    for (let amount = 0; amount < ways.length; amount++) {
      if (coins[i] <= amount) {
        ways[amount] = Math.min(ways[amount], 1 + ways[amount - coins[i]]);
      }
    }
  }

  return ways[target] !== Infinity ? ways[target] : -1;
};
```

### **What you did correctly**

1. Initialized all amounts to `Infinity`.
2. Set `ways[0] = 0`, because zero coins are needed to make zero.
3. Used `Math.min()` to find the minimum number of coins.
4. Iterated through amounts in ascending order, allowing unlimited reuse of each denomination.
5. Returned `-1` when the target is unreachable.

### **Minor optimization**

Instead of starting the inner loop at `0`, start at the current coin denomination.

```javascript
for (let amount = coins[i]; amount <= target; amount++) {
  // DP transition
}
```

This avoids unnecessary iterations.

## **6. Optimized implementation**

```javascript
function minimumNumberOfCoinsToMakeChange(coins, target) {
  const dp = new Array(target + 1).fill(Infinity);

  dp[0] = 0;

  for (const coin of coins) {
    for (let amount = coin; amount <= target; amount++) {
      dp[amount] = Math.min(dp[amount], 1 + dp[amount - coin]);
    }
  }

  return dp[target] === Infinity ? -1 : dp[target];
}

console.log(minimumNumberOfCoinsToMakeChange([1, 2, 4], 6)); // 2

console.log(minimumNumberOfCoinsToMakeChange([2, 3, 7, 8], 27)); // 4
```

## **7. Understand the Dynamic Programming recurrence**

Define:

\\[ dp[a] = \text{minimum coins required to make amount } a \\]

**Base case:**

\\[ dp[0] = 0 \\]

**Initialization:**

\\[ dp[a] = \infty \quad \text{for } a > 0 \\]

**Transition:**

For each coin denomination:

\\[ dp[a] = \min(dp[a], 1 + dp[a-coin]) \\]

We only apply this transition when:

\\[ coin \leq a \\]

The reason we add `1` is that we are using one additional coin.

## **8. Dry run**

Input:

```javascript
coins = [1, 2, 4];
target = 6;
```

Initial DP array:

```javascript
[0, Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];
```

### **Process coin = 1**

```plaintext
Amount:  0  1  2  3  4  5  6
DP:      0  1  2  3  4  5  6
```

### **Process coin = 2**

```plaintext
Amount:  0  1  2  3  4  5  6
DP:      0  1  1  2  2  3  3
```

For example:

```javascript
dp[6] = Math.min(dp[6], 1 + dp[4]);

// Math.min(6, 1 + 2)
// 3
```

### **Process coin = 4**

```plaintext
Amount:  0  1  2  3  4  5  6
DP:      0  1  1  2  1  2  2
```

For amount `6`:

```javascript
dp[6] = Math.min(dp[6], 1 + dp[2]);

// Math.min(3, 1 + 1)
// 2
```

**Final DP array**

## **0**

0

## **1**

1

## **1**

2

## **2**

3

## **1**

4

## **2**

5

## **2**

6

**Minimum coins for target 6 = 2**

## **9. Alternative approaches**

### **Approach A: Brute-force recursion**

Try every available coin and recursively solve the remaining amount.

```javascript
function minCoinsRecursive(coins, target) {
  if (target === 0) return 0;
  if (target < 0) return Infinity;

  let minimum = Infinity;

  for (const coin of coins) {
    minimum = Math.min(minimum, 1 + minCoinsRecursive(coins, target - coin));
  }

  return minimum === Infinity ? -1 : minimum;
}
```

- Time: Exponential in the target in the worst case.
- Space: O(target) recursion depth in the worst case.
- Disadvantage: Recalculates the same subproblems repeatedly.

### **Approach B: Recursion with memoization**

Cache results for previously calculated amounts.

```javascript
function minCoinsMemo(coins, target) {
  const memo = new Map();

  function solve(amount) {
    if (amount === 0) return 0;
    if (amount < 0) return Infinity;

    if (memo.has(amount)) {
      return memo.get(amount);
    }

    let minimum = Infinity;

    for (const coin of coins) {
      minimum = Math.min(minimum, 1 + solve(amount - coin));
    }

    memo.set(amount, minimum);
    return minimum;
  }

  const answer = solve(target);

  return answer === Infinity ? -1 : answer;
}
```

- Time: O(target × number of denominations).
- Space: O(target), including memoization and recursion stack.

### **Approach C: Bottom-up DP (your approach)**

Build answers for smaller amounts before larger amounts.

- Time: O(target × number of denominations).
- Space: O(target).
- Advantage: No recursive call-stack overhead.

### **Complexity comparison**

| Approach     | Time          | Auxiliary space |
| ------------ | ------------- | --------------- |
| Brute force  | Exponential   | O(target) stack |
| Memoization  | O(target × D) | O(target)       |
| Bottom-up DP | O(target × D) | O(target)       |

Here, D is the number of denominations.

## **10. Important interview follow-ups**

### **1. Return the actual coins, not just the minimum count**

For `[1, 2, 4]` and target `6`, return:

```javascript
[2, 4];
```

Maintain a `lastCoin` array that records which coin produced the optimal result.

```javascript
function minCoinsWithPath(coins, target) {
  const dp = new Array(target + 1).fill(Infinity);
  const lastCoin = new Array(target + 1).fill(-1);

  dp[0] = 0;

  for (const coin of coins) {
    for (let amount = coin; amount <= target; amount++) {
      if (1 + dp[amount - coin] < dp[amount]) {
        dp[amount] = 1 + dp[amount - coin];
        lastCoin[amount] = coin;
      }
    }
  }

  if (dp[target] === Infinity) {
    return { count: -1, coins: [] };
  }

  const selectedCoins = [];
  let amount = target;

  while (amount > 0) {
    const coin = lastCoin[amount];

    if (coin === -1) {
      return { count: -1, coins: [] };
    }

    selectedCoins.push(coin);
    amount -= coin;
  }

  return {
    count: dp[target],
    coins: selectedCoins,
  };
}

console.log(minCoinsWithPath([1, 2, 4], 6));
// { count: 2, coins: [2, 4] }
```

Complexity:

- Time: O(target × D).
- Space: O(target).

### **2. Each coin can only be used once**

This changes the problem from **unbounded knapsack** to **0/1 knapsack**.

Change the inner loop to iterate backwards:

```javascript
function minCoinsOnce(coins, target) {
  const dp = new Array(target + 1).fill(Infinity);
  dp[0] = 0;

  for (const coin of coins) {
    for (let amount = target; amount >= coin; amount--) {
      dp[amount] = Math.min(dp[amount], 1 + dp[amount - coin]);
    }
  }

  return dp[target] === Infinity ? -1 : dp[target];
}
```

Example:

```javascript
console.log(minCoinsOnce([1, 2, 3], 5));
// 2: 2 + 3
```

**Key distinction:**

| Coin availability | Amount iteration |
| ----------------- | ---------------- |
| Unlimited reuse   | Forward          |
| Each coin once    | Backward         |

### **3. Why is greedy not always optimal?**

Greedy chooses the largest denomination that does not exceed the remaining target.

Consider:

```javascript
coins = [1, 3, 4];
target = 6;
```

Greedy:

```plaintext
4 + 1 + 1 = 6
3 coins
```

Optimal:

```plaintext
3 + 3 = 6
2 coins
```

Greedy does not work for every coin system. DP guarantees the optimal answer.

### **4. Handle impossible amounts**

```javascript
console.log(minimumNumberOfCoinsToMakeChange([4, 6], 5));
// -1
```

Because no combination of `4` and `6` can make `5`.

### **5. Handle invalid denominations**

In production code, validate that denominations are positive integers and the target is a non-negative integer.

```javascript
function validateCoins(coins, target) {
  if (!Number.isInteger(target) || target < 0) {
    throw new Error("Target must be a non-negative integer");
  }

  if (
    !Array.isArray(coins) ||
    coins.some((coin) => !Number.isInteger(coin) || coin <= 0)
  ) {
    throw new Error("Coins must be positive integers");
  }
}
```

You can call this at the beginning of your main function.

### **6. Does coin order affect the answer?**

For minimum coin count, you can also use amount as the outer loop:

```javascript
function minCoinsAmountFirst(coins, target) {
  const dp = new Array(target + 1).fill(Infinity);
  dp[0] = 0;

  for (let amount = 1; amount <= target; amount++) {
    for (const coin of coins) {
      if (coin <= amount) {
        dp[amount] = Math.min(dp[amount], 1 + dp[amount - coin]);
      }
    }
  }

  return dp[target] === Infinity ? -1 : dp[target];
}
```

This also gives the correct minimum because the objective is to minimize the count, not to count combinations or permutations.

## **Final interview revision**

| Concept              | Remember                            |
| -------------------- | ----------------------------------- |
| DP state             | `dp[amount]`                        |
| Base case            | `dp[0] = 0`                         |
| Initial value        | `Infinity`                          |
| Transition           | `Math.min(dp[a], 1 + dp[a - coin])` |
| Unlimited coins      | Forward iteration                   |
| Single-use coins     | Backward iteration                  |
| Impossible target    | Return `-1`                         |
| Recover actual coins | Store `lastCoin`                    |
| Greedy               | Not always optimal                  |
| Time complexity      | O(target × D)                       |
| Space complexity     | O(target)                           |

**Most important takeaway:** Your original solution uses the correct DP state, transition, and iteration direction. The optimized version simply avoids unnecessary iterations by starting the amount loop at the current denomination.
