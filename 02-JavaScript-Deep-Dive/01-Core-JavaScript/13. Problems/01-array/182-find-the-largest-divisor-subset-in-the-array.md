# find-the-largest-divisor-subset-in-the-array

```js
// Input: arr[] = {1, 2, 3, 4, 5}
// Output: 4 2 1
// All possible pairs of the subsequence are:
// (4, 2) -> 4 % 2 = 0
// (4, 1) -> 4 % 1 = 0
// and (2, 1) -> 2 % 1 = 0

// Input: arr[] = {1, 3, 4, 9}
// Output: 1 3 9

// Javascript implementation of above approach

// Function to find the required subsequence
function printLargestDivisibleSubset(numbers, arrayLength) {
  // Sort the array
  numbers.sort();

  // Keep a count of the length of the
  // subsequence and the previous element
  var subsetLengths = new Array(arrayLength);
  var previousIndices = new Array(arrayLength);

  // Set the initial values
  subsetLengths.fill(1);
  previousIndices.fill(-1);

  // Maximum length of the subsequence and
  // the last element
  var maxSubsetLength = 0;
  var lastSubsetIndex = -1;

  // Run a loop for every element
  for (var currentIndex = 0; currentIndex < arrayLength; currentIndex++) {
    // Check for all the divisors
    for (var divisorIndex = currentIndex - 1; divisorIndex >= 0; divisorIndex--) {
      // If the element is a divisor and the length
      // of subsequence will increase by adding
      // divisorIndex as previous element of currentIndex
      if (
        numbers[currentIndex] % numbers[divisorIndex] == 0 &&
        subsetLengths[divisorIndex] + 1 > subsetLengths[currentIndex]
      ) {
        // Increase the count
        subsetLengths[currentIndex] = subsetLengths[divisorIndex] + 1;
        previousIndices[currentIndex] = divisorIndex;
      }
    }

    // Update the max count
    if (maxSubsetLength < subsetLengths[currentIndex]) {
      maxSubsetLength = subsetLengths[currentIndex];
      lastSubsetIndex = currentIndex;
    }
  }

  // Get the last index of the subsequence
  var traceIndex = lastSubsetIndex;
  while (traceIndex >= 0) {
    // Print the element
    if (numbers[traceIndex] != -1) document.write(numbers[traceIndex] + " ");

    // Move the index to the previous element
    traceIndex = previousIndices[traceIndex];
  }
}

var sampleNumbers = [1, 2, 3, 4, 5];
var sampleLength = sampleNumbers.length;
printLargestDivisibleSubset(sampleNumbers, sampleLength);

/******************************************** */
function findLargestDivisibleSubset(numbers) {
  const arrayLength = numbers.length;

  // Sort the array
  numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);

  // Keep a count of the length of the subsequence and the previous element
  const subsetLengths = new Array(arrayLength).fill(1);
  const previousIndices = new Array(arrayLength).fill(-1);

  // Maximum length of the subsequence and the last element
  let maxSubsetLength = 0;
  let lastSubsetIndex = -1;

  // Run a loop for every element
  for (let currentIndex = 0; currentIndex < arrayLength; currentIndex++) {
    // Check for all the divisors
    for (let divisorIndex = currentIndex - 1; divisorIndex >= 0; divisorIndex--) {
      // If the element is a divisor and the length of subsequence will increase
      // by adding divisorIndex as the previous element of currentIndex
      if (
        numbers[currentIndex] % numbers[divisorIndex] === 0 &&
        subsetLengths[divisorIndex] + 1 > subsetLengths[currentIndex]
      ) {
        // Increase the count
        subsetLengths[currentIndex] = subsetLengths[divisorIndex] + 1;
        previousIndices[currentIndex] = divisorIndex;
      }
    }

    // Update the max count
    if (maxSubsetLength < subsetLengths[currentIndex]) {
      maxSubsetLength = subsetLengths[currentIndex];
      lastSubsetIndex = currentIndex;
    }
  }

  // Print the largest divisor subset in order
  let largestSubset = [];
  let traceIndex = lastSubsetIndex;
  while (traceIndex >= 0) {
    largestSubset.push(numbers[traceIndex]);
    traceIndex = previousIndices[traceIndex];
  }
  console.log(largestSubset.join(" "));
}

const inputNumbers = [1, 2, 3, 4, 5];
findLargestDivisibleSubset(inputNumbers);
```
