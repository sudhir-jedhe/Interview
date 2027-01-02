# remove-n-elements-from-the-end-of-a-given-arra

```js
// Define the array
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

console.log("Original Array:", numbers);

// Define the number of elements to remove
let elementsToRemoveCount = 3;

// Using the splice() method to remove from
// the last nth index for elementsToRemoveCount elements
numbers.splice(numbers.length - elementsToRemoveCount, elementsToRemoveCount);

console.log("Modified Array:", numbers);

/****************************** */

// Define the array
let initialNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

console.log("Original Array:", initialNumbers);

// Define the number of elements to remove
let remainingToRemove = 5;

// Loop for the number of elements
// to delete
while (remainingToRemove--)
  // Pop the last element from the
  // end of the array
  initialNumbers.pop();

console.log("Modified Array:", initialNumbers);

/************************************ */
// Define the array
let sourceNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

console.log("Original Array:", sourceNumbers);

// Define the number of elements to remove
let trailingRemoveCount = 5;

// Filter out the trailing elements
let trimmedNumbers = sourceNumbers.filter(
  (_currentElement, currentIndex) =>
    currentIndex + trailingRemoveCount < sourceNumbers.length
);

console.log("Modified Array:", trimmedNumbers);

/**************************************** */
const originalNumbers = [1, 2, 3, 4, 5, 6];

const numbersWithoutLast = originalNumbers.slice(0, -1);
// Original array
console.log(originalNumbers);
// Modified array
console.log(numbersWithoutLast);

/********************************** */
const targetNumbers = [1, 2, 3, 4, 5, 6];

// Remove the last 3 elements from an array
let removeCount = 3;

while (removeCount > 0) {
  removeCount -= 1;
  targetNumbers.pop();
}
console.log(targetNumbers);
```
