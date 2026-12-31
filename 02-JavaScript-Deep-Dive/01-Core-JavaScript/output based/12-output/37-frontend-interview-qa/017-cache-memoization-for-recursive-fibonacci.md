# Cache / Memoization for recursive Fibonacci

### 17. Cache / Memoization for recursive Fibonacci

```javascript
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 0) return 0;
  if (n === 1) return 1;

  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

// Time complexity drops from O(2^n) to O(n).

```

---

