# find-kth-non-repeating-character-in-string

```js
// Input: s = 'geeksforgeeks' , K = 2
// Output: o
// Explanation: In the given string, the 2nd non-repeating character is 'o' because 'f' is the first
// character that appears only once and 'o' is the next character following it.

// Input: 'javascript', K = 4
// Output: c
// Explanation: In the given string, the 4th non-repeating character is 'c' as 'j', 'v', and 's' are the characters
// that appears only once and 'c' is the next character following it.

function findKthNonRepeatingChar(inputText, targetRank) {
  const textLength = inputText.length;
  let nonRepeatingCount = 0,
    kthCharacter = null;

  for (let charIndex = 0; charIndex < textLength; charIndex++) {
    let hasDuplicate = 0;
    for (
      let compareIndex = charIndex + 1;
      compareIndex < textLength;
      compareIndex++
    ) {
      if (inputText[charIndex] == inputText[compareIndex]) {
        hasDuplicate = 1;
        break;
      }
    }

    if (!hasDuplicate) {
      nonRepeatingCount++;
      if (nonRepeatingCount == targetRank) {
        kthCharacter = inputText[charIndex];
        break;
      }
    }
  }
  return kthCharacter;
}

let sampleText = "geeksforgeeks";
let targetRank = 3;

let kthCharacterResult = findKthNonRepeatingChar(sampleText, targetRank);

if (kthCharacterResult == null) {
  console.log(-1);
} else {
  console.log(kthCharacterResult);
}

/********************************* */
function findKthNonRepeatingWithMap(inputText, remainingRank) {
  const textLength = inputText.length;

  // Create a map
  let charFrequency = {};
  let kthCharacter = null;

  // Iterate through the string
  for (let charIndex = 0; charIndex < textLength; charIndex++) {
    let currentChar = inputText[charIndex];
    if (charFrequency[currentChar] == undefined) {
      charFrequency[currentChar] = 1;
    } else {
      charFrequency[currentChar]++;
    }
  }

  // Iterate through the string again
  // and find the Kth non-repeating character
  for (let charIndex = 0; charIndex < textLength; charIndex++) {
    let currentChar = inputText[charIndex];
    if (charFrequency[currentChar] == 1) {
      remainingRank--;
      if (remainingRank == 0) {
        kthCharacter = currentChar;
      }
    }
  }

  return kthCharacter;
}

let sampleText = "geeksforgeeks";
const targetPosition = 3;

// Function call
let kthCharacter = findKthNonRepeatingWithMap(sampleText, targetPosition);
console.log(kthCharacter);
```
