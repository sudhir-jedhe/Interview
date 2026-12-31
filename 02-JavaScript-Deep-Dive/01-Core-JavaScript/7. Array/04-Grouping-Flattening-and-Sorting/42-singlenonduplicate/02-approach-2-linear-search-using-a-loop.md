# Approach 2 – Linear search using a loop

### **Approach 2 – Linear search using a loop**

Compare adjacent elements. If they match, skip both. Otherwise, the current element is the answer.

```javascript
function singleNonDuplicate(nums) {
  for (let i = 0; i < nums.length; i += 2) {
    if (nums[i] !== nums[i + 1]) {
      return nums[i];
    }
  }
}
```

Example:

```javascript
singleNonDuplicate([1, 1, 2, 3, 3, 4, 4]);
// 2
```

Dry run:

```plaintext
i = 0 → 1 === 1 → skip
i = 2 → 2 !== 3 → return 2
```

- Time: O(n)
- Extra space: O(1)

**When useful:** When the array is small or the O(log n) constraint is not required.

