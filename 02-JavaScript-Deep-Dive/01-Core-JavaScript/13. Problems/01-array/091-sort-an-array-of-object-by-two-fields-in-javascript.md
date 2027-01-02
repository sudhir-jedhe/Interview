# sort-an-array-of-object-by-two-fields-in-javascript

```js
// Create input array of objects
let pairItems = [
  { first: 3, second: 4 },
  { first: 3, second: 1 },
  { first: 1, second: 10 },
];

// Apply array.sort with custom comparision funtion
pairItems.sort(function (firstPair, secondPair) {
  // Compare first value then second
  return (
    firstPair.first - secondPair.first || firstPair.second - secondPair.second
  );
});

// Display the output
console.log(
  "'" +
    JSON.stringify(pairItems[0]) +
    ", " +
    JSON.stringify(pairItems[1]) +
    ", " +
    JSON.stringify(pairItems[2]) +
    "'"
);
// '{"first":1,"second":10}, {"first":3,"second":1}, {"first":3,"second":4}'

/********************************************************* */
// Create an array of objects
let numberPairs = [
  { first: 3, second: 4 },
  { first: 3, second: 1 },
  { first: 1, second: 10 },
];

// Apply array.sort with comparison function
numberPairs.sort(function (firstItem, secondItem) {
  let firstItemPrimary = firstItem.first;
  let secondItemPrimary = secondItem.first;
  let firstItemSecondary = firstItem.second;
  let secondItemSecondary = secondItem.second;

  // If first value is same
  if (firstItemPrimary == secondItemPrimary) {
    return firstItemSecondary < secondItemSecondary
      ? -1
      : firstItemSecondary > secondItemSecondary
      ? 1
      : 0;
  } else {
    return firstItemPrimary < secondItemPrimary ? -1 : 1;
  }
});

// Display output
console.log(
  "'" +
    JSON.stringify(numberPairs[0]) +
    ", " +
    JSON.stringify(numberPairs[1]) +
    ", " +
    JSON.stringify(numberPairs[2]) +
    "'"
);

//{"first":1,"second":10}, {"first":3,"second":1}, {"first":3,"second":4}'
```
