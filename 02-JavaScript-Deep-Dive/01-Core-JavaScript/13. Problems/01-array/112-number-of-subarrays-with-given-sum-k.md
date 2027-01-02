# number-of-subarrays-with-given-sum-k

```js
function countSubarraysBruteForce(numbers, targetSum) {
  // Get the size of the array
  let arrayLength = numbers.length;

  // Keep the count
  let subarrayCount = 0;

  // Traverse through the array
  for (let startIndex = 0; startIndex < arrayLength; startIndex++) {
    // Variable to store the running sum
    let currentSum = 0;

    // Traverse through every element starting from startIndex
    for (let endIndex = startIndex; endIndex < arrayLength; endIndex++) {
      currentSum += numbers[endIndex];

      // If currentSum is equal to targetSum then increase subarrayCount
      if (currentSum === targetSum) {
        subarrayCount++;
      }
    }
  }

  return subarrayCount;
}

/********************************* */
function countSubarraysWithSum(numbers, targetSum) {
  // Map to keep track of prefix sum frequencies
  let prefixSumCounts = new Map();

  // To count the subarrays
  let subarrayCount = 0;

  // Sum of elements so far
  let currentPrefixSum = 0;

  for (let index = 0; index < numbers.length; index++) {
    // Add current element to sum so far
    currentPrefixSum += numbers[index];

    // If currentPrefixSum is equal to desired targetSum,
    // then a new subarray is found, so increase subarrayCount
    if (currentPrefixSum == targetSum) {
      subarrayCount++;
    }

    // If (currentPrefixSum - targetSum) has been seen before,
    // add its frequency to subarrayCount
    if (prefixSumCounts.has(currentPrefixSum - targetSum)) {
      subarrayCount += prefixSumCounts.get(currentPrefixSum - targetSum);
    }

    // Add currentPrefixSum value to count of
    // different prefix sum values
    let existingCount = prefixSumCounts.get(currentPrefixSum);
    if (!existingCount) {
      prefixSumCounts.set(currentPrefixSum, 1);
    } else {
      prefixSumCounts.set(currentPrefixSum, existingCount + 1);
    }
  }

  return subarrayCount;
}

Input: console.log(countSubarraysWithSum([3, 4, -7, 1, 3, 3, 1, -4], 7));

Output: 4;
```
