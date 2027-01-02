# remove-elements-from-a-javascript-array

```js
// JavaScript code to illustrate pop() function
// to remove array elements

function demonstratePopRemoval() {
  let arrayMethods = ["shift", "splice", "filter", "pop"];

  // Popping the last element from the array
  let removedMethod = arrayMethods.pop();
  console.log("Removed element: " + removedMethod);
  console.log("Remaining elements: " + arrayMethods);
}
demonstratePopRemoval();

/***************************** */

// Declare and initialize an array
let remainingMethods = ["pop", "splice", "filter", "shift"];

console.log("Original array: " + remainingMethods + "<br>");

// Loop run while array length not zero
while (remainingMethods.length) {
  // Remove elements from array
  remainingMethods.pop();
}
console.log("Array Length: " + remainingMethods.length);

/********************************* */

// JavaScript code to illustrate shift() method
// to remove elements from array
function demonstrateShiftRemoval() {
  let shiftDemoMethods = ["shift", "splice", "filter", "pop"];

  // Removing the first element from array
  let removedFirstMethod = shiftDemoMethods.shift();
  console.log("Removed element: " + removedFirstMethod);
  console.log("Remaining elements: " + shiftDemoMethods);
}
demonstrateShiftRemoval();

/*************************************** */
// JavaScript code to illustrate splice() function

function demonstrateSpliceByIndex() {
  let spliceIndexMethods = ["shift", "splice", "filter", "pop"];

  // Removing the specified element from the array
  let removedMethods = spliceIndexMethods.splice(1, 1);
  console.log("Removed element: " + removedMethods);
  console.log("Remaining elements: " + spliceIndexMethods);
}
demonstrateSpliceByIndex();

/****************************************** */
// JavaScript code to illustrate splice() function
function demonstrateSpliceByValue() {
  let spliceValueMethods = ["shift", "splice", "filter", "pop"];

  // Removing the specified element by value from the array
  for (let index = 0; index < spliceValueMethods.length; index++) {
    if (spliceValueMethods[index] === "splice") {
      let removedMatches = spliceValueMethods.splice(index, 1);
      console.log("Removed element: " + removedMatches);
      console.log("Remaining elements: " + spliceValueMethods);
    }
  }
}
demonstrateSpliceByValue();

/**************************************** */
// JavaScript to illustrate filter() method
function isPositiveNumber(candidateNumber) {
  return candidateNumber > 0;
}

function demonstrateFilterRemoval() {
  let positiveNumbers = [101, 98, 12, -1, 848].filter(isPositiveNumber);
  console.log("Positive elements in array: " + positiveNumbers);
}
demonstrateFilterRemoval();

/********************************************** */
// Declare and initialize an array
let deleteDemoWords = ["lowdash", "remove", "delete", "reset"];

// Delete element at index 2
let wasDeleted = delete deleteDemoWords[2];

console.log("Removed: " + wasDeleted);
console.log("Remaining elements: " + deleteDemoWords);

/*********************************** */
// Declare and initialize an array
let clearedWords = ["lodash", "remove", "delete", "reset"];

console.log("Original array: " + clearedWords + "<br>");

// Making the array length to 0
clearedWords.length = 0;
console.log("Empty array: " + clearedWords);

/******************************************* */
let removeMatchingElements = (sourceNumbers, targetValue) => {
  let filteredNumbers = [];

  for (let index = 0; index < sourceNumbers.length; index++) {
    if (sourceNumbers[index] !== targetValue) {
      filteredNumbers.push(sourceNumbers[index]);
    }
  }
  return filteredNumbers;
};

let sampleNumbers = [1, 2, 3, 4, 5];
let valueToRemove = 2;
let remainingNumbers = removeMatchingElements(sampleNumbers, valueToRemove);

console.log("Remaining elements: " + remainingNumbers);
```
