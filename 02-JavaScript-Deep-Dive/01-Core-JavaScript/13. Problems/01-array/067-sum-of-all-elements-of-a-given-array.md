# sum-of-all-elements-of-a-given-array

```js
// Creating array
let recursiveNumbers = [4, 8, 7, 13, 12];

// Function to find the sum of the array using recursion
function calculateArraySum(numbers, currentIndex) {
  if (currentIndex === numbers.length) {
    return 0;
  }
  return numbers[currentIndex] + calculateArraySum(numbers, currentIndex + 1);
}

console.log("Sum is " + calculateArraySum(recursiveNumbers, 0));

/********************************* */

// Creating array
let reducedNumbers = [4, 8, 7, 13, 12];

// Using reduce function to find the sum
let reducedSum = reducedNumbers.reduce(function (accumulatedSum, currentNumber) {
  return accumulatedSum + currentNumber;
}, 0);

// Prints: 44
console.log("Sum using Reduce method: " + reducedSum);

/******************************************* */
// Creating array
let forEachNumbers = [4, 8, 7, 13, 12];

// Creating variable to store the sum
let forEachSum = 0;

// Calculation the sum using forEach
forEachNumbers.forEach((currentNumber) => {
  forEachSum += currentNumber;
});

// Prints: 44
console.log("Sum is " + forEachSum);

/************************************************** */
// Creating array
let loopNumbers = [4, 8, 7, 13, 12];

// Creating variable to store the sum
let loopSum = 0;

// Running the for loop
for (let index = 0; index < loopNumbers.length; index++) {
  loopSum += loopNumbers[index];
}

console.log("Sum is " + loopSum); // Prints: 44
```
