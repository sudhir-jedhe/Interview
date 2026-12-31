# Greatest Common Divisor (GCD) of Two Numbers

### 4. Greatest Common Divisor (GCD) of Two Numbers

Using the Euclidean Algorithm: $\gcd(a, b) = \gcd(b, a \pmod b)$ in $O(\log(\min(a, b)))$ time.

```javascript
function gcd(a, b) {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return Math.abs(a);
}

```

---

