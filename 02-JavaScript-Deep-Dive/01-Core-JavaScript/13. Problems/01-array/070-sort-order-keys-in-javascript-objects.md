# sort-order-keys-in-javascript-objects

```js
var languageRanks = {
  CSS: "1",
  JavaScript: "2",
  HTML: "3",
  Python: "4",
};

// Sorted keys are obtained in 'sortedKeys' array
function sortKeys(targetObject) {
  var sortedKeys = Object.keys(targetObject).sort(function compareKeys(
    firstKey,
    secondKey
  ) {
    if (firstKey < secondKey) return -1;
    else if (firstKey > secondKey) return +1;
    else return 0;
  });

  // Taking the object in 'sortedCopy' object
  // and deleting the original object.
  var sortedCopy = {};

  for (var keyIndex = 0; keyIndex < sortedKeys.length; keyIndex++) {
    sortedCopy[sortedKeys[keyIndex]] = targetObject[sortedKeys[keyIndex]];
    delete targetObject[sortedKeys[keyIndex]];
  }

  // Copying the object from 'sortedCopy' to
  // 'targetObject'.
  for (var keyIndex = 0; keyIndex < sortedKeys.length; keyIndex++) {
    targetObject[sortedKeys[keyIndex]] = sortedCopy[sortedKeys[keyIndex]];
  }
  return targetObject;
}

function getSortedObjectJson() {
  // Getting the keys of JavaScript Object.
  const sortedObject = Object.keys(languageRanks)

    // Sort and calling a method on
    // keys on sorted fashion.
    .sort()
    .reduce(function (accumulatorObject, currentKey) {
      // Adding the key-value pair to the
      // new object in sorted keys manner
      accumulatorObject[currentKey] = languageRanks[currentKey];
      return accumulatorObject;
    }, {});
  return JSON.stringify(sortedObject);
}
```
