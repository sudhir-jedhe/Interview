# Generate Fibonacci Number with Recursion & Memoization

### 93. Generate Fibonacci Number with Recursion & Memoization

```javascript
function fib(n, memo = new Map()) {
  if (n <= 0) return 0;
  if (n === 1) return 1;

  if (memo.has(n)) {
    return memo.get(n);
  }

  const result = fib(n - 1, memo) + fib(n - 2, memo);
  memo.set(n, result);
  return result;
}

```

---

