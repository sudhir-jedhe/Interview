# implement-a-function-that-accept-array-and-condition-and-returns-boolean-values

```js
function customEveryFunction(arrayElements, conditionFunction) {
  for (let elementIndex = 0; elementIndex < arrayElements.length; elementIndex++) {
    if (!conditionFunction(arrayElements[elementIndex])) {
      return false;
    }
  }
  return true;
}
let numbersInput = [2, 4, 6, 8, 10];
let allEvenResult = customEveryFunction(
  numbersInput,
  (currentNumber) => currentNumber % 2 === 0
);
console.log(allEvenResult);

let wordsInput = ["geeksforgeeks", "forgeeks", "geek"];
let allWordsStartWithG = customEveryFunction(wordsInput, (word) =>
  word.startsWith("g")
);
console.log(allWordsStartWithG);
// true
// false

/************************************************* */
function customEveryUsingFilter(arrayInput, conditionFunction) {
  return arrayInput.length === arrayInput.filter(conditionFunction).length;
}

let marksInput = [85, 92, 78, 95, 55];
let allPassingOutput = customEveryUsingFilter(
  marksInput,
  (grade) => grade >= 50
);
console.log(allPassingOutput);

let ageInput = [25, 30, 42, 16];
let allowVoting = customEveryUsingFilter(ageInput, (age) => age >= 18);
console.log(allowVoting);
// false
// false
```
