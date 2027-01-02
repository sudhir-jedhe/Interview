# find-k-most-occurrences-in-the-given-array

```js
/*
Input: arr[] = {3, 1, 4, 4, 5, 2, 6, 1}, K = 2
Output: 4 1
Explanation:
Frequency of 4 = 2, Frequency of 1 = 2
These two have the maximum frequency and 4 is larger than 1.
refer
Input: arr[] = {7, 10, 11, 5, 2, 5, 5, 7, 11, 8, 9}, K = 4
Output: 5 11 7 10
Explanation: 
Frequency of 5 = 3, Frequency of 11 = 2, Frequency of 7 = 2, Frequency of 10 = 1
These four have the maximum frequency and 5 is largest among rest.
*/


function findMostFrequentElements(numbers, topCount) { 
 const frequencyMap = new Map(); 
 
 // Count the occurrences of 
 // each element in the array 
 for (let index = 0; index < numbers.length; index++) { 
  const currentNumber = numbers[index]; 
  frequencyMap.has(currentNumber) 
   ? frequencyMap. 
    set(currentNumber, frequencyMap.get(currentNumber) + 1) 
   : frequencyMap.set(currentNumber, 1); 
 } 
 
 // Sort the entries in the frequency 
 // map by frequency in descending order 
 const sortedEntries = 
  [...frequencyMap.entries()] 
  .sort((firstEntry, secondEntry) => secondEntry[1] - firstEntry[1]); 
 const topFrequentNumbers = []; 
 
 // Extract the first topCount elements 
 // from the sorted entries 
 for (let entryIndex = 0; entryIndex < topCount && 
   entryIndex < sortedEntries.length; entryIndex++) { 
   topFrequentNumbers.push(sortedEntries[entryIndex][0]); 
 } 
 return topFrequentNumbers; 
} 
const sampleNumbers = [3, 1, 4, 4, 5, 2, 6, 1]; 
const topCount = 2; 
const mostFrequentNumbers = findMostFrequentElements(sampleNumbers, topCount); 
console.log(...mostFrequentNumbers);



/*************************** */


function findMostFrequentElements(numbers, topCount) { 
 const frequencyMap = 
  numbers.reduce((frequencyAccumulator, currentNumber) => { 
   frequencyAccumulator.set(currentNumber, (frequencyAccumulator.get(currentNumber) || 0) + 1); 
   return frequencyAccumulator; 
  }, new Map()); 
  
 // Sort the entries in the frequency 
 // map by frequency in descending order 
 const sortedEntries = 
  [...frequencyMap.entries()] 
   .sort((firstEntry, secondEntry) => secondEntry[1] - firstEntry[1]); 
 const topFrequentNumbers = []; 
 for (const [number] of 
  sortedEntries.slice(0, topCount)) { 
  topFrequentNumbers.push(number); 
 } 
 return topFrequentNumbers; 
} 
const sampleNumbers = [3, 1, 4, 4, 5, 2, 6, 1]; 
const topCount = 2; 
const mostFrequentNumbers = 
 findMostFrequentElements(sampleNumbers, topCount); 
console.log(...mostFrequentNumbers);
```
