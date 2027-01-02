# n-largest-elements-from-array-

```js
// Input: numbers = [1, 2, 3, 4, 5, 6], targetCount = 3;
// Output: 4, 5, 6
// Explanation: Here we will see the 3 largest elements in the given array are 4, 5, 6.

// Input: numbers = [5, 76, 32, 98, 52, 57] targetCount = 2;
// Output: 98 , 76
let topThreeLargest = new Array();
let numbers = new Array(93, 17, 56, 91, 98, 33, 9, 38, 55, 78, 29, 81, 60);

function findTopThreeLargest() {
  topThreeLargest[0] = 0;
  topThreeLargest[1] = 0;
  topThreeLargest[2] = 0;

  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] > topThreeLargest[0]) {
      topThreeLargest[0] = numbers[index];
    }
  }

  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] > topThreeLargest[1] && numbers[index] < topThreeLargest[0]) {
      topThreeLargest[1] = numbers[index];
    }
  }

  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] > topThreeLargest[2] && numbers[index] < topThreeLargest[1]) {
      topThreeLargest[2] = numbers[index];
    }
  }

  console.log(topThreeLargest[0]);
  console.log(topThreeLargest[1]);
  console.log(topThreeLargest[2]);
}

findTopThreeLargest();

/***************************************************************** */
let largestBuffer = new Array();
let sampleNumbers = new Array(93, 17, 56, 91, 98, 33, 9, 38, 55, 78, 29, 81, 60);

logTopThreeLargest();

function logTopThreeLargest() {
  sampleNumbers.sort((firstNumber, secondNumber) =>
    firstNumber < secondNumber ? 1 : firstNumber > secondNumber ? -1 : 0
  );

  console.log(sampleNumbers[0]);
  console.log(sampleNumbers[1]);
  console.log(sampleNumbers[2]);

  console.log(sampleNumbers.slice(0, 3));
}
```
