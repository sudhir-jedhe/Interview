# Generate Fibonacci Number (Iterative)

**86. Generate Fibonacci Number (Iterative)**

```javascript
function fib(n) {
  if (n <= 1) return n;
  let a = 0,
    b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}
```

