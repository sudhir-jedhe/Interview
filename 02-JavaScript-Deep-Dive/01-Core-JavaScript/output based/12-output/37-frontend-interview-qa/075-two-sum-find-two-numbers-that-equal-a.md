# Two Sum: Find Two Numbers that Equal a Target

### 16. Two Sum: Find Two Numbers that Equal a Target

Using a hash set for $O(n)$ time complexity.

```javascript
function twoSum(arr, target) {
  const seen = new Set();

  for (const num of arr) {
    const complement = target - num;
    if (seen.has(complement)) {
      return [complement, num];
    }
    seen.add(num);
  }

  return null;
}

```

---

