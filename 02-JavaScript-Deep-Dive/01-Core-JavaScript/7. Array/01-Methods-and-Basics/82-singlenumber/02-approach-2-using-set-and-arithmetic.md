# Approach 2 – Using Set and arithmetic

### **Approach 2 – Using Set and arithmetic**

A mathematical solution:

\\[ \text{single} = 2 \times \text{sum(unique)} - \text{sum(all)} \\]

```javascript
function singleNumber(nums) {
  const unique = new Set(nums);

  const uniqueSum = [...unique]
    .reduce((sum, num) => sum + num, 0);

  const totalSum = nums.reduce(
    (sum, num) => sum + num,
    0
  );

  return 2 * uniqueSum - totalSum;
}
```

Why?

Suppose:

```plaintext
Numbers:       4, 1, 2, 1, 2
Unique:        4, 1, 2

2 * Unique:    8 + 2 + 4 = 14
All numbers:   4 + 1 + 2 + 1 + 2 = 10

Answer:        14 - 10 = 4
```

- Time: O(n) average.
- Space: O(n).

**Limitation:** JavaScript `Number` arithmetic can lose integer precision for sufficiently large values. This is not as robust as XOR for the intended integer constraints.

