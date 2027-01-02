# check-if-string-has-duplicate-letters

```js
let hasDuplicateLetters = (inputText) => {
  let seenCharacters = new Set();

  //convert inputText to lowercase
  //Remove this if you want to check for incase-sensitive strings
  inputText = inputText.toLowerCase();

  //If it is not whitespace the check if aplhabet is present or not
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (inputText[charIndex] != " ") {
      if (seenCharacters.has(inputText[charIndex])) {
        return true;
      }

      seenCharacters.add(inputText[charIndex]);
    }
  }

  return false;
};

Input: "learnersbucket";
("abcdefghijk");
("I Love learnersbucket");

Output: true;
false;
true;


/************************** */
For case-sensitive letters
let hasDuplicateLetters = (inputText) => {
  let seenCharacters = new Set();

  //If it is not whitespace the check if aplhabet is present or not
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    if (inputText[charIndex] != " ") {
      if (seenCharacters.has(inputText[charIndex])) {
        return true;
      }

      seenCharacters.add(inputText[charIndex]);
    }
  }

  return false;
};
```
