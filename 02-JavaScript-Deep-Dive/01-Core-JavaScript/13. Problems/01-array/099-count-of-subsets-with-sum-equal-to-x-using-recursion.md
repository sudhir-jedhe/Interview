# count-of-subsets-with-sum-equal-to-x-using-recursion

```js
// Input: arr[] = {2, 3, 5, 6, 8, 10}, X = 10
// Output: 3
// Explanation:
// All possible subsets with sum 10 are {2, 3, 5}, {2, 8}, {10}

// Input: arr[] = {1, 2, 3, 4, 5}, X = 7
// Output: 3
// Explanation:
// All possible subsets with sum 7 are {2, 5}, {3, 4}, {1, 2, 4}

// Javascript program to print the count of
// subsets with sum equal to the given value X

// Recursive function to return the count
// of subsets with sum equal to the given value
function countSubsetsWithTargetSum(
  numbers,
  arrayLength,
  currentIndex,
  remainingSum,
  matchingSubsetCount
) {
  // The recursion is stopped at arrayLength-th level
  // where all the subsets of the given array
  // have been checked
  if (currentIndex == arrayLength) {
    // Incrementing the count if remainingSum is
    // equal to 0 and returning the count
    if (remainingSum == 0) {
      matchingSubsetCount++;
    }
    return matchingSubsetCount;
  }

  // Recursively calling the function for two cases
  // Either the element can be counted in the subset
  // If the element is counted, then the remaining sum
  // to be checked is remainingSum - the selected element
  // If the element is not included, then the remaining sum
  // to be checked is the total remainingSum
  matchingSubsetCount = countSubsetsWithTargetSum(
    numbers,
    arrayLength,
    currentIndex + 1,
    remainingSum - numbers[currentIndex],
    matchingSubsetCount
  );
  matchingSubsetCount = countSubsetsWithTargetSum(
    numbers,
    arrayLength,
    currentIndex + 1,
    remainingSum,
    matchingSubsetCount
  );
  return matchingSubsetCount;
}

// Driver code
var inputNumbers = [1, 2, 3, 4, 5];
var targetSum = 10;
var inputLength = inputNumbers.length;
document.write(
  countSubsetsWithTargetSum(inputNumbers, inputLength, 0, targetSum, 0)
);
```
