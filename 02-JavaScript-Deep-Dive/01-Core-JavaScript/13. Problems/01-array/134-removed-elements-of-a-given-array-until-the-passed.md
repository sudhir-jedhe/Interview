# removed-elements-of-a-given-array-until-the-passed-function-returns-true

```js
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let removedNumbers = [];
for (let index = 0; index < numbers.length; index++) {
  if (numbers[index] < 6) {
    removedNumbers.push(numbers.shift());
  } else {
    break;
  }
}
console.log(removedNumbers);

/******************************************************************** */
let numbers = [1, 2, 2, 3, 4, 5, 6, 6, 7, 8, 8, 8];

// Removing elements less than 5 and returning them

let threshold = 5;

// function which slices the array taking threshold as parameter
let getRemovedElements = function (numbers, threshold) {
  let index;
  for (index = 0; index < numbers.length; index++) {
    // If the number value is greater or equal than threshold
    if (numbers[index] >= threshold) {
      // It takes the array from 0th
      // index to index, excluding it
      return numbers.slice(0, index);
    }
  }

  return numbers.slice(index);
};
let removedElements = getRemovedElements(numbers, threshold);
console.log("The removed elements: " + removedElements);
/********************************************************** */

let numbers = [1, 2, 2, 3, 4, 5, 6, 6, 7, 8, 8, 8];

// Removing elements less than 5 and returning them
let threshold = 5;

let getRemovedElements = function (numbers, threshold) {
  let index, stopIndex;
  let removedElements = [];
  for (index = 0; index < numbers.length; index++) {
    if (numbers[index] < threshold) {
      // Push() method is used to
      // values into the removedElements[].
      removedElements.push(numbers[index]);
    } else {
      stopIndex = index;
      break;
    }
  }
  return removedElements;

  return numbers.slice(index);
};
let removedElements = getRemovedElements(numbers, threshold);
console.log("The removed elements are: " + removedElements);

/********************************************************** */
let numbers = [1, 2, 2, 3, 4, 5, 6, 6, 7, 8, 8, 8];
let threshold = 5;
function isBelowThreshold(element) {
  return element < threshold;
}
let removedElements = numbers.filter(isBelowThreshold);
console.log("The removed elements are: " + removedElements);
```
