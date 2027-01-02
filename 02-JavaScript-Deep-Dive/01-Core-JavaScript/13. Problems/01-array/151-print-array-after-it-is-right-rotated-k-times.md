# print-array-after-it-is-right-rotated-k-times

```js
/*
Input: Array[] = {1, 3, 5, 7, 9}, K = 2.
Output: 7 9 1 3 5
Explanation:
After 1st rotation - {9, 1, 3, 5, 7}
After 2nd rotation - {7, 9, 1, 3, 5}
Input: Array[] = {1, 2, 3, 4, 5}, K = 4.
Output: 2 3 4 5 1
*/
// Javascript implementation of right rotation
// of an array K number of times

// Function to right-rotate array
function printRightRotatedArray(numbers, arrayLength, rotationCount) {
  // If rotation is greater
  // than size of array
  rotationCount = rotationCount % arrayLength;

  for (let index = 0; index < arrayLength; index++) {
    if (index < rotationCount) {
      // Printing rightmost
      // rotationCount elements
      document.write(numbers[arrayLength + index - rotationCount] + " ");
    } else {
      // Prints array after
      // 'rotationCount' elements
      document.write(numbers[index - rotationCount] + " ");
    }
  }
  document.write("<br>");
}

// Driver code
let inputNumbers = [1, 2, 3, 4, 5];
let inputLength = inputNumbers.length;
let rotationSteps = 2;

printRightRotatedArray(inputNumbers, inputLength, rotationSteps);

// This code is contributed by gfgking.

/*********************** */
// Javascript program to rotate right an array by K times
let values = [1, 3, 5, 7, 9, 11];
let valuesLength = values.length;
let rotations = 3; // No. of rotations
rotations = rotations % valuesLength;
let leftIndex, rightIndex;

// Reverse last rotations numbers
for (
  leftIndex = valuesLength - rotations, rightIndex = valuesLength - 1;
  leftIndex < rightIndex;
  leftIndex++, rightIndex--
) {
  let swappedValue = values[leftIndex];
  values[leftIndex] = values[rightIndex];
  values[rightIndex] = swappedValue;
}

// Reverse the first valuesLength - rotations terms
for (
  leftIndex = 0, rightIndex = valuesLength - rotations - 1;
  leftIndex < rightIndex;
  leftIndex++, rightIndex--
) {
  let swappedValue = values[leftIndex];
  values[leftIndex] = values[rightIndex];
  values[rightIndex] = swappedValue;
}
// Reverse the entire array
for (
  leftIndex = 0, rightIndex = valuesLength - 1;
  leftIndex < rightIndex;
  leftIndex++, rightIndex--
) {
  let swappedValue = values[leftIndex];
  values[leftIndex] = values[rightIndex];
  values[rightIndex] = swappedValue;
}

// Print the rotated array
for (let index = 0; index < valuesLength; index++) {
  console.log(values[index] + " ");
}

// This code is contributed by Aman Kumar


/*********************************************************** */
function rotateArray(numbers, arrayLength, rotationCount):
   // Reduce the number of rotations
   rotationCount = rotationCount % arrayLength

   // Reverse the first part of the array
   reverse(numbers, numbers + arrayLength – rotationCount)

   // Reverse the second part of the array
   reverse(numbers + arrayLength – rotationCount, numbers + arrayLength)

   // Reverse the entire array
   reverse(numbers, numbers + arrayLength)

// Driver code
numbers = {1, 3, 5, 7, 9}
arrayLength = size(numbers)
rotationCount = 2

rotateArray(numbers, arrayLength, rotationCount)

for index = 0 to arrayLength-1:
   console.log(numbers[index])

// This  is contributed by  Vaibhav Saroj
```
