# minimize-operations-to-make-both-arrays-equal-by-decrementing-a-value-from-either-or-both

```js
// Given two arrays A[] and B[] having N integers, the task is to find the minimum operations
// required to make all the elements of both the array equal where at each operation, the following can be done:

// Decrement the value of A[i] by 1 where i lies in the range [0, N).
// Decrement the value of B[i] by 1 where i lies in the range [0, N).
// Decrement the value of A[i] and B[i] by 1 where i lies in the range [0, N).
// Note: Elements in array A[] and B[] need not be equal to one another.

// Example:

// Input: arr1[] = {1, 2, 3}, arr2[] = {5, 4, 3}
// Output: 5
// Explanation: Operations can be performed in the following way:

// Decrement element at index 2 of A[] by 1. Hence, A[] = {1, 2, 2}.
// Decrement element at index 2 of A[] by 1. Hence, A[] = {1, 2, 1}.
// Decrement element at index 0 of B[] by 1. Hence, B[] = {4, 4, 3}.
// Decrement element at index 0 of B[] by 1. Hence, B[] = {3, 4, 3}.
// Decrement element at index 1 of both A[] and B[] by 1. Hence A[] = {1, 1, 1} and B[] = {3, 3, 3}
// Therefore, all the elements of both the arrays A[] and B[] can be made equal in 5 operation which is the minimum possible.

// Input: A[] = {7, 2, 8, 5, 3}, B[] = {3, 4, 5, 9, 1}, N = 5
// Output: 23

// Javascript program for the above approach

// Function to find the minimum operations
// required to make elements of each array
// equal of the given two arrays
function findMinDecrementOperations(firstArray, secondArray, arrayLength) {
  // Stores the minimum element in firstArray[]
  let firstArrayMin = Math.min.apply(Math, firstArray);

  // Stores the minimum element in secondArray[]
  let secondArrayMin = Math.min.apply(Math, secondArray);

  // Variable to store the required totalOperations
  let totalOperations = 0;

  // Iterate over the elements
  for (let index = 0; index < arrayLength; index++) {
    // Store the difference between current
    // element and minimum of respective array
    let firstArrayDiff = firstArray[index] - firstArrayMin;
    let secondArrayDiff = secondArray[index] - secondArrayMin;

    // Add maximum of firstArrayDiff and secondArrayDiff to totalOperations
    totalOperations += Math.max(firstArrayDiff, secondArrayDiff);
  }

  // Return Answer
  return totalOperations;
}

// Driver Code
let firstArray = [7, 2, 8, 5, 3];
let secondArray = [3, 4, 5, 9, 1];
let arrayLength = firstArray.length;

document.write(findMinDecrementOperations(firstArray, secondArray, arrayLength));

// This code is contributed by Samim Hossain Mondal.
```
