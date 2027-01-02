# find-missing-characters-to-make-a-string-pangram

```js
// Input : welcome to geeksforgeeks
// Output : abdhijnpquvxyz
// Input : The quick brown fox jumps
// Output : adglvyz

let inputText = "welcome to geeksforgeeks";
let alphabet = "abcdefghijklmnopqrstuvwxyz";
let presentCharacters = new Set(inputText);
let missingCharacters = [...alphabet].filter((letter) => !presentCharacters.has(letter)).join("");
console.log(missingCharacters);

/****************************************** */
let inputText = "welcome to geeksforgeeks";
let alphabet = "abcdefghijklmnopqrstuvwxyz";
let missingCharacters = "";
inputText = inputText.toLowerCase();
for (let letter of alphabet) {
  if (!inputText.includes(letter)) {
    missingCharacters += letter;
  }
}
console.log(missingCharacters);

/******************************* */
let inputText = "welcome to geeksforgeeks";
let alphabet = "abcdefghijklmnopqrstuvwxyz";
let missingCharacters = "";
inputText = inputText.toLowerCase();
for (let letterIndex = 0; letterIndex < alphabet.length; letterIndex++) {
  if (inputText.indexOf(alphabet[letterIndex]) === -1) {
    missingCharacters += alphabet[letterIndex];
  }
}
console.log(missingCharacters);
```
