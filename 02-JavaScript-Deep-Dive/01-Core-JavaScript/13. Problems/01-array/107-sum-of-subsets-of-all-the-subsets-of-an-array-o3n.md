# sum-of-subsets-of-all-the-subsets-of-an-array-o3n

```js
// Input: arr[] = {1, 1}
// Output: 6
// All possible subsets:
// a) {} : 0
// All the possible subsets of this subset
// will be {}, Sum = 0
// b) {1} : 1
// All the possible subsets of this subset
// will be {} and {1}, Sum = 0 + 1 = 1
// c) {1} : 1
// All the possible subsets of this subset
// will be {} and {1}, Sum = 0 + 1 = 1
// d) {1, 1} : 4
// All the possible subsets of this subset
// will be {}, {1}, {1} and {1, 1}, Sum = 0 + 1 + 1 + 2 = 4
// Thus, ans = 0 + 1 + 1 + 4 = 6
// Input: arr[] = {1, 4, 2, 12}
// Output: 513

// Javascript implementation of the approach

var totalSubsetSum = 0;

var currentSubset = [];

// Function to sum of all subsets of a
// given array
function sumSubsetsOfSubset(elementIndex, runningSum) {
  // Base case
  if (elementIndex == currentSubset.length) {
    totalSubsetSum += runningSum;
    return;
  }

  // Recursively calling sumSubsetsOfSubset
  sumSubsetsOfSubset(elementIndex + 1, runningSum + currentSubset[elementIndex]);
  sumSubsetsOfSubset(elementIndex + 1, runningSum);
}

// Function to generate the subsets
function generateSubsets(numbers, currentIndex, arrayLength, initialSum) {
  // Base-case
  if (currentIndex == arrayLength) {
    // Finding the sum of all the subsets
    // of the generated subset
    sumSubsetsOfSubset(0, initialSum, 0);
    return;
  }

  // Recursively accepting and rejecting
  // the current number
  generateSubsets(numbers, currentIndex + 1, arrayLength, initialSum);
  currentSubset.push(numbers[currentIndex]);
  generateSubsets(numbers, currentIndex + 1, arrayLength, initialSum);
  currentSubset.pop();
}

// Driver code
var numbers = [1, 1];
var arrayLength = numbers.length;
// To store the final totalSubsetSum
var totalSubsetSum = 0;
var currentSubset = [];
generateSubsets(numbers, 0, arrayLength, totalSubsetSum);
document.write(totalSubsetSum);
```
