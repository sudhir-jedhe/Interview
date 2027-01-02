# sort-numeric-array

```js
// Declare and initialize an Array
let studentMarks = [12, 25, 31, 23, 75, 81, 100];

// Print Before sorting array
console.log("Original Array");
console.log(studentMarks);

// Sort elements using compare method
studentMarks.sort(function (firstMark, secondMark) {
  return firstMark - secondMark;
});

console.log("After sorting in Ascending order");

// Print sorted Numeric array
console.log(studentMarks);

/********************************************** */

// Declare and initialize an Array
let descendingMarks = [12, 25, 31, 23, 75, 81, 100];

// Print Before sorting array
console.log("Original Array");
console.log(descendingMarks);

// Sort elements using compare method
descendingMarks.sort(function (firstMark, secondMark) {
  return secondMark - firstMark;
});

console.log("After sorting in Ascending order");

// Print sorted Numeric array
console.log(descendingMarks);

/****************************** */

// Sorting function
function sortNumbersAscending(numbers) {
  let outerIndex = 0,
    innerIndex;
  while (outerIndex < numbers.length) {
    innerIndex = outerIndex + 1;
    while (innerIndex < numbers.length) {
      if (numbers[innerIndex] < numbers[outerIndex]) {
        let swappedValue = numbers[outerIndex];
        numbers[outerIndex] = numbers[innerIndex];
        numbers[innerIndex] = swappedValue;
      }
      innerIndex++;
    }
    outerIndex++;
  }
}

// Original Array
let unsortedNumbers = [1, 15, 10, 45, 27, 100];

// Print Before sorting array
console.log("Original Array");
console.log(unsortedNumbers);

// Function call
sortNumbersAscending(unsortedNumbers);

console.log("Sorted Array");

// Print sorted Numeric array
console.log(unsortedNumbers);
```
