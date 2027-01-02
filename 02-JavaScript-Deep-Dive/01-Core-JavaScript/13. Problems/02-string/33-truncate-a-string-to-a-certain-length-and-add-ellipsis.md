# truncate-a-string-to-a-certain-length-and-add-ellipsis

```js
// To truncate a string to a specific length and add an ellipsis (…)
// shortening the string to a predefined character count, indicating that the content continues beyond the truncated portion.

// This is a Geeks f...

function truncateString(inputText, maxLength) {
  if (inputText.length > maxLength) {
    return inputText.slice(0, maxLength - 3) + "...";
  }
  return inputText;
}

let inputText = "This is a Geeks for geeks article";
let truncatedText = truncateString(inputText, 20);
console.log(truncatedText);

/*************************************** */
function truncateString(inputText, maxLength) {
  if (inputText.length > maxLength) {
    return inputText.substring(0, maxLength - 3) + "...";
  }
  return inputText;
}

let inputText = "This is a Geeks for geeks article";
let truncatedText = truncateString(inputText, 25);
console.log(truncatedText);

/************************************************ */
function truncateString(inputText, maxLength) {
  return inputText.length > maxLength
    ? `${inputText.slice(0, maxLength - 3)}...`
    : inputText;
}

let inputText = "This is a Geeks for geeks article";
let truncatedText = truncateString(inputText, 30);
console.log(truncatedText);

export const truncateWithEllipsis = (inputText, maxLength) => {
  if (inputText.length <= maxLength) {
    return inputText;
  }

  return inputText.substring(0, maxLength) + "...";
};
```
