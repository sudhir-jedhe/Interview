# nth-occurrence-of-a-string-in-javascript

```js
// Input string
let sourceText = "Geeks gfg Geeks Geek Geeks gfg";

// String to search
let searchString = "Geeks";

// occurrence number
let targetOccurrence = 3;
console.log(
  targetOccurrence +
    "rd occurrence of a '" +
    searchString +
    "' in " +
    sourceText +
    "'."
);

// Function to get index of occurrence
function getOccurrencePosition(inputText, substring, occurrenceNumber) {
  return inputText.split(substring, occurrenceNumber).join(substring).length;
}

function logSplitOccurrencePosition() {
  console.log(
    getOccurrencePosition(sourceText, searchString, targetOccurrence)
  );
}

logSplitOccurrencePosition();

/************************************ */
// Input string
let sampleText = "Geeks gfg Geeks Geek Geeks gfg";

// String to search
let targetSubstring = "Geeks";

// occurrence number
let occurrenceRank = 3;
console.log(
  occurrenceRank +
    "rd occurrence of a '" +
    targetSubstring +
    "' in " +
    sampleText +
    "'."
);

// Function to get index of occurrence
function getOccurrenceIndex(inputText, substring, occurrenceNumber) {
  let textLength = inputText.length,
    matchIndex = -1;
  while (occurrenceNumber-- && matchIndex++ < textLength) {
    matchIndex = inputText.indexOf(substring, matchIndex);
    if (matchIndex < 0) break;
  }
  return matchIndex;
}

function logIndexOfOccurrencePosition() {
  console.log(
    getOccurrenceIndex(sampleText, targetSubstring, occurrenceRank)
  );
}

logIndexOfOccurrencePosition();
```
