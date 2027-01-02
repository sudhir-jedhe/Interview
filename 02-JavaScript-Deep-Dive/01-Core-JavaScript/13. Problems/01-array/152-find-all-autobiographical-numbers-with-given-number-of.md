# find-all-autobiographical-numbers-with-given-number-of-digits

```js
// Given N as the number of digits, the task is to find all the Autobiographical Numbers whose length is equal to N.

// An autobiographical number is a number such that the first digit of it counts how many zeroes are there in it,
// the second digit counts how many ones are there and so on.
// For example, 1210 has 1 zero, 2 ones, 1 two and 0 threes.

// Input: N = 4
// Output: 1210, 2020

// Input: N = 5
// Output: 21200

// JavaScript implementation to find
// Autobiographical numbers with length N

// Function to return if the
// number is autobiographical or not
function isAutobiographicalNumber(candidateNumber) {
  // Converting the integer
  // number to string
  let numberString = candidateNumber.toString();

  for (let digitPosition = 0; digitPosition < numberString.length; digitPosition++) {
    // Extracting each character
    // from each position one by one
    // and converting into an integer
    let expectedCount = parseInt(numberString[digitPosition]);

    // Initialize count as 0
    let actualCount = 0;

    for (let scanIndex = 0; scanIndex < numberString.length; scanIndex++) {
      let currentDigit = parseInt(numberString[scanIndex]);

      // Check if it is equal to the
      // digitPosition; if true then
      // increment the count
      if (currentDigit == digitPosition) {
        // It is an
        // Autobiographical
        // number
        actualCount += 1;
      }
    }

    // Return false if the count and
    // the expected count are not equal
    if (actualCount != expectedCount) {
      return false;
    }
  }

  return true;
}

// Function to print autobiographical number
// with given number of digits
function findAutobiographicalNumbers(digitCount) {
  // Left boundary of interval
  let lowerBound = parseInt(Math.pow(10, digitCount - 1));

  // Right boundary of interval
  let upperBound = parseInt(Math.pow(10, digitCount) - 1);

  let foundFlag = 0;

  for (let candidate = lowerBound; candidate < upperBound + 1; candidate++) {
    if (isAutobiographicalNumber(candidate)) {
      foundFlag = 1;
      document.write(candidate, ", ");
    }
  }

  // foundFlag = 0 implies that there
  // is no autobiographical number
  if (foundFlag == 0)
    document.write(
      "There is no Autobiographical Number with " + digitCount + " digits",
      "</br>"
    );
}

// Driver Code

let digitCount = 0;
findAutobiographicalNumbers(digitCount);

digitCount = 4;
findAutobiographicalNumbers(digitCount);

// This code is contributed by shinjanpatra
```
