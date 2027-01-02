# find-maximum-number-of-pieces-in-n-cuts

```js
/*
Input : n = 7
Output : 20

We have given a square piece and the total number of cuts available (n), we need 
to write a JavaScript program to print the maximum number of pieces of equal size 
that can be obtained with the n cuts. Horizontal and Vertical cuts are allowed.

*/

// [
//     [1,2,3,4,5],
//     [6,7,8,9,10],
//     [11,12,13,14,15],
//     [16,17,18,19,20]
// ]
// for n =7, 4 vertical 3Horizontal or 3 vertical 4Horizontal  no of pieces=20


let totalCuts = 7; 
let halfCuts = parseInt(totalCuts / 2); 
let maxPieces = ((halfCuts + 1) * (totalCuts - halfCuts + 1)); 
console.log( 
 "Max pieces for n = " + totalCuts + " is " + maxPieces);


/***************************************** */

let totalCuts = 7; 
let horizontalCuts = totalCuts >> 1; 
let verticalCuts = totalCuts - horizontalCuts; 
let maxPieces = (horizontalCuts + 1) * (verticalCuts + 1); 
console.log( 
 "Max pieces for n = " + totalCuts + " is " + maxPieces);


    /***************************** */


    let totalCuts = 7; 
let horizontalCuts = 0; 
let verticalCuts = 0; 
let maxPieces = 1; 
for (let cutIndex = 0; cutIndex < totalCuts; cutIndex++) { 
 if (cutIndex % 2 === 0) { 
  horizontalCuts++; 
 } else { 
  verticalCuts++; 
 } 
 maxPieces = (horizontalCuts + 1) * (verticalCuts + 1); 
} 
console.log( 
 "Max pieces for n = " + totalCuts + " is " + maxPieces);

    /*************************************************** */


    function calculateMaxPieces(remainingCuts, isHorizontalCut = true) { 
        if (remainingCuts === 0) { 
            return 1; 
        } 
        if (isHorizontalCut) { 
            return calculateMaxPieces(remainingCuts - 1, false) + remainingCuts; 
        } else { 
            return calculateMaxPieces(remainingCuts - 1, true) + 1; 
        } 
    } 
    let totalCuts = 7; 
    let maxPieces = calculateMaxPieces(totalCuts, true); 
    console.log( 
        "Max pieces for n = " + totalCuts + " is " + maxPieces);
```
