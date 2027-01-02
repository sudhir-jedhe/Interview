# sum-of-subsets-of-all-the-subsets-of-an-array-on

```js
// Input: arr[] = {1, 1}
// Output: 6
// All possible subsets:
// a) {} : 0
// All the possible subsets of this subset
// will be {}, Sum = 0
// b) {1} : 1
// All the possible subsets of this subset
// will be {} and {1}, Sum = 0 + 1 = 1
// c) {1} : 1
// All the possible subsets of this subset
// will be {} and {1}, Sum = 0 + 1 = 1
// d) {1, 1} : 4
// All the possible subsets of this subset
// will be {}, {1}, {1} and {1, 1}, Sum = 0 + 1 + 1 + 2 = 4
// Thus, ans = 0 + 1 + 1 + 4 = 6
// Input: arr[] = {1, 4, 2, 12}
// Output: 513

// JavaScript implementation of the approach

// To store factorial values
let factorials = new Array(10);

// Function to return nCr
function calculateCombination(totalItems, chosenItems) {
  return (
    factorials[totalItems] /
    factorials[chosenItems] /
    factorials[totalItems - chosenItems]
  );
}

// Function to return the required sum
function findSumOfAllSubsetSums(numbers, arrayLength) {
  // Initialising factorial
  factorials[0] = 1;
  for (let index = 1; index < arrayLength; index++)
    factorials[index] = index * factorials[index - 1];

  // Multiplier
  let elementMultiplier = 0;

  // Finding the value of multiplier
  // according to the formula
  for (let index = 0; index <= arrayLength - 1; index++)
    elementMultiplier +=
      Math.pow(2, index) * calculateCombination(arrayLength - 1, index);

  // To store the final answer
  let totalSum = 0;

  // Calculate the final answer
  for (let index = 0; index < arrayLength; index++)
    totalSum += elementMultiplier * numbers[index];

  return totalSum;
}

// Driver code

let numbers = [1, 1];
let arrayLength = numbers.length;

document.write(findSumOfAllSubsetSums(numbers, arrayLength));

// This code is contributed by Mayank Tyagi
```
