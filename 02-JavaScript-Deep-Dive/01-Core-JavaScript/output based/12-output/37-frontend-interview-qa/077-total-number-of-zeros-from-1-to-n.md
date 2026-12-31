# Total Number of Zeros from $1$ to $n$

### 18. Total Number of Zeros from $1$ to $n$

Counts the frequency of the digit `'0'` appearing in each position (units, tens, hundreds) up to $n$ in $O(\log_{10} n)$ time.

```javascript
function countZerosUpTo(n) {
  let count = 0;
  let factor = 1;

  while (factor <= n) {
    const higher = Math.floor(n / (factor * 10));
    const current = Math.floor((n / factor) % 10);
    const lower = n % factor;

    if (current === 0) {
      count += (higher - 1) * factor + (lower + 1);
    } else {
      count += higher * factor;
    }

    factor *= 10;
  }

  return count;
}

```

---

