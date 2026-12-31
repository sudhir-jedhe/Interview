# Why can recursion become dangerous?

## **44. Why can recursion become dangerous?**

Recursion can create excessive call-stack usage.

It can also:

- Cause stack overflow.
- Repeat work unnecessarily.
- Create exponential time complexity.
- Become difficult to debug.

Example:

```javascript
function fibonacci(n) {
  if (n <= 1) return n;

  return fibonacci(n - 1) + fibonacci(n - 2);
}
```

This naive implementation has exponential time complexity.

Use memoization:

```javascript
function fibonacci(n, memo = {}) {
  if (n <= 1) return n;

  if (memo[n] !== undefined) {
    return memo[n];
  }

  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);

  return memo[n];
}
```

This reduces the time complexity to \\(O(n)\\), although recursion still uses stack space.

