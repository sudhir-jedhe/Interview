# -count-rotations-required-to-sort-given-array-in-non-increasing-orde

```js
// Input: arr[] = {2, 1, 5, 4, 3}
// Output: 2
// Explanation: Two anti-clockwise rotations are required to sort the array in decreasing order, i.e. {5, 4, 3, 2, 1}

// Input: arr[] = {2, 3, 1}
// Output: -1

// JavaScript program for the above approach

// Function to count minimum anti-
// clockwise rotations required to
// sort the array in non-increasing order
function countRotationsToSortDescending(numbers, arrayLength) {
  // Stores count of numbers[currentIndex + 1] > numbers[currentIndex]
  let increasingPairCount = 0;

  // Store last index of numbers[currentIndex + 1] > numbers[currentIndex]
  let lastIncreasingIndex = 0;

  // Traverse the given array
  for (let currentIndex = 0; currentIndex < arrayLength - 1; currentIndex++) {
    // If the adjacent elements are
    // in increasing order
    if (numbers[currentIndex] < numbers[currentIndex + 1]) {
      // Increment count
      increasingPairCount++;

      // Update index
      lastIncreasingIndex = currentIndex;
    }
  }

  // Print result according
  // to the following conditions
  if (increasingPairCount == 0) {
    document.write("0");
  } else if (increasingPairCount == arrayLength - 1) {
    document.write(arrayLength - 1);
  } else if (
    increasingPairCount == 1 &&
    numbers[0] <= numbers[arrayLength - 1]
  ) {
    document.write(lastIncreasingIndex + 1);
  }

  // Otherwise, it is not
  // possible to sort the array
  else {
    document.write("-1");
  }
}

// Driver Code

// Given array
let inputNumbers = [2, 1, 5, 4, 2];
let inputLength = inputNumbers.length;

// Function Call
countRotationsToSortDescending(inputNumbers, inputLength);
```
