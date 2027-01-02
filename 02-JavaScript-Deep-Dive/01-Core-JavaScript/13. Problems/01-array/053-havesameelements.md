# haveSameElements

```js
export const haveSameElements = (firstArray, secondArray) => {
  if (firstArray.length !== secondArray.length) {
    return false;
  }

  const firstFrequencyMap = {};
  for (const element of firstArray) {
    firstFrequencyMap[element] = (firstFrequencyMap[element] || 0) + 1;
  }

  const secondFrequencyMap = {};
  for (const element of secondArray) {
    secondFrequencyMap[element] = (secondFrequencyMap[element] || 0) + 1;
  }

  for (const elementKey in firstFrequencyMap) {
    if (!secondFrequencyMap[elementKey]) {
      return false;
    }
    if (secondFrequencyMap[elementKey] !== firstFrequencyMap[elementKey]) {
      return false;
    }
  }
  return true;
};

/********************************* */
export const haveSameElements = (firstArray, secondArray) => {
  if (firstArray.length !== secondArray.length) {
    return false;
  }
  const sortedFirstArray = firstArray.sort();
  const sortedSecondArray = secondArray.sort();
  for (let index = 0; index < sortedFirstArray.length; index++) {
    if (sortedFirstArray[index] !== sortedSecondArray[index]) {
      return false;
    }
  }
  return true;
};
```
