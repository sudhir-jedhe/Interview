# modify-string-by-replacing-characters-by-alphabets-whose-distance-from-that-character-is-equal-to-its-frequency

```js
/*
Input: S = “geeks”
Output: hgglt
Explanation: 
The following modifications are done on the string S:

The frequency of ‘g’ in the string is 1. Therefore, ‘g’ is replaced by ‘h’.
The frequency of ‘e’ in the string is 2. Therefore, ‘e’ is replaced by ‘g’.
The frequency of ‘e’ in the string is 2. Therefore, ‘e’ is replaced by ‘g’.
The frequency of ‘k’ in the string is 1. Therefore, ‘k’ is converted to ‘k’ + 1 = ‘l’.
The frequency of ‘s’ in the string is 1. Therefore, ‘s’ is converted to ‘s’ + 1 = ‘t’.
Therefore, the modified string S is “hgglt”.

Input: S = “jazz”
Output: “kbbb”
*/
// JavaScript program for the above approach
// Function to modify string by replacing
// characters by the alphabet present at
// distance equal to frequency of the string
function shiftCharactersByFrequency(characters) {
  // Stores frequency of characters
  var charFrequencies = new Array(26).fill(0);

  // Stores length of the string
  var textLength = characters.length;

  // Traverse the given string
  for (var charIndex = 0; charIndex < textLength; charIndex++) {
    // Increment frequency of
    // current character by 1
    charFrequencies[characters[charIndex].charCodeAt(0) - "a".charCodeAt(0)] += 1;
  }

  // Traverse the string
  for (var charIndex = 0; charIndex < textLength; charIndex++) {
    // Store the value to be added
    // to the current character
    var shiftOffset =
      charFrequencies[
        characters[charIndex].charCodeAt(0) - "a".charCodeAt(0)
      ] % 26;

    // Check if after adding the
    // frequency, the character is
    // less than 'z' or not
    if (
      characters[charIndex].charCodeAt(0) + shiftOffset <=
      "z".charCodeAt(0)
    )
      characters[charIndex] = String.fromCharCode(
        characters[charIndex].charCodeAt(0) + shiftOffset
      );
    // Otherwise, update the value of
    // shiftOffset so that characters[charIndex] doesn't exceed 'z'
    else {
      shiftOffset =
        characters[charIndex].charCodeAt(0) + shiftOffset - "z".charCodeAt(0);
      characters[charIndex] = String.fromCharCode(
        "a".charCodeAt(0) + shiftOffset - 1
      );
    }
  }

  // Print the modified string
  document.write(characters.join("") + "<br>");
}

// Driver Code
var sampleText = "geeks";
shiftCharactersByFrequency(sampleText.split(""));
```
