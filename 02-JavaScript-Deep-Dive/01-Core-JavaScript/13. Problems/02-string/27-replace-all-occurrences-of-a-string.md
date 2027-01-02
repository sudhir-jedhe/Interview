# replace-all-occurrences-of-a-string

```js
// Origin String
const originalText = "Welcome GeeksforGeeks, Welcome geeks";

// Replace all occurrence of Welcome with Hello
const updatedText = originalText.replace(/Welcome/gi, "Hello");

// Display the result
console.log(updatedText); // Hello GeeksforGeeks, Hello geeks

/****************************************** */
// Original String
const originalText = "Welcome GeeksforGeeks, Welcome geeks";

// Replace all occurrence of Welcome with Hello
const updatedText = originalText.split("Welcome").join("Hello");

// Display the result
console.log(updatedText);

/********************************************************** */

// Original String
const originalText = "Welcome GeeksforGeeks, Welcome geeks";

// Replace all occurrences of Welcome with Hello
const updatedText = originalText.replaceAll("Welcome", "Hello");

// Display the result
console.log(updatedText);

/***************************************************** */
const originalText = "Welcome GeeksforGeeks, Welcome geeks";
const searchString = "Welcome";
const replacementString = "Hello";

let searchRegex = new RegExp(searchString, "g");
let replacedText = originalText.replace(searchRegex, replacementString);
console.log(replacedText);
```
