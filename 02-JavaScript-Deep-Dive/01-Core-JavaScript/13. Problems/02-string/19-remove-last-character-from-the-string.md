# remove-last-character-from-the-string

```js
function removeLastCharacterWithLoop(inputText) {
  const textLength = inputText.length;
  let trimmedText = "";
  for (let charIndex = 0; charIndex < textLength - 1; charIndex++) {
    trimmedText += inputText[charIndex];
  }
  return trimmedText;
}

const loopSampleText = "Geeksforgeeks";
console.log(removeLastCharacterWithLoop(loopSampleText));

/************************** */
function removeLastCharacterWithSlice(inputText) {
  const trimmedText = inputText.slice(0, -1);
  return trimmedText;
}
const sliceSampleText = "Geeksforgeeks";
console.log(removeLastCharacterWithSlice(sliceSampleText));

/**************************** */
function removeLastCharacterWithSubstring(inputText) {
  const trimmedText = inputText.substring(0, inputText.length - 1);
  return trimmedText;
}
const substringSampleText = "Geeksforgeeks";
console.log(removeLastCharacterWithSubstring(substringSampleText));

/*************************************************** */

function removeLastCharacterWithSplit(inputText) {
  const characters = inputText.split("");
  characters.pop();
  return characters.join("");
}
const splitSampleText = "Geeksforgeeks";
console.log(removeLastCharacterWithSplit(splitSampleText));
```
