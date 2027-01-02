# find-minimum-rotations-required-to-get-the-same-string

```js
// Input: inputString = "geeks"
// Output: 5
// Explanation:
// rotationCount=1 : substring ="eekgeeks"
// rotationCount=2 : substring ="ekgeeks"
// rotationCount=3 : substring ="kgeeks"
// rotationCount=4 : substring ="kgee"
// rotationCount=5 : substring ="geeks"
// Example 2:

// Input: inputString = "abc"
// Output: 3

function findMinRotations(inputString) {
  let doubledString = inputString + inputString;
  let stringLength = inputString.length;

  for (let rotationCount = 1; rotationCount <= stringLength; rotationCount++) {
    // Use rotationCount + stringLength to get the correct substring
    let rotatedSubstring = doubledString.substring(
      rotationCount,
      rotationCount + stringLength
    );
    if (inputString === rotatedSubstring) {
      return rotationCount;
    }
  }
  return stringLength;
}

let firstInput = "geeks";
console.log(
  "Minimum Number of Rotations Required are:",
  findMinRotations(firstInput)
);

let secondInput = "zzzz";
console.log(
  "Minimum Number of Rotations Required are:",
  findMinRotations(secondInput)
);

/********************************************* */
function getMinRotationsBySplit(inputString) {
  let minimumRotations = 0;
  let stringLength = inputString.length;

  for (let rotationIndex = 1; rotationIndex < stringLength; rotationIndex++) {
    if (
      inputString.substring(rotationIndex) +
        inputString.substring(0, rotationIndex) ===
      inputString
    ) {
      minimumRotations = rotationIndex;
      break;
    }
  }

  if (minimumRotations === 0) return stringLength;

  return minimumRotations;
}

let mixedCaseInput = "Geeks";
console.log(
  "Minimum Number of Rotations Required are:",
  getMinRotationsBySplit(mixedCaseInput)
);

let repeatedCharInput = "aaa";
console.log(
  "Minimum Number of Rotations Required are:",
  getMinRotationsBySplit(repeatedCharInput)
);
```
