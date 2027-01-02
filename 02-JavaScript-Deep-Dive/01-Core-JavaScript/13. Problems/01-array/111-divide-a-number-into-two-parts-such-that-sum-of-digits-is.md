# divide-a-number-into-two-parts-such-that-sum-of-digits-is-maximum

```js
// Input: N = 35
// Output: 17
// 35 = 9 + 26
// SumOfDigits(26) = 8, SumOfDigits(9) = 9
// So, 17 is the answer.
// Input: N = 7
// Output: 7

// JavaScript implementation of above approach

// Returns sum of digits of number
function calculateDigitSum(number) {
  let digitSum = 0;
  while (number) {
    digitSum += number % 10;
    number = Math.floor(number / 10);
  }
  return digitSum;
}

// Function to find the sum of digits
// of two parts
function findMaxTwoPartDigitSum(targetNumber) {
  // To store answer
  let maxDigitSum = Number.MIN_VALUE;

  for (let firstPart = 0; firstPart <= targetNumber; firstPart++) {
    // Find sum of Digits of both
    // first number and second number
    let combinedDigitSum =
      calculateDigitSum(firstPart) +
      calculateDigitSum(targetNumber - firstPart);

    // Update maxDigitSum with maximum
    // sum of digits
    maxDigitSum = Math.max(maxDigitSum, combinedDigitSum);
  }
  return maxDigitSum;
}

// Driver Code
let inputNumber = 35;
console.log(findMaxTwoPartDigitSum(inputNumber));

/******************
 *
 */

// JavaScript implementation of above approach

// Returns sum of digits of number
function getDigitSum(number) {
  let digitSum = 0;
  while (number) {
    digitSum += number % 10;
    number = Math.floor(number / 10);
  }
  return digitSum;
}

// Returns closest number to upperBound
// in terms of 9's.
function findLargestAllNinesNumber(upperBound) {
  let allNinesNumber = 0;

  while (allNinesNumber * 10 + 9 <= upperBound)
    allNinesNumber = allNinesNumber * 10 + 9;

  return allNinesNumber;
}

function findMaxSplitDigitSum(targetNumber) {
  let firstPart = findLargestAllNinesNumber(targetNumber);
  return getDigitSum(firstPart) + getDigitSum(targetNumber - firstPart);
}

// Driver code
let targetValue = 35;

document.write(findMaxSplitDigitSum(targetValue));

// This code is contributed by Surbhi Tyagi.
```
