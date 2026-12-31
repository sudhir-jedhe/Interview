# Roman to Integer

### 133. Roman to Integer

Converts a Roman numeral string into its integer value.

```javascript
function romanToInteger(str) {
  const map = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000
  };

  let total = 0;

  for (let i = 0; i < str.length; i++) {
    const current = map[str[i]];
    const next = map[str[i + 1]];

    // If a smaller value precedes a larger value, subtract it
    if (next > current) {
      total -= current;
    } else {
      total += current;
    }
  }

  return total;
}

```

---

