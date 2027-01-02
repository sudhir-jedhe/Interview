# find-the-missing-number-in-a-given-integer-array-of-1-to-100

```js
// Input: arr[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, /* Missing number */,12, /* ... */, 100];
// Size of an array is 100
// Output: 11
// Explanation: The missing number between 1 to 100 is 11

function findMissingNumber(numbers) {
  const maxNumber = 100;
  const expectedTotalSum = (maxNumber * (maxNumber + 1)) / 2;

  const actualSum = numbers.reduce((runningSum, currentNumber) => runningSum + currentNumber, 0);
  const missingNumber = expectedTotalSum - actualSum;

  return missingNumber;
}

const sequenceWithoutLast = Array.from({ length: 99 }, (_, index) => index + 1);
const missingNumber = findMissingNumber(sequenceWithoutLast);
console.log("Missing number is:", missingNumber);

/************************************************ */

function findMissingNumbers(numbers) {
  const maxNumber = 100;
  const allNumbers = new Set(Array.from({ length: maxNumber }, (_, index) => index + 1));

  for (const currentNumber of numbers) {
    allNumbers.delete(currentNumber);
  }

  // At this point, the 'allNumbers'
  //set contains only the missing number(s).
  const missingNumbers = Array.from(allNumbers);
  return missingNumbers;
}

// Remove 66 value from this array
const numbersWithMissing = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
  42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
  61, 62, 63, 64, 65, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
  81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99,
  100,
];
const missingNumbers = findMissingNumbers(numbersWithMissing);
console.log("Missing number is:", missingNumbers);

/*********************************************** */

function findMissingNumberUsingLookup(numbers) {
  const seenNumbers = {};
  for (const currentNumber of numbers) {
    seenNumbers[currentNumber] = true;
  }
  for (let candidateNumber = 1; candidateNumber <= 100; candidateNumber++) {
    if (!seenNumbers[candidateNumber]) {
      return candidateNumber;
    }
  }
}

const sampleNumbers = [1, 2, 3, 4 /* ... */, , 99, 100];
const missingValue = findMissingNumberUsingLookup(sampleNumbers);
console.log("Missing number:", missingValue);
```
