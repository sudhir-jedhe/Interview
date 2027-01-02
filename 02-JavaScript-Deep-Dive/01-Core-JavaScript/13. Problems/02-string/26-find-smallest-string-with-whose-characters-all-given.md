# find-smallest-string-with-whose-characters-all-given-strings-can-be-generated

```js
// Input: arr[] = {“your”, “you”, “or”, “yo”}
// Output: ruyo
// Explanation: The string “ruyo” is the string which contains all the characters present in all the strings in arr[].
// There can be many other strings of size 4 e.g. “oury”. Those are also acceptable.

// Input: arr[] = {“abm”, “bmt”, “cd”, “tca”}
// Output: abctdm

function findSmallestContainingString(stringList) {
  // Stores the concatenated string
  // of all the given strings
  var concatenatedString = "";

  // Loop to iterate through all
  // the given strings
  for (var stringIndex = 0; stringIndex < stringList.length; stringIndex++) {
    concatenatedString += stringList[stringIndex];
  }

  // Set to store the characters
  var uniqueCharacters = new Set();

  // Loop to iterate over all
  // the characters in concatenatedString
  for (var charIndex = 0; charIndex < concatenatedString.length; charIndex++) {
    uniqueCharacters.add(concatenatedString.charAt(charIndex));
  }

  // Stores the required answer
  var smallestString = "";

  // Loop to iterate over the set
  for (let uniqueChar of uniqueCharacters) {
    smallestString += uniqueChar;
  }

  // Return Answer
  return smallestString;
}

// Driver Code
var inputStrings = ["your", "you", "or", "yo"];
document.write(findSmallestContainingString(inputStrings));

// This code is contributed by 29AjayKumar
```
