# Generate Random Integer Between 5 and 7

### 14. Generate Random Integer Between 5 and 7

Given an arbitrary `rand5()` that returns uniform random integers $[1, 5]$, generate uniform integers in range $[5, 7]$ using **Rejection Sampling**:

```javascript
// Base random generator: 1 to 5 inclusive
function rand5() {
  return 1 + Math.floor(Math.random() * 5);
}

// Generate uniform random between 5 and 7 inclusive
function rand5To7() {
  let val;
  // Generate numbers from 1 to 25 uniformly
  do {
    val = (rand5() - 1) * 5 + rand5(); // 1 to 25
  } while (val > 21); // 21 is largest multiple of 3 <= 25

  // Map 1..21 uniformly to 0..2, then shift to 5..7
  return 5 + ((val - 1) % 3);
}

```

---

