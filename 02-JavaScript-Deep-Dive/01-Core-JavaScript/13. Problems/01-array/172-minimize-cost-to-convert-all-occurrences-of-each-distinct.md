# minimize-cost-to-convert-all-occurrences-of-each-distinct-character-to-lowercase-or-uppercase

```js
// Input: S = “aabbAA”, L = 1, U = 1
// Output: AAbbAA
// Explanation:
// The cost of converting “aabbAA” to “AAbbAA” is 1*2 = 2, which is minimum among all the possible combinations of conversions.

// Input: S = “aApbBp”, L = 1, U = 2
// Output: aapbbp

// JavaScript program for the above approach
// Function to find the minimum cost
// to convert all distinct characters
// to either uppercase or lowercase
function findMinimumConversionCost(inputString, lowercaseCost, uppercaseCost) {
  // Store the size of the string
  var stringLength = inputString.length;
  var characters = inputString.split("");

  // Stores the frequency of lowercase
  // & uppercase characters respectively
  var lowercaseFrequencies = new Array(26).fill(0);
  var uppercaseFrequencies = new Array(26).fill(0);

  // Traverse the input string
  for (var charIndex = 0; charIndex < stringLength; charIndex++) {
    // Update uppercase
    // frequency of characters[charIndex]
    if (characters[charIndex] === characters[charIndex].toUpperCase())
      uppercaseFrequencies[
        characters[charIndex].charCodeAt(0) - "A".charCodeAt(0)
      ]++;
    // Otherwise, update lowercase
    // frequency of characters[charIndex]
    else
      lowercaseFrequencies[
        characters[charIndex].charCodeAt(0) - "a".charCodeAt(0)
      ]++;
  }

  // Stores if the alphabetIndex-th character
  // should be lowercase or not
  var shouldConvertToLowercase = new Array(26).fill(0);

  // Iterate over the range [0, 25]
  for (var alphabetIndex = 0; alphabetIndex < 26; alphabetIndex++) {
    // If the character is present
    // in the string
    if (
      lowercaseFrequencies[alphabetIndex] !== 0 ||
      uppercaseFrequencies[alphabetIndex] !== 0
    ) {
      // Store the cost to convert
      // every occurrence of alphabetIndex to
      // uppercase and lowercase
      var convertToUppercaseCost =
        uppercaseCost * lowercaseFrequencies[alphabetIndex];
      var convertToLowercaseCost =
        lowercaseCost * uppercaseFrequencies[alphabetIndex];

      // Update shouldConvertToLowercase[alphabetIndex] to 1 if
      // lowercase cost is less
      if (convertToLowercaseCost < convertToUppercaseCost) {
        shouldConvertToLowercase[alphabetIndex] = 1;
      }
    }
  }

  // Traverse the input string
  for (var charIndex = 0; charIndex < stringLength; charIndex++) {
    // Store the alphabet position
    // of the character
    var alphabetPosition = 0;

    if (characters[charIndex] === characters[charIndex].toLowerCase())
      alphabetPosition =
        characters[charIndex].charCodeAt(0) - "a".charCodeAt(0);
    else
      alphabetPosition =
        characters[charIndex].charCodeAt(0) - "A".charCodeAt(0);

    // Convert the current character
    // to uppercase or lowercase
    // according to the condition
    if (shouldConvertToLowercase[alphabetPosition] === 1) {
      // Update characters[charIndex]
      characters[charIndex] = characters[charIndex].toLowerCase();
    } else {
      // Update characters[charIndex]
      characters[charIndex] = characters[charIndex].toUpperCase();
    }
  }

  // Print the modified string
  document.write(characters.join(""));
}

// Driver Code
var sampleString = "aabbAA";
var lowercaseConversionCost = 1,
  uppercaseConversionCost = 1;
findMinimumConversionCost(
  sampleString,
  lowercaseConversionCost,
  uppercaseConversionCost
);
```
