# number-of-vowels-in-a-string

```js
// Input:GeeksForGeeks
// Output:  5

// Input: Hello Geeks
// Output:  4

function countVowels(inputString) {
  let vowelCharacters = "aAeEiIoOuU";
  let vowelCount = 0;
  for (let charIndex = 0; charIndex < inputString.length; charIndex++) {
    if (vowelCharacters.indexOf(inputString[charIndex]) !== -1) {
      vowelCount += 1;
    }
  }
  return vowelCount;
}
console.log(
  "The Number of vowels in -" +
    " A Computer Science Portal for Geeks:" +
    countVowels("A Computer Science Portal for Geeks")
);

/********************************** */
function countVowelsWithRegex(inputText) {
  const vowelPattern = /[aeiou]/gi;
  const matchedVowels = inputText.match(vowelPattern);

  if (matchedVowels) {
    return matchedVowels.length;
  } else {
    return 0;
  }
}
const sampleText = "Geeksforgeeks";
const totalVowels = countVowelsWithRegex(sampleText);
console.log("Number of vowels:", totalVowels);

/************************************* */
function countVowelsWithReduce(inputText) {
  const vowelCharacters = "aeiouAEIOU";
  return inputText.split("").reduce(function (vowelTotal, currentChar) {
    return vowelCharacters.indexOf(currentChar) !== -1
      ? vowelTotal + 1
      : vowelTotal;
  }, 0);
}
const reducedVowelCount = countVowelsWithReduce("Hello, World!");
console.log(reducedVowelCount); // Output: 3

/****************************************** */
function extractVowels(inputText) {
  const vowelCharacters = 'aeiouAEIOU';
  let collectedVowels = '';

  for (let currentChar of inputText) {
    if (vowelCharacters.includes(currentChar)) {
      collectedVowels += currentChar;
    }
  }

  return collectedVowels;
}

// Example usage:
const sampleSentence = 'Hello World';
const extractedVowels = extractVowels(sampleSentence);
console.log("Vowels found:", extractedVowels); // Output: eoO
```
