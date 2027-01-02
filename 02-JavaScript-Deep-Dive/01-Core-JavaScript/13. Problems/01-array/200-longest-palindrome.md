# longest palindrome

```js
const longestPalindrome = (inputString) => {
  let maxLength = Number.MIN_SAFE_INTEGER;
  let longestPalindromeSubstring = "";

  for (let startIndex = 0; startIndex < inputString.length; startIndex++) {
    //If we have already have palindrome string
    //Greater than remaining string to be checked
    //Then break
    if (maxLength > inputString.length - startIndex) {
      break;
    }

    let forwardSubstring = "";
    let reverseSubstring = "";

    for (let endIndex = startIndex; endIndex < inputString.length; endIndex++) {
      //Forward substring
      forwardSubstring = forwardSubstring + inputString[endIndex];

      //Reverse substring
      reverseSubstring = inputString[endIndex] + reverseSubstring;

      //If forwardSubstring === reverseSubstring then it is a palindrome
      //So store if it is greater than maxLength
      if (forwardSubstring === reverseSubstring && maxLength < forwardSubstring.length) {
        maxLength = forwardSubstring.length;
        longestPalindromeSubstring = forwardSubstring;
      }
    }
  }

  return longestPalindromeSubstring;
};

Input: console.log(longestPalindrome("abbc"));
console.log(longestPalindrome("babad"));
console.log(longestPalindrome("adccda"));

Output: "bb";
("bab");
("adccda");



/***************************** */

function longestPalindrome(inputString) {
  if (inputString.length < 1) return "";
  
  let longestStartIndex = 0;
  let longestEndIndex = 0;
  
  for (let centerIndex = 0; centerIndex < inputString.length; centerIndex++) {
      // Expand around center for odd-length palindromes (single character center)
      let oddPalindromeLength = expandAroundCenter(inputString, centerIndex, centerIndex);
      // Expand around center for even-length palindromes (two adjacent characters center)
      let evenPalindromeLength = expandAroundCenter(inputString, centerIndex, centerIndex + 1);
      
      // Find the maximum length palindrome centered at current position
      let maxLength = Math.max(oddPalindromeLength, evenPalindromeLength);
      
      // Update the start and end indices if we found a longer palindrome
      if (maxLength > longestEndIndex - longestStartIndex) {
          longestStartIndex = centerIndex - Math.floor((maxLength - 1) / 2);
          longestEndIndex = centerIndex + Math.floor(maxLength / 2);
      }
  }
  
  return inputString.substring(longestStartIndex, longestEndIndex + 1);
}

function expandAroundCenter(inputString, leftIndex, rightIndex) {
  // Expand around the center defined by indices leftIndex and rightIndex
  while (leftIndex >= 0 && rightIndex < inputString.length && inputString[leftIndex] === inputString[rightIndex]) {
      leftIndex--;
      rightIndex++;
  }
  // Return the length of the palindrome found
  return rightIndex - leftIndex - 1;
}

// Test cases
console.log(longestPalindrome("babad")); // Output: "bab" or "aba"
console.log(longestPalindrome("cbbd")); // Output: "bb"


/*************************************** */


function longestPalindrome(inputString) {
  const stringLength = inputString.length;
  // Create a boolean table to store dp results (is inputString[startIndex:endIndex+1] a palindrome)
  const isPalindromeTable = Array.from({ length: stringLength }, () => Array(stringLength).fill(false));

  // Base cases: single character and adjacent characters are palindromes
  for (let startIndex = 0; startIndex < stringLength; startIndex++) {
    isPalindromeTable[startIndex][startIndex] = true;
    if (startIndex < stringLength - 1 && inputString[startIndex] === inputString[startIndex + 1]) {
      isPalindromeTable[startIndex][startIndex + 1] = true;
    }
  }

  // Find the longest palindrome using dynamic programming
  let maxLength = 1;
  let longestStartIndex = 0;
  for (let substringLength = 2; substringLength <= stringLength; substringLength++) {  // Length of the substring
    for (let startIndex = 0; startIndex < stringLength - substringLength + 1; startIndex++) {  // Starting index of the substring
      const endIndex = startIndex + substringLength - 1; // Ending index of the substring
      if (inputString[startIndex] === inputString[endIndex] && (isPalindromeTable[startIndex + 1][endIndex - 1] || substringLength === 2)) {
        isPalindromeTable[startIndex][endIndex] = true;
        if (substringLength > maxLength) {
          maxLength = substringLength;
          longestStartIndex = startIndex;
        }
      }
    }
  }

  return inputString.substring(longestStartIndex, longestStartIndex + maxLength);
}

// Examples
console.log(longestPalindrome("babad")); // Output: "bab"
console.log(longestPalindrome("cbbd")); // Output: "bb"
```
