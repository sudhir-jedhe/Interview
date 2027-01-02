# reverse-an-array-in-groups-of-given-size

```js
/*
Input: arr = [1, 2, 3, 4, 5, 6], k=3
Output: [3, 2, 1, 6, 5, 4]

Input: arr = [1, 2, 3, 4, 5], k=2
Output: [2, 1, 3, 5, 4]
*/

function reverseEndsByGroupSize(numbers, arrayLength, groupSize) {
  let leftStart = 0,
    leftEnd = groupSize - 1;
  let rightStart = arrayLength - groupSize,
    rightEnd = arrayLength - 1;
  while (leftStart < leftEnd) {
    let swappedValue = numbers[leftStart];
    numbers[leftStart] = numbers[leftEnd];
    numbers[leftEnd] = swappedValue;
    leftStart++;
    leftEnd--;
  }
  while (rightStart < rightEnd) {
    let swappedValue = numbers[rightStart];
    numbers[rightStart] = numbers[rightEnd];
    numbers[rightEnd] = swappedValue;
    rightStart++;
    rightEnd--;
  }
  console.log(numbers);
}

let firstSample = [1, 2, 3, 4, 5];
let secondSample = [1, 2, 3, 4, 5, 6, 7, 8, 9];
reverseEndsByGroupSize(firstSample, 5, 3);
reverseEndsByGroupSize(secondSample, 9, 3);

/******************************************************* */
function reverseGroupsWithSkip(numbers, arrayLength, groupSize, skipCount) {
  let groupStartIndex = 0;
  while (groupStartIndex < arrayLength) {
    let leftStart = groupStartIndex;
    let leftEnd = Math.min(groupStartIndex + groupSize - 1, arrayLength - 1);

    while (leftStart < leftEnd) {
      let swappedValue = numbers[leftStart];
      numbers[leftStart] = numbers[leftEnd];
      numbers[leftEnd] = swappedValue;
      leftStart++;
      leftEnd--;
    }
    groupStartIndex += groupSize + skipCount;
  }
  console.log(numbers);
}

let firstSample = [1, 2, 3, 4, 5, 6];
let secondSample = [1, 2, 3, 4, 5, 6, 7, 8];
reverseGroupsWithSkip(firstSample, 6, 2, 2);
reverseGroupsWithSkip(secondSample, 8, 2, 4);

/************************************************ */
/*
Input: arr = [1, 2, 3, 4, 5, 6, 7], k = 1
Output: [ [1], [3, 2], [7, 6, 5, 4] ]

Input:
arr = [1, 2, 3, 4, 5, 6], k = 2
Output: [ [2, 1], [6, 5, 4, 3] ]
*/

function reverseDoublingGroups(numbers, arrayLength, groupSize) {
  let groupStartIndex = 0;
  while (groupStartIndex < arrayLength) {
    let leftStart = groupStartIndex;
    let leftEnd = Math.min(groupStartIndex + groupSize - 1, arrayLength - 1);

    while (leftStart < leftEnd) {
      let swappedValue = numbers[leftStart];
      numbers[leftStart] = numbers[leftEnd];
      numbers[leftEnd] = swappedValue;
      leftStart++;
      leftEnd--;
    }
    groupSize *= 2;
    groupStartIndex += groupSize / 2;
  }
  console.log(numbers);
}

let firstSample = [1, 2, 3, 4, 5, 6];
let secondSample = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
reverseDoublingGroups(firstSample, 6, 2);
reverseDoublingGroups(secondSample, 14, 3);
```
