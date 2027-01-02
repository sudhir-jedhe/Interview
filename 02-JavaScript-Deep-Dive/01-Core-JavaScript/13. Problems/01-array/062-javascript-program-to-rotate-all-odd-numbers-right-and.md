# javascript-program-to-rotate-all-odd-numbers-right-and-all-even-numbers-left-in-an-array-of-1-to-n

```js
// Input: A = {1, 2, 3, 4, 5, 6, 7, 8}
// Output: {7, 4, 1, 6, 3, 8, 5, 2}
// Explanation:
// Even element = {2, 4, 6, 8}
// Odd element = {1, 3, 5, 7}
// Left rotate of even number = {4, 6, 8, 2}
// Right rotate of odd number = {7, 1, 3, 5}
// Combining Both odd and even number alternatively.
// Input: A = {1, 2, 3, 4, 5, 6}
// Output: {5, 4, 1, 6, 3, 2}

// Javascript program to implement
// the above approach

// function to left rotate
function rotateEvenPositionsLeft(numbers) {
  let firstEvenPositionValue = numbers[1];
  for (let oddIndex = 3; oddIndex < 6; oddIndex = oddIndex + 2) {
    numbers[oddIndex - 2] = numbers[oddIndex];
  }
  numbers[6 - 1] = firstEvenPositionValue;
}

// function to right rotate
function rotateOddPositionsRight(numbers) {
  let lastOddPositionValue = numbers[6 - 2];
  for (let evenIndex = 6 - 4; evenIndex >= 0; evenIndex = evenIndex - 2) {
    numbers[evenIndex + 2] = numbers[evenIndex];
  }
  numbers[0] = lastOddPositionValue;
}

// Function to rotate the array
function rotateOddRightAndEvenLeft(numbers) {
  rotateEvenPositionsLeft(numbers);
  rotateOddPositionsRight(numbers);
  for (let index = 0; index < 6; index++) {
    document.write(numbers[index] + " ");
  }
}

let numbers = [1, 2, 3, 4, 5, 6];

rotateOddRightAndEvenLeft(numbers);
```
