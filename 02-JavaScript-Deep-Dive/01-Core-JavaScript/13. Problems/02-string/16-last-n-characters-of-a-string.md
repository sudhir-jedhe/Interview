# last-n-characters-of-a-string

```js
function getLastCharacters(inputText, characterCount) {
  const lastCharacters = inputText.slice(-characterCount);
  return lastCharacters;
}
const greetingText = "Hello Geeks!";
const greetingCharCount = 6;
console.log(getLastCharacters(greetingText, greetingCharCount));

/******************************* */

function getLastCharactersBySubstring(inputText, characterCount) {
  const lastCharacters = inputText.substring(inputText.length - characterCount);
  return lastCharacters;
}
const brandName = "Geeksforgeeks";
const brandCharCount = 5;
console.log(getLastCharactersBySubstring(brandName, brandCharCount));

/**************************************************** */

function getLastCharactersWithLoop(inputText, characterCount) {
  let lastCharacters = "";
  for (
    let charIndex = inputText.length - characterCount;
    charIndex < inputText.length;
    charIndex++
  ) {
    lastCharacters += inputText[charIndex];
  }
  return lastCharacters;
}
const sampleText = "Hello Geeks!";
const sampleCharCount = 6;
console.log(getLastCharactersWithLoop(sampleText, sampleCharCount));
```
