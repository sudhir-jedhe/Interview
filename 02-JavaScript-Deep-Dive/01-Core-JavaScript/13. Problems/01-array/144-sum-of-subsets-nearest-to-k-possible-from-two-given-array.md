# sum-of-subsets-nearest-to-k-possible-from-two-given-array

```js
// Given two arrays A[] and B[] consisting of N and M integers respectively, and an integer K,
// the task is to find the sum nearest to K possible by selecting
// exactly one element from the array A[] and an element from the array B[], at most twice.

// Input: A[] = {1, 7}, B[] = {3, 4}, K = 10
// Output: 10
// Explanation:
// Sum obtained by selecting A[0] and A[1] = 3 + 7 = 10, which is closest to the value K(= 10).

// Input: A[] = {2, 3}, B[] = {4, 5, 30}, K = 18
// Output: 17

// Javascript program for the above approach

// Stores the sum closest to targetSum
let closestSum = Number.MAX_SAFE_INTEGER;

// Stores the minimum absolute difference
let minimumDifference = Number.MAX_SAFE_INTEGER;

// Function to choose the elements
// from the secondArray
function findClosestSumRecursive(
  secondIndex,
  currentSum,
  secondArray,
  secondLength,
  targetSum
) {
  // If absolute difference is less
  // then minimum value
  if (Math.abs(currentSum - targetSum) < minimumDifference) {
    // Update the minimum value
    minimumDifference = Math.abs(currentSum - targetSum);

    // Update the value of closestSum
    closestSum = currentSum;
  }

  // If absolute difference between
  // currentSum and targetSum is equal to minimum
  if (Math.abs(currentSum - targetSum) == minimumDifference) {
    // Update the value of closestSum
    closestSum = Math.min(closestSum, currentSum);
  }

  // If secondIndex is greater than secondLength - 1
  if (secondIndex >= secondLength) return;

  // Includes the element secondArray[secondIndex] once
  findClosestSumRecursive(
    secondIndex + 1,
    currentSum + secondArray[secondIndex],
    secondArray,
    secondLength,
    targetSum
  );

  // Includes the element secondArray[secondIndex] twice
  findClosestSumRecursive(
    secondIndex + 1,
    currentSum + 2 * secondArray[secondIndex],
    secondArray,
    secondLength,
    targetSum
  );

  // Excludes the element secondArray[secondIndex]
  findClosestSumRecursive(
    secondIndex + 1,
    currentSum,
    secondArray,
    secondLength,
    targetSum
  );
}

// Function to find a subset sum
// whose sum is closest to targetSum
function findNearestSubsetSum(
  firstArray,
  secondArray,
  firstLength,
  secondLength,
  targetSum
) {
  // Traverse the firstArray
  for (let firstIndex = 0; firstIndex < firstLength; firstIndex++) {
    // Function Call
    findClosestSumRecursive(
      0,
      firstArray[firstIndex],
      secondArray,
      secondLength,
      targetSum
    );
  }

  // Return the closestSum
  return closestSum;
}

// Driver Code
// Input
let firstArray = [2, 3];
let secondArray = [4, 5, 30];
let firstLength = firstArray.length;
let secondLength = secondArray.length;
let targetSum = 18;

// Function Call
document.write(
  findNearestSubsetSum(
    firstArray,
    secondArray,
    firstLength,
    secondLength,
    targetSum
  )
);

//This code is contributed by Hritik.
```
