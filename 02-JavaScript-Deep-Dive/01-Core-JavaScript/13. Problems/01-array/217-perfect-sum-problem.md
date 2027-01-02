# perfect-sum-problem

```js
// Input: arr[] = {5, 10, 12, 13, 15, 18}, K = 30
// Output: {12, 18}, {5, 12, 13}, {5, 10, 15}
// Explanation:
// Subsets with sum 30 are:
// 12 + 18 = 30
// 5 + 12 + 13 = 30
// 5 + 10 + 15 = 30

// Input: arr[] = {1, 2, 3, 4}, K = 5
// Output: {2, 3}, {1, 4}

// JavaScript implementation of the above approach

// Function to print the subsets whose
// sum is equal to the given targetSum
function printSubsetWithTargetSum(numbers, bitmaskValue, targetSum) {
  // Create the new array with length
  // equal to array numbers[] to create
  // binary array as per bitmaskValue (decimal number)
  let binaryMask = new Array(numbers.length);
  let bitIndex = numbers.length - 1;

  // Convert the array into binary array
  while (bitmaskValue > 0) {
    binaryMask[bitIndex] = bitmaskValue % 2;
    bitmaskValue = Math.floor(bitmaskValue / 2);
    bitIndex--;
  }

  let currentSubsetSum = 0;

  // Calculate the sum of this subset
  for (let elementIndex = 0; elementIndex < numbers.length; elementIndex++)
    if (binaryMask[elementIndex] == 1)
      currentSubsetSum = currentSubsetSum + numbers[elementIndex];

  // Check whether sum is equal to targetSum
  // if it is equal, then print the subset
  if (currentSubsetSum == targetSum) {
    document.write("{");
    for (let elementIndex = 0; elementIndex < numbers.length; elementIndex++)
      if (binaryMask[elementIndex] == 1)
        document.write(numbers[elementIndex] + ", ");
    document.write("}, ");
  }
}

// Function to find the subsets with sum targetSum
function findSubsetsWithSum(numbers, targetSum) {
  // Calculate the total no. of subsets
  let totalSubsets = Math.pow(2, numbers.length);

  // Run loop till total no. of subsets
  // and call the function for each subset
  for (let subsetBitmask = 1; subsetBitmask < totalSubsets; subsetBitmask++)
    printSubsetWithTargetSum(numbers, subsetBitmask, targetSum);
}

// Driver code

let inputNumbers = [5, 10, 12, 13, 15, 18];
let targetSum = 30;
findSubsetsWithSum(inputNumbers, targetSum);
```
