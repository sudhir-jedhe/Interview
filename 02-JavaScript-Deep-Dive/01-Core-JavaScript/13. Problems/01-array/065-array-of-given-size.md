# array-of-given-size

```js
let emptySlotsArray = new Array(5);
console.log(emptySlotsArray.length);
console.log(emptySlotsArray);

/************************************ */
let undefinedValuesArray = Array.apply(null, Array(5)).map(function () {});

console.log(undefinedValuesArray.length);
console.log(undefinedValuesArray);

/******************************************* */

let indexedArray = Array.apply(null, Array(5)).map(function (
  unusedValue,
  index
) {
  return index;
});

console.log(indexedArray.length);
console.log(indexedArray);

/*************************************** */
let arrayFromEmpty = Array.from(Array(5));
console.log(arrayFromEmpty.length);
console.log(arrayFromEmpty);

/******************************************************** */
let characterArray = Array.from("GEEKSFORGEEKS");
console.log(characterArray.length);
console.log(characterArray);

/************************************** */
let repeatedCharArray = Array.from("G".repeat(5));
console.log(repeatedCharArray.length);
console.log(repeatedCharArray);

/************************************************* */
let sequenceArray = Array.from({ length: 5 }, (unusedValue, index) => index);
console.log(sequenceArray.length);
console.log(sequenceArray);

/**************************************** */
const arraySize = 5;
const undefinedItems = [];

for (let index = 0; index < arraySize; index++) {
  undefinedItems.push(undefined);
}

console.log(undefinedItems);
```
