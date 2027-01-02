# split-map-keys-and-values-into-separate-arrays

```js
const countryMap = new Map([
  ["India", 1],
  ["USA", 2],
  ["Russia", 3],
  ["Canada", 4],
]);

let countryNames = Array.from(countryMap.keys());
let countryCodes = Array.from(countryMap.values());

console.log("Keys are :", countryNames);
console.log("Values are :", countryCodes);
/*
Keys are : [ 'India', 'USA', 'Russia', 'Canada' ]
Values are : [ 1, 2, 3, 4 ]
*/

/************************************************************** */
const languageMap = new Map([
  ["HTML", 1],
  ["CSS", 2],
  ["JavaScript", 3],
]);

let languageNames = [];
let languageIds = [];

languageMap.forEach((languageId, languageName) => {
  languageNames.push(languageName);
  languageIds.push(languageId);
});

console.log(languageNames);
console.log(languageIds);

/******************************************************* */
const playerJerseyMap = new Map([
  ["Virat kohli", 18],
  ["Rohit sharma", 45],
  ["M.s Dhoni", 7],
]);

let playerEntries = [...playerJerseyMap.entries()];
let playerNames = playerEntries.map(([playerName, jerseyNumber]) => playerName);
let jerseyNumbers = playerEntries.map(([playerName, jerseyNumber]) => jerseyNumber);

console.log(playerNames);
console.log(jerseyNumbers);

/****************************************************** */
const indexedLanguages = new Map([
  [1, "HTML"],
  [2, "CSS"],
  [3, "JavaScript"],
]);

let languageIdList = [];
let languageLabelList = [];

for (const [languageId, languageLabel] of indexedLanguages) {
  languageIdList.push(languageId);
  languageLabelList.push(languageLabel);
}

console.log(languageIdList);
console.log(languageLabelList);
```
