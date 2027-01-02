# remove-multiple-elements-from-array-in-javascript

```js
const wordsForSplice = ['Geeks', 'GFG', 'Geek', 'GeeksForGeeks'];
function removeElementsWithSplice() {
 const indicesToRemove = [0, 2];

 for (let positionIndex = indicesToRemove.length - 1; positionIndex >= 0; positionIndex--)
  wordsForSplice.splice(indicesToRemove[positionIndex], 1);

 console.log(wordsForSplice);
}

removeElementsWithSplice();

/*********************************** */

let wordsForFilter = ['Geeks', 'GFG', 'Geek', 'GeeksForGeeks'];

function removeElementsWithFilter() {
 const indicesToRemove = [0, 1];

 wordsForFilter = wordsForFilter.filter((word, currentIndex) => !indicesToRemove.includes(currentIndex));

 console.log(wordsForFilter);
}
removeElementsWithFilter();


/************************************************* */

let wordsForReduce = ['Geeks', 'GFG', 'Geek', 'GeeksForGeeks'];

function removeElementsWithReduce() {
 const indicesToRemove = [0, 1];

 wordsForReduce = wordsForReduce.reduce((keptWords, currentWord, currentIndex) => {
  if (!indicesToRemove.includes(currentIndex)) {
   keptWords.push(currentWord);
  }
  return keptWords;
 }, []);

 console.log(wordsForReduce);
}
removeElementsWithReduce();
```
