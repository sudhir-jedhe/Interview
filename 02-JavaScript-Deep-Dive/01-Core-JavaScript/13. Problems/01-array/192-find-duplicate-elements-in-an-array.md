# Find Duplicate Elements in an Array

```js
let findDuplicatesNestedLoop = (numbers) => {
  let duplicateNumbers = [];
  for (let outerIndex in numbers) {
    for (let innerIndex in numbers) {
      if (outerIndex === innerIndex) {
        continue;
      } else {
        if (numbers[outerIndex] === numbers[innerIndex]) {
          duplicateNumbers.push(numbers[outerIndex]);
        }
      }
    }
  }
  return [...new Set(duplicateNumbers)];
};
let nestedLoopSample = [1, 1, 2, 2, 3, 3, 4, 5, 6, 1];
console.log(findDuplicatesNestedLoop(nestedLoopSample));

/****************************************************** */

let findDuplicatesBySorting = (numbers) => {
  numbers = numbers.sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber
  );
  let duplicateNumbers = [];
  for (let currentIndex in numbers) {
    if (numbers[currentIndex] === numbers[currentIndex - 1]) {
      duplicateNumbers.push(numbers[currentIndex]);
    }
  }
  return [...new Set(duplicateNumbers)];
};
let sortingSample = [1, 1, 2, 2, 3, 3, 4, 5, 6, 1];
console.log(findDuplicatesBySorting(sortingSample));

/********************************** */

const findDuplicatesWithFilter = (numbers) => {
  const duplicateNumbers = numbers.filter(
    (currentNumber, currentIndex) =>
      numbers.indexOf(currentNumber) !== currentIndex
  );
  return Array.from(new Set(duplicateNumbers));
};
const filterSample = [1, 1, 2, 2, 3, 3, 4, 5, 6, 1];
console.log(findDuplicatesWithFilter(filterSample));

/************************************************** */
let findDuplicatesWithIndexCheck = (numbers) => {
  let duplicateNumbers = [];
  for (let currentNumber of numbers) {
    if (numbers.indexOf(currentNumber) !== numbers.lastIndexOf(currentNumber)) {
      duplicateNumbers.push(currentNumber);
    }
  }
  return [...new Set(duplicateNumbers)];
};
let indexCheckSample = [1, 1, 2, 2, 3, 3, 4, 5, 6, 1];
console.log(findDuplicatesWithIndexCheck(indexCheckSample));

/************************************************* */
let findDuplicatesWithSet = (numbers) => {
  let seenNumbers = new Set();
  let duplicateNumbers = [];
  for (let index = 0; index < numbers.length; index++) {
    if (seenNumbers.has(numbers[index])) {
      duplicateNumbers.push(numbers[index]);
    }
    seenNumbers.add(numbers[index]);
  }
  return Array.from(new Set(duplicateNumbers));
};
let setSample = [1, 1, 2, 2, 3, 3, 4, 5, 6, 1];
console.log(findDuplicatesWithSet(setSample));

/************************************************** */
let findDuplicatesWithReduce = (numbers) => {
  numbers = numbers.sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber
  );
  return numbers.reduce(
    (duplicateNumbers, currentNumber, currentIndex) => {
      if (numbers[currentIndex] === numbers[currentIndex - 1]) {
        duplicateNumbers.push(currentNumber);
      }
      return Array.from(new Set(duplicateNumbers));
    },
    []
  );
};
let reduceSample = [1, 1, 2, 2, 3, 3, 4, 5, 6, 1];
console.log(findDuplicatesWithReduce(reduceSample));

/**************************************** */
let forEachSample = [1, 2, 3, 4, 5, 2, 6, 3, 7, 8, 8];
let duplicateValues = [];

forEachSample.forEach(function (currentNumber, currentIndex, sourceNumbers) {
  if (
    sourceNumbers.indexOf(currentNumber, currentIndex + 1) !== -1 &&
    duplicateValues.indexOf(currentNumber) === -1
  ) {
    duplicateValues.push(currentNumber);
  }
});

console.log("Duplicate values:", duplicateValues);
```
