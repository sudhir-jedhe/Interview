# convert-integer-array-to-string-array

```js
const integerList = [1, 4, 56, 43, 67, 98];

function convertIntegersUsingMap() {
  const stringifiedList = integerList.map(function (currentInteger) {
    return currentInteger.toString();
  });

  console.log(
    "Array - " +
      stringifiedList +
      "\ntypeof(Array[0]) - " +
      typeof stringifiedList[0]
  );
}

convertIntegersUsingMap();

/*************************** */
const numbersToConvert = [1, 4, 56, 43, 67, 98];

function convertIntegersUsingJoinSplit() {
  const splitStringList = numbersToConvert.join().split(", ");

  console.log(
    "Array - " +
      splitStringList +
      "\ntypeof(Array[0]) - " +
      typeof splitStringList[0]
  );
}

convertIntegersUsingJoinSplit();

/*********************** */
const sourceIntegers = [1, 2, 3, 4, 5];
const convertedStrings = [];

sourceIntegers.forEach(function (currentNumber) {
  convertedStrings.push(String(currentNumber));
});
console.log(
  "Array - " +
    convertedStrings +
    "\ntypeof(Array[0]) - " +
    typeof convertedStrings[0]
);
```
