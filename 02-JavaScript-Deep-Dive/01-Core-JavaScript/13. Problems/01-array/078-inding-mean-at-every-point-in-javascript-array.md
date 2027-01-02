# inding-mean-at-every-point-in-javascript-array

```js
/*
Input: numbers = [1, 2, 3, 4, 5]
Output: 
Mean at position 1: 1
Mean at position 2: 1.5
Mean at position 3: 2
Mean at position 4: 2.5
Mean at position 5: 3
Explanation: 
Cumulative Sum: 1,  Mean: 1/1 = 1
Cumulative Sum: 1 + 2 = 3, Mean: 3/2 = 1.5
Cumulative Sum: 1 + 2 + 3 = 6, Mean: 6/3 = 2
Cumulative Sum: 1 + 2 + 3 + 4 = 10, Mean: 10/4 = 2.5
Cumulative Sum: 1 + 2 + 3 + 4 + 5 = 15, Mean: 15/5 = 3

*/

const numbers = [1, 2, 3, 4, 5];
let runningSum = 0;
for (let index = 0; index < numbers.length; index++) {
  runningSum += numbers[index];
  const currentMean = runningSum / (index + 1);
  console.log(`Mean at position ${index + 1}: ${currentMean}`);
}

/***************************************** */

const descendingNumbers = [5, 4, 3, 2, 1];
let cumulativeSum = 0;
const runningMeans = descendingNumbers.map((currentValue, index) => {
  cumulativeSum += currentValue;
  const currentMean = cumulativeSum / (index + 1);
  console.log(`Mean at position ${index + 1}: ${currentMean}`);
  return currentMean;
});

/********************************************* */
const inputNumbers = [1, 2, 3, 4, 5];
const meanHistory = inputNumbers.reduce(
  (accumulator, currentValue, index) => {
    const updatedSum = accumulator.runningSum + currentValue;
    const currentMean = updatedSum / (index + 1);
    accumulator.means.push(currentMean);
    console.log(`Mean at position ${index + 1}: ${currentMean}`);
    return { runningSum: updatedSum, means: accumulator.means };
  },
  { runningSum: 0, means: [] }
);
```
