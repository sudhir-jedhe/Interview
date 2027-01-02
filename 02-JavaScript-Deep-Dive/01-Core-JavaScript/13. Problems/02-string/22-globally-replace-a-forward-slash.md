# globally-replace-a-forward-slash

```js
// Input string
let originalString = "string / with some // slashes /";

// Display
console.log(originalString);

// Replacement for slash
let replacementString = "*";

// Replaced string
let replacedString = originalString.replace(/\//g, replacementString);

// Display output
console.log(replacedString);

/*************************** */

// Input String with slashes
let originalString = "string / with some // slashes /";

// Display input string
console.log(originalString);

// Replacement for slash
let replacementString = "*";

// Replaced String
let replacedString = originalString.split("/").join(replacementString);

// Display output
console.log(replacedString);

/************************************* */
// Input string
let originalString = "string / with some // slashes /";
// Display input string
console.log(originalString);

// replacement cahracter
let replacementString = "*";

// Replace all slash using replaceAll method;
let replacedString = originalString.replaceAll("/", "*");

// Display output
console.log(replacedString);
```
