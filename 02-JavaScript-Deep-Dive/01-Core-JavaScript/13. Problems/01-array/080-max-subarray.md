# max-subarray

```js
Home
JavaScript
Algorithms
Maximum subarray
Maximum subarray

Finds a contiguous subarray with the largest sum within an array of numbers.

Use a greedy approach to keep track of the current sum and the current maximum, maximumSum. Set maximumSum to -Infinity to make sure that the highest negative value is returned, if all values are negative.
Define variables to keep track of the maximum start index, bestStartIndex, maximum end index, bestEndIndex and current start index, currentStartIndex.
Use Array.prototype.forEach() to iterate over the values and add the current value to the sum.
If the current sum is greater than maximumSum, update the index values and the maximumSum.
If the sum is below 0, reset it to 0 and update the value of currentStartIndex to the next index.
Use Array.prototype.slice() to return the subarray indicated by the index variables.
const findMaxSubarray = (...numbers) => {
  let maximumSum = -Infinity,
    currentSum = 0;
  let bestStartIndex = 0,
    bestEndIndex = numbers.length - 1,
    currentStartIndex = 0;

  numbers.forEach((currentNumber, index) => {
    currentSum += currentNumber;
    if (maximumSum < currentSum) {
      maximumSum = currentSum;
      bestStartIndex = currentStartIndex;
      bestEndIndex = index;
    }

    if (currentSum < 0) {
      currentSum = 0;
      currentStartIndex = index + 1;
    }
  });

  return numbers.slice(bestStartIndex, bestEndIndex + 1);
};


findMaxSubarray(-2, 1, -3, 4, -1, 2, 1, -5, 4); // [4, -1, 2, 1]
```
