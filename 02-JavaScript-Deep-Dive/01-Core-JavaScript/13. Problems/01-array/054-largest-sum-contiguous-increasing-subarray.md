# largest-sum-contiguous-increasing-subarray

```js
// Input : arr[] = {2, 1, 4, 7, 3, 6}
// Output : 12
// Contiguous Increasing subarray {1, 4, 7} = 12
// Input : arr[] = {38, 7, 8, 10, 12}
// Output : 38

// Javascript implementation of largest sum
// contiguous increasing subarray

// Returns sum of longest
// increasing subarray.
function findLargestIncreasingSubarraySum(numbers, arrayLength) {
  // Initialize maximumSum
  var maximumSum = -1000000000;

  // Note that index is incremented
  // by inner loop also, so overall
  // time complexity is O(n)
  for (var index = 0; index < arrayLength; index++) {
    // Find sum of longest
    // increasing subarray
    // starting from numbers[index]
    var currentSubarraySum = numbers[index];
    while (index + 1 < arrayLength && numbers[index + 1] > numbers[index]) {
      currentSubarraySum += numbers[index + 1];
      index++;
    }

    // Update maximumSum if required
    if (currentSubarraySum > maximumSum) maximumSum = currentSubarraySum;
  }

  // required largest sum
  return maximumSum;
}

// Driver Code
var numbers = [1, 1, 4, 7, 3, 6];
var arrayLength = numbers.length;
document.write("Largest sum = " + findLargestIncreasingSubarraySum(numbers, arrayLength));
```
