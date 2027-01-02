# merge-two-sorted-arrays-into-a-single-sorted-array

```js
// Using concat() and slice() method
function mergeSortedArraysUsingConcat(firstSortedArray, secondSortedArray) {
  let mergedSortedArray = [],
    firstArrayIndex = 0,
    secondArrayIndex = 0;
  while (
    firstArrayIndex < firstSortedArray.length &&
    secondArrayIndex < secondSortedArray.length
  ) {
    if (
      compareAscending(
        firstSortedArray[firstArrayIndex],
        secondSortedArray[secondArrayIndex]
      ) > 0
    ) {
      mergedSortedArray.push(secondSortedArray[secondArrayIndex++]);
    } else {
      mergedSortedArray.push(firstSortedArray[firstArrayIndex++]);
    }
  }
  if (secondArrayIndex < secondSortedArray.length) {
    mergedSortedArray = mergedSortedArray.concat(
      secondSortedArray.slice(secondArrayIndex)
    );
  } else {
    mergedSortedArray = mergedSortedArray.concat(
      firstSortedArray.slice(firstArrayIndex)
    );
  }
  return mergedSortedArray;
}
function compareAscending(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}
console.log(mergeSortedArraysUsingConcat([1, 2, 3, 5, 9], [4, 6, 7, 8]));

/********************************************************/

//Using Array.reduce() and shift method method
function mergeSortedArraysUsingReduce(firstSortedArray, secondSortedArray) {
  // Using array.reduce to generate new sorted array
  let mergedSortedArray = firstSortedArray.reduce(
    (accumulatedArray, firstArrayElement) => {
      while (
        secondSortedArray.length &&
        secondSortedArray[0] < firstArrayElement
      ) {
        accumulatedArray.push(secondSortedArray.shift());
      }
      accumulatedArray.push(firstArrayElement);
      return accumulatedArray;
    },
    []
  );

  return mergedSortedArray.concat(secondSortedArray);
}
let firstInputArray = [1, 2, 3, 5, 9];
let secondInputArray = [4, 6, 7, 8];
const mergedOutputArray = mergeSortedArraysUsingReduce(
  firstInputArray,
  secondInputArray
);
console.log(mergedOutputArray);

/***************************************** */

// O(n log n) time & O(n) space
function mergeSortedArraysWithSort(firstArray, secondArray) {
  let combinedArray = [...firstArray, ...secondArray];
  return combinedArray.sort((firstValue, secondValue) => firstValue - secondValue);
}

/******************************************************************* */
// O(n) time & O(n) space
function mergeSortedArraysTwoPointers(firstArray, secondArray) {
  let mergedArray = [];
  let firstIndex = 0;
  let secondIndex = 0;
  let mergedIndex = 0;

  while (mergedIndex < firstArray.length + secondArray.length) {
    let isFirstArrayDepleted = firstIndex >= firstArray.length;
    let isSecondArrayDepleted = secondIndex >= secondArray.length;

    if (
      !isFirstArrayDepleted &&
      (isSecondArrayDepleted || firstArray[firstIndex] < secondArray[secondIndex])
    ) {
      mergedArray[mergedIndex] = firstArray[firstIndex];
      firstIndex++;
    } else {
      mergedArray[mergedIndex] = secondArray[secondIndex];
      secondIndex++;
    }

    mergedIndex++;
  }

  return mergedArray;
}

mergeSortedArraysTwoPointers(firstInputArray, secondInputArray);
// [1, 2, 3, 5, 6, 7, 8, 10, 11, 15, 19, 20]
```
