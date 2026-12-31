# Find All Prime Factors of a Number

### 2. Find All Prime Factors of a Number

Extract factors of 2 first, then iterate through odd numbers up to $\sqrt{n}$. Time complexity is $O(\sqrt{n})$.

```javascript
function primeFactors(n) {
  const factors = [];
  
  while (n % 2 === 0) {
    factors.push(2);
    n /= 2;
  }

  for (let i = 3; i * i <= n; i += 2) {
    while (n % i === 0) {
      factors.push(i);
      n /= i;
    }
  }

  if (n > 2) factors.push(n);
  return factors;
}

```

---

