# count-distinct-occurrences-as-a-subsequence

```js
function countSubsequenceOccurrences(sourceText, targetSubsequence) {
  const memoTable = new Map();
  function countFromIndices(sourceIndex, targetIndex) {
    if (targetIndex === targetSubsequence.length) return 1;
    if (sourceIndex === sourceText.length) return 0;
    const memoKey = sourceIndex + "," + targetIndex;
    if (memoTable.has(memoKey)) return memoTable.get(memoKey);
    let occurrenceCount = 0;
    if (sourceText[sourceIndex] === targetSubsequence[targetIndex]) {
      occurrenceCount += countFromIndices(sourceIndex + 1, targetIndex + 1);
    }
    occurrenceCount += countFromIndices(sourceIndex + 1, targetIndex);
    memoTable.set(memoKey, occurrenceCount);
    return occurrenceCount;
  }
  return countFromIndices(0, 0);
}

const sourceText = "geeksforgeeks";
const targetSubsequence = "ge";
console.log(countSubsequenceOccurrences(sourceText, targetSubsequence)); // 6

/************************************* */
function countSubsequenceOccurrences(sourceText, targetSubsequence) {
  const sourceLength = sourceText.length;
  const targetLength = targetSubsequence.length;
  const subsequenceCounts = Array(sourceLength + 1)
    .fill(0)
    .map(() => Array(targetLength + 1).fill(0));
  for (let sourceIndex = 0; sourceIndex <= sourceLength; sourceIndex++) {
    subsequenceCounts[sourceIndex][0] = 1;
  }
  for (let sourceIndex = 1; sourceIndex <= sourceLength; sourceIndex++) {
    for (let targetIndex = 1; targetIndex <= targetLength; targetIndex++) {
      if (sourceText[sourceIndex - 1] === targetSubsequence[targetIndex - 1]) {
        subsequenceCounts[sourceIndex][targetIndex] =
          subsequenceCounts[sourceIndex - 1][targetIndex - 1] +
          subsequenceCounts[sourceIndex - 1][targetIndex];
      } else {
        subsequenceCounts[sourceIndex][targetIndex] =
          subsequenceCounts[sourceIndex - 1][targetIndex];
      }
    }
  }

  return subsequenceCounts[sourceLength][targetLength];
}
const sourceText = "geeksforgeeks";
const targetPattern = "ge";
console.log(countSubsequenceOccurrences(sourceText, targetPattern));

/*************************************** */
function countSubsequenceOccurrences(sourceText, targetSubsequence) {
  function exploreSubsequence(sourceIndex, subsequenceIndex) {
    if (subsequenceIndex === targetSubsequence.length) {
      occurrenceCount++;
      return;
    }
    if (sourceIndex === sourceText.length) {
      return;
    }
    if (sourceText[sourceIndex] === targetSubsequence[subsequenceIndex]) {
      exploreSubsequence(sourceIndex + 1, subsequenceIndex + 1);
    }
    exploreSubsequence(sourceIndex + 1, subsequenceIndex);
  }
  let occurrenceCount = 0;
  exploreSubsequence(0, 0);
  return occurrenceCount;
}

const sourceText = "geeksforgeeks";
const targetPattern = "ge";
console.log(countSubsequenceOccurrences(sourceText, targetPattern));
```
