# subset-with-sum-closest-to-zero

```js
// Input : arr[] = {2, 2, 2, -4}
// Output : 0
// arr[0] + arr[1] + arr[3] = 0
// That’s why answer is zero.
// Input : arr[] = {1, 1, 1, 1}
// Output : 1

// Javascript Program for above approach

let maxArrayCapacity = 51;
let maxSumTableWidth = 201;
let sumOffset = 100;
let infinityPlaceholder = 999999;

// Variables to store states of dynamic programming table
let memoizedClosestSums = new Array(maxArrayCapacity);
let visitedStates = new Array(maxArrayCapacity);

for (let rowIndex = 0; rowIndex < maxArrayCapacity; rowIndex++) {
  memoizedClosestSums[rowIndex] = new Array(maxSumTableWidth);
  visitedStates[rowIndex] = new Array(maxSumTableWidth);
  for (let colIndex = 0; colIndex < maxSumTableWidth; colIndex++) {
    memoizedClosestSums[rowIndex][colIndex] = 0;
    visitedStates[rowIndex][colIndex] = 0;
  }
}

// Function to return the candidate
// closer to integer targetValue
function selectCloserValue(firstCandidate, secondCandidate, targetValue) {
  if (
    Math.abs(firstCandidate - targetValue) <
    Math.abs(secondCandidate - targetValue)
  )
    return firstCandidate;
  else return secondCandidate;
}

// To find the sum closest to zero
// Since sum can be negative, we will add sumOffset
// to it to make it positive
function findClosestSubsetSum(currentIndex, currentSum, numbers, arrayLength) {
  // Base cases
  if (currentIndex == arrayLength) return 0;

  // Checks if a state is already solved
  if (visitedStates[currentIndex][currentSum + sumOffset] > 0)
    return memoizedClosestSums[currentIndex][currentSum + sumOffset];
  visitedStates[currentIndex][currentSum + sumOffset] = 1;

  // Recurrence relation
  memoizedClosestSums[currentIndex][currentSum + sumOffset] = selectCloserValue(
    numbers[currentIndex] +
      findClosestSubsetSum(
        currentIndex + 1,
        currentSum + numbers[currentIndex],
        numbers,
        arrayLength
      ),
    findClosestSubsetSum(currentIndex + 1, currentSum, numbers, arrayLength),
    -1 * currentSum
  );

  // Returning the value
  return memoizedClosestSums[currentIndex][currentSum + sumOffset];
}

// Function to calculate the closest sum value
function findSubsetSumClosestToZero(numbers, arrayLength) {
  let closestSum = infinityPlaceholder;

  // Calculate the closest value for every
  // subarray numbers[startIndex-1:arrayLength]
  for (let startIndex = 1; startIndex <= arrayLength; startIndex++)
    closestSum = selectCloserValue(
      numbers[startIndex - 1] +
        findClosestSubsetSum(
          startIndex,
          numbers[startIndex - 1],
          numbers,
          arrayLength
        ),
      closestSum,
      0
    );

  document.write(closestSum);
}

// Input array
let inputNumbers = [25, -9, -10, -4, -7, -33];
let arrayLength = inputNumbers.length;

findSubsetSumClosestToZero(inputNumbers, arrayLength);
```
