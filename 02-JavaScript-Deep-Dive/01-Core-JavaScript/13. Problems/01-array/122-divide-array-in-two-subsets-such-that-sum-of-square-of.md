# divide-array-in-two-subsets-such-that-sum-of-square-of-sum-of-both-subsets-is-maximum

```js
// Input: arr[] = {1, 2, 3}
// Output: 26
// Explanation:
// Sum of Subset Pairs are as follows
// (1)2 + (2 + 3)2 = 26
// (2)2 + (1 + 3)2 = 20
// (3)2 + (1 + 2)2 = 18
// Maximum among these is 26, Therefore the required sum is 26

// Input: arr[] = {7, 2, 13, 4, 25, 8}
// Output: 2845

// javascript implementation of the approach
// Creating the bubbleSortAscending function
function bubbleSortAscending(numbers) {
  for (var passIndex = 0; passIndex < numbers.length; passIndex++) {
    // Last passIndex elements are already in place
    for (
      var innerIndex = 0;
      innerIndex < numbers.length - passIndex - 1;
      innerIndex++
    ) {
      // Checking if the item at present iteration
      // is greater than the next iteration
      if (numbers[innerIndex] > numbers[innerIndex + 1]) {
        // If the condition is true then swap them
        var swappedValue = numbers[innerIndex];
        numbers[innerIndex] = numbers[innerIndex + 1];
        numbers[innerIndex + 1] = swappedValue;
      }
    }
  }
  // Return the sorted array
  return numbers;
}
// Function to return the maximum sum of the
// square of the sum of two subsets of an array
function maxSumOfSquaredSubsetSums(numbers, arrayLength) {
  // Initialize variables to store
  // the sum of subsets
  var smallerSubsetSum = 0,
    largerSubsetSum = 0;

  // Sorting the array
  numbers = bubbleSortAscending(numbers);

  // Loop through the array
  for (var index = 0; index < arrayLength; index++) {
    // Sum of the first subset
    if (index < arrayLength / 2 - 1) smallerSubsetSum += numbers[index];
    // Sum of the second subset
    else largerSubsetSum += numbers[index];
  }

  // Return the maximum sum of
  // the square of the sum of subsets
  return (
    smallerSubsetSum * smallerSubsetSum + largerSubsetSum * largerSubsetSum
  );
}

// Driver code

var inputNumbers = [7, 2, 13, 4, 25, 8];
var elementCount = inputNumbers.length;

document.write(maxSumOfSquaredSubsetSums(inputNumbers, elementCount));

// This code is contributed by todaysgaurav
```
