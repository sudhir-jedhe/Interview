# maximum-number-of-subsets-an-array-can-be-split-into-such-that-product-of-their-minimums-with-size-of-subsets-is-at-least-k

```js
// Given an array arr[] consisting of N integers and an integer K, the task is to find the
// maximum number of disjoint subsets that the given array can be split into such that the
// product of the minimum element of each subset with the size of the subset is at least K.

// Examples:

// Input: arr[] = {7, 11, 2, 9, 5}, K = 10
// Output: 2
// Explanation:
// All such disjoint subsets possible are:
// Subset {11}: Product of minimum and size of the subset = 11 * 1 = 11 ( > 10).
// Subset {5, 9, 7}: Product of minimum and size of the subset = 5 * 3 = 15( > 10).
// Therefore, the total number of subsets formed is 2.

// Input: arr[] = {1, 3, 3, 7}, K = 12
// Output: 0

// JavaScript program to implement
// the above approach

// Function to reverse the sorted array
function reverseArray(numbers) {
  // Length of the array
  let arrayLength = numbers.length;

  // Swapping the first half elements with last half
  // elements
  for (let index = 0; index < arrayLength / 2; index++) {
    // Storing the first half elements temporarily
    let swappedValue = numbers[index];

    // Assigning the first half to the last half
    numbers[index] = numbers[arrayLength - index - 1];

    // Assigning the last half to the first half
    numbers[arrayLength - index - 1] = swappedValue;
  }
}

// Function to find the maximum number
// of subsets possible such that
// product of their minimums and the
// size of subsets are at least minProductThreshold
function findMaxSubsets(numbers, arrayLength, minProductThreshold) {
  // Sort the array in
  // descending order
  numbers.sort();
  numbers.reverse();
  // Stores the size of
  // the current subset
  let currentSubsetSize = 0;

  // Stores the count of subsets
  let subsetCount = 0;

  // Traverse the array numbers[]
  for (let index = 0; index < arrayLength; index++) {
    // Increment length of the
    // subsets by 1
    currentSubsetSize++;

    // If numbers[index] * currentSubsetSize >= minProductThreshold
    if (numbers[index] * currentSubsetSize >= minProductThreshold) {
      // Increment subsetCount by one
      subsetCount++;

      // Update currentSubsetSize
      currentSubsetSize = 0;
    }
  }

  // Return the maximum possible
  // subsets formed
  return subsetCount;
}

// Driver code

let numbers = [7, 11, 2, 9, 5];
let minProductThreshold = 10;
let arrayLength = numbers.length;
document.write(findMaxSubsets(numbers, arrayLength, minProductThreshold));
```
