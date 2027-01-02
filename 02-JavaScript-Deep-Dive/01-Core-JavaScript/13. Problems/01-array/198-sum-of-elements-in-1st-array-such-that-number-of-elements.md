# sum-of-elements-in-1st-array-such-that-number-of-elements-less-than-or-equal-to-them-in-2nd-array-is-maximum

```js
/*
Given two unsorted arrays firstArray[] and secondArray[], the task is to find the sum of elements of firstArray[] 
such that the number of elements less than or equal to them in secondArray[] is maximum.

Input: firstArray[] = {1, 2, 3, 4, 7, 9}, secondArray[] = {0, 1, 2, 1, 1, 4} 
Output: 20 

firstArray[index] Count
1 4
2 5
3 5
4 6
7 6
9 6
Count for 4, 7 and 9 is maximum. 
Hence, the resultant sum is 4 + 7 + 9 = 20.
Input:firstArray[] = {5, 10, 2, 6, 1, 8, 6, 12}, secondArray[] = {6, 5, 11, 4, 2, 3, 7} 
Output: 12 
*/

// Javascript implementation of the approach

// Function to return the required sum
function findSumOfMaxCoveredElements(firstArray, firstLength, secondArray, secondLength) {
  let maxValueLimit = 100000;

  // Creating frequency array initially
  // filled with zero
  let cumulativeFrequencies = new Array(maxValueLimit);

  for (let index = 0; index < maxValueLimit; index++) cumulativeFrequencies[index] = 0;

  // Calculate the frequency
  // of elements of secondArray[]
  for (let index = 0; index < secondLength; index++) cumulativeFrequencies[secondArray[index]]++;

  // Running sum of frequency array such
  // that cumulativeFrequencies[value] will give count of
  // elements less than or equal
  // to value in secondArray[]
  for (let valueIndex = 1; valueIndex < maxValueLimit; valueIndex++) cumulativeFrequencies[valueIndex] = cumulativeFrequencies[valueIndex] + cumulativeFrequencies[valueIndex - 1];

  // To store the maximum value of
  // the number of elements in
  // secondArray[] which are smaller
  // than or equal to some
  // element of firstArray[]
  let maximumFrequency = 0;
  for (let index = 0; index < firstLength; index++) {
    maximumFrequency = Math.max(maximumFrequency, cumulativeFrequencies[firstArray[index]]);
  }

  // Calculate the sum of elements from firstArray[]
  // corresponding to maximum frequency
  let sumOfElements = 0;
  for (let index = 0; index < firstLength; index++) {
    if (maximumFrequency == cumulativeFrequencies[firstArray[index]]) sumOfElements += firstArray[index];
  }

  // Return the required sum
  return sumOfElements;
}

// Driver code
let firstArray = [2, 5, 6, 8];
let secondArray = [4, 10];
let firstLength = firstArray.length;
let secondLength = secondArray.length;

document.write(findSumOfMaxCoveredElements(firstArray, firstLength, secondArray, secondLength));

// This code is contributed by mohit kumar 29

/****************************************** */
// JavaScript implementation of the approach
function findLowerBoundIndex(sortedArray, arrayLength, targetValue) {
  for (var index = 0; index < arrayLength; index++) if (sortedArray[index] >= targetValue) return index;
  return arrayLength;
}

// Function to return the required sum
function findSumOfMaxCoveredElements(firstArray, firstLength, secondArray, secondLength) {
  // Variable to store the
  // maximum count of numbers
  // which are smaller than
  // any element
  let maxCoveredCount = -1000000;
  // Variable to store the answer
  let totalSum = 0;
  secondArray.sort();

  for (var index = 0; index < firstLength; index++) {
    // find the index of first element
    // in secondArray which is greater than
    // current element in firstArray
    var coveredCount = findLowerBoundIndex(secondArray, secondLength, firstArray[index] + 1);

    // subtracting 1 to get the count of all smaller
    // elements
    coveredCount = coveredCount - 1;

    // if the count of all such element
    // is highest for this element in firstArray
    // then it will be the answer
    if (coveredCount > maxCoveredCount) {
      maxCoveredCount = coveredCount;
      totalSum = firstArray[index];
    }

    // if count of all such element is
    // equal to highest for this element
    // in firstArray then add this element also in answer
    else if (coveredCount == maxCoveredCount) {
      totalSum += firstArray[index];
    }
  }

  // Return the answer
  return totalSum;
}

// Driver code
let firstArray = [5, 10, 2, 6, 1, 8, 6, 12];
let secondArray = [6, 5, 11, 4, 2, 3, 7];
let firstLength = firstArray.length;
let secondLength = secondArray.length;

console.log(findSumOfMaxCoveredElements(firstArray, firstLength, secondArray, secondLength));

// This code is contributed by phasing17
```
