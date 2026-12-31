# Find missing number from an array

## **17. Find missing number from an array**

**Problem:** Array contains distinct numbers from 1 to n, with one missing.

```javascript
function findMissingNumber(array, n) {
  const expected = (n * (n + 1)) / 2;

  const actual = array.reduce((sum, num) => sum + num, 0);

  return expected - actual;
}

console.log(findMissingNumber([1, 2, 4, 5], 5));
// 3
```

**Alternative XOR solution:**

```javascript
function missingNumberXOR(array, n) {
  let result = 0;

  for (let i = 1; i <= n; i++) {
    result ^= i;
  }

  for (const num of array) {
    result ^= num;
  }

  return result;
}
```

**Complexity:** O(n) time, O(1) extra space.

The input assumptions matter: the solution expects one missing number and no duplicates or out-of-range values.

