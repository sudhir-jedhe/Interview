# valid-palindrome

```js
"abca";
"abc";
"ymdadmt";

Output: true; // removing 'c' will make the string palindrome "aba"
false;
false;

const canFormPalindromeByOneDeletion = (inputString) => {
  // Split the string into an array of characters
  const characters = inputString.split("");

  // Iterate array and check if palindrome can be found
  for (let removedIndex = 0; removedIndex < characters.length; removedIndex++) {
    // If palindrome is found
    if (isPalindromeWithoutIndex(characters, removedIndex)) {
      return true;
    }
  }

  // If no palindrome found
  return false;
};

const isPalindromeWithoutIndex = (characters, excludedIndex) => {
  // Remove the character from the array
  const remainingCharacters = characters.filter(
    (_character, currentIndex) => currentIndex !== excludedIndex
  );

  // Length of the filtered array
  const remainingLength = remainingCharacters.length;

  // Check if filtered array is a palindrome
  for (let leftIndex = 0; leftIndex < remainingLength / 2; leftIndex++) {
    if (
      remainingCharacters[leftIndex] !==
      remainingCharacters[remainingLength - leftIndex - 1]
    ) {
      return false;
    }
  }

  return true;
};

/********************************** */
// Remove the character at charIndex from the string
const removeCharacterAtIndex = (text, charIndex) =>
  text.substr(0, charIndex) + text.substr(charIndex + 1);

const canBecomePalindrome = (
  inputString,
  stringLength = inputString.length
) => {
  // Reversed string
  const reversedString = inputString.split("").reverse().join("");

  // Base case
  if (reversedString === inputString) {
    return true;
  }

  // Iterate string and check if palindrome can be found
  for (let offsetIndex = 0; offsetIndex < stringLength; offsetIndex++) {
    // Index from start
    const frontDeleteIndex = offsetIndex;

    // Index from rear
    const backDeleteIndex = stringLength - offsetIndex - 1;

    // Get the updated strings by removing the characters
    const forwardCandidate = removeCharacterAtIndex(
      inputString,
      frontDeleteIndex
    );
    const reversedCandidate = removeCharacterAtIndex(
      reversedString,
      backDeleteIndex
    );

    // If both strings match, then it is a palindrome
    if (forwardCandidate === reversedCandidate) {
      return true;
    }
  }

  // If no palindrome found
  return false;
};
```
