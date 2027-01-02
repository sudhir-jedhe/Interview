# get-character-array-from-string-

```js
// Input string
const portalDescription = "GeeksforGeeks: A computer science portal";

// Getting char array
const portalCharacters = Array.from(portalDescription);

// Display output
console.log(portalCharacters);

/*************************** */
// Input string
const brandName = "GeeksforGeeks";

// Use string.split() to Get Character Array
const brandCharacters = brandName.split("");

// Display output
console.log(brandCharacters);

/********************************************************* */
// Input string
const sourceWord = "GeeksforGeeks";

// Display output using spread operator
console.log([...sourceWord]);

/************************************ */
const digitString = "12345";
const digitCharacters = [];
for (const currentCharacter of digitString) {
  digitCharacters.push(currentCharacter);
}
console.log(digitCharacters);
```
