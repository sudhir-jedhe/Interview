# array-after-it-is-right-rotated-k-times

```js
// Input: Array[] = {1, 3, 5, 7, 9}, K = 2.
// Output: 7 9 1 3 5
// Explanation:
// After 1st rotation - {9, 1, 3, 5, 7}
// After 2nd rotation - {7, 9, 1, 3, 5}

// Input: Array[] = {1, 2, 3, 4, 5}, K = 4.
// Output: 2 3 4 5 1

// Javascript implementation of right rotation
// of an array K number of times

// Function to rightRotate array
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
let arrayLength = inputNumbers.length;
let rotationCount = 2;

printRightRotatedArray(inputNumbers, arrayLength, rotationCount);

// This code is contributed by gfgking.
```
