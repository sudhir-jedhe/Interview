# Find Missing Number from Unsorted Array ($1$ to $n$)

### 15. Find Missing Number from Unsorted Array ($1$ to $n$)

Using Gauss's summation formula: $\text{Sum} = \frac{n(n + 1)}{2}$ in $O(n)$ time and $O(1)$ space.

```javascript
function findMissingNumber(arr) {
  const n = arr.length + 1; // Array has size n - 1
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((acc, curr) => acc + curr, 0);
  return expectedSum - actualSum;
}

```

---

