# Approach 1 – Original binary search using even/odd conditions

### **Approach 1 – Original binary search using even/odd conditions**

Your original implementation is also correct. It explicitly handles both possible positions of `mid`.

```javascript
function singleNonDuplicate(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (mid % 2 === 0) {
      if (nums[mid] === nums[mid + 1]) {
        left = mid + 2;
      } else {
        right = mid;
      }
    } else {
      if (nums[mid] === nums[mid - 1]) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
  }

  return nums[left];
}
```

Both binary search implementations have the same complexity:

- Time: O(log n)
- Extra space: O(1)

The even-index version is slightly easier to explain because it uses only one pair comparison.

