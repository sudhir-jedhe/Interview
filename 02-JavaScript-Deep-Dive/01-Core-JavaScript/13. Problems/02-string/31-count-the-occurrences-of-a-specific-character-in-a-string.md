# count-the-occurrences-of-a-specific-character-in-a-string

```js
/*
Input : S = “geeksforgeeks” and c = ‘e’
Output : 4
Explanation: ‘e’ appears four times in str.

Input : S = “abccdefgaa” and c = ‘a’
Output : 3
Explanation: ‘a’ appears three times in str.

*/

function countCharacterOccurrences(inputText, targetChar) {
  let occurrenceCount = 0;
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (inputText[charIndex] === targetChar) {
      occurrenceCount++;
    }
  }
  return occurrenceCount;
}

const text = "Hello Geeks!";
const charToCount = "l";

console.log(countCharacterOccurrences(text, charToCount));

/***************************************** */
function countCharacterOccurrences(inputText, targetChar) {
  const characters = inputText.split("");
  const occurrenceCount = characters.filter(
    (currentChar) => currentChar === targetChar
  ).length;
  return occurrenceCount;
}

const text = "Hello Geeks!";
const charToCount = "e";

console.log(countCharacterOccurrences(text, charToCount));

/***************************** */
function countCharacterOccurrences(inputText, targetChar) {
  const regexPattern = new RegExp(targetChar, "g");
  const frequencyMatches = inputText.match(regexPattern);
  const occurrenceCount = frequencyMatches ? frequencyMatches.length : 0;
  return occurrenceCount;
}

const text = "Hello Geeks!";
const charToCount = "H";

console.log(countCharacterOccurrences(text, charToCount));
```
