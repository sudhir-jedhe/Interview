# generate-all-combinations-of-a-string

```js
let getPossibleCombinations = (inputText) => {
  let combinations = [];
  for (let startIndex = 0; startIndex < inputText.length; startIndex++) {
    for (
      let endIndex = startIndex + 1;
      endIndex < inputText.length + 1;
      endIndex++
    ) {
      combinations.push(inputText.slice(startIndex, endIndex));
    }
  }
  return combinations;
};
console.log(getPossibleCombinations("Dog"));
// [ 'd', 'do', 'dog', 'o', 'og', 'g' ]

/****************************************** */
let generateStringCombinations = (inputText) => {
  let textLength = inputText.length;
  let combinations = [];
  let currentIndex = 0;
  while (currentIndex < textLength) {
    let currentChar = inputText.charAt(currentIndex);
    let comboIndex;
    let newCombinations = [currentChar];
    for (comboIndex in combinations) {
      newCombinations.push("" + combinations[comboIndex] + currentChar);
    }
    combinations = combinations.concat(newCombinations);
    currentIndex++;
  }
  return combinations;
};
console.log(generateStringCombinations("dog"));
//  [ 'd', 'o', 'do', 'g', 'dg', 'og', 'dog' ]

/************************************************************* */

let buildCombinations = (inputText) => {
  let newCombinations = [];
  let combinations = [];
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    newCombinations = [inputText[charIndex]];
    let existingIndex = 0;
    while (combinations[existingIndex]) {
      newCombinations.push(
        "" + combinations[existingIndex] + inputText[charIndex]
      );
      existingIndex++;
    }
    combinations = combinations.concat(newCombinations);
  }
  return combinations;
};
console.log(buildCombinations("dog"));

// ["d", "o", "do", "g", "dg", "og", "dog"];

/*********************************************** */
```
