# Verify a Prime Number

### 1. Verify a Prime Number

A prime number is greater than 1 and has no positive divisors other than 1 and itself. Checking up to $\sqrt{n}$ with a $6k \pm 1$ optimization gives $O(\sqrt{n})$ time complexity.

```javascript
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;

  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}

```

---

