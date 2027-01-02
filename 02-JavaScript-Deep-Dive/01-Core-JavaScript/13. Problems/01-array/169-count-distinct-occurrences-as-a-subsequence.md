# Count Distinct Occurrences as a Subsequence

```js
/*
Counting the distinct occurrences is the most common problem in string manipulation. Subsequences are the 
subsets of the characters in the string which appear in the same order but not necessarily in a consecutive 
manner. In the problem, the task is to find out the count of how many times a given subsequence appears as a
 distinct occurrence in the given larger string
 */


 function countSubsequenceMemoized(sourceText, targetSubsequence) { 
    const memoizedCounts = new Map(); 
    function countOccurrencesFromIndices(sourceIndex, subsequenceIndex) { 
        if (subsequenceIndex === targetSubsequence.length) return 1; 
        if (sourceIndex === sourceText.length) return 0; 
        const memoKey = sourceIndex + ',' + subsequenceIndex; 
        if (memoizedCounts.has(memoKey)) return memoizedCounts.get(memoKey); 
        let occurrenceCount = 0; 
        if (sourceText[sourceIndex] === targetSubsequence[subsequenceIndex]) { 
            occurrenceCount += countOccurrencesFromIndices(sourceIndex + 1, subsequenceIndex + 1); 
        } 
        occurrenceCount += countOccurrencesFromIndices(sourceIndex + 1, subsequenceIndex); 
        memoizedCounts.set(memoKey, occurrenceCount); 
        return occurrenceCount; 
    } 
    return countOccurrencesFromIndices(0, 0); 
} 
  
const sourceText = "geeksforgeeks"; 
const targetSubsequence = "ge"; 
console.log(countSubsequenceMemoized(sourceText, targetSubsequence)); //6

/*********************************************** */

function countSubsequenceTabulated(sourceText, targetSubsequence) { 
    const sourceLength = sourceText.length; 
    const subsequenceLength = targetSubsequence.length; 
    const occurrenceTable = Array(sourceLength + 1).fill(0).map(() => Array(subsequenceLength + 1).fill(0)); 
    for (let sourcePrefixLength = 0; sourcePrefixLength <= sourceLength; sourcePrefixLength++) { 
        occurrenceTable[sourcePrefixLength][0] = 1; 
    } 
    for (let sourcePrefixLength = 1; sourcePrefixLength <= sourceLength; sourcePrefixLength++) { 
        for (let subsequencePrefixLength = 1; subsequencePrefixLength <= subsequenceLength; subsequencePrefixLength++) { 
            if (sourceText[sourcePrefixLength - 1] === targetSubsequence[subsequencePrefixLength - 1]) { 
                occurrenceTable[sourcePrefixLength][subsequencePrefixLength] =
                    occurrenceTable[sourcePrefixLength - 1][subsequencePrefixLength - 1] +
                    occurrenceTable[sourcePrefixLength - 1][subsequencePrefixLength]; 
            } else { 
                occurrenceTable[sourcePrefixLength][subsequencePrefixLength] =
                    occurrenceTable[sourcePrefixLength - 1][subsequencePrefixLength]; 
            } 
        } 
    } 
  
    return occurrenceTable[sourceLength][subsequenceLength]; 
} 
const inputText = "geeksforgeeks"; 
const targetPattern = "ge"; 
console.log(countSubsequenceTabulated(inputText, targetPattern));

/*************************************************** */
function countSubsequenceRecursive(sourceText, targetSubsequence) { 
    function exploreOccurrences(sourceIndex, subsequenceIndex) { 
        if (subsequenceIndex === targetSubsequence.length) { 
            totalOccurrences++; 
            return; 
        } 
        if (sourceIndex === sourceText.length) { 
            return; 
        } 
        if (sourceText[sourceIndex] === targetSubsequence[subsequenceIndex]) { 
            exploreOccurrences(sourceIndex + 1, subsequenceIndex + 1); 
        } 
        exploreOccurrences(sourceIndex + 1, subsequenceIndex); 
    } 
    let totalOccurrences = 0; 
    exploreOccurrences(0, 0); 
    return totalOccurrences; 
} 
  
const sampleText = "geeksforgeeks"; 
const samplePattern = "ge"; 
console.log(countSubsequenceRecursive(sampleText, samplePattern));
```
