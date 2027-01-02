# partition-an-array-of-non-negative-integers-into-two-subsets-such-that-average-of-both-the-subsets-is-equal

```js
// Input : numbers[] = {1, 7, 15, 29, 11, 9}
// Output : [9, 15] [1, 7, 11, 29]
// Explanation : Average of the both the subsets is 12

// Input : numbers[] = {1, 2, 3, 4, 5, 6}
// Output : [1, 6] [2, 3, 4, 5].
// Explanation : Another possible solution is [3, 4] [1, 2, 5, 6],
// but print the  solution whose first subset is lexicographically
// smallest.

// JS program to Partition an array of
// non-negative integers into two subsets
// such that average of both the subsets are equal

let memoTable = [];
let firstSubset = [];
let sortedNumbers = [];
let arrayLength;

// Function that returns true if it is possible to
// use elements starting at currentIndex to construct a set of
// size = remainingCount whose sum is remainingSum.
function canBuildSubset(currentIndex, remainingSum, remainingCount) {
  // base cases
  if (remainingCount == 0) return remainingSum == 0;
  if (currentIndex >= arrayLength) return false;

  // Which means remainingSum cant be found for remainingCount
  if (memoTable[currentIndex][remainingSum][remainingCount] == false)
    return false;

  if (remainingSum >= sortedNumbers[currentIndex]) {
    firstSubset.push(sortedNumbers[currentIndex]);
    // Checks if taking this element at
    // currentIndex leads to a solution
    if (
      canBuildSubset(
        currentIndex + 1,
        remainingSum - sortedNumbers[currentIndex],
        remainingCount - 1
      )
    )
      return true;

    firstSubset.pop();
  }
  // Checks if not taking this element at
  // currentIndex leads to a solution
  if (canBuildSubset(currentIndex + 1, remainingSum, remainingCount))
    return true;

  // If no solution has been found
  memoTable[currentIndex][remainingSum][remainingCount] = false;
  return memoTable[currentIndex][remainingSum][remainingCount];
}

// Function to find two Partitions having equal average
function partitionIntoEqualAverageSubsets(numbers) {
  // Sort the numbers array
  numbers.sort();
  sortedNumbers = [];
  sortedNumbers = numbers;
  memoTable = [];
  firstSubset = [];

  let totalSum = 0;
  arrayLength = numbers.length;

  for (var index = 0; index < arrayLength; ++index) totalSum += numbers[index];

  // building the memoization table
  memoTable = new Array(sortedNumbers.length);
  for (var rowIndex = 0; rowIndex < sortedNumbers.length; rowIndex++) {
    memoTable[rowIndex] = new Array(totalSum + 1);
    for (var sumIndex = 0; sumIndex <= totalSum; sumIndex++) {
      memoTable[rowIndex][sumIndex] = new Array(arrayLength).fill(true);
    }
  }

  for (
    var firstSubsetSize = 1;
    firstSubsetSize < arrayLength;
    firstSubsetSize++
  ) {
    // targetSubsetSum has to be an integer
    if ((totalSum * firstSubsetSize) % arrayLength != 0) continue;
    var targetSubsetSum = (totalSum * firstSubsetSize) / arrayLength;

    // We build our solution array if its possible
    // to find subsets that match our criteria
    // using a recursive function
    if (canBuildSubset(0, targetSubsetSum, firstSubsetSize)) {
      // Find out the elements in numbers, not in
      // firstSubset and return the result.
      var sourcePointer = 0,
        subsetPointer = 0;
      var primarySubset = firstSubset;
      var secondarySubset = [];
      while (
        sourcePointer < numbers.length ||
        subsetPointer < firstSubset.length
      ) {
        if (
          subsetPointer < firstSubset.length &&
          firstSubset[subsetPointer] == numbers[sourcePointer]
        ) {
          sourcePointer++;
          subsetPointer++;
          continue;
        }
        secondarySubset.push(numbers[sourcePointer]);
        sourcePointer++;
      }

      let partitionResult = [];
      partitionResult.push(primarySubset);
      partitionResult.push(secondarySubset);
      return partitionResult;
    }
  }
  // If we havent found any such subset.
  return -1;
}

// Driver code
let sampleNumbers = [1, 7, 15, 29, 11, 9];

let equalAveragePartitions = partitionIntoEqualAverageSubsets(sampleNumbers);

console.log(equalAveragePartitions);
```
