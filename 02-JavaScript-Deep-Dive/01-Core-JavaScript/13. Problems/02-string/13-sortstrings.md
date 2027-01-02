# sortStrings

```js
sortStrings(["apple", "banana", "pear", "banana", "orange", "apple"]); // Output: ['aelpp', 'aaabnn', 'aepr', 'aaabnn', 'aegnor', 'aelpp']
sortStrings(["Orange", "apple", "Banana", "pear"]); // Output: ['aegnor', 'aelpp', 'aaabnn', 'aepr']
sortStrings(["orange", "apple", "123", "!banana", "pear"]); // Output: ['aegnor', 'aelpp', '123', 'aabnn!', 'aepr']

export const sortStrings = (inputStrings) => {
  const sortedStrings = inputStrings.slice();

  sortedStrings.forEach((currentString, stringIndex) => {
    const sortedCharacters = currentString.split("").sort().join("");
    sortedStrings[stringIndex] = sortedCharacters;
  });

  return sortedStrings;
};
```
