# find-distinct-subset-subsequence-sums-array

```js
// Input  : arr[] = {1, 2, 3}
// Output : 0 1 2 3 4 5 6
// Distinct subsets of given set are
// {}, {1}, {2}, {3}, {1,2}, {2,3},
// {1,3} and {1,2,3}.  Sums of these
// subsets are 0, 1, 2, 3, 3, 5, 4, 6
// After removing duplicates, we get
// 0, 1, 2, 3, 4, 5, 6

// Input : arr[] = {2, 3, 4, 5, 6}
// Output : 0 2 3 4 5 6 7 8 9 10 11 12
//          13 14 15 16 17 18 20

// Input : arr[] = {20, 30, 50}
// Output : 0 20 30 50 70 80 100

// Javascript program to print distinct
// subset sums of a given array.

// currentSum denotes the current sum
// of the subset currentIndex denotes
// the index we have reached in
// the given array
function collectDistinctSubsetSums(numbers, arrayLength, currentSum, currentIndex, distinctSums) {
  if (currentIndex > arrayLength) return;

  if (currentIndex == arrayLength) {
    distinctSums.add(currentSum);
    return;
  }

  collectDistinctSubsetSums(numbers, arrayLength, currentSum + numbers[currentIndex], currentIndex + 1, distinctSums);
  collectDistinctSubsetSums(numbers, arrayLength, currentSum, currentIndex + 1, distinctSums);
}

// This function mainly calls
// recursive function collectDistinctSubsetSums()
// to generate distinct sum subsets.
// And finally prints the generated subsets.
function printDistinctSubsetSums(numbers, arrayLength) {
  let distinctSums = new Set();
  collectDistinctSubsetSums(numbers, arrayLength, 0, 0, distinctSums);
  let sortedSums = [...distinctSums];
  sortedSums.sort(function (firstSum, secondSum) {
    return firstSum - secondSum;
  });
  // Print the result
  for (let [sumIndex, subsetSum] of sortedSums.entries()) document.write(subsetSum + " ");
}

//Driver code
let numbers = [2, 3, 4, 5, 6];
let arrayLength = numbers.length;
printDistinctSubsetSums(numbers, arrayLength);

// This code is contributed by unknown2108
/******************************************** */

// Javascript program to print distinct
// subset sums of a given array.

// Uses Dynamic Programming to find
// distinct subset sums
function printDistinctSubsetSums(numbers, arrayLength) {
  var totalSum = 0;
  for (var elementIndex = 0; elementIndex < arrayLength; elementIndex++) totalSum += numbers[elementIndex];

  // isSumAchievable[rowIndex][targetSum] would be true if numbers[0..rowIndex-1] has
  // a subset with sum equal to targetSum.
  var isSumAchievable = Array.from(Array(arrayLength + 1), () => Array(totalSum + 1).fill(0));

  // There is always a subset with 0 sum
  for (var rowIndex = 0; rowIndex <= arrayLength; rowIndex++) isSumAchievable[rowIndex][0] = true;

  // Fill isSumAchievable[][] in bottom up manner
  for (var rowIndex = 1; rowIndex <= arrayLength; rowIndex++) {
    isSumAchievable[rowIndex][numbers[rowIndex - 1]] = true;
    for (var targetSum = 1; targetSum <= totalSum; targetSum++) {
      // Sums that were achievable
      // without current array element
      if (isSumAchievable[rowIndex - 1][targetSum] == true) {
        isSumAchievable[rowIndex][targetSum] = true;
        isSumAchievable[rowIndex][targetSum + numbers[rowIndex - 1]] = true;
      }
    }
  }

  // Print last row elements
  for (var targetSum = 0; targetSum <= totalSum; targetSum++) if (isSumAchievable[arrayLength][targetSum] == true) document.write(targetSum + " ");
}

// Driver code
var numbers = [2, 3, 4, 5, 6];
var arrayLength = numbers.length;

printDistinctSubsetSums(numbers, arrayLength);

// This code is contributed by importantly

/*************************************** */
// Javascript Program to Demonstrate Bit Optimised Knapsack
// Solution

// Driver Code

// Input Array
var numbers = [2, 3, 4, 5, 6];
var arrayLength = numbers.length;

// Used a variable "reachableSumsBitmask" and initialized that with "1"
// because sum 0 is always possible
// Since binary of "1" is also "1" which means getting
// "1" at 0th index and it means sum=0
var reachableSumsBitmask = 1;

// reachableSumsBitmask transitions as explained in article
for (var elementIndex = 0; elementIndex < arrayLength; ++elementIndex) {
  reachableSumsBitmask |= reachableSumsBitmask << numbers[elementIndex];
}

//Getting that reachableSumsBitmask as binary bits of string
var bitmaskBinaryString = reachableSumsBitmask.toString(2);

// print all the 1s in that binary string, this will be the
// all the unique sums possible
for (var bitIndex = 0; bitIndex <= bitmaskBinaryString.length; bitIndex++) {
  if (bitmaskBinaryString[bitIndex] == "1") {
    console.log(bitIndex + " ");
  }
}
```
