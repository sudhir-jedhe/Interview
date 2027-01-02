# sort-an-associative-array-by-its-values

```js
let studentRecords = []; // Array

// Add elemets to it
studentRecords.push({ name: "a", class: 1 });
studentRecords.push({ name: "b", class: 9 });
studentRecords.push({ name: "c", class: 2 });
studentRecords.push({ name: "d", class: 6 });

// Custom sorting function
let sortedStudents = studentRecords.sort(function (firstStudent, secondStudent) {
  return firstStudent.class - secondStudent.class;
});

// Output
console.log(sortedStudents);

/******************************************************** */

let keyValuePairs = new Array();

keyValuePairs.push({ key: "a", value: 101 });
keyValuePairs.push({ key: "b", value: 43 });
keyValuePairs.push({ key: "d", value: 42 });
keyValuePairs.push({ key: "k", value: 71 });

keyValuePairs.sort(function (firstPair, secondPair) {
  if (firstPair.value > secondPair.value) {
    return -1;
  } else if (firstPair.value < secondPair.value) {
    return 1;
  }
  return 0;
});

console.log(keyValuePairs);

/******************************************* */
const vowelScores = {
  a: 90,
  e: 12,
  o: 27,
};

const scoreEntries = Object.entries(vowelScores);

scoreEntries.sort((firstEntry, secondEntry) => firstEntry[1] - secondEntry[1]);

const sortedScores = scoreEntries.reduce(
  (accumulator, [entryKey, entryValue]) => {
    accumulator[entryKey] = entryValue;
    return accumulator;
  },
  {}
);

console.log(sortedScores);

/********************************************** */

const letterRanks = {
  b: 3,
  a: 1,
  d: 2,
};
const letterKeys = Object.keys(letterRanks);

const sortedLetterKeys = letterKeys.sort(
  (firstKey, secondKey) => letterRanks[firstKey] - letterRanks[secondKey]
);

const sortedLetterRanks = sortedLetterKeys.reduce((accumulator, currentKey) => {
  accumulator[currentKey] = letterRanks[currentKey];
  return accumulator;
}, {});

console.log(sortedLetterRanks);
```
