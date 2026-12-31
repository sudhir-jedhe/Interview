# Implement Math.pow() (pow)

### 109. Implement `Math.pow()` (`pow`)

Computes $x^n$ for integer exponent $n$ using fast exponentiation by squaring in $O(\log n)$ time.

```javascript
function pow(base, power) {
  if (power === 0) return 1;

  let x = base;
  let n = power;

  if (n < 0) {
    x = 1 / x;
    n = -n;
  }

  let result = 1;
  while (n > 0) {
    if (n % 2 === 1) {
      result *= x;
    }
    x *= x;
    n = Math.floor(n / 2);
  }

  return result;
}

```

---

