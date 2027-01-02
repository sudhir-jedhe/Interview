# find-number-x-whose-sum-digits-equal-n

```js
// Input : N = 21
// Output : X = 15
// Explanation : X + its digit sum
//             = 15 + 1 + 5
//             = 21
// Input  : N = 5
// Output : -1
// Input : N = 100000001
// Output : X = 99999937
//          X = 100000000

// JavaScript program to find candidateNumber such that
// candidateNumber + calculateDigitSum(candidateNumber) = targetSum

// Computing the sum of digits of number
function calculateDigitSum(number) {
  let digitTotal = 0;
  while (number > 0) {
    digitTotal += number % 10;
    number = Math.floor(number / 10);
  }
  return digitTotal;
}

// Checks for 100 numbers on both left
// and right side of the given number to
// find such numbers X such that
// X + calculateDigitSum(X) = targetSum and prints solution.
function findNumbersMatchingDigitSum(targetSum) {
  let matchingNumbers = [];
  let matchCount = 0;

  // Checking for all possibilities
  // of the answer in the given range
  for (let offset = 0; offset <= 100; offset++) {
    // Evaluating the value on the
    // left side of the given number
    let leftCandidateSum =
      Math.abs(targetSum - offset) +
      calculateDigitSum(Math.abs(targetSum - offset));

    // Evaluating the value on the right
    // side of the given number
    let rightCandidateSum =
      targetSum + offset + calculateDigitSum(targetSum + offset);

    // Checking the condition of equality
    // on both sides of the given number targetSum
    // and updating the matchingNumbers array
    if (rightCandidateSum == targetSum)
      matchingNumbers[matchCount++] = targetSum + offset;
    if (leftCandidateSum == targetSum)
      matchingNumbers[matchCount++] = Math.abs(targetSum - offset);
  }

  if (matchCount == 0) document.write(-1);
  else
    for (let printIndex = 0; printIndex < matchCount; printIndex++)
      document.write("X = " + matchingNumbers[printIndex] + "<br/>");
}

// Driver Code
let targetSumBruteForce = 100000001;

findNumbersMatchingDigitSum(targetSumBruteForce);

/****************************************************** */

// Function to calculate the sum of the digits of a number
function getDigitSum(number) {
  let digitTotal = 0;
  while (number > 0) {
    digitTotal += number % 10; // Add the last digit of number to the digitTotal
    number = Math.floor(number / 10); // Remove the last digit of number
  }
  return digitTotal;
}

// Function to check if a candidateNumber has the desired sum targetSum
function matchesTargetDigitSum(candidateNumber, targetSum) {
  return candidateNumber + getDigitSum(candidateNumber) === targetSum; // Return true if candidateNumber + its digit sum equals targetSum
}

// Function to find the smallest number that has the desired sum targetSum
function findNumberWithDigitSumBinarySearch(targetSum) {
  let lowerBound = 1;
  let upperBound = targetSum; // Set the search range to [1, targetSum]
  while (lowerBound <= upperBound) {
    // Perform binary search until the range is empty
    let middleCandidate = Math.floor((lowerBound + upperBound) / 2); // Calculate the midpoint of the range
    if (matchesTargetDigitSum(middleCandidate, targetSum)) {
      // Check if the midpoint has the desired sum
      return middleCandidate; // Return the midpoint if it does
    } else if (middleCandidate + getDigitSum(middleCandidate) < targetSum) {
      // If the midpoint sum is less than targetSum
      lowerBound = middleCandidate + 1; // Search the upper half of the range
    } else {
      // If the midpoint sum is greater than or equal to targetSum
      upperBound = middleCandidate - 1; // Search the lower half of the range
    }
  }
  return -1; // If no number with the desired sum is found, return -1
}

const targetSumBinarySearch = 100000001; // Choose a desired target sum
console.log(findNumberWithDigitSumBinarySearch(targetSumBinarySearch)); // Find the smallest number with that sum and output it
```
