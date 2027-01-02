# count-ways-to-split-array-into-two-subsets-having-difference-between-their-sum-equal-to-k

```js
// Input: A[] = {1, 1, 2, 3}, diff = 1
// Output: 3
// Explanation: All possible combinations are as follows:

// {1, 1, 2} and {3}
// {1, 3} and {1, 2}
// {1, 2} and {1, 3}
// All partitions have difference between their sums equal to 1. Therefore, the count of ways is 3.

// Input: A[] = {1, 6, 11, 5}, diff=1
// Output: 2

// JavaScript program for the above approach

// Function to count the number of ways to divide
// the array into two subsets such that the
// difference between their sums is equal to targetDifference
function countPartitionWaysByDifference(numbers, arrayLength, targetDifference) {
  // Store the target sum of the subset S1
  var targetSubsetSum = 0;
  for (var elementIndex = 0; elementIndex < arrayLength; elementIndex++) {
    targetSubsetSum += numbers[elementIndex];
  }
  targetSubsetSum += targetDifference;
  targetSubsetSum = targetSubsetSum / 2;

  // Initializing the matrix
  var subsetWaysTable = new Array(arrayLength + 1);

  // Loop to create 2D array using 1D array
  for (var rowIndex = 0; rowIndex < subsetWaysTable.length; rowIndex++) {
    subsetWaysTable[rowIndex] = new Array(targetSubsetSum + 1);
  }

  // Loop to initialize 2D array elements.
  for (var rowIndex = 0; rowIndex < subsetWaysTable.length; rowIndex++) {
    for (var colIndex = 0; colIndex < subsetWaysTable[rowIndex].length; colIndex++) {
      subsetWaysTable[rowIndex][colIndex] = 0;
    }
  }

  // Number of ways to get sum
  // using 0 elements is 0
  for (var currentSum = 0; currentSum <= targetSubsetSum; currentSum++) {
    subsetWaysTable[0][currentSum] = 0;
  }

  // Number of ways to get sum 0
  // using elementCount elements is 1
  for (var elementCount = 0; elementCount <= arrayLength; elementCount++) {
    subsetWaysTable[elementCount][0] = 1;
  }

  // Traverse the 2D array
  for (var elementCount = 1; elementCount <= arrayLength; elementCount++) {
    for (var currentSum = 1; currentSum <= targetSubsetSum; currentSum++) {
      // If the value is greater
      // than the sum store the
      // value of previous state
      if (numbers[elementCount - 1] > currentSum) {
        subsetWaysTable[elementCount][currentSum] =
          subsetWaysTable[elementCount - 1][currentSum];
      } else {
        subsetWaysTable[elementCount][currentSum] =
          subsetWaysTable[elementCount - 1][currentSum] +
          subsetWaysTable[elementCount - 1][
            currentSum - numbers[elementCount - 1]
          ];
      }
    }
  }

  // Return the result
  return subsetWaysTable[arrayLength][targetSubsetSum];
}

// Driver Code

// Given Input
var targetDifference = 1;
var arrayLength = 4;
var numbers = [1, 1, 2, 3];

// Function Call
document.write(
  countPartitionWaysByDifference(numbers, arrayLength, targetDifference)
);

/***************************************** */
// Function to count the number of ways to divide
// the array into two subsets such that the
// difference between their sums is equal to targetDifference
function countPartitionWaysOptimized(
  inputNumbers,
  inputLength,
  desiredDifference
) {
  let targetSubsetSum = 0;
  for (let elementIndex = 0; elementIndex < inputLength; elementIndex++) {
    targetSubsetSum += inputNumbers[elementIndex];
  }
  targetSubsetSum += desiredDifference;
  targetSubsetSum = Math.floor(targetSubsetSum / 2);

  // Initializing the DP array
  let subsetSumWays = new Array(targetSubsetSum + 1).fill(0);

  // Base Case
  subsetSumWays[0] = 1;

  // Iterate over subproblems to get the current
  // computation
  for (let elementIndex = 0; elementIndex < inputLength; elementIndex++) {
    for (
      let currentSum = targetSubsetSum;
      currentSum >= inputNumbers[elementIndex];
      currentSum--
    ) {
      // Update DP from previous values
      subsetSumWays[currentSum] +=
        subsetSumWays[currentSum - inputNumbers[elementIndex]];
    }
  }

  // Return answer
  return subsetSumWays[targetSubsetSum];
}

// Driver Code
let sampleDifference = 1,
  sampleLength = 4;
let sampleNumbers = [1, 1, 2, 3];

// Function Call
console.log(
  countPartitionWaysOptimized(sampleNumbers, sampleLength, sampleDifference)
);
```
