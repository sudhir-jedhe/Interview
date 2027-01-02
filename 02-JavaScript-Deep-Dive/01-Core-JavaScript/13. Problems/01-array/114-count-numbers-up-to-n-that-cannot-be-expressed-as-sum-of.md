# count-numbers-up-to-n-that-cannot-be-expressed-as-sum-of-at-least-two-consecutive-positive-integers

```js
// Input: N = 10
// Output: 4
// Explanation: The integers that cannot be expressed as sum of two or more consecutive
// integers are {1, 2, 4, 8}. Therefore, the count of integers is 4.

// Input: N = 100
// Output: 7

// JavaScript program for the above approach

// Function to check if a number is not
// a power of 2 (returns 0 when it is a power of 2)
function isNotPowerOfTwo(candidateNumber) {
  // Returns falsy when candidateNumber is a power of two
  return candidateNumber & (candidateNumber - 1) && candidateNumber;
}

// Function to count numbers that
// cannot be expressed as sum of
// two or more consecutive +ve integers
function countNonConsecutiveSums(upperLimit) {
  // Stores the resultant
  // count of integers
  let powerOfTwoCount = 0;

  // Iterate over the range [1, upperLimit]
  for (let currentNumber = 1; currentNumber <= upperLimit; currentNumber++) {
    // Check if currentNumber is a power of 2
    let nonPowerOfTwoFlag = isNotPowerOfTwo(currentNumber);

    // Increment powerOfTwoCount if currentNumber
    // is a power of 2
    if (!nonPowerOfTwoFlag) {
      powerOfTwoCount++;
    }
  }

  // Print the value of powerOfTwoCount
  document.write(powerOfTwoCount + "\n");
}

// Driver code

let upperLimit = 100;
countNonConsecutiveSums(upperLimit);

// This code is contributed by souravghosh0416.

/****************************** */

// Javascript program for the above approach

// Function to count numbers that
// cannot be expressed as sum of
// two or more consecutive +ve integers
function countNonConsecutiveSumsLogarithmic(upperLimit) {
  // Stores the count
  // of such numbers
  var powerOfTwoCount = parseInt(Math.log(upperLimit) / Math.log(2)) + 1;

  document.write(powerOfTwoCount);
}

// Driver Code
var maxLimit = 100;
countNonConsecutiveSumsLogarithmic(maxLimit);

// This code contributed by shikhasingrajput
```
