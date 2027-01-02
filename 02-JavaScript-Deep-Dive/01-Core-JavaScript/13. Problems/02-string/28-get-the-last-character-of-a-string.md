# get-the-last-character-of-a-string

```js
// Input String
let inputString = "GeeksforGeeks";

// Getting last character using char at
let lastCharacter = inputString.charAt(inputString.length - 1);

// Display output
console.log(lastCharacter);

/********************************************** */
// Input string
let inputString = "GeeksforGeeks";

// Getting last character using slice method
let lastCharacter = inputString.slice(-1);

// Display output
console.log(lastCharacter);

/********************************************** */
// Input string
let inputString = "GeeksforGeeks";

// Getting last character using substr method
let lastCharacter = inputString.substr(-1);

// Display Output
console.log(lastCharacter);

/****************************************** */
// Input string
let inputString = "GeeksforGeeks";

// Getting last character using inputString.length
let lastCharacter = inputString[inputString.length - 1];

// Display output
console.log(lastCharacter);

/******************************** */
// Input string
let inputString = "GeeksforGeeks";

// Getting last character using string.at method
let lastCharacter = inputString.at(-1);

// Display output
console.log(lastCharacter);
/****************************** */
// Input string
let inputString = "GeeksforGeeks";

// Getting last charcter using match method
let lastCharacterMatch = inputString.match(/.$/g);

// Display output
console.log(lastCharacterMatch);
```
