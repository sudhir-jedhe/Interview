# find-the-correct-position-to-insert-an-element-in-the-array

```js
Input: [1, 3, 5, 6];
(5)[(1, 3, 5, 6)];
(2)[(1, 3, 5, 6)];
(7)[(1, 3, 5, 6)];
0;

Output: 2; //5 is present at index 2 in [1, 3, 5, 6]
1; //2 can be inserted after 1 and before 3 at position 1 in [1, 3, 5, 6]
4; //7 can be inserted after 6 at position 4
0; //0 can be inserted before 1 at position 0

let findInsertPositionLinear = (sortedNumbers, targetValue) => {
  // Keep track of the element position
  let insertIndex = 0;
  let positionFound = false;

  // Check if element is already present
  for (let index = 0; index < sortedNumbers.length; index++) {
    // If element is found then return its position
    if (targetValue === sortedNumbers[index]) {
      insertIndex = index;
      positionFound = true;
      break;
    }
  }

  // If an element is not found then find the position where it can be inserted
  if (!positionFound) {
    for (let index = 0; index < sortedNumbers.length; index++) {
      // If the target element is less than the element in the array then add it before
      if (targetValue < sortedNumbers[index]) {
        insertIndex = index;
        positionFound = true;
        break;
      }
    }
  }

  // If position is found then return it else return the position after the last element in the array
  return positionFound ? insertIndex : sortedNumbers.length;
};

Input: console.log(findInsertPositionLinear([1, 3, 5, 6], 5));
console.log(findInsertPositionLinear([1, 3, 5, 6], 2));
console.log(findInsertPositionLinear([1, 3, 5, 6], 7));
console.log(findInsertPositionLinear([1, 3, 5, 6], 0));

Output: 2;
1;
4;
0;



var findInsertPositionBinary = function (sortedNumbers, targetValue) {
  let leftPointer = 0;
  let rightPointer = sortedNumbers.length;
  while (leftPointer < rightPointer) {
      const middleIndex = (leftPointer + rightPointer) >> 1;
      if (sortedNumbers[middleIndex] >= targetValue) {
          rightPointer = middleIndex;
      } else {
          leftPointer = middleIndex + 1;
      }
  }
  return leftPointer;
};
```
