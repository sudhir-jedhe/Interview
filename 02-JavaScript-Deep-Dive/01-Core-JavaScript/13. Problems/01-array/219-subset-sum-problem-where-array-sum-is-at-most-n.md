# subset-sum-problem-where-array-sum-is-at-most-n

```js
// Input: arr[] = {1, 0, 0, 0, 0, 2, 3}, queries[] = {3, 7, 6}
// Output:
// Possible
// Not Possible
// Possible
// Explanation: 3 is spossible. 6 can be obtained by the subset {1, 2, 3}
// 7 is greater than the sum of all array elements.

// Input: arr[] = {0, 1, 2}, queries[] = {1, 2, 3, 0}
// Output:
// Possible
// Possible
// Possible
// Possible
// Explanation: All the sums can be obtained by using the elements.

// JavaScript code to implement the approach

// Function to find if the queries
// are possible or not
function checkSubsetSumQueries(numbers, targetQueries) {
  let totalArraySum = 0;

  // Calculating sum of array
  for (let currentNumber of numbers) {
    totalArraySum += currentNumber;
  }

  // Coordinate compression,
  // make frequency-value pairs
  let numberFrequencies = new Map();
  for (let currentNumber of numbers) {
    if (numberFrequencies.has(currentNumber))
      numberFrequencies.set(
        currentNumber,
        numberFrequencies.get(currentNumber) + 1
      );
    else numberFrequencies.set(currentNumber, 1);
  }

  let uniqueValues = [],
    valueCounts = [];

  // Frequency mapping
  for (let [value, occurrenceCount] of numberFrequencies) {
    uniqueValues.push(value);
    valueCounts.push(occurrenceCount);
  }

  let uniqueCount = uniqueValues.length;
  let subsetCountTable = new Array(uniqueCount + 1)
    .fill(0)
    .map(() => new Array(totalArraySum + 1).fill(0));

  for (let currentSum = 1; currentSum <= totalArraySum; ++currentSum) {
    subsetCountTable[0][currentSum] = -1;
  }

  // Loop to build the subsetCountTable[][]
  for (let valueIndex = 1; valueIndex <= uniqueCount; ++valueIndex) {
    for (let currentSum = 1; currentSum <= totalArraySum; ++currentSum) {
      let currentValue = uniqueValues[valueIndex - 1];
      let maxOccurrences = valueCounts[valueIndex - 1];

      if (subsetCountTable[valueIndex - 1][currentSum] != -1) {
        subsetCountTable[valueIndex][currentSum] = 0;
      } else if (
        currentSum >= currentValue &&
        subsetCountTable[valueIndex][currentSum - currentValue] != -1 &&
        subsetCountTable[valueIndex][currentSum - currentValue] + 1 <=
          maxOccurrences
      ) {
        subsetCountTable[valueIndex][currentSum] =
          subsetCountTable[valueIndex][currentSum - currentValue] + 1;
      } else {
        subsetCountTable[valueIndex][currentSum] = -1;
      }
    }
  }

  // Answer queries
  for (let querySum of targetQueries) {
    if (
      querySum > totalArraySum ||
      subsetCountTable[uniqueCount][querySum] == -1
    ) {
      console.log("Not Possible");
    } else {
      console.log("Possible");
    }
  }
}

// Driver Code

let inputNumbers = [1, 0, 0, 0, 0, 2, 3];
let targetQueries = [3, 7, 6];

// Function call
checkSubsetSumQueries(inputNumbers, targetQueries);

// This code is contributed by shinjanpatra
// Possible
// Not Possible
// Possible
```
