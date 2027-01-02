# findIndexOf

```js
findIndexOf("hello world", "world"); // Output: 6
findIndexOf("testing", "ing"); // Output: 4
findIndexOf("abcdef", "xyz"); // Output: -1

export const findIndexOf = (sourceText, targetSubstring) => {
  return sourceText.indexOf(targetSubstring);
};

export const findIndexOf = (sourceText, targetSubstring) => {
  const sourceLength = sourceText.length;
  const targetLength = targetSubstring.length;
  let matchIndex = -1;

  for (let startIndex = 0; startIndex <= sourceLength - targetLength; startIndex++) {
    let charOffset;
    for (charOffset = 0; charOffset < targetLength; charOffset++) {
      if (sourceText[startIndex + charOffset] !== targetSubstring[charOffset]) {
        break;
      }
    }
    if (charOffset === targetLength) {
      matchIndex = startIndex;
      break;
    }
  }

  return matchIndex;
};
```
