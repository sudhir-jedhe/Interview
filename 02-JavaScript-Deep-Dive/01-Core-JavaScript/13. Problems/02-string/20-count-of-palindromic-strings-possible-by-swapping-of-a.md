# count-of-palindromic-strings-possible-by-swapping-of-a-pair-of-characters

```js
// Input: s = “abba”
// Output: 2
// Explanation:
// 1st Swap: abba -> abba
// 2nd Swap: abba -> abba
// All other swaps will lead to a non-palindromic string.
// Therefore, the count of possible strings is 2.
// Input: s = “aaabaaa”
// Output: 15

// JavaScript program to implement
// the above approach
// Function to return the count of
// possible palindromic strings
function countPalindromicStringsBySwapping(inputString) {
  var palindromicSwapCount = 0;

  // Stores the frequencies
  // of each character
  var characterFrequency = new Array(26).fill(0);

  // Stores the length of
  // the string
  var stringLength = inputString.length;

  for (let charIndex = 0; charIndex < stringLength; charIndex++) {
    // Increase the number of swaps,
    // the current character make with
    // its previous occurrences
    palindromicSwapCount +=
      characterFrequency[inputString[charIndex].charCodeAt(0) - "a".charCodeAt(0)];

    // Increase frequency
    characterFrequency[inputString[charIndex].charCodeAt(0) - "a".charCodeAt(0)] += 1;
  }
  return palindromicSwapCount;
}
// Driver Code
var inputString = "aaabaaa";
document.write(countPalindromicStringsBySwapping(inputString));
```
