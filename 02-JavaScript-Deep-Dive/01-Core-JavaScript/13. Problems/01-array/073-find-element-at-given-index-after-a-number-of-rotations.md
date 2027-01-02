# find-element-at-given-index-after-a-number-of-rotations

```js
// Input : arr[] : {1, 2, 3, 4, 5}
//         ranges[] = { {0, 2}, {0, 3} }
//         index : 1
// Output : 3
// Explanation : After first given rotation {0, 2}
//                 arr[] = {3, 1, 2, 4, 5}
//               After second rotation {0, 3}
//                 arr[] = {4, 3, 1, 2, 5}
// After all rotations we have element 3 at given
// index 1.

// JavaScript code to rotate an array
// and answer the index query

// Function to compute the element at
// given index
let findElementAfterRotations = (
  numbers,
  rotationRanges,
  rotationCount,
  targetIndex
) => {
  for (
    let rotationIndex = rotationCount - 1;
    rotationIndex >= 0;
    rotationIndex--
  ) {
    // Range[rangeStart...rangeEnd]
    let rangeStart = rotationRanges[rotationIndex][0];
    let rangeEnd = rotationRanges[rotationIndex][1];

    // Rotation will not have any effect
    if (rangeStart <= targetIndex && rangeEnd >= targetIndex) {
      if (targetIndex == rangeStart) targetIndex = rangeEnd;
      else targetIndex--;
    }
  }

  // Returning new element
  return numbers[targetIndex];
};

// Driver Code
let numbers = [1, 2, 3, 4, 5];

// No. of rotations
let rotationCount = 2;

// Ranges according to 0-based indexing
let rotationRanges = [
  [0, 2],
  [0, 3],
];

let targetIndex = 1;

document.write(
  findElementAfterRotations(numbers, rotationRanges, rotationCount, targetIndex)
);
```
