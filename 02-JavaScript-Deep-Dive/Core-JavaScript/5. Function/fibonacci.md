***fibonacci.md***

You've outlined several approaches to solving the Fibonacci problem, each with its own time and space complexities. Let's break down each approach to understand the trade-offs, strengths, and weaknesses, and provide explanations where necessary.

### 1. **Recursive Approach (Naive)**

#### Code

```javascript
function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}
```

#### Time Complexity: **O(2^n)**

- The time complexity is exponential because the function recomputes the same Fibonacci numbers multiple times, leading to redundant calculations. Each call to `fib(n)` leads to two more calls, which results in an exponential growth of function calls.

#### Space Complexity: **O(n)**

- The space complexity is linear because of the recursive call stack. In the worst case, it will hold `n` function calls in the stack.

#### Drawbacks

- **Inefficient**: This approach is slow for large `n` due to overlapping subproblems. Each Fibonacci number is recalculated multiple times.
  
---

### 2. **Memoized Recursion**

#### Code

```javascript
function fib(n) {
  const cache = {};
  function memo(n) {
    if (n < 2) return n;
    cache[n] ??= memo(n - 1) + memo(n - 2);
    return cache[n];
  }
  return memo(n);
}
```

#### Time Complexity: **O(n)**

- The time complexity is reduced to linear because each Fibonacci number is computed only once and stored in the cache. The cache lookup takes constant time.

#### Space Complexity: **O(n)**

- The space complexity is linear because of the cache object used to store intermediate results.

#### Drawbacks

- **Still uses recursion**: Although memoization reduces the number of calls, it's still recursive, so it may be harder to debug for larger values of `n`.

---

### 3. **Tabulation (Iterative Dynamic Programming)**

#### Code

```javascript
function fib(n) {
  const res = [0, 1, 1];
  for (let i = 3; i <= n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }
  return res[n];
}
```

#### Time Complexity: **O(n)**

- The time complexity is linear because we loop through all values from `2` to `n` to calculate the Fibonacci numbers.

#### Space Complexity: **O(n)**

- The space complexity is linear due to the array storing all Fibonacci numbers up to `n`.

#### Drawbacks

- **Space inefficiency**: Although the time complexity is optimal, this approach uses an array to store all Fibonacci numbers, which may not be space-efficient for very large `n`.

---

### 4. **Dynamic Tabulation (Space Optimization)**

#### Code

```javascript
function fib(n) {
  if (n < 2) return n;
  const res = [1, 1];
  for (let i = 2; i < n; i++) {
    [res[0], res[1]] = [res[1], res[0] + res[1]];
  }
  return res[1];
}
```

#### Time Complexity: **O(n)**

- The time complexity is still linear because we loop through all values from `2` to `n` to calculate the Fibonacci numbers.

#### Space Complexity: **O(1)**

- The space complexity is constant because we only store the last two Fibonacci numbers at any point in time, thus optimizing the space usage.

#### Drawbacks

- **Still uses iteration**: While the space complexity is optimal, the approach still uses iteration.

---

### 5. **Mathematical Formula (Binet's Formula)**

#### Code

```javascript
function fib(n) {
  const A = (1 + Math.sqrt(5)) / 2;
  const B = (1 - Math.sqrt(5)) / 2;
  const fib = (Math.pow(A, n) - Math.pow(B, n)) / Math.sqrt(5);
  return Math.floor(fib);
}
```

#### Time Complexity: **O(1)**

- The time complexity is constant because it computes the Fibonacci number directly using a closed-form mathematical formula.

#### Space Complexity: **O(1)**

- The space complexity is constant as it only uses a fixed amount of memory for the calculation.

#### Drawbacks

- **Precision issues**: Due to the nature of floating-point arithmetic, this method can cause inaccuracies for large `n`. The result might not be an exact integer due to rounding errors in `Math.pow`.

---

### Additional Recursive Approaches

#### Code (Memoized Recursion)

```javascript
function fib(n, memo = {}) {
  if (n == 0 || n == 1) return n;
  if (memo[n]) return memo[n];
  memo[n] = fib(n - 2, memo) + fib(n - 1, memo);
  return memo[n];
}
```

- **Time Complexity**: **O(n)** - As mentioned earlier, memoization reduces the number of redundant calculations, making this approach linear.
- **Space Complexity**: **O(n)** - We store intermediate results in the `memo` object.

#### Code (Tail Recursion)

```javascript
function fib(n, pre1 = 0, pre2 = 1) {
  if (n == 0) return 0;
  if (n == 1) return pre2;
  return fib(n - 1, pre2, pre1 + pre2);
}
```

- **Time Complexity**: **O(n)** - This approach uses tail recursion, which essentially behaves like iteration due to optimization by some JavaScript engines (although not all engines support tail-call optimization).
- **Space Complexity**: **O(n)** - Even though tail recursion can be optimized, most JavaScript engines don't support it natively, so the space complexity remains linear due to recursion.

---

### **Final Recommendations:**

1. **For small `n` and simple code**: The naive recursive approach can be useful for its simplicity but is not practical for large `n`.

2. **For large `n` with high performance**: The **tabulation** approach with **space optimization** (Approach 4) is the most efficient, as it reduces space complexity to **O(1)** while maintaining **O(n)** time complexity.

3. **For mathematical elegance (but limited use for large `n`)**: The **Binet's formula** (Approach 5) can be useful for small values of `n`, but it is prone to inaccuracies with large `n` due to floating-point precision errors.

4. **For flexibility and caching**: **Memoization** (Approaches 2, 6) provides a good balance of performance and readability, especially when reusing intermediate results, though space complexity is **O(n)**.

In most real-world scenarios, **Approach 4** (dynamic tabulation with space optimization) would be the optimal choice due to its efficiency in both time and space.

******************

# **Fibonacci in JavaScript – Complete Interview Explanation**

Your document covers the major Fibonacci approaches. Most of the complexity analysis is correct, but there are a few important corrections and optimizations worth understanding for senior JavaScript interviews.

## **1. What is the Fibonacci sequence?**

A Fibonacci sequence is a series in which every number is the sum of the previous two numbers.

## **Fibonacci sequence**

# **0, 1, 1, 2, 3, 5, 8, 13, 21, 34**

Each number = previous number + number before it.

Mathematical definition:

\\[ F(n)=F(n-1)+F(n-2) \\]

Base conditions:

\\[ F(0)=0,\quad F(1)=1 \\]

Example:

```javascript
F(5) = F(4) + F(3)
     = 3 + 2
     = 5
```

## **2. Approach 1: Naive recursion**

```javascript
function fib(n) {
  if (n < 2) return n;

  return fib(n - 1) + fib(n - 2);
}

console.log(fib(6)); // 8
```

### **How recursion works**

For `fib(5)`:

**fib(5)**

**fib(4)**

fib(3) + fib(2)

**fib(3)**

fib(2) + fib(1)

Repeated subproblems are calculated multiple times.

**Complexity:**

- Time: \\(O(2^n)\\) as a common upper bound; more tightly, \\(\Theta(\phi^n)\\), where \\(\phi\\) is the golden ratio.
- Space: \\(O(n)\\) due to recursion depth.

**Problem:** The same Fibonacci values are calculated repeatedly.

For example, `fib(3)` is calculated more than once when calculating `fib(5)`.

## **3. Approach 2: Memoization (Top-down DP)**

Memoization stores previously calculated results.

```javascript
function fib(n, memo = {}) {
  if (n < 2) return n;

  if (memo[n] !== undefined) {
    return memo[n];
  }

  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);

  return memo[n];
}

console.log(fib(6)); // 8
```

### **How it works**

For `fib(5)`:

1. Calculate `fib(4)` and `fib(3)`.
2. Store calculated values in `memo`.
3. When `fib(3)` is needed again, return its cached value.
4. Avoid repeating calculations.

**Complexity:**

- Time: \\(O(n)\\)
- Space: \\(O(n)\\) for cache and recursion stack.

**Important correction:** Your original implementation uses:

```javascript
cache[n] ??= memo(n - 1) + memo(n - 2);
```

This is valid. However, checking `memo[n]` directly can be less reliable if a cached result could be zero. Prefer `memo[n] !== undefined`.

## **4. Approach 3: Tabulation (Bottom-up DP)**

Instead of recursion, calculate values from the beginning.

```javascript
function fib(n) {
  if (n < 2) return n;

  const dp = [0, 1];

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
}

console.log(fib(6)); // 8
```

### **Step-by-step execution**

For `fib(6)`:

| Iteration | dp[i - 1] | dp[i - 2] | dp[i] |
| --------- | --------- | --------- | ----- |
| 2         | 1         | 0         | 1     |
| 3         | 1         | 1         | 2     |
| 4         | 2         | 1         | 3     |
| 5         | 3         | 2         | 5     |
| 6         | 5         | 3         | 8     |

**Complexity:**

- Time: \\(O(n)\\)
- Space: \\(O(n)\\)

**Advantage:** No recursive call stack, and every Fibonacci number is calculated only once.

## **5. Approach 4: Space-optimized iteration**

Recommended for standard interviews

We don't need to store the entire Fibonacci sequence. We only need the previous two values.

```javascript
function fib(n) {
  if (n < 2) return n;

  let prev = 0;
  let curr = 1;

  for (let i = 2; i <= n; i++) {
    const next = prev + curr;

    prev = curr;
    curr = next;
  }

  return curr;
}

console.log(fib(6)); // 8
```

### **Step-by-step execution**

For `fib(6)`:

| Iteration | prev | curr | next |
| --------- | ---- | ---- | ---- |
| Initial   | 0    | 1    | -    |
| 2         | 1    | 1    | 1    |
| 3         | 1    | 2    | 2    |
| 4         | 2    | 3    | 3    |
| 5         | 3    | 5    | 5    |
| 6         | 5    | 8    | 8    |

Only two variables are maintained.

**Complexity:**

- Time: \\(O(n)\\)
- Auxiliary space: \\(O(1)\\)

This is generally the best straightforward solution for standard Fibonacci interview problems.

## **6. Approach 5: Binet's formula**

This approach uses a mathematical formula rather than recursion or iteration.

\\[ F(n)=\frac{\phi^n-\psi^n}{\sqrt{5}} \\]

Where:

\\[ \phi=\frac{1+\sqrt{5}}{2} \\]

\\[ \psi=\frac{1-\sqrt{5}}{2} \\]

### **JavaScript implementation**

```javascript
function fib(n) {
  const sqrt5 = Math.sqrt(5);

  const phi = (1 + sqrt5) / 2;
  const psi = (1 - sqrt5) / 2;

  return Math.round(
    (Math.pow(phi, n) - Math.pow(psi, n)) / sqrt5
  );
}

console.log(fib(6)); // 8
```

**Important correction:** Use `Math.round()` rather than `Math.floor()` to compensate for floating-point rounding errors in ordinary small cases.

**Complexity:**

- Arithmetic operation count: \\(O(1)\\).
- Space: \\(O(1)\\).

However, this is not truly constant-time for arbitrary-size integers. Floating-point precision and exponentiation costs become important as `n` grows.

## **7. Approach 6: Tail recursion**

Your tail-recursive approach is correct in principle.

```javascript
function fib(n, prev = 0, curr = 1) {
  if (n === 0) return prev;
  if (n === 1) return curr;

  return fib(n - 1, curr, prev + curr);
}

console.log(fib(6)); // 8
```

### **Why is it called tail recursion?**

Because the recursive function call is the final operation.

```javascript
return fib(n - 1, curr, prev + curr);
```

There is no additional calculation after the recursive call returns.

**Complexity:**

- Time: \\(O(n)\\)
- Space: \\(O(n)\\) in typical JavaScript engines.

JavaScript does not provide reliable proper tail-call optimization across commonly used engines, so don't assume tail recursion uses constant stack space.

## **8. Advanced approach: Fast doubling**

This is a useful senior-level optimization when `n` is large.

It uses these mathematical identities:

\\[ F(2k)=F(k)\times[2F(k+1)-F(k)] \\]

\\[ F(2k+1)=F(k)^2+F(k+1)^2 \\]

### **Implementation using BigInt**

```javascript
function fib(n) {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new Error("n must be a non-negative safe integer");
  }

  function fastDoubling(n) {
    if (n === 0) {
      return [0n, 1n];
    }

    const [a, b] = fastDoubling(Math.floor(n / 2));

    const c = a * (2n * b - a);
    const d = a * a + b * b;

    if (n % 2 === 0) {
      return [c, d];
    }

    return [d, c + d];
  }

  return fastDoubling(n)[0];
}

console.log(fib(6).toString());  // "8"
console.log(fib(100).toString()); // "354224848179261915075"
```

**Complexity:**

- Recursion depth: \\(O(\log n)\\).
- Arithmetic operations: \\(O(\log n)\\).
- Auxiliary space: \\(O(\log n)\\).

For arbitrary-precision `BigInt`, actual runtime also depends on the cost of multiplying increasingly large integers.

## **9. Comparison of all approaches**

| Approach            | Time                                  | Auxiliary space | Best use                     |
| ------------------- | ------------------------------------- | --------------- | ---------------------------- |
| Naive recursion     | \\(O(2^n)\\) upper bound              | \\(O(n)\\)      | Understanding recursion      |
| Memoization         | \\(O(n)\\)                            | \\(O(n)\\)      | Repeated calculations        |
| Tabulation          | \\(O(n)\\)                            | \\(O(n)\\)      | Dynamic programming          |
| Optimized iteration | \\(O(n)\\)                            | \\(O(1)\\)      | Standard interviews          |
| Binet's formula     | Approx. \\(O(1)\\) arithmetic         | \\(O(1)\\)      | Mathematical demonstration   |
| Tail recursion      | \\(O(n)\\)                            | \\(O(n)\\)      | Understanding tail recursion |
| Fast doubling       | \\(O(\log n)\\) arithmetic operations | \\(O(\log n)\\) | Large Fibonacci indices      |

## **10. Senior JavaScript interview practice**

Try these challenges.

**Test your understanding**

0/4 answered

**1. What is the output?**

**2. Which approach has O(1) auxiliary space?**

**3. Why is naive recursion inefficient?**

**4. What is the output?**
