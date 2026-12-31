# Get $n$-th Fibonacci Number

### 3. Get $n$-th Fibonacci Number

Iterative solution using two pointers achieves $O(n)$ time and $O(1)$ space.

```javascript
function fibonacci(n) {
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

