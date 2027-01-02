# count-of-subsets-with-sum-equal-to-x-set-2

```js
// Input: arr[] = {1, 2, 3, 3}, X = 6
// Output: 3
// Explanation: All the possible subsets are {1, 2, 3}, {1, 2, 3} and {3, 3}.

// Input: arr[] = {1, 1, 1, 1}, X = 1
// Output: 4

// Javascript implementation of the above approach

// Function to find the count of subsets
// having the given sum
function countSubsetsWithSum(numbers, arrayLength, targetSum) {
  // Initializing the dp-table
  let subsetCountBySum = new Array(targetSum + 1).fill(0);

  // Case for sum of elements in empty set
  subsetCountBySum[0] = 1;

  // Loop to iterate over array elements
  for (let elementIndex = 0; elementIndex < arrayLength; elementIndex++) {
    for (let currentSum = targetSum; currentSum >= 0; currentSum--) {
      // If currentSum - numbers[elementIndex] is a valid index
      if (currentSum - numbers[elementIndex] >= 0) {
        subsetCountBySum[currentSum] =
          subsetCountBySum[currentSum - numbers[elementIndex]] +
          subsetCountBySum[currentSum];
      }
    }
  }

  // Return answer
  return subsetCountBySum[targetSum];
}

// Driven Code
let numbers = [1, 1, 1, 1];
let arrayLength = numbers.length;
let targetSum = 1;

document.write(countSubsetsWithSum(numbers, arrayLength, targetSum));

// This code is contributed by gfgking.

/********************************************** */
// Recursive function to count subsets with a sum equal to targetSum
const countSubsetsRecursive = (
  numbers,
  targetSum,
  memoTable,
  currentIndex,
  currentSum
) => {
  // Base case: if we have reached the end of the array
  if (currentIndex < 0) {
    return currentSum === targetSum ? 1 : 0;
  }

  // If the subproblem has already been solved, return the solution
  if (memoTable[currentIndex][currentSum] !== -1) {
    return memoTable[currentIndex][currentSum];
  }

  // If we don't include the current element in the subset
  let subsetCount = countSubsetsRecursive(
    numbers,
    targetSum,
    memoTable,
    currentIndex - 1,
    currentSum
  );

  // If we include the current element in the subset
  if (currentSum + numbers[currentIndex] <= targetSum) {
    subsetCount += countSubsetsRecursive(
      numbers,
      targetSum,
      memoTable,
      currentIndex - 1,
      currentSum + numbers[currentIndex]
    );
  }

  // Memoize the solution to the subproblem
  memoTable[currentIndex][currentSum] = subsetCount;

  // Return the solution to the current subproblem
  return subsetCount;
};

// Driver code
const numbers = [1, 1, 1, 1];
const targetSum = 1;

const memoTable = new Array(numbers.length + 1)
  .fill()
  .map(() => new Array(targetSum + 1).fill(-1));

const totalSubsets = countSubsetsRecursive(
  numbers,
  targetSum,
  memoTable,
  numbers.length - 1,
  0
);

console.log(totalSubsets);
```
