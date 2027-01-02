# Find Next Smaller Element

```js
/*
Input: numbers=[ 11, 13, 21, 3 ]
Output: 3 3 3 -1
Explanation:
For the rightmost element (3), the next smaller is always -1 since there are no elements to its right.
Element: 3 =>  -1
Now, let's find the ISE for each element:
Element: 11: The next smaller element to its right is 3.
Element: 13: The next smaller element to its right is 3.
Element: 21: The next smaller element to its right is 3.
Element: 3:  The rightmost element, so ISE is -1.

*/

function findNextSmallerElementsNested(numbers, arrayLength) {
  let nextSmallerValues = new Array(arrayLength).fill(-1);

  for (let currentIndex = 0; currentIndex < arrayLength; currentIndex++) {
    for (
      let searchIndex = currentIndex + 1;
      searchIndex < arrayLength;
      searchIndex++
    ) {
      if (
        numbers[searchIndex] < numbers[currentIndex] &&
        (nextSmallerValues[currentIndex] === -1 ||
          numbers[searchIndex] > numbers[nextSmallerValues[currentIndex]])
      ) {
        nextSmallerValues[currentIndex] = searchIndex;
      }
    }
  }
  for (let currentIndex = 0; currentIndex < arrayLength; currentIndex++) {
    if (nextSmallerValues[currentIndex] !== -1) {
      nextSmallerValues[currentIndex] =
        numbers[nextSmallerValues[currentIndex]];
    }
  }
  nextSmallerValues[arrayLength - 1] = -1;
  return nextSmallerValues;
}
let nestedFirstSample = [11, 13, 21, 3];
let nestedSecondSample = [1, 2, 3, 4];
console.log(
  findNextSmallerElementsNested(
    nestedFirstSample,
    nestedFirstSample.length
  ).join(" ")
);
console.log(
  findNextSmallerElementsNested(
    nestedSecondSample,
    nestedSecondSample.length
  ).join(" ")
);

/************************************************************************** */
function findNextSmallerElementsWithStack(numbers) {
  let arrayLength = numbers.length;
  let nextSmallerElements = new Array(arrayLength);
  let pendingEntriesStack = [];
  for (let index = 0; index < arrayLength; index++) {
    while (
      pendingEntriesStack.length > 0 &&
      pendingEntriesStack[pendingEntriesStack.length - 1].value > numbers[index]
    ) {
      let poppedEntry = pendingEntriesStack.pop();
      nextSmallerElements[poppedEntry.index] = numbers[index];
    }
    pendingEntriesStack.push({ index: index, value: numbers[index] });
  }
  while (pendingEntriesStack.length > 0) {
    let poppedEntry = pendingEntriesStack.pop();
    nextSmallerElements[poppedEntry.index] = -1;
  }

  return nextSmallerElements;
}
let stackFirstSample = [11, 13, 21, 3];
let stackSecondSample = [1, 2, 3, 4];
console.log(findNextSmallerElementsWithStack(stackFirstSample).join(" "));
console.log(findNextSmallerElementsWithStack(stackSecondSample).join(" "));

/***************************************************** */
function findNextSmallerElementsRightToLeft(numbers) {
  let arrayLength = numbers.length;
  let nextSmallerIndices = new Array(arrayLength).fill(-1);

  for (let currentIndex = arrayLength - 2; currentIndex >= 0; currentIndex--) {
    let candidateIndex = currentIndex + 1;
    while (
      candidateIndex !== -1 &&
      numbers[currentIndex] < numbers[candidateIndex]
    ) {
      candidateIndex = nextSmallerIndices[candidateIndex];
    }
    nextSmallerIndices[currentIndex] = candidateIndex;
  }

  return nextSmallerIndices.join(" ");
}

let jumpFirstSample = [11, 13, 21, 3];
let jumpSecondSample = [1, 2, 3, 4];

console.log(findNextSmallerElementsRightToLeft(jumpFirstSample));
console.log(findNextSmallerElementsRightToLeft(jumpSecondSample));

/******************************************************* */

function findNextSmallerElementsFunctional(numbers) {
  // let arrayLength = numbers.length;
  let nextSmallerElements = [];

  numbers.forEach((currentNumber, currentIndex) => {
    let smallerElement = numbers
      .slice(currentIndex + 1)
      .find((candidateNumber) => candidateNumber < currentNumber);
    nextSmallerElements.push(smallerElement || -1);
  });

  return nextSmallerElements.join(" ");
}

let functionalFirstSample = [11, 13, 21, 3];
let functionalSecondSample = [1, 2, 3, 4];

console.log(findNextSmallerElementsFunctional(functionalFirstSample));
console.log(findNextSmallerElementsFunctional(functionalSecondSample));
```
