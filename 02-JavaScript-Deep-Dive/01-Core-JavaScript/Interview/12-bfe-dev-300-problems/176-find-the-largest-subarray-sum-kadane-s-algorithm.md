# Find the Largest Subarray Sum (Kadane's Algorithm)

### 176. Find the Largest Subarray Sum (Kadane's Algorithm)

Calculates the maximum contiguous subarray sum in $O(N)$ time.

```javascript
function maxSubArray(nums) {
  if (nums.length === 0) return 0;

  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

```

---

