# search-the-max-value-of-an-attribute-in-an-array-object

```js
// Array of object
let records = [
  {
    a: 10,
    b: 25,
  },
  {
    a: 30,
    b: 5,
  },
  {
    a: 20,
    b: 15,
  },
  {
    a: 50,
    b: 35,
  },
  {
    a: 40,
    b: 45,
  },
];

// Returns max value of
// attribute 'a' in array
function findMaxAttributeA(recordList) {
  let maxValue = Number.MIN_VALUE;
  for (let index = 0; index < recordList.length; index++) {
    if (recordList[index].a > maxValue) {
      maxValue = recordList[index].a;
    }
  }
  return maxValue;
}

let highestAttributeA = findMaxAttributeA(records);
console.log(highestAttributeA);

/********************************************************************** */
let sampleRecords = [
  {
    a: 10,
    b: 25,
  },
  {
    a: 30,
    b: 5,
  },
  {
    a: 20,
    b: 15,
  },
  {
    a: 50,
    b: 35,
  },
  {
    a: 40,
    b: 45,
  },
];

let maxAttributeA = Math.max.apply(
  null,
  sampleRecords.map(function (record) {
    return record.a;
  })
);

console.log(maxAttributeA);

/************************************************************* */
let numericRecords = [
  { a: 1, b: 2 },
  { a: 2, b: 4 },
  { a: 3, b: 6 },
  { a: 4, b: 8 },
  { a: 5, b: 10 },
  { a: 6, b: 12 },
];

let maxAttributeB = numericRecords.reduce((currentMax, currentRecord) => {
  return (currentMax = currentMax > currentRecord.b ? currentMax : currentRecord.b);
}, 0);

console.log(maxAttributeB);
```
