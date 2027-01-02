# Remove empty elements from an array

```js
let rawItems = ["GFG_1", "GFG_2", null, "GFG_3",
    "", "GFG_4", undefined, "GFG_5", , , , , ,
    "GFG_6", , 4, , 5, , 6, , , ,];
console.log("original array: " + rawItems)
 
function logNonNullItems() {
    let nonNullItems = rawItems.filter(function (element) {
        return element != null;
    });
    console.log(nonNullItems);
}
logNonNullItems()

/************************************************* */

let sparseItems = ["GFG_1", "GFG_2", null, "GFG_3",
    "", "GFG_4", undefined, "GFG_5",
    , , , , , "GFG_6", , 4, , 5, , 6, , , ,];
 
console.log("original array: " + sparseItems)
 
function logTruthyItems() {
    let truthyItems = sparseItems.reduce((accumulator, currentItem) => currentItem ? [...accumulator, currentItem] : accumulator, []);
    console.log("new array: " + truthyItems)
}
logTruthyItems()


/********************************** */
const sourceItems = ["GFG_1", "GFG_2", null, "GFG_3",
    "", "GFG_4", undefined, "GFG_5", , , , , ,
    "GFG_6", , 4, , 5, , 6, , , ,];
 
// make a new array
// to hold non-empty values
const nonEmptyItems = [];
 
for (let index = 0; index < sourceItems.length; index++) {
    if (sourceItems[index]) {
        nonEmptyItems.push(sourceItems[index]);
    }
}
 
console.log(nonEmptyItems);

/*************************************** */

let sparseNumbers = [1, 2, 3, , 4];
let flattenedNumbers = sparseNumbers.flat();
console.log(flattenedNumbers);
```
