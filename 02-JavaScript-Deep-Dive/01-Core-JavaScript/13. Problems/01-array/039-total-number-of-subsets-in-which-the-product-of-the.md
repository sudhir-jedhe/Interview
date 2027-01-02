# total-number-of-subsets-in-which-the-product-of-the-elements-is-even

```js
// Input: arr[] = {2, 2, 3}
// Output: 6
// All possible sub-sets are {2}, {2}, {2, 2}, {2, 3}, {2, 3} and {2, 2, 3}

// Input: arr[] = {3, 3, 3}
// Output: 6

// Approach: We already know that:

// Even * Even = Even
// Odd * Even = Even
// Odd * Odd = Odd

// Javascript implementation of above approach

// Function to find total number of subsets
// in which product of the elements is even
function countEvenProductSubsets(numbers, arrayLength) {
  var oddCount = 0;

  for (var index = 0; index < arrayLength; index++) {
    // counting number of odds elements
    if (index % 2 != 0) oddCount += 1;
  }

  var evenProductSubsetCount = Math.pow(2, arrayLength) - 1;
  evenProductSubsetCount -= Math.pow(2, oddCount) - 1;
  document.write(evenProductSubsetCount);
}

// Driver code
var numbers = [2, 2, 3];
var arrayLength = numbers.length;

// function calling
countEvenProductSubsets(numbers, arrayLength);
```
