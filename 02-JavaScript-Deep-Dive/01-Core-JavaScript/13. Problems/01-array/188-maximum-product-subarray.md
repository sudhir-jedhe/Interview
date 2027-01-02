# maximum-product-subarray

```js
// Input: numbers[] = {6, -3, -10, 0, 2}
// Output:  180
// Explanation: The subarray is {6, -3, -10}

// Input: numbers[] = {-1, -3, -10, 0, 60}
// Output:   60
// Explanation: The subarray is {60}

// Javascript program to find Maximum Product Subarray

/* Returns the product of max product subarray.*/
function findMaxSubarrayProductBruteForce(numbers, arrayLength) {
  // Initializing maximum product
  let maximumProduct = numbers[0];

  for (let startIndex = 0; startIndex < arrayLength; startIndex++) {
    let currentProduct = numbers[startIndex];
    // traversing in current subarray
    for (
      let endIndex = startIndex + 1;
      endIndex < arrayLength;
      endIndex++
    ) {
      // updating maximumProduct every time
      // to keep an eye over the maximum product
      maximumProduct = Math.max(maximumProduct, currentProduct);
      currentProduct *= numbers[endIndex];
    }
    // updating the maximumProduct for (arrayLength-1)th index.
    maximumProduct = Math.max(maximumProduct, currentProduct);
  }
  return maximumProduct;
}

// Driver code

let bruteForceNumbers = [1, -2, -3, 0, 7, -8, -2];
let bruteForceLength = bruteForceNumbers.length;
document.write(
  "Maximum Sub array product is " +
    findMaxSubarrayProductBruteForce(bruteForceNumbers, bruteForceLength)
);

// This code is contributed by Mayank Tyagi

/********************************************** */

// JavaScript program to find Maximum Product Subarray

/* Returns the product
of max product subarray. */
function findMaxSubarrayProductKadane(numbers, arrayLength) {
  // max positive product
  // ending at the current position
  let maxProductEndingHere = numbers[0];

  // min negative product ending
  // at the current position
  let minProductEndingHere = numbers[0];

  // Initialize overall max product
  let maxProductSoFar = numbers[0];

  /* Traverse through the array.
 the maximum product subarray ending at an index
 will be the maximum of the element itself,
 the product of element and max product ending previously
 and the min product ending previously. */
  for (let index = 1; index < arrayLength; index++) {
    let updatedMaxProduct = Math.max(
      Math.max(numbers[index], numbers[index] * maxProductEndingHere),
      numbers[index] * minProductEndingHere
    );
    minProductEndingHere = Math.min(
      Math.min(numbers[index], numbers[index] * maxProductEndingHere),
      numbers[index] * minProductEndingHere
    );
    maxProductEndingHere = updatedMaxProduct;
    maxProductSoFar = Math.max(maxProductSoFar, maxProductEndingHere);
  }
  return maxProductSoFar;
}

// Driver code
let kadaneNumbers = [1, -2, -3, 0, 7, -8, -2];
let kadaneLength = kadaneNumbers.length;
document.write(
  "Maximum Sub array product is " +
    findMaxSubarrayProductKadane(kadaneNumbers, kadaneLength)
);

// This code is contributed by shinjanpatra

/*********************************************************** */
// JavaScript program to find Maximum Product Subarray

// Function to find the maximum product subarray
function findMaxSubarrayProductTwoPass(numbers, arrayLength) {
  let maximumProduct = -Infinity;
  let runningProduct = 1;

  for (let index = 0; index < arrayLength; index++) {
    runningProduct *= numbers[index];
    maximumProduct = Math.max(maximumProduct, runningProduct);
    if (numbers[index] === 0) {
      runningProduct = 1;
    }
  }

  runningProduct = 1;

  for (let index = arrayLength - 1; index >= 0; index--) {
    runningProduct *= numbers[index];
    maximumProduct = Math.max(maximumProduct, runningProduct);
    if (numbers[index] === 0) {
      runningProduct = 1;
    }
  }

  return maximumProduct;
}

// Driver code
const twoPassNumbers = [1, -2, -3, 0, 7, -8, -2];
const twoPassLength = twoPassNumbers.length;
console.log(
  `Maximum Subarray product is ${findMaxSubarrayProductTwoPass(
    twoPassNumbers,
    twoPassLength
  )}`
);

//This code is written by Sundaram
```
