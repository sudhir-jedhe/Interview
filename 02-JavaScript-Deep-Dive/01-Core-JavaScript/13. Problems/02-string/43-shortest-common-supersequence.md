# shortest-common-supersequence

```js
/*
Input:  A = "ABAC",  B = "CAB"
Output: CABAC 

*/

function findShortestCommonSupersequence(firstString, secondString) {
  // If either of the strings is empty,
  // return the other string as the result.
  if (firstString.length === 0) {
    return secondString;
  }
  if (secondString.length === 0) {
    return firstString;
  }

  // Check if the last characters of
  // both strings are the same.
  if (firstString[firstString.length - 1] === secondString[secondString.length - 1]) {
    // If they are, recursively find the SCS
    // without the last characters and
    // append the common character.
    return (
      findShortestCommonSupersequence(firstString.slice(0, -1), secondString.slice(0, -1)) +
      firstString[firstString.length - 1]
    );
  }

  // If the last characters are different,
  // explore both possibilities and choose
  // the shorter one.
  const excludeFirstLastResult = findShortestCommonSupersequence(firstString.slice(0, -1), secondString);
  const excludeSecondLastResult = findShortestCommonSupersequence(firstString, secondString.slice(0, -1));

  // Return the result with the shorter length.
  return excludeFirstLastResult.length < excludeSecondLastResult.length
    ? excludeFirstLastResult + firstString[firstString.length - 1]
    : excludeSecondLastResult + secondString[secondString.length - 1];
}

// Example usage:
const firstSampleString = "ABAC";
const secondSampleString = "CAB";
const shortestCommonSupersequence = findShortestCommonSupersequence(firstSampleString, secondSampleString);
console.log(shortestCommonSupersequence);

/********************************************* */
function findShortestSuperSequence(firstString, secondString) {
  // Determine the lengths of the input strings
  let firstLength = firstString.length;
  let secondLength = secondString.length;

  // Create a dynamic programming table
  // to store subproblem results
  let lcsTable = new Array(firstLength + 1).fill(null).map(() => new Array(secondLength + 1).fill(0));

  // Fill in the DP table to
  // calculate the length of LCS
  for (let firstIndex = 1; firstIndex <= firstLength; firstIndex++) {
    for (let secondIndex = 1; secondIndex <= secondLength; secondIndex++) {
      if (firstString[firstIndex - 1] === secondString[secondIndex - 1]) {
        lcsTable[firstIndex][secondIndex] = 1 + lcsTable[firstIndex - 1][secondIndex - 1];
      } else {
        lcsTable[firstIndex][secondIndex] = Math.max(lcsTable[firstIndex][secondIndex - 1], lcsTable[firstIndex - 1][secondIndex]);
      }
    }
  }

  // Initialize pointers and an empty
  // string for the supersequence
  let firstIndex = firstLength;
  let secondIndex = secondLength;
  let supersequence = "";

  // Reconstruct the supersequence
  while (firstIndex > 0 && secondIndex > 0) {
    if (firstString[firstIndex - 1] === secondString[secondIndex - 1]) {
      supersequence = firstString[firstIndex - 1] + supersequence;
      firstIndex--;
      secondIndex--;
    } else {
      if (lcsTable[firstIndex - 1][secondIndex] > lcsTable[firstIndex][secondIndex - 1]) {
        supersequence = firstString[firstIndex - 1] + supersequence;
        firstIndex--;
      } else {
        supersequence = secondString[secondIndex - 1] + supersequence;
        secondIndex--;
      }
    }
  }

  // Add any remaining characters from both strings
  while (firstIndex > 0) {
    supersequence = firstString[firstIndex - 1] + supersequence;
    firstIndex--;
  }
  while (secondIndex > 0) {
    supersequence = secondString[secondIndex - 1] + supersequence;
    secondIndex--;
  }

  return supersequence;
}

// Example usage:
let firstInputString = "abac";
let secondInputString = "cab";
let shortestSuperSequence = findShortestSuperSequence(firstInputString, secondInputString);
console.log(shortestSuperSequence);
```
