# find-k-most-frequent-elements-in-array

```js
/*
    Input: inputNumbers = [7, 10, 11, 5, 2, 5, 5, 7, 11, 8, 9] , topCount = 4
    Output: [5, 7, 11, 10] or [5, 7, 11, 2]
    Explanation: 
    5 -> 3 Frequency
    7 -> 2 Frequency
    11 -> 2 Freqency
    2 -> 1 Frequency
    10 -> 1 Frequency
*/

let inputNumbers = [7, 10, 11, 5, 2, 5, 5, 7, 11, 8, 9];
let topCount = 4;
function logTopFrequentElements() {
  let frequencyMap = new Map();
  inputNumbers.forEach((number) => {
    if (frequencyMap.has(number)) {
      frequencyMap.set(number, frequencyMap.get(number) + 1);
    } else {
      frequencyMap.set(number, 1);
    }
  });
  let sortedEntries = Array.from(frequencyMap.entries()).sort(
    (firstEntry, secondEntry) => secondEntry[1] - firstEntry[1]
  );
  let topFrequentElements = sortedEntries
    .slice(0, topCount)
    .map((entry) => entry[0]);
  console.log(topFrequentElements);
}
logTopFrequentElements();

/******************* */

function findTopFrequentElements(inputArray, requiredCount) {
  let frequencyLookup = {};
  let topElements = [];
  for (let index = 0; index < inputArray.length; index++) {
    let currentNumber = inputArray[index];
    if (frequencyLookup[currentNumber]) {
      frequencyLookup[currentNumber]++;
    } else {
      frequencyLookup[currentNumber] = 1;
    }
    if (topElements.indexOf(currentNumber) === -1) {
      topElements.push(currentNumber);
    }
    topElements.sort((firstElement, secondElement) => {
      return frequencyLookup[secondElement] - frequencyLookup[firstElement];
    });
    if (topElements.length > requiredCount) {
      topElements.pop();
    }
  }
  return topElements;
}
let sampleNumbers = [7, 10, 11, 5, 2, 5, 5, 7, 11, 8, 9];
let requiredCount = 4;
let mostFrequentNumbers = findTopFrequentElements(sampleNumbers, requiredCount);
console.log(mostFrequentNumbers);
```
