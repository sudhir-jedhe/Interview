# Generate Fibonacci Number

### 86. Generate Fibonacci Number

Generates the N-th Fibonacci number ($F(0) = 0, F(1) = 1$) in $O(N)$ time and $O(1)$ space.

```javascript
function fib(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;

  let prev = 0;
  let curr = 1;

  for (let i = 2; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }

  return curr;
}

```

---

